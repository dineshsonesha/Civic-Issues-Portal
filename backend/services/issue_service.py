import os
import uuid
from config import Config
from database import get_db


ALLOWED_EXTENSIONS = Config.ALLOWED_EXTENSIONS


CATEGORY_LABELS = {
    "pothole": "Pothole",
    "garbage": "Garbage",
    "water_leakage": "Water leakage",
    "streetlight": "Streetlight",
    "road_damage": "Road damage",
    "drainage": "Drainage",
    "other": "Other",
}


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def serialize_row(row):
    for key in ["created_at", "updated_at", "deleted_at", "feedback_at"]:
        value = row.get(key)
        if value and hasattr(value, "isoformat"):
            row[key] = value.isoformat()
    return row


def _timeline(cursor, issue_id, action, performed_by=None):
    cursor.execute(
        "INSERT INTO issue_timeline (issue_id, action, performed_by) VALUES (%s, %s, %s)",
        (issue_id, action, performed_by),
    )


def _notify(cursor, user_id, issue_id, title, message):
    cursor.execute(
        "INSERT INTO notifications (user_id, issue_id, title, message) VALUES (%s, %s, %s, %s)",
        (user_id, issue_id, title, message),
    )


def save_issue_image(file):
    image_filename = None
    if file and file.filename and allowed_file(file.filename):
        ext = file.filename.rsplit(".", 1)[1].lower()
        if Config.USE_CLOUDINARY:
            try:
                import cloudinary.uploader
                result = cloudinary.uploader.upload(file, folder="civic_issues")
                image_filename = result["secure_url"]
            except Exception as e:
                print(f"Cloudinary upload failed: {e}. Falling back to local storage.")
                image_filename = f"{uuid.uuid4().hex}.{ext}"
                file.seek(0)
                file.save(os.path.join(Config.UPLOAD_FOLDER, image_filename))
        else:
            image_filename = f"{uuid.uuid4().hex}.{ext}"
            file.save(os.path.join(Config.UPLOAD_FOLDER, image_filename))
    return image_filename


def create_issue(payload, image_file, user_id):
    image = save_issue_image(image_file)
    priority = Config.PRIORITY_MAP.get(payload.get("severity"), "normal")
    sla_hours = Config.SLA_HOURS.get(payload.get("category"), 48)

    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                """
                INSERT INTO issues
                    (title, description, category, severity, latitude, longitude, image, address, status, priority, sla_hours, user_id)
                VALUES
                    (%s, %s, %s, %s, %s, %s, %s, %s, 'pending', %s, %s, %s)
                """,
                (
                    payload.get("title"),
                    payload.get("description"),
                    payload.get("category"),
                    payload.get("severity"),
                    payload.get("latitude") or None,
                    payload.get("longitude") or None,
                    image,
                    payload.get("address") or None,
                    priority,
                    sla_hours,
                    user_id,
                ),
            )
            issue_id = cursor.lastrowid
            _timeline(cursor, issue_id, "Issue reported by citizen", user_id)
            db.commit()
            return issue_id
    finally:
        db.close()


def get_issue_by_id(issue_id):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                """
                SELECT i.*, u.name AS reporter_name, u.email AS reporter_email,
                       a.name AS assignee_name
                FROM issues i
                JOIN users u ON u.id = i.user_id
                LEFT JOIN users a ON a.id = i.assigned_to
                WHERE i.id = %s AND i.deleted_at IS NULL
                """,
                (issue_id,),
            )
            issue = cursor.fetchone()
            if not issue:
                return None

            cursor.execute(
                """
                SELECT t.id, t.action, t.created_at, p.name AS actor_name
                FROM issue_timeline t
                LEFT JOIN users p ON p.id = t.performed_by
                WHERE t.issue_id = %s
                ORDER BY t.created_at ASC
                """,
                (issue_id,),
            )
            timeline = cursor.fetchall()

            cursor.execute(
                """
                SELECT AVG(rating) AS average_rating, COUNT(*) AS rating_count
                FROM ratings
                WHERE issue_id = %s
                """,
                (issue_id,),
            )
            rating_summary = cursor.fetchone() or {"average_rating": None, "rating_count": 0}

            issue = serialize_row(issue)
            issue["timeline"] = [serialize_row(item) for item in timeline]
            issue["average_rating"] = float(rating_summary["average_rating"]) if rating_summary.get("average_rating") is not None else None
            issue["rating_count"] = int(rating_summary.get("rating_count") or 0)
            return issue
    finally:
        db.close()


def list_public_issues(filters):
    db = get_db()
    try:
        with db.cursor() as cursor:
            query = """
                SELECT i.id, i.title, i.description, i.category, i.severity, i.status, i.latitude,
                       i.longitude, i.address, i.image, i.created_at, i.updated_at,
                       u.name AS reporter_name,
                       COUNT(DISTINCT up.user_id) AS upvote_count,
                       AVG(r.rating) AS avg_rating,
                       COUNT(DISTINCT r.id) AS rating_count
                FROM issues i
                JOIN users u ON u.id = i.user_id
                LEFT JOIN issue_upvotes up ON up.issue_id = i.id
                LEFT JOIN ratings r ON r.issue_id = i.id
                WHERE i.deleted_at IS NULL
            """
            params = []

            if filters.get("status"):
                query += " AND i.status = %s"
                params.append(filters["status"])
            if filters.get("category"):
                query += " AND i.category = %s"
                params.append(filters["category"])
            if filters.get("search"):
                like = f"%{filters['search']}%"
                query += " AND (i.title LIKE %s OR i.description LIKE %s OR i.address LIKE %s)"
                params.extend([like, like, like])

            query += " GROUP BY i.id"

            sort_by = filters.get("sort_by", "newest")
            if sort_by == "oldest":
                query += " ORDER BY i.created_at ASC"
            elif sort_by == "rating":
                query += " ORDER BY avg_rating DESC, rating_count DESC, i.created_at DESC"
            elif sort_by == "upvotes":
                query += " ORDER BY upvote_count DESC, i.created_at DESC"
            else:
                query += " ORDER BY i.created_at DESC"

            cursor.execute(query, params)
            rows = cursor.fetchall()
            normalized = []
            for row in rows:
                row = serialize_row(row)
                if row.get("avg_rating") is not None:
                    row["avg_rating"] = float(row["avg_rating"])
                normalized.append(row)
            return normalized
    finally:
        db.close()


def list_user_issues(user_id):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                """
                SELECT i.*, COUNT(DISTINCT up.user_id) AS upvote_count,
                       AVG(r.rating) AS avg_rating, COUNT(DISTINCT r.id) AS rating_count
                FROM issues i
                LEFT JOIN issue_upvotes up ON up.issue_id = i.id
                LEFT JOIN ratings r ON r.issue_id = i.id
                WHERE i.deleted_at IS NULL AND i.user_id = %s
                GROUP BY i.id
                ORDER BY i.created_at DESC
                """,
                (user_id,),
            )
            items = []
            for row in cursor.fetchall():
                row = serialize_row(row)
                if row.get("avg_rating") is not None:
                    row["avg_rating"] = float(row["avg_rating"])
                items.append(row)
            return items
    finally:
        db.close()


def list_all_issues_admin(filters):
    db = get_db()
    try:
        with db.cursor() as cursor:
            query = """
                SELECT i.*, u.name AS reporter_name, u.email AS reporter_email, a.name AS assignee_name,
                       COUNT(DISTINCT up.user_id) AS upvote_count
                FROM issues i
                JOIN users u ON u.id = i.user_id
                LEFT JOIN users a ON a.id = i.assigned_to
                LEFT JOIN issue_upvotes up ON up.issue_id = i.id
                WHERE i.deleted_at IS NULL
            """
            params = []
            if filters.get("status"):
                query += " AND i.status = %s"
                params.append(filters["status"])
            if filters.get("category"):
                query += " AND i.category = %s"
                params.append(filters["category"])
            if filters.get("search"):
                like = f"%{filters['search']}%"
                query += " AND (i.title LIKE %s OR i.description LIKE %s OR u.name LIKE %s)"
                params.extend([like, like, like])
            query += " GROUP BY i.id ORDER BY i.created_at DESC"
            cursor.execute(query, params)
            return [serialize_row(row) for row in cursor.fetchall()]
    finally:
        db.close()


def update_status(issue_id, status, actor_id):
    valid = {"pending", "in_progress", "resolved", "rejected"}
    if status not in valid:
        return False, "Invalid status"

    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT id, user_id, title FROM issues WHERE id = %s AND deleted_at IS NULL", (issue_id,))
            issue = cursor.fetchone()
            if not issue:
                return False, "Issue not found"

            cursor.execute("UPDATE issues SET status = %s WHERE id = %s", (status, issue_id))
            _timeline(cursor, issue_id, f"Status updated to {status}", actor_id)
            _notify(
                cursor,
                issue["user_id"],
                issue_id,
                "Issue status updated",
                f"{issue['title']} is now marked as {status.replace('_', ' ').title()}.",
            )
            db.commit()
            return True, None
    finally:
        db.close()


def assign_issue(issue_id, worker_id, actor_id):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT id, name, role FROM users WHERE id = %s", (worker_id,))
            worker = cursor.fetchone()
            if not worker or worker["role"] not in {"worker", "admin"}:
                return False, "Assignee must be a worker/admin user"

            cursor.execute("SELECT id, user_id, title FROM issues WHERE id = %s AND deleted_at IS NULL", (issue_id,))
            issue = cursor.fetchone()
            if not issue:
                return False, "Issue not found"

            cursor.execute("UPDATE issues SET assigned_to = %s WHERE id = %s", (worker_id, issue_id))
            _timeline(cursor, issue_id, f"Issue assigned to {worker['name']}", actor_id)
            _notify(cursor, worker_id, issue_id, "Issue assigned", f"You were assigned issue #{issue_id}: {issue['title']}")
            db.commit()
            return True, None
    finally:
        db.close()


def escalate_issue(issue_id, reason, actor_id):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT id, user_id, title FROM issues WHERE id = %s AND deleted_at IS NULL", (issue_id,))
            issue = cursor.fetchone()
            if not issue:
                return False, "Issue not found"

            cursor.execute(
                "UPDATE issues SET escalated = 1, escalation_reason = %s WHERE id = %s",
                (reason or "Escalated by admin", issue_id),
            )
            _timeline(cursor, issue_id, "Issue escalated", actor_id)
            _notify(
                cursor,
                issue["user_id"],
                issue_id,
                "Issue escalation notice",
                f"Your issue '{issue['title']}' has been escalated for priority handling.",
            )
            db.commit()
            return True, None
    finally:
        db.close()


def add_comment(issue_id, user_id, comment):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT id FROM issues WHERE id = %s AND deleted_at IS NULL", (issue_id,))
            issue = cursor.fetchone()
            if not issue:
                return False, "Issue not found"

            cursor.execute(
                "INSERT INTO comments (issue_id, user_id, comment) VALUES (%s, %s, %s)",
                (issue_id, user_id, comment),
            )
            _timeline(cursor, issue_id, "New comment added", user_id)
            db.commit()
            return True, cursor.lastrowid
    finally:
        db.close()


def list_comments(issue_id):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                """
                SELECT c.id, c.issue_id, c.user_id, c.comment, c.created_at,
                       u.name, u.role
                FROM comments c
                JOIN users u ON u.id = c.user_id
                WHERE c.issue_id = %s
                ORDER BY c.created_at ASC
                """,
                (issue_id,),
            )
            return [serialize_row(row) for row in cursor.fetchall()]
    finally:
        db.close()


def upsert_rating(issue_id, user_id, rating, review):
    if rating < 1 or rating > 5:
        return False, "Rating must be between 1 and 5"

    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                "SELECT id, status, user_id FROM issues WHERE id = %s AND deleted_at IS NULL",
                (issue_id,),
            )
            issue = cursor.fetchone()
            if not issue:
                return False, "Issue not found"
            if issue["status"] != "resolved":
                return False, "Rating allowed only after resolution"
            if issue["user_id"] != int(user_id):
                return False, "Only issue owner can submit rating"

            cursor.execute(
                """
                INSERT INTO ratings (issue_id, user_id, rating, review)
                VALUES (%s, %s, %s, %s)
                ON DUPLICATE KEY UPDATE rating = VALUES(rating), review = VALUES(review)
                """,
                (issue_id, user_id, rating, review),
            )
            _timeline(cursor, issue_id, "Citizen submitted resolution review", user_id)
            db.commit()
            return True, None
    finally:
        db.close()


def get_issue_ratings(issue_id):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                """
                SELECT r.id, r.issue_id, r.user_id, r.rating, r.review, r.created_at, u.name
                FROM ratings r
                JOIN users u ON u.id = r.user_id
                WHERE r.issue_id = %s
                ORDER BY r.created_at DESC
                """,
                (issue_id,),
            )
            rows = [serialize_row(row) for row in cursor.fetchall()]

            cursor.execute(
                "SELECT AVG(rating) AS avg_rating, COUNT(*) AS total FROM ratings WHERE issue_id = %s",
                (issue_id,),
            )
            summary = cursor.fetchone()
            avg_rating = summary.get("avg_rating")
            return {
                "average": float(avg_rating) if avg_rating is not None else None,
                "total": int(summary.get("total") or 0),
                "items": rows,
            }
    finally:
        db.close()


def list_notifications(user_id):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                """
                SELECT id, user_id, issue_id, title, message, is_read, created_at
                FROM notifications
                WHERE user_id = %s
                ORDER BY created_at DESC
                LIMIT 50
                """,
                (user_id,),
            )
            return [serialize_row(row) for row in cursor.fetchall()]
    finally:
        db.close()


def mark_notification_read(notification_id, user_id):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                "UPDATE notifications SET is_read = 1 WHERE id = %s AND user_id = %s",
                (notification_id, user_id),
            )
            db.commit()
            return cursor.rowcount > 0
    finally:
        db.close()


def get_public_stats():
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT COUNT(*) AS total FROM issues WHERE deleted_at IS NULL")
            total = cursor.fetchone()["total"]

            cursor.execute("SELECT COUNT(*) AS resolved FROM issues WHERE deleted_at IS NULL AND status = 'resolved'")
            resolved = cursor.fetchone()["resolved"]

            cursor.execute(
                "SELECT COUNT(*) AS open_count FROM issues WHERE deleted_at IS NULL AND status IN ('pending', 'in_progress')"
            )
            open_count = cursor.fetchone()["open_count"]

            cursor.execute(
                "SELECT category, COUNT(*) AS count FROM issues WHERE deleted_at IS NULL GROUP BY category"
            )
            by_category = {CATEGORY_LABELS.get(row["category"], row["category"]): row["count"] for row in cursor.fetchall()}

            cursor.execute("SELECT AVG(rating) AS avg_rating FROM ratings")
            avg_rating = cursor.fetchone()["avg_rating"]

            return {
                "total": total,
                "resolved": resolved,
                "open": open_count,
                "resolution_rate": round((resolved / total) * 100, 1) if total else 0,
                "average_rating": round(float(avg_rating), 2) if avg_rating is not None else 0,
                "by_category": by_category,
            }
    finally:
        db.close()
