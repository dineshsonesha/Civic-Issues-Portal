from database import get_db


def _exec(cursor, sql: str):
    cursor.execute(sql)


def ensure_core_schema() -> None:
    db = get_db()
    try:
        with db.cursor() as cursor:
            _exec(
                cursor,
                """
                CREATE TABLE IF NOT EXISTS users (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    name VARCHAR(100) NOT NULL,
                    email VARCHAR(150) NOT NULL UNIQUE,
                    password VARCHAR(255) NULL,
                    clerk_id VARCHAR(120) NULL UNIQUE,
                    role ENUM('citizen', 'admin', 'worker') DEFAULT 'citizen',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
                """,
            )

            _exec(
                cursor,
                """
                CREATE TABLE IF NOT EXISTS issues (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    title VARCHAR(200) NOT NULL,
                    description TEXT NOT NULL,
                    category ENUM('pothole', 'garbage', 'water_leakage', 'streetlight', 'road_damage', 'drainage', 'other') NOT NULL,
                    severity ENUM('low', 'medium', 'high', 'critical') NOT NULL,
                    latitude DECIMAL(10, 8),
                    longitude DECIMAL(11, 8),
                    image VARCHAR(500),
                    address VARCHAR(500),
                    status ENUM('pending', 'in_progress', 'resolved', 'rejected') DEFAULT 'pending',
                    priority ENUM('low', 'normal', 'high', 'emergency') DEFAULT 'normal',
                    sla_hours INT DEFAULT 48,
                    user_id INT NOT NULL,
                    assigned_to INT NULL,
                    escalated TINYINT(1) DEFAULT 0,
                    escalation_reason VARCHAR(255) NULL,
                    deleted_at TIMESTAMP NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                    FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL
                )
                """,
            )

            _exec(
                cursor,
                """
                CREATE TABLE IF NOT EXISTS comments (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    issue_id INT NOT NULL,
                    user_id INT NOT NULL,
                    comment TEXT NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (issue_id) REFERENCES issues(id) ON DELETE CASCADE,
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
                )
                """,
            )

            _exec(
                cursor,
                """
                CREATE TABLE IF NOT EXISTS ratings (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    issue_id INT NOT NULL,
                    user_id INT NOT NULL,
                    rating TINYINT NOT NULL,
                    review TEXT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    UNIQUE KEY uniq_rating_issue_user (issue_id, user_id),
                    FOREIGN KEY (issue_id) REFERENCES issues(id) ON DELETE CASCADE,
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
                )
                """,
            )

            _exec(
                cursor,
                """
                CREATE TABLE IF NOT EXISTS notifications (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id INT NOT NULL,
                    issue_id INT NULL,
                    title VARCHAR(160) NOT NULL,
                    message VARCHAR(500) NOT NULL,
                    is_read TINYINT(1) DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                    FOREIGN KEY (issue_id) REFERENCES issues(id) ON DELETE SET NULL
                )
                """,
            )

            _exec(
                cursor,
                """
                CREATE TABLE IF NOT EXISTS issue_upvotes (
                    issue_id INT NOT NULL,
                    user_id INT NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    PRIMARY KEY (issue_id, user_id),
                    FOREIGN KEY (issue_id) REFERENCES issues(id) ON DELETE CASCADE,
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
                )
                """,
            )

            _exec(
                cursor,
                """
                CREATE TABLE IF NOT EXISTS issue_timeline (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    issue_id INT NOT NULL,
                    action VARCHAR(200) NOT NULL,
                    performed_by INT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (issue_id) REFERENCES issues(id) ON DELETE CASCADE,
                    FOREIGN KEY (performed_by) REFERENCES users(id) ON DELETE SET NULL
                )
                """,
            )

            cursor.execute("SELECT id FROM users WHERE email = %s", ("admin@civic.gov",))
            if not cursor.fetchone():
                cursor.execute(
                    """
                    INSERT INTO users (name, email, password, role)
                    VALUES (
                        'Admin',
                        'admin@civic.gov',
                        'Admin@123',
                        'admin'
                    )
                    """
                )

            db.commit()
    finally:
        db.close()
