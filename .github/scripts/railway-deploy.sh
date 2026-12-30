#!/usr/bin/env bash
# GraphQL operations reference their own variables ($id, $serviceId, ...), which
# must stay literal inside single quotes.
# shellcheck disable=SC2016
# Deploys the Twenty server and worker on Railway through the public GraphQL API.
#
# Usage: railway-deploy.sh routine|upgrade|upgrade-offline
#
#   routine  fresh deployment of the server, then the worker
#   upgrade  for an upstream sync that runs migrations on server boot, in two
#            server deployments so that a server always answers:
#            1. the new version, started without its boot upgrade, replaces the
#               old server on the database as it is
#            2. once the old server is gone and the worker is stopped, the new
#               version again, with its boot upgrade and a longer health-check
#               timeout so Railway does not kill it; the first one serves meanwhile
#            then the worker. The changed settings are always put back.
#   upgrade-offline
#            for a jump across so many versions that the new one cannot serve the
#            old database (ci-upgrade-overlap.yaml fails): a single deployment with
#            the boot upgrade, with the old server and worker stopped, so the CRM is
#            down until it is done
#
# Without a volume on the server service, Railway keeps the old server running
# until the new one is healthy, so no request is dropped. Old code must never run
# while the database is migrated; new code may, because its entities follow the
# upgrade (packages/twenty-server/docs/UPGRADE_COMMANDS.md). That is why an
# upgrade needs both deployments, or none running. ci-upgrade-overlap.yaml tests
# the two deployments.
#
# Fresh deployments (serviceInstanceDeployV2) are used instead of `railway
# redeploy`, which reuses the previous deployment's settings snapshot and so
# ignores a changed health-check timeout.
#
# Env: RAILWAY_TOKEN (project token scoped to one environment, required).
# Optional: RAILWAY_API_URL, SERVER_SERVICE_NAME, WORKER_SERVICE_NAME,
# UPGRADE_HEALTHCHECK_TIMEOUT_SECONDS, ROUTINE_HEALTHCHECK_TIMEOUT_SECONDS,
# SERVER_DEPLOY_DEADLINE_SECONDS, SERVER_TAKEOVER_DEADLINE_SECONDS,
# WORKER_DEPLOY_DEADLINE_SECONDS,
# OLD_SERVER_REMOVAL_DEADLINE_SECONDS, OLD_SERVER_DRAIN_SECONDS,
# POLL_INTERVAL_SECONDS.

set -euo pipefail

# The image's own command. As a start command it replaces the entrypoint, which
# is what runs the boot upgrade.
SERVER_COMMAND_WITHOUT_UPGRADE='node dist/main'

MODE="${1:-}"
RAILWAY_API_URL="${RAILWAY_API_URL:-https://backboard.railway.com/graphql/v2}"
SERVER_SERVICE_NAME="${SERVER_SERVICE_NAME:-Twenty}"
WORKER_SERVICE_NAME="${WORKER_SERVICE_NAME:-Twenty Worker}"
UPGRADE_HEALTHCHECK_TIMEOUT_SECONDS="${UPGRADE_HEALTHCHECK_TIMEOUT_SECONDS:-3600}"
ROUTINE_HEALTHCHECK_TIMEOUT_SECONDS="${ROUTINE_HEALTHCHECK_TIMEOUT_SECONDS:-300}"
SERVER_DEPLOY_DEADLINE_SECONDS="${SERVER_DEPLOY_DEADLINE_SECONDS:-4200}"
SERVER_TAKEOVER_DEADLINE_SECONDS="${SERVER_TAKEOVER_DEADLINE_SECONDS:-900}"
WORKER_DEPLOY_DEADLINE_SECONDS="${WORKER_DEPLOY_DEADLINE_SECONDS:-900}"
OLD_SERVER_REMOVAL_DEADLINE_SECONDS="${OLD_SERVER_REMOVAL_DEADLINE_SECONDS:-600}"
# Longer than the service's overlap (15s) and draining (75s) times together.
OLD_SERVER_DRAIN_SECONDS="${OLD_SERVER_DRAIN_SECONDS:-120}"
POLL_INTERVAL_SECONDS="${POLL_INTERVAL_SECONDS:-30}"

log() {
  printf '[railway-deploy] %s\n' "$*" >&2
}

fail() {
  log "ERROR: $*"
  exit 1
}

# Runs a GraphQL operation and prints its `data` object; fails on any error.
graphql() {
  local query="$1"
  local variables="${2:-}"
  local payload response

  [ -n "$variables" ] || variables='{}'
  payload=$(jq -n --arg query "$query" --argjson variables "$variables" \
    '{query: $query, variables: $variables}')
  response=$(curl -sS --fail-with-body -X POST "$RAILWAY_API_URL" \
    -H "Project-Access-Token: ${RAILWAY_TOKEN}" \
    -H 'Content-Type: application/json' \
    --data "$payload")

  if [ "$(jq '.errors // [] | length' <<<"$response")" != "0" ]; then
    fail "Railway API error: $(jq -c '.errors' <<<"$response")"
  fi

  jq -c '.data' <<<"$response"
}

resolve_context() {
  local token_data project_data

  token_data=$(graphql 'query { projectToken { projectId environmentId } }')
  PROJECT_ID=$(jq -r '.projectToken.projectId' <<<"$token_data")
  ENVIRONMENT_ID=$(jq -r '.projectToken.environmentId' <<<"$token_data")

  project_data=$(graphql \
    'query project($id: String!) { project(id: $id) { services { edges { node { id name } } } } }' \
    "$(jq -n --arg id "$PROJECT_ID" '{id: $id}')")
  SERVER_SERVICE_ID=$(service_id_by_name "$project_data" "$SERVER_SERVICE_NAME")
  WORKER_SERVICE_ID=$(service_id_by_name "$project_data" "$WORKER_SERVICE_NAME")
}

service_id_by_name() {
  local project_data="$1" name="$2" id

  id=$(jq -r --arg name "$name" \
    '.project.services.edges[].node | select(.name == $name) | .id' <<<"$project_data")
  [ -n "$id" ] || fail "service \"$name\" not found in project"
  printf '%s' "$id"
}

set_healthcheck_timeout() {
  local service_id="$1" seconds="$2"

  graphql \
    'mutation update($serviceId: String!, $environmentId: String!, $input: ServiceInstanceUpdateInput!) { serviceInstanceUpdate(serviceId: $serviceId, environmentId: $environmentId, input: $input) }' \
    "$(jq -n --arg serviceId "$service_id" --arg environmentId "$ENVIRONMENT_ID" \
      --argjson seconds "$seconds" \
      '{serviceId: $serviceId, environmentId: $environmentId, input: {healthcheckTimeout: $seconds}}')" \
    >/dev/null
  log "health-check timeout set to ${seconds}s"
}

start_command() {
  graphql \
    'query serviceInstance($serviceId: String!, $environmentId: String!) { serviceInstance(serviceId: $serviceId, environmentId: $environmentId) { startCommand } }' \
    "$(jq -n --arg serviceId "$1" --arg environmentId "$ENVIRONMENT_ID" \
      '{serviceId: $serviceId, environmentId: $environmentId}')" |
    jq -r '.serviceInstance.startCommand // ""'
}

# Reads the setting back: a start command that silently stays would make the next
# deployment skip its upgrade and still look healthy.
set_start_command() {
  local service_id="$1" command="$2" actual

  graphql \
    'mutation update($serviceId: String!, $environmentId: String!, $input: ServiceInstanceUpdateInput!) { serviceInstanceUpdate(serviceId: $serviceId, environmentId: $environmentId, input: $input) }' \
    "$(jq -n --arg serviceId "$service_id" --arg environmentId "$ENVIRONMENT_ID" \
      --arg command "$command" \
      '{serviceId: $serviceId, environmentId: $environmentId, input: {startCommand: $command}}')" \
    >/dev/null
  actual=$(start_command "$service_id")
  [ "$actual" = "$command" ] || fail "start command is \"$actual\" instead of \"$command\""
  log "start command set to \"${command}\""
}

deploy_service() {
  local service_id="$1"

  graphql \
    'mutation deploy($serviceId: String!, $environmentId: String!) { serviceInstanceDeployV2(serviceId: $serviceId, environmentId: $environmentId) }' \
    "$(jq -n --arg serviceId "$service_id" --arg environmentId "$ENVIRONMENT_ID" \
      '{serviceId: $serviceId, environmentId: $environmentId}')" |
    jq -r '.serviceInstanceDeployV2'
}

deployment_status() {
  graphql \
    'query deployment($id: String!) { deployment(id: $id) { status } }' \
    "$(jq -n --arg id "$1" '{id: $id}')" | jq -r '.deployment.status'
}

# Prints the final status of a deployment, or TIMEOUT once the deadline passes.
wait_for_deployment() {
  local deployment_id="$1" deadline_seconds="$2" started status

  started=$(date +%s)
  while true; do
    status=$(deployment_status "$deployment_id") || status="API_ERROR"

    case "$status" in
      SUCCESS | FAILED | CRASHED | REMOVED | SKIPPED | API_ERROR)
        printf '%s' "$status"
        return
        ;;
    esac

    if [ $(($(date +%s) - started)) -ge "$deadline_seconds" ]; then
      printf 'TIMEOUT'
      return
    fi

    log "deployment ${deployment_id}: ${status}"
    sleep "$POLL_INTERVAL_SECONDS"
  done
}

# Prints the id of the newest deployment that is running, or nothing.
active_deployment_id() {
  local service_id="$1" deployments

  deployments=$(graphql \
    'query deployments($input: DeploymentListInput!) { deployments(input: $input, first: 10) { edges { node { id status } } } }' \
    "$(jq -n --arg projectId "$PROJECT_ID" --arg serviceId "$service_id" \
      --arg environmentId "$ENVIRONMENT_ID" \
      '{input: {projectId: $projectId, serviceId: $serviceId, environmentId: $environmentId}}')") ||
    return 1
  # Railway's DeploymentStatusInput no longer has successfulOnly, so filter here:
  # the newest deployment that is running (SUCCESS) is the one to stop.
  jq -r '[.deployments.edges[].node | select(.status == "SUCCESS")][0].id // empty' <<<"$deployments"
}

stop_deployment() {
  local label="$1" deployment_id="$2"

  if [ -z "$deployment_id" ]; then
    log "${label} has no active deployment, nothing to stop"
    return
  fi

  graphql 'mutation stop($id: String!) { deploymentStop(id: $id) }' \
    "$(jq -n --arg id "$deployment_id" '{id: $id}')" >/dev/null || return 1
  log "${label} deployment ${deployment_id} stopped"
}

deploy_and_wait() {
  local label="$1" service_id="$2" deadline_seconds="$3" replaced_deployment_id="${4:-}"
  local deployment_id status

  # Called from `if !`/`||`, where set -e is suspended, so failures are explicit.
  deployment_id=$(deploy_service "$service_id") || return 1
  [ -n "$deployment_id" ] && [ "$deployment_id" != "null" ] || return 1
  log "${label} deployment ${deployment_id} started"
  # Only once the new deployment is accepted, so a refused one leaves the old running.
  if [ -n "$replaced_deployment_id" ]; then
    stop_deployment "old ${label}" "$replaced_deployment_id" || return 1
  fi
  status=$(wait_for_deployment "$deployment_id" "$deadline_seconds")
  log "${label} deployment ${deployment_id}: ${status}"
  [ "$status" = "SUCCESS" ]
}

# Waits until a replaced server is removed and has had time to finish its requests.
wait_until_removed() {
  local deployment_id="$1" started status

  [ -n "$deployment_id" ] || return 0

  started=$(date +%s)
  while true; do
    status=$(deployment_status "$deployment_id")
    [ "$status" != "REMOVED" ] || break
    [ $(($(date +%s) - started)) -lt "$OLD_SERVER_REMOVAL_DEADLINE_SECONDS" ] || return 1
    log "old server deployment ${deployment_id}: ${status}"
    sleep "$POLL_INTERVAL_SECONDS"
  done

  log "old server deployment ${deployment_id} removed, waiting ${OLD_SERVER_DRAIN_SECONDS}s for its last requests"
  sleep "$OLD_SERVER_DRAIN_SECONDS"
}

restore_server_healthcheck() {
  set_healthcheck_timeout "$SERVER_SERVICE_ID" "$ROUTINE_HEALTHCHECK_TIMEOUT_SECONDS"
}

restore_server_settings() {
  # Both are attempted even if one is refused.
  (set_start_command "$SERVER_SERVICE_ID" "$ORIGINAL_START_COMMAND") || true
  restore_server_healthcheck
}

run_routine() {
  deploy_and_wait server "$SERVER_SERVICE_ID" "$SERVER_DEPLOY_DEADLINE_SECONDS" ||
    fail "server deployment did not succeed"
  deploy_and_wait worker "$WORKER_SERVICE_ID" "$WORKER_DEPLOY_DEADLINE_SECONDS" ||
    fail "worker deployment did not succeed"
}

run_upgrade() {
  local old_server_id old_worker_id

  old_server_id=$(active_deployment_id "$SERVER_SERVICE_ID")
  old_worker_id=$(active_deployment_id "$WORKER_SERVICE_ID")
  ORIGINAL_START_COMMAND=$(start_command "$SERVER_SERVICE_ID")
  # A previous run that could not put it back must not make this one skip the upgrade.
  if [ "$ORIGINAL_START_COMMAND" = "$SERVER_COMMAND_WITHOUT_UPGRADE" ]; then
    ORIGINAL_START_COMMAND=''
  fi

  trap restore_server_settings EXIT
  set_start_command "$SERVER_SERVICE_ID" "$SERVER_COMMAND_WITHOUT_UPGRADE"
  deploy_and_wait "server (before the upgrade)" "$SERVER_SERVICE_ID" "$SERVER_TAKEOVER_DEADLINE_SECONDS" ||
    fail "the new version did not start on the current database; nothing was upgraded and the old server and worker keep running"

  set_start_command "$SERVER_SERVICE_ID" "$ORIGINAL_START_COMMAND"
  wait_until_removed "$old_server_id" ||
    fail "the old server is still running; nothing was upgraded. The new version serves the database as it was."
  deploy_server_with_upgrade "$old_worker_id"
}

run_upgrade_offline() {
  local old_server_id old_worker_id

  old_server_id=$(active_deployment_id "$SERVER_SERVICE_ID")
  old_worker_id=$(active_deployment_id "$WORKER_SERVICE_ID")
  trap restore_server_healthcheck EXIT
  deploy_server_with_upgrade "$old_worker_id" "$old_server_id"
}

deploy_server_with_upgrade() {
  local old_worker_id="$1" old_server_id="${2:-}"

  # Railway's default 300s health check kills the container mid-upgrade, which
  # leaves orphaned Postgres sessions holding locks that block every retry.
  # Raised first, so a refused update leaves the worker running.
  set_healthcheck_timeout "$SERVER_SERVICE_ID" "$UPGRADE_HEALTHCHECK_TIMEOUT_SECONDS"
  stop_deployment worker "$old_worker_id"
  deploy_and_wait "server" "$SERVER_SERVICE_ID" "$SERVER_DEPLOY_DEADLINE_SECONDS" "$old_server_id" ||
    fail "server upgrade deployment did not succeed; the worker stays stopped. Check the server logs for the failing upgrade step, and pg_stat_activity for orphaned upgrade queries still holding locks before retrying."

  deploy_and_wait worker "$WORKER_SERVICE_ID" "$WORKER_DEPLOY_DEADLINE_SECONDS" ||
    fail "worker deployment did not succeed"
}

main() {
  [ -n "${RAILWAY_TOKEN:-}" ] || fail "RAILWAY_TOKEN is not set"

  case "$MODE" in
    routine | upgrade | upgrade-offline) ;;
    *) fail "usage: $0 routine|upgrade|upgrade-offline" ;;
  esac

  resolve_context
  log "project ${PROJECT_ID}, environment ${ENVIRONMENT_ID}, mode ${MODE}"

  case "$MODE" in
    routine) run_routine ;;
    upgrade) run_upgrade ;;
    upgrade-offline) run_upgrade_offline ;;
  esac

  log "done"
}

main "$@"
