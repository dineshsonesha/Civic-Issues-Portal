from flask import Blueprint
from controllers.auth_controller import clerk_sync, login_admin, login_local, me, register_local


auth_bp = Blueprint("auth_bp", __name__)


auth_bp.post("/register")(register_local)
auth_bp.post("/login")(login_local)
auth_bp.post("/admin/login")(login_admin)
auth_bp.post("/clerk-sync")(clerk_sync)
auth_bp.get("/me")(me)
