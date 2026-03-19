from flask import jsonify, request
from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required
from services.auth_service import (
    admin_login,
    create_local_user,
    get_user_profile,
    login_local_user,
    upsert_clerk_user,
)


def register_local():
    data = request.get_json() or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = (data.get("password") or "").strip()

    if not name or not email or not password:
        return jsonify({"error": "name, email and password are required"}), 400
    if len(password) < 6:
        return jsonify({"error": "Password must be at least 6 characters"}), 400

    user_id, error = create_local_user(name, email, password)
    if error:
        return jsonify({"error": error}), 409
    return jsonify({"message": "Registration successful", "user_id": user_id}), 201


def login_local():
    data = request.get_json() or {}
    email = (data.get("email") or "").strip().lower()
    password = (data.get("password") or "").strip()

    if not email or not password:
        return jsonify({"error": "email and password are required"}), 400

    user = login_local_user(email, password)
    if not user:
        return jsonify({"error": "Invalid credentials"}), 401

    token = create_access_token(identity=str(user["id"]))
    return jsonify(
        {
            "token": token,
            "provider": "local",
            "user": {
                "id": user["id"],
                "name": user["name"],
                "email": user["email"],
                "role": user["role"],
            },
        }
    ), 200


def login_admin():
    data = request.get_json() or {}
    email = (data.get("email") or "").strip().lower()
    password = (data.get("password") or "").strip()

    user = admin_login(email, password)
    if not user:
        return jsonify({"error": "Invalid admin credentials"}), 401

    token = create_access_token(identity=str(user["id"]))
    return jsonify(
        {
            "token": token,
            "provider": "local-admin",
            "user": {
                "id": user["id"],
                "name": user["name"],
                "email": user["email"],
                "role": user["role"],
            },
        }
    ), 200


def clerk_sync():
    data = request.get_json() or {}
    clerk_id = (data.get("clerk_id") or "").strip()
    email = (data.get("email") or "").strip().lower()
    name = (data.get("name") or "").strip() or "Clerk User"

    if not clerk_id or not email:
        return jsonify({"error": "clerk_id and email are required"}), 400

    user = upsert_clerk_user(clerk_id, email, name)
    token = create_access_token(identity=str(user["id"]))
    return jsonify({"token": token, "provider": "clerk", "user": user}), 200


@jwt_required()
def me():
    user_id = get_jwt_identity()
    user = get_user_profile(user_id)
    if not user:
        return jsonify({"error": "User not found"}), 404
    if user.get("created_at") and hasattr(user["created_at"], "isoformat"):
        user["created_at"] = user["created_at"].isoformat()
    return jsonify(user), 200
