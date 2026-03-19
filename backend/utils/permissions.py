from functools import wraps
from flask import jsonify
from flask_jwt_extended import get_jwt_identity, jwt_required
from database import get_db


def get_user_by_id(user_id):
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


def role_required(*allowed_roles):
    def decorator(fn):
        @wraps(fn)
        @jwt_required()
        def wrapped(*args, **kwargs):
            user_id = get_jwt_identity()
            user = get_user_by_id(user_id)
            if not user:
                return jsonify({"error": "User not found"}), 404
            if user.get("role") not in allowed_roles:
                return jsonify({"error": "Access denied"}), 403
            return fn(*args, **kwargs)

        return wrapped

    return decorator


def to_iso(data: dict, keys):
    for key in keys:
        value = data.get(key)
        if value and hasattr(value, "isoformat"):
            data[key] = value.isoformat()
    return data
