"""
Database migration script to add production-level attributes to issues table.
Run this after deploying the updated code.
"""
import pymysql
from config import Config

def column_exists(cursor, table, column):
    """Check if a column exists in a table"""
    cursor.execute(f"""
        SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS 
        WHERE TABLE_NAME='{table}' AND COLUMN_NAME='{column}' 
        AND TABLE_SCHEMA='{Config.DB_NAME}'
    """)
    return cursor.fetchone() is not None

def migrate():
    connection = pymysql.connect(
        host=Config.DB_HOST,
        port=Config.DB_PORT,
        user=Config.DB_USER,
        password=Config.DB_PASSWORD,
        database=Config.DB_NAME,
        charset="utf8mb4",
    )
    
    try:
        with connection.cursor() as cursor:
            # Define columns to add with their SQL definitions
            columns_to_add = [
                ("subcategory", "VARCHAR(100)"),
                ("frequency", "ENUM('first_time', 'recurring', 'chronic') DEFAULT 'first_time'"),
                ("contact_name", "VARCHAR(100)"),
                ("contact_phone", "VARCHAR(20)"),
                ("contact_email", "VARCHAR(150)"),
                ("consent_followup", "BOOLEAN DEFAULT TRUE"),
            ]
            
            # Add columns if they don't exist
            for col_name, col_def in columns_to_add:
                if not column_exists(cursor, "issues", col_name):
                    sql = f"ALTER TABLE issues ADD COLUMN {col_name} {col_def}"
                    try:
                        cursor.execute(sql)
                        print(f"✓ Added column: {col_name}")
                    except pymysql.err.OperationalError as e:
                        print(f"✗ Error adding {col_name}: {str(e)}")
                        raise
                else:
                    print(f"✓ Column already exists: {col_name}")
            
            # Create indexes if they don't exist
            index_commands = [
                ("idx_category_status", "CREATE INDEX idx_category_status ON issues(category, status)"),
                ("idx_severity", "CREATE INDEX idx_severity ON issues(severity)"),
                ("idx_frequency", "CREATE INDEX idx_frequency ON issues(frequency)"),
                ("idx_location", "CREATE INDEX idx_location ON issues(latitude, longitude)"),
            ]
            
            for idx_name, sql in index_commands:
                try:
                    cursor.execute(sql)
                    print(f"✓ Created index: {idx_name}")
                except pymysql.err.OperationalError as e:
                    if "Duplicate key name" in str(e):
                        print(f"✓ Index already exists: {idx_name}")
                    else:
                        print(f"✗ Error creating {idx_name}: {str(e)}")
            
            connection.commit()
            print("\n✓ Database migration completed successfully!")
            
    except Exception as e:
        print(f"\n✗ Migration failed: {str(e)}")
        connection.rollback()
        raise
    finally:
        connection.close()

if __name__ == "__main__":
    print("Starting database migration for production-level attributes...")
    print(f"Database: {Config.DB_HOST}/{Config.DB_NAME}\n")
    migrate()
