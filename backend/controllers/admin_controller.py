from flask import jsonify, request
from services.admin_service import (
    dashboard_analytics,
    escalations,
    list_users,
    rating_insights,
    update_user_role,
)
from utils.permissions import role_required


@role_required("admin")
def dashboard_handler():
    return jsonify(dashboard_analytics()), 200


@role_required("admin")
def users_handler():
    search = request.args.get("search")
    return jsonify(list_users(search)), 200


@role_required("admin")
def update_user_role_handler(user_id):
    data = request.get_json() or {}
    role = (data.get("role") or "").strip()
    ok, error = update_user_role(user_id, role)
    if not ok:
        return jsonify({"error": error}), 400
    return jsonify({"message": "User role updated"}), 200


@role_required("admin")
def rating_insights_handler():
    return jsonify(rating_insights()), 200


@role_required("admin")
def escalations_handler():
    return jsonify(escalations()), 200
