from flask import jsonify, request
from flask_jwt_extended import get_jwt_identity, jwt_required, verify_jwt_in_request
from services.issue_service import (
    add_comment,
    assign_issue,
    create_issue,
    escalate_issue,
    get_issue_by_id,
    get_issue_ratings,
    get_public_stats,
    list_all_issues_admin,
    list_comments,
    list_notifications,
    list_public_issues,
    list_user_issues,
    mark_notification_read,
    update_status,
    upsert_rating,
)
from utils.permissions import role_required


def create_issue_handler():
    user_id = get_jwt_identity()
    payload = {
        "title": (request.form.get("title") or "").strip(),
        "description": (request.form.get("description") or "").strip(),
        "category": (request.form.get("category") or "").strip(),
        "severity": (request.form.get("severity") or "").strip(),
        "latitude": request.form.get("latitude"),
        "longitude": request.form.get("longitude"),
        "address": (request.form.get("address") or "").strip(),
    }

    if not payload["title"] or not payload["description"] or not payload["category"] or not payload["severity"]:
        return jsonify({"error": "title, description, category and severity are required"}), 400

    issue_id = create_issue(payload, request.files.get("image"), user_id)
    return jsonify({"message": "Issue created", "id": issue_id}), 201


def public_list_handler():
    filters = {
        "status": request.args.get("status"),
        "category": request.args.get("category"),
        "search": request.args.get("search"),
        "sort_by": request.args.get("sort_by"),
    }
    return jsonify(list_public_issues(filters)), 200


def public_stats_handler():
    return jsonify(get_public_stats()), 200


@jwt_required()
def my_issues_handler():
    user_id = get_jwt_identity()
    return jsonify(list_user_issues(user_id)), 200


@role_required("admin")
def all_issues_admin_handler():
    filters = {
        "status": request.args.get("status"),
        "category": request.args.get("category"),
        "search": request.args.get("search"),
    }
    return jsonify(list_all_issues_admin(filters)), 200


def issue_detail_handler(issue_id):
    verify_jwt_in_request(optional=True)
    requester_id = get_jwt_identity()

    issue = get_issue_by_id(issue_id)
    if not issue:
        return jsonify({"error": "Issue not found"}), 404

    is_owner = requester_id is not None and str(issue.get("user_id")) == str(requester_id)
    if not is_owner:
        issue["contact_name"] = None
        issue["contact_phone"] = None
        issue["contact_email"] = None
        issue["reporter_email"] = None

    return jsonify(issue), 200


@role_required("admin")
def update_status_handler(issue_id):
    data = request.get_json() or {}
    ok, error = update_status(issue_id, (data.get("status") or "").strip(), get_jwt_identity())
    if not ok:
        return jsonify({"error": error}), 400 if error == "Invalid status" else 404
    return jsonify({"message": "Status updated"}), 200


@role_required("admin")
def assign_issue_handler(issue_id):
    data = request.get_json() or {}
    worker_id = data.get("worker_id")
    if not worker_id:
        return jsonify({"error": "worker_id is required"}), 400

    ok, error = assign_issue(issue_id, worker_id, get_jwt_identity())
    if not ok:
        return jsonify({"error": error}), 400
    return jsonify({"message": "Issue assigned"}), 200


@role_required("admin")
def escalate_issue_handler(issue_id):
    data = request.get_json() or {}
    reason = (data.get("reason") or "").strip()
    ok, error = escalate_issue(issue_id, reason, get_jwt_identity())
    if not ok:
        return jsonify({"error": error}), 404
    return jsonify({"message": "Issue escalated"}), 200


@jwt_required()
def comments_list_handler(issue_id):
    return jsonify(list_comments(issue_id)), 200


@jwt_required()
def comments_create_handler(issue_id):
    data = request.get_json() or {}
    comment = (data.get("comment") or "").strip()
    if not comment:
        return jsonify({"error": "comment is required"}), 400
    ok, result = add_comment(issue_id, get_jwt_identity(), comment)
    if not ok:
        return jsonify({"error": result}), 404
    return jsonify({"message": "Comment added", "id": result}), 201


@jwt_required()
def ratings_get_handler(issue_id):
    return jsonify(get_issue_ratings(issue_id)), 200


@jwt_required()
def ratings_upsert_handler(issue_id):
    data = request.get_json() or {}
    try:
        rating = int(data.get("rating"))
    except Exception:
        return jsonify({"error": "rating must be an integer between 1 and 5"}), 400

    review = (data.get("review") or "").strip()
    ok, error = upsert_rating(issue_id, get_jwt_identity(), rating, review)
    if not ok:
        return jsonify({"error": error}), 400
    return jsonify({"message": "Rating saved"}), 200


@jwt_required()
def notifications_list_handler():
    return jsonify(list_notifications(get_jwt_identity())), 200


@jwt_required()
def notification_read_handler(notification_id):
    updated = mark_notification_read(notification_id, get_jwt_identity())
    if not updated:
        return jsonify({"error": "Notification not found"}), 404
    return jsonify({"message": "Notification marked as read"}), 200
