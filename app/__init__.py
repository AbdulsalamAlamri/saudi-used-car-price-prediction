"""
Car Pricing Backend – Application Factory
Supports: Authentication, Prediction, History, Reports, Admin
"""
from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from dotenv import load_dotenv
import os

load_dotenv()

db = SQLAlchemy()


def create_app():
    app = Flask(__name__)

    # Require a local secret rather than shipping a predictable signing key.
    jwt_secret = os.getenv("JWT_SECRET_KEY", "")
    if len(jwt_secret) < 32:
        raise RuntimeError("Set JWT_SECRET_KEY (at least 32 characters) in .env before starting.")
    app.config["JWT_SECRET_KEY"] = jwt_secret

    # Config
    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv(
        "DATABASE_URL", "sqlite:///history.db"
    )
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    app.config["JSON_SORT_KEYS"] = False
    app.config["MAX_CONTENT_LENGTH"] = 50 * 1024 * 1024  # 50 MB max upload

    # Extensions
    CORS(app, origins=["http://localhost:3000", "http://127.0.0.1:3000"])
    db.init_app(app)

    # Logging
    from app.utils.logger import setup_logger
    setup_logger(app)

    # Error Handlers
    from app.utils.errors import register_error_handlers
    register_error_handlers(app)

    # Blueprints
    from app.routes.predict import predict_bp
    from app.routes.history import history_bp
    from app.routes.auth import auth_bp
    from app.routes.admin import admin_bp
    from app.routes.report import report_bp
    from app.routes.backup import backup_bp

    app.register_blueprint(predict_bp)
    app.register_blueprint(history_bp)
    app.register_blueprint(auth_bp)
    app.register_blueprint(admin_bp)
    app.register_blueprint(report_bp)
    app.register_blueprint(backup_bp)

    # Create Tables + SQLite PRAGMAs
    with app.app_context():
        # SQLite deployment PRAGMAs (WAL mode, busy timeout, foreign keys)
        if "sqlite" in app.config["SQLALCHEMY_DATABASE_URI"]:
            from sqlalchemy import event

            @event.listens_for(db.engine, "connect")
            def set_sqlite_pragmas(dbapi_conn, connection_record):
                cursor = dbapi_conn.cursor()
                cursor.execute("PRAGMA journal_mode=WAL")
                cursor.execute("PRAGMA busy_timeout=5000")
                cursor.execute("PRAGMA foreign_keys=ON")
                cursor.close()

        from app.database.models import (  # noqa
            User, PredictionHistory, FeatureImportance, ModelInfo, DbBackupLog
        )
        db.create_all()

        # Seed an admin only when ADMIN_PASSWORD is supplied
        _seed_admin(app)

        # Seed model info from metrics.json if no models registered
        _seed_model_info(app)

    # Health Check
    @app.route("/", methods=["GET"])
    def health():
        from app.utils.response import success_response
        return success_response({
            "status": "running",
            "service": "car-pricing-api",
            "version": "2.0.0",
            "endpoints": {
                "auth": ["/auth/register", "/auth/login", "/auth/profile"],
                "predict": ["/predict"],
                "history": ["/history", "/history/<id>"],
                "report": ["/report/<id>", "/report/<id>/download"],
                "admin": ["/admin/users", "/admin/stats", "/admin/models",
                          "/admin/upload-dataset", "/admin/predictions",
                          "/admin/backup", "/admin/backup/export"],
            }
        })

    return app


def _seed_admin(app):
    """Create an optional initial admin using a locally configured password."""
    from app.database.models import User

    admin = User.query.filter_by(role="admin").first()
    password = os.getenv("ADMIN_PASSWORD")
    if not admin and password:
        if len(password) < 8:
            raise RuntimeError("ADMIN_PASSWORD must have at least 8 characters.")
        admin = User(
            username="admin",
            email="admin@carpricing.com",
            role="admin",
        )
        admin.set_password(password)
        db.session.add(admin)
        db.session.commit()
        app.logger.info("Default admin user created (username: admin)")


def _seed_model_info(app):
    """Register current model from metrics.json if no models exist in DB."""
    from app.database.models import ModelInfo
    import json

    if ModelInfo.query.count() > 0:
        return

    metrics_path = os.path.join(
        os.path.dirname(os.path.dirname(__file__)),
        "model", "metrics.json"
    )
    if not os.path.exists(metrics_path):
        return

    try:
        with open(metrics_path, "r", encoding="utf-8") as f:
            metrics = json.load(f)

        model_info = ModelInfo(
            model_name=metrics.get("model", "LightGBM"),
            version="1.0.0",
            mae=metrics.get("MAE"),
            rmse=metrics.get("RMSE"),
            r2=metrics.get("R2"),
            mape=metrics.get("MAPE"),
            notes=f"Auto-registered from metrics.json. Trained on {metrics.get('rows', 'N/A')} rows.",
            is_active=True,
        )
        db.session.add(model_info)
        db.session.commit()
        app.logger.info(f"Model info seeded: {model_info.model_name} v1.0.0")
    except Exception as e:
        app.logger.warning(f"Could not seed model info: {e}")
