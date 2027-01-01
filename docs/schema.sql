-- =========================================================
-- SQLite schema reference for Saudi Used Car Price Prediction
-- Matches: app/database/models.py
-- WARNING: this reference script drops existing tables; do not run against active data.
-- =========================================================
PRAGMA foreign_keys = ON;
PRAGMA journal_mode = WAL;
PRAGMA busy_timeout = 5000;

DROP TABLE IF EXISTS feature_importance;
DROP TABLE IF EXISTS prediction_history;
DROP TABLE IF EXISTS model_info;
DROP TABLE IF EXISTS db_backup_log;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  username      TEXT    NOT NULL UNIQUE,
  email         TEXT    NOT NULL UNIQUE,
  password_hash TEXT    NOT NULL,
  role          TEXT    NOT NULL DEFAULT 'user',
  created_at    TEXT    NOT NULL DEFAULT (CURRENT_TIMESTAMP),
  is_active     INTEGER NOT NULL DEFAULT 1
);

CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email    ON users(email);

CREATE TABLE prediction_history (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at      TEXT    NOT NULL DEFAULT (CURRENT_TIMESTAMP),
  user_id         INTEGER NULL,
  make            TEXT    NOT NULL,
  type            TEXT    NOT NULL,
  year            INTEGER NOT NULL,
  origin          TEXT    NOT NULL,
  color           TEXT    NOT NULL,
  options         TEXT    NOT NULL,
  engine_size     REAL    NOT NULL,
  fuel_type       TEXT    NOT NULL,
  gear_type       TEXT    NOT NULL,
  mileage         INTEGER NOT NULL,
  region          TEXT    NOT NULL,
  predicted_price REAL    NOT NULL,
  ci90_lower      REAL    NULL,
  ci90_upper      REAL    NULL,
  segment         TEXT    NULL,
  model_name      TEXT    NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE SET NULL
);

CREATE INDEX idx_ph_user_id    ON prediction_history(user_id);
CREATE INDEX idx_ph_created_at ON prediction_history(created_at);

CREATE TABLE feature_importance (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  valuation_id           INTEGER NOT NULL,
  feature_name           TEXT    NOT NULL,
  shap_value             REAL    NOT NULL,
  contribution_direction TEXT    NOT NULL,
  FOREIGN KEY (valuation_id) REFERENCES prediction_history(id)
    ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE INDEX idx_fi_valuation_id ON feature_importance(valuation_id);

CREATE TABLE model_info (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  model_name TEXT    NOT NULL,
  version    TEXT    NOT NULL,
  trained_on TEXT    NOT NULL DEFAULT (CURRENT_TIMESTAMP),
  mae        REAL    NULL,
  rmse       REAL    NULL,
  r2         REAL    NULL,
  mape       REAL    NULL,
  notes      TEXT    NULL,
  is_active  INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX idx_model_info_active     ON model_info(is_active);
CREATE INDEX idx_model_info_trained_on ON model_info(trained_on);

-- =========================================================
-- Backup / Export log table
-- Tracks every backup operation for auditing
-- =========================================================
CREATE TABLE db_backup_log (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  backup_file TEXT   NOT NULL,
  created_at  TEXT   NOT NULL DEFAULT (CURRENT_TIMESTAMP),
  size_bytes  INTEGER NULL,
  status      TEXT   NOT NULL DEFAULT 'success'
);

-- =========================================================
-- Backup: uses SQLite VACUUM INTO to export a clean copy
-- Usage from Python:
--   conn.execute("VACUUM INTO '/path/to/backup.db'")
--   conn.execute("INSERT INTO db_backup_log(backup_file) VALUES('/path/to/backup.db')")
-- =========================================================

-- =========================================================
-- PostgreSQL deployment (when applicable):
--   1. Replace INTEGER PRIMARY KEY AUTOINCREMENT → SERIAL PRIMARY KEY
--   2. Replace TEXT DEFAULT (CURRENT_TIMESTAMP)  → TIMESTAMPTZ DEFAULT NOW()
--   3. Replace INTEGER (boolean)                 → BOOLEAN DEFAULT TRUE
--   4. Replace REAL                              → DOUBLE PRECISION
--   5. Remove PRAGMA statements
--   6. Set: DATABASE_URL=postgresql://user:pass@host:5432/carpricing
-- =========================================================
