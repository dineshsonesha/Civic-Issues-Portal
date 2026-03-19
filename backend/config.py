import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    # Flask & Security
    FLASK_ENV = os.getenv("FLASK_ENV", "production")
    DEBUG = os.getenv("DEBUG", "False").lower() == "true"
    SECRET_KEY = os.getenv("SECRET_KEY", "change-this-in-production")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "change-this-in-production")

    # Database
    DB_HOST = os.getenv("DB_HOST", "localhost")
    DB_PORT = int(os.getenv("DB_PORT", "3306"))
    DB_USER = os.getenv("DB_USER", "root")
    DB_PASSWORD = os.getenv("DB_PASSWORD", "root")
    DB_NAME = os.getenv("DB_NAME", "civic_issue_portal")

    # File Upload
    UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), "uploads")
    ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif", "webp"}
    MAX_CONTENT_LENGTH = 10 * 1024 * 1024  # 10MB

    # Cloudinary (REQUIRED for production image storage)
    CLOUDINARY_CLOUD_NAME = os.getenv("CLOUDINARY_CLOUD_NAME", "")
    CLOUDINARY_API_KEY = os.getenv("CLOUDINARY_API_KEY", "")
    CLOUDINARY_API_SECRET = os.getenv("CLOUDINARY_API_SECRET", "")
    USE_CLOUDINARY = bool(CLOUDINARY_CLOUD_NAME)

    # Clerk (for server-side user sync if needed)
    CLERK_WEBHOOK_SECRET = os.getenv("CLERK_WEBHOOK_SECRET", "")

    SLA_HOURS = {
        "garbage": 24,
        "streetlight": 48,
        "pothole": 72,
        "road_damage": 72,
        "water_leakage": 24,
        "drainage": 48,
        "other": 48,
    }

    PRIORITY_MAP = {
        "low": "low",
        "medium": "normal",
        "high": "high",
        "critical": "emergency",
    }
