-- Idempotent: safe to re-run against a persisted PostgreSQL data dir
-- (e.g. when the devcontainer is rebuilt). A plain `create user`/`create
-- database` errors if the object already exists, which would skip setting
-- the password and leave PeerTube unable to authenticate.

SELECT 'CREATE DATABASE peertube_dev'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'peertube_dev')\gexec

DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'peertube') THEN
    CREATE USER peertube PASSWORD 'peertube';
  ELSE
    ALTER USER peertube WITH PASSWORD 'peertube';
  END IF;
END
$$;

GRANT ALL PRIVILEGES ON DATABASE peertube_dev TO peertube;
\c peertube_dev
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS unaccent;
