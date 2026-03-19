import os
from flask import Flask, send_from_directory
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from config import Config
from models.schema import ensure_core_schema
from routes.auth_routes import auth_bp
from routes.issue_routes import issues_bp
from routes.admin_routes import admin_bp

app = Flask(__name__)
app.config.from_object(Config)
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = False

raw_cors = os.getenv("CORS_ORIGIN") or os.getenv("FRONTEND_URL", "http://localhost:5173")
allowed_origins = [origin.strip() for origin in raw_cors.split(",") if origin.strip()]

if Config.FLASK_ENV != "production":
    for local_origin in ["http://localhost:5173", "http://localhost:5174"]:
        if local_origin not in allowed_origins:
            allowed_origins.append(local_origin)

CORS(
    app,
    resources={r"/api/*": {"origins": allowed_origins}},
    supports_credentials=True,
)
jwt = JWTManager(app)

os.makedirs(Config.UPLOAD_FOLDER, exist_ok=True)

# === Initialize Cloudinary (Production Image Storage) ===
if Config.USE_CLOUDINARY:
    import cloudinary
    import cloudinary.uploader
    cloudinary.config(
        cloud_name=Config.CLOUDINARY_CLOUD_NAME,
        api_key=Config.CLOUDINARY_API_KEY,
        api_secret=Config.CLOUDINARY_API_SECRET,
        secure=True,
    )
    app.logger.info("✓ Cloudinary initialized for image storage")
else:
    app.logger.warning("⚠ Cloudinary not configured; images will be stored locally (not recommended for production)")

# === Initialize Database Schema ===
with app.app_context():
    try:
        ensure_core_schema()
        app.logger.info("✓ Database schema initialized")
    except Exception as e:
        app.logger.error(f"✗ Schema initialization failed: {e}")

# === Register Blueprints ===
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(issues_bp, url_prefix="/api/issues")
app.register_blueprint(admin_bp, url_prefix="/api/admin")


@app.route("/uploads/<path:filename>")
def serve_upload(filename):
    return send_from_directory(Config.UPLOAD_FOLDER, filename)


@app.route("/")
@app.route("/api/health")
def health():
    return {
        "status": "ok",
        "message": "Civic Issue Portal API",
        "environment": Config.FLASK_ENV,
        "cloudinary": "enabled" if Config.USE_CLOUDINARY else "disabled",
    }


if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    app.run(debug=Config.DEBUG, port=port, host="0.0.0.0")
