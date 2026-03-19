from flask import Blueprint
from flask_jwt_extended import jwt_required
from controllers.issue_controller import (
    all_issues_admin_handler,
    assign_issue_handler,
    comments_create_handler,
    comments_list_handler,
    create_issue_handler,
    escalate_issue_handler,
    issue_detail_handler,
    my_issues_handler,
    notification_read_handler,
    notifications_list_handler,
    public_list_handler,
    public_stats_handler,
    ratings_get_handler,
    ratings_upsert_handler,
    update_status_handler,
)


issues_bp = Blueprint("issues_bp", __name__)


issues_bp.get("/public")(public_list_handler)
issues_bp.get("/public/stats")(public_stats_handler)
issues_bp.get("/my")(jwt_required()(my_issues_handler))
issues_bp.get("/admin/all")(all_issues_admin_handler)
issues_bp.post("")(jwt_required()(create_issue_handler))
issues_bp.get("/<int:issue_id>")(issue_detail_handler)
issues_bp.patch("/<int:issue_id>/status")(update_status_handler)
issues_bp.patch("/<int:issue_id>/assign")(assign_issue_handler)
issues_bp.post("/<int:issue_id>/escalate")(escalate_issue_handler)
issues_bp.get("/<int:issue_id>/comments")(comments_list_handler)
issues_bp.post("/<int:issue_id>/comments")(comments_create_handler)
issues_bp.get("/<int:issue_id>/ratings")(ratings_get_handler)
issues_bp.post("/<int:issue_id>/ratings")(ratings_upsert_handler)
issues_bp.get("/notifications/list")(notifications_list_handler)
issues_bp.patch("/notifications/<int:notification_id>/read")(notification_read_handler)
