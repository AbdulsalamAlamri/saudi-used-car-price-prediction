"""
Backup & Export routes (admin only).

POST   /admin/backup          – create a new database backup
GET    /admin/backup           – list all backup records
GET    /admin/backup/export    – download the current database as a file
"""
import os
import sqlite3
from datetime import datetime
from flask import Blueprint, current_app, send_file
from app.database.models import DbBackupLog
from app.utils.response import success_response, error_response
from app.utils.auth import admin_required
from app import db

backup_bp = Blueprint("backup", __name__)

BACKUP_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "backups"
)


def _get_db_path():
    """Resolve the absolute path of the SQLite database file."""
    from flask import current_app
    uri = current_app.config["SQLALCHEMY_DATABASE_URI"]
    rel_path = uri.replace("sqlite:///", "")
    # Flask-SQLAlchemy relative paths are relative to instance folder
    if not os.path.isabs(rel_path):
        return os.path.join(current_app.instance_path, rel_path)
    return rel_path


@backup_bp.route("/admin/backup", methods=["POST"])
@admin_required
def create_backup():
    """Create a clean backup using VACUUM INTO."""
    os.makedirs(BACKUP_DIR, exist_ok=True)

    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S_%f")
    filename = f"backup_{timestamp}.db"
    backup_path = os.path.join(BACKUP_DIR, filename)

    try:
        source = _get_db_path()
        conn = sqlite3.connect(source)
        conn.execute(f"VACUUM INTO '{backup_path}'")
        conn.close()

        size = os.path.getsize(backup_path)

        log = DbBackupLog(
            backup_file=filename,
            size_bytes=size,
            status="success",
        )
        db.session.add(log)
        db.session.commit()

        current_app.logger.info(f"Backup created: {filename} ({size:,} bytes)")
        return success_response(log.to_dict(), status_code=201)

    except Exception as e:
        current_app.logger.exception("Backup failed")
        log = DbBackupLog(backup_file=filename, status="failed")
        db.session.add(log)
        db.session.commit()
        return error_response("BACKUP_FAILED", str(e), status_code=500)


@backup_bp.route("/admin/backup", methods=["GET"])
@admin_required
def list_backups():
    """List all backup records."""
    logs = DbBackupLog.query.order_by(DbBackupLog.created_at.desc()).all()
    return success_response({
        "total": len(logs),
        "backups": [l.to_dict() for l in logs],
    })


@backup_bp.route("/admin/backup/export", methods=["GET"])
@admin_required
def export_db():
    """Download the current live database file."""
    source = _get_db_path()

    if not os.path.exists(source):
        return error_response("NOT_FOUND", "Database file not found", status_code=404)

    return send_file(
        source,
        as_attachment=True,
        download_name=f"carpricing_export_{datetime.now().strftime('%Y%m%d')}.db",
        mimetype="application/x-sqlite3",
    )
