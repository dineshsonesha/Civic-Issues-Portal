import sys
import bcrypt
from database import get_db

def fix_admin():
    password = b"Admin@123"
    hashed = bcrypt.hashpw(password, bcrypt.gensalt()).decode("utf-8")
    
    db = get_db()
    try:
        with db.cursor() as cursor:
            # Check if admin exists
            cursor.execute("SELECT id FROM users WHERE email = 'admin@civic.gov'")
            res = cursor.fetchone()
            if res:
                print("Updating existing admin...")
                cursor.execute("UPDATE users SET password = %s, role = 'admin' WHERE email = 'admin@civic.gov'", (hashed,))
            else:
                print("Inserting new admin...")
                cursor.execute("INSERT INTO users (name, email, password, role) VALUES ('Admin', 'admin@civic.gov', %s, 'admin')", (hashed,))
            
            # Delete all existing issues to give a clean slate for seed.py
            print("Clearing old issues to prevent any foreign key issues during testing...")
            cursor.execute("DELETE FROM issues")
            db.commit()
            print("Admin fixed.")
    except Exception as e:
        print("Database error:", e)
    finally:
        db.close()

if __name__ == "__main__":
    fix_admin()
