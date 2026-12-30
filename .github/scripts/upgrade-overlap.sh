#!/usr/bin/env bash
# Runs the two server deployments of `railway-deploy.sh upgrade` against a local
# database while upgrade-overlap-traffic.mjs keeps using the CRM. Called by
# ci-upgrade-overlap.yaml, after the old version was started on port 3000.

set -euo pipefail

LOGS="$PWD/upgrade-logs"
SCRIPTS="$PWD/.github/scripts"
mkdir -p "$LOGS"

log() { printf '%s %s\n' "$(date -u +%H:%M:%S)" "$*"; }

wait_until_healthy() {
  for _ in $(seq 1 90); do
    if curl -fs "http://localhost:$1/healthz" >/dev/null; then return; fi
    sleep 1
  done
  log "server on port $1 did not become healthy"
  tail -60 "$LOGS/server-$1.log"
  exit 1
}

start_server() {
  (cd packages/twenty-server && NODE_ENV=development NODE_PORT="$1" exec node dist/main) \
    >"$LOGS/server-$1.log" 2>&1 &
  SERVER_PID=$!
}

command_prod() {
  (cd packages/twenty-server && NODE_ENV=development node dist/command/command "$@") >>"$LOGS/upgrade.log" 2>&1
}

# Printed in every outcome, so a failure can be read without the uploaded logs.
# shellcheck disable=SC2329
print_logs() {
  echo "--- traffic"
  cut -c1-600 "$LOGS/traffic.log" | tail -150
  if [ -f "$LOGS/upgrade.log" ]; then
    echo "--- upgrade (last lines)"
    grep -vE 'Registered [0-9]+ fast|hidden columns|database\.sample' "$LOGS/upgrade.log" | cut -c1-600 | tail -80
  fi
}
trap print_logs EXIT

node "$SCRIPTS/upgrade-overlap-traffic.mjs" 4000 3000 >"$LOGS/traffic.log" 2>&1 &
TRAFFIC_PID=$!
sleep 15
kill -0 "$TRAFFIC_PID"

log "first deployment: the new version on the database as it is"
start_server 3001
FIRST_PID=$SERVER_PID
wait_until_healthy 3001
curl -fsS -X POST "http://localhost:4000/__switch?port=3001"
docker logs twenty-old >"$LOGS/twenty-old.log" 2>&1
docker stop -t 75 twenty-old
sleep 20

log "second deployment: upgrades the database, then takes over"
command_prod cache:flush --namespace engine:workspace,engine:core-entity
log "upgrade starts"
command_prod upgrade --disable-database-pause
log "upgrade finished"
command_prod cache:flush --namespace engine:workspace,engine:core-entity
command_prod cron:register:all
start_server 3002
wait_until_healthy 3002
curl -fsS -X POST "http://localhost:4000/__switch?port=3002"
kill -TERM "$FIRST_PID"
sleep 20

curl -fsS -X POST "http://localhost:4000/__stop"
RESULT=0
wait "$TRAFFIC_PID" || RESULT=$?
exit "$RESULT"
