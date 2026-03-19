from flask import Blueprint
from controllers.admin_controller import (
    dashboard_handler,
    escalations_handler,
    rating_insights_handler,
    update_user_role_handler,
    users_handler,
)


admin_bp = Blueprint("admin_bp", __name__)


admin_bp.get("/dashboard")(dashboard_handler)
admin_bp.get("/users")(users_handler)
admin_bp.patch("/users/<int:user_id>/role")(update_user_role_handler)
admin_bp.get("/reports/ratings")(rating_insights_handler)
admin_bp.get("/escalations")(escalations_handler)
