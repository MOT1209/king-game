#!/bin/sh
# Tests the migrations on an EMPTY LOCAL database. Never point it at production.
# Usage: PGHOST=... PGUSER=... supabase/tests/run.sh   (creates and drops the database kg_policy_test)
set -e
cd "$(dirname "$0")/.."
case "${PGHOST:-localhost}" in localhost|127.0.0.1|/*) ;; *) echo "local databases only"; exit 1;; esac
DB=kg_policy_test
run() { psql -X -q -v ON_ERROR_STOP=1 -d "$DB" -f "$1"; }
psql -X -q -d postgres -c "drop database if exists $DB" -c "create database $DB"
run tests/local_stub.sql
for f in migrations/*.sql; do run "$f"; done
run migrations/0005_phase2_security.sql   # re-run is safe
run migrations/0006_leaderboards.sql      # re-run is safe
run tests/0005_policies.sql
run tests/0006_leaderboards.sql
run rollback/0006_leaderboards_down.sql
run migrations/0006_leaderboards.sql
run tests/0006_leaderboards.sql
run rollback/0005_phase2_security_down.sql
run migrations/0005_phase2_security.sql   # up again after the rollback
run tests/0005_policies.sql
psql -X -q -d postgres -c "drop database $DB"
echo "policy tests passed"
