from database import get_db


def dashboard_analytics():
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT COUNT(*) AS total_issues FROM issues WHERE deleted_at IS NULL")
            total_issues = cursor.fetchone()["total_issues"]

            cursor.execute("SELECT COUNT(*) AS total_users FROM users")
            total_users = cursor.fetchone()["total_users"]

            cursor.execute(
                "SELECT status, COUNT(*) AS count FROM issues WHERE deleted_at IS NULL GROUP BY status"
            )
            by_status = {row["status"]: row["count"] for row in cursor.fetchall()}

            cursor.execute(
                "SELECT COUNT(*) AS escalated FROM issues WHERE deleted_at IS NULL AND escalated = 1"
            )
            escalated = cursor.fetchone()["escalated"]

            cursor.execute(
                """
                SELECT DATE(created_at) AS day, COUNT(*) AS count
                FROM issues
                WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 14 DAY)
                GROUP BY DATE(created_at)
                ORDER BY day ASC
                """
            )
            trends = cursor.fetchall()

            return {
                "totals": {
                    "issues": total_issues,
                    "users": total_users,
                    "escalated": escalated,
                },
                "by_status": by_status,
                "trends": [{"day": str(row["day"]), "count": row["count"]} for row in trends],
            }
    finally:
        db.close()


def list_users(search=None):
    db = get_db()
    try:
        with db.cursor() as cursor:
            query = "SELECT id, name, email, role, created_at FROM users"
            params = []
            if search:
                query += " WHERE name LIKE %s OR email LIKE %s"
                like = f"%{search}%"
                params.extend([like, like])
            query += " ORDER BY created_at DESC"
            cursor.execute(query, params)
            rows = cursor.fetchall()
            for row in rows:
                if row.get("created_at") and hasattr(row["created_at"], "isoformat"):
                    row["created_at"] = row["created_at"].isoformat()
            return rows
    finally:
        db.close()


def update_user_role(user_id, role):
    if role not in {"citizen", "worker", "admin"}:
        return False, "Invalid role"

    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("UPDATE users SET role = %s WHERE id = %s", (role, user_id))
            db.commit()
            if cursor.rowcount == 0:
                return False, "User not found"
            return True, None
    finally:
        db.close()


def rating_insights():
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                """
                SELECT ROUND(AVG(rating), 2) AS average_rating, COUNT(*) AS total_reviews
                FROM ratings
                """
            )
            summary = cursor.fetchone()

            cursor.execute(
                """
                SELECT rating, COUNT(*) AS count
                FROM ratings
                GROUP BY rating
                ORDER BY rating DESC
                """
            )
            by_star = cursor.fetchall()

            cursor.execute(
                """
                SELECT i.id, i.title, ROUND(AVG(r.rating), 2) AS avg_rating, COUNT(r.id) AS reviews
                FROM ratings r
                JOIN issues i ON i.id = r.issue_id
                GROUP BY i.id, i.title
                ORDER BY avg_rating DESC, reviews DESC
                LIMIT 10
                """
            )
            top_issues = cursor.fetchall()

            return {
                "summary": {
                    "average_rating": float(summary["average_rating"]) if summary["average_rating"] is not None else 0,
                    "total_reviews": int(summary.get("total_reviews") or 0),
                },
                "by_star": by_star,
                "top_issues": top_issues,
            }
    finally:
        db.close()


def escalations():
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                """
                SELECT i.id, i.title, i.status, i.category, i.severity, i.escalation_reason,
                       i.created_at, u.name AS reporter_name, a.name AS assignee_name
                FROM issues i
                JOIN users u ON u.id = i.user_id
                LEFT JOIN users a ON a.id = i.assigned_to
                WHERE i.deleted_at IS NULL AND i.escalated = 1
                ORDER BY i.updated_at DESC
                """
            )
            rows = cursor.fetchall()
            for row in rows:
                if row.get("created_at") and hasattr(row["created_at"], "isoformat"):
                    row["created_at"] = row["created_at"].isoformat()
            return rows
    finally:
        db.close()
