import bcrypt
from database import get_db


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(password: str, hashed: str) -> bool:
    if not hashed:
        return False
    return bcrypt.checkpw(password.encode("utf-8"), hashed.encode("utf-8"))


def create_local_user(name: str, email: str, password: str):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT id FROM users WHERE email = %s", (email,))
            if cursor.fetchone():
                return None, "Email already registered"
            cursor.execute(
                "INSERT INTO users (name, email, password, role) VALUES (%s, %s, %s, 'citizen')",
                (name, email, hash_password(password)),
            )
            db.commit()
            return cursor.lastrowid, None
    finally:
        db.close()


def login_local_user(email: str, password: str):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
            user = cursor.fetchone()
            if not user or not verify_password(password, user.get("password")):
                return None
            return user
    finally:
        db.close()


def get_user_profile(user_id):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                "SELECT id, name, email, role, created_at FROM users WHERE id = %s",
                (user_id,),
            )
            return cursor.fetchone()
    finally:
        db.close()


def upsert_clerk_user(clerk_id: str, email: str, name: str):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                "SELECT id, name, email, role FROM users WHERE clerk_id = %s OR email = %s LIMIT 1",
                (clerk_id, email),
            )
            user = cursor.fetchone()
            if user:
                cursor.execute(
                    "UPDATE users SET clerk_id = %s, name = %s WHERE id = %s",
                    (clerk_id, name, user["id"]),
                )
                db.commit()
                cursor.execute("SELECT id, name, email, role FROM users WHERE id = %s", (user["id"],))
                return cursor.fetchone()

            cursor.execute(
                "INSERT INTO users (name, email, clerk_id, role) VALUES (%s, %s, %s, 'citizen')",
                (name, email, clerk_id),
            )
            db.commit()
            cursor.execute("SELECT id, name, email, role FROM users WHERE id = %s", (cursor.lastrowid,))
            return cursor.fetchone()
    finally:
        db.close()


def admin_login(email: str, password: str):
    user = login_local_user(email, password)
    if not user:
        return None
    if user.get("role") != "admin":
        return None
    return user
