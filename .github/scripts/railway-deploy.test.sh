#!/usr/bin/env bash
# Tests railway-deploy.sh against a stub `curl` that answers the Railway GraphQL
# operations and records the calls, so no request ever reaches Railway.
#
# Usage: .github/scripts/railway-deploy.test.sh

set -euo pipefail

SCRIPT_DIR=$(cd "$(dirname "$0")" && pwd)
DEPLOY_SCRIPT="$SCRIPT_DIR/railway-deploy.sh"
FAILURES=0

# Stub curl: reads the --data payload, logs "<operation> <variables>" and replies.
# Server deployment statuses come from $STUB_DIR/server-statuses (one per poll).
write_stub_curl() {
  cat >"$STUB_DIR/bin/curl" <<'STUB'
#!/usr/bin/env bash
payload=""
while [ $# -gt 0 ]; do
  if [ "$1" = "--data" ]; then payload="$2"; shift; fi
  shift
done
query=$(jq -r '.query' <<<"$payload")
variables=$(jq -c '.variables' <<<"$payload")

next_status() {
  local file="$STUB_DIR/$1-statuses" status
  status=$(head -n 1 "$file")
  if [ "$(wc -l <"$file")" -gt 1 ]; then sed -i.bak '1d' "$file"; fi
  printf '%s' "$status"
}

case "$query" in
  *projectToken*)
    echo projectToken >>"$STUB_DIR/calls"
    echo '{"data":{"projectToken":{"projectId":"project-1","environmentId":"environment-1"}}}' ;;
  *"project(id"*)
    echo project >>"$STUB_DIR/calls"
    echo "{\"data\":{\"project\":{\"services\":{\"edges\":[{\"node\":{\"id\":\"server-1\",\"name\":\"Twenty\"}},{\"node\":{\"id\":\"worker-1\",\"name\":\"${STUB_WORKER_NAME:-Twenty Worker}\"}}]}}}}" ;;
  *"deployments(input"*)
    service_id=$(jq -r '.input.serviceId' <<<"$variables")
    echo "deployments $service_id" >>"$STUB_DIR/calls"
    if [ -n "${STUB_LIST_ERROR:-}" ]; then echo '{"errors":[{"message":"Not Authorized"}]}'; exit; fi
    echo "{\"data\":{\"deployments\":{\"edges\":[{\"node\":{\"id\":\"${service_id%%-*}-deployment-failed\",\"status\":\"FAILED\"}},{\"node\":{\"id\":\"${service_id%%-*}-deployment-old\",\"status\":\"SUCCESS\"}}]}}}" ;;
  *deploymentStop*)
    deployment_id=$(jq -r '.id' <<<"$variables")
    echo "deploymentStop $deployment_id" >>"$STUB_DIR/calls"
    if [ "${STUB_STOP_ERROR:-}" = "$deployment_id" ]; then
      echo '{"errors":[{"message":"Not Authorized"}]}'
    else
      echo '{"data":{"deploymentStop":true}}'
    fi ;;
  *"serviceInstance(serviceId"*)
    echo "startCommand $(jq -r '.serviceId' <<<"$variables")" >>"$STUB_DIR/calls"
    jq -nc --rawfile command "$STUB_DIR/start-command" '{data: {serviceInstance: {startCommand: $command}}}' ;;
  *serviceInstanceUpdate*)
    echo "serviceInstanceUpdate $(jq -r '.serviceId' <<<"$variables") $(jq -r '.input | to_entries[0] | "\(.key)=\(.value)"' <<<"$variables")" >>"$STUB_DIR/calls"
    if [ -z "${STUB_IGNORE_RESTORE:-}" ] || [ "$(jq -r '.input.startCommand' <<<"$variables")" != "" ]; then
      jq -j '.input.startCommand // empty' <<<"$variables" >"$STUB_DIR/new-start-command"
      if jq -e '.input | has("startCommand")' <<<"$variables" >/dev/null; then
        mv "$STUB_DIR/new-start-command" "$STUB_DIR/start-command"
      fi
    fi
    if [ -n "${STUB_UPDATE_ERROR:-}" ]; then
      echo '{"errors":[{"message":"Not Authorized"}]}'
    else
      echo '{"data":{"serviceInstanceUpdate":true}}'
    fi ;;
  *serviceInstanceDeployV2*)
    service_id=$(jq -r '.serviceId' <<<"$variables")
    echo "serviceInstanceDeployV2 $service_id" >>"$STUB_DIR/calls"
    if [ "${STUB_DEPLOY_ERROR:-}" = "$service_id" ]; then
      echo '{"errors":[{"message":"Not Authorized"}]}'
    else
      echo "{\"data\":{\"serviceInstanceDeployV2\":\"${service_id}-deployment\"}}"
    fi ;;
  *"deployment(id"*)
    deployment_id=$(jq -r '.id' <<<"$variables")
    case "$deployment_id" in
      *-old) status=$(next_status old-server) ;;
      *) status=$(next_status "${deployment_id%%-*}") ;;
    esac
    echo "deployment $deployment_id $status" >>"$STUB_DIR/calls"
    echo "{\"data\":{\"deployment\":{\"status\":\"$status\"}}}" ;;
  *)
    echo "unexpected query: $query" >&2
    exit 1 ;;
esac
STUB
  chmod +x "$STUB_DIR/bin/curl"
}

setup() {
  STUB_DIR=$(mktemp -d)
  export STUB_DIR
  mkdir -p "$STUB_DIR/bin"
  write_stub_curl
  printf 'SUCCESS\n' >"$STUB_DIR/server-statuses"
  printf 'SUCCESS\n' >"$STUB_DIR/worker-statuses"
  printf 'REMOVED\n' >"$STUB_DIR/old-server-statuses"
  : >"$STUB_DIR/start-command"
  : >"$STUB_DIR/calls"
  unset STUB_IGNORE_RESTORE STUB_DEPLOY_ERROR STUB_LIST_ERROR STUB_STOP_ERROR STUB_UPDATE_ERROR STUB_WORKER_NAME
}

teardown() {
  rm -rf "$STUB_DIR"
}

run_deploy() {
  set +e
  PATH="$STUB_DIR/bin:$PATH" RAILWAY_TOKEN="${TEST_TOKEN-test-token}" \
    POLL_INTERVAL_SECONDS=0 OLD_SERVER_DRAIN_SECONDS=0 \
    OLD_SERVER_REMOVAL_DEADLINE_SECONDS="${REMOVAL_DEADLINE:-60}" "$DEPLOY_SCRIPT" "$@" >"$STUB_DIR/output" 2>&1
  EXIT_CODE=$?
  set -e
}

assert_calls() {
  local name="$1" expected="$2" actual
  actual=$(cat "$STUB_DIR/calls")
  if [ "$actual" != "$expected" ]; then
    printf 'FAIL %s: unexpected calls\n--- expected\n%s\n--- actual\n%s\n--- output\n%s\n' \
      "$name" "$expected" "$actual" "$(cat "$STUB_DIR/output")"
    FAILURES=$((FAILURES + 1))
    return 1
  fi
}

assert_exit_code() {
  local name="$1" expected="$2"
  if [ "$EXIT_CODE" != "$expected" ]; then
    printf 'FAIL %s: exit code %s, expected %s\n%s\n' \
      "$name" "$EXIT_CODE" "$expected" "$(cat "$STUB_DIR/output")"
    FAILURES=$((FAILURES + 1))
    return 1
  fi
}

assert_output_contains() {
  local name="$1" expected="$2"
  if ! grep -qF "$expected" "$STUB_DIR/output"; then
    printf 'FAIL %s: output lacks "%s"\n%s\n' "$name" "$expected" "$(cat "$STUB_DIR/output")"
    FAILURES=$((FAILURES + 1))
    return 1
  fi
}

it() {
  local name="$1"
  shift
  setup
  if "$@"; then printf 'ok   %s\n' "$name"; fi
  teardown
}

# Everything up to the first server deployment, which skips the boot upgrade.
FIRST_DEPLOYMENT="projectToken
project
deployments server-1
deployments worker-1
startCommand server-1
serviceInstanceUpdate server-1 startCommand=node dist/main
startCommand server-1
serviceInstanceDeployV2 server-1"
RESTORED_SETTINGS="serviceInstanceUpdate server-1 startCommand=
startCommand server-1
serviceInstanceUpdate server-1 healthcheckTimeout=300"
SECOND_DEPLOYMENT="serviceInstanceUpdate server-1 startCommand=
startCommand server-1
deployment server-deployment-old REMOVED
serviceInstanceUpdate server-1 healthcheckTimeout=3600
deploymentStop worker-deployment-old
serviceInstanceDeployV2 server-1"
OFFLINE_DEPLOYMENT="projectToken
project
deployments server-1
deployments worker-1
serviceInstanceUpdate server-1 healthcheckTimeout=3600
deploymentStop worker-deployment-old
serviceInstanceDeployV2 server-1"

should_replace_the_old_server_before_upgrading_the_database() {
  printf 'DEPLOYING\nSUCCESS\nDEPLOYING\nSUCCESS\n' >"$STUB_DIR/server-statuses"
  run_deploy upgrade
  assert_exit_code upgrade-success 0 &&
    assert_calls upgrade-success "$FIRST_DEPLOYMENT
deployment server-1-deployment DEPLOYING
deployment server-1-deployment SUCCESS
$SECOND_DEPLOYMENT
deployment server-1-deployment DEPLOYING
deployment server-1-deployment SUCCESS
serviceInstanceDeployV2 worker-1
deployment worker-1-deployment SUCCESS
$RESTORED_SETTINGS"
}

should_upgrade_nothing_when_the_new_version_does_not_start() {
  printf 'DEPLOYING\nFAILED\n' >"$STUB_DIR/server-statuses"
  run_deploy upgrade
  assert_exit_code upgrade-no-start 1 &&
    assert_output_contains upgrade-no-start "the old server and worker keep running" &&
    assert_calls upgrade-no-start "$FIRST_DEPLOYMENT
deployment server-1-deployment DEPLOYING
deployment server-1-deployment FAILED
$RESTORED_SETTINGS"
}

should_upgrade_nothing_while_the_old_server_still_runs() {
  printf 'SUCCESS\n' >"$STUB_DIR/old-server-statuses"
  REMOVAL_DEADLINE=0 run_deploy upgrade
  assert_exit_code upgrade-old-stays 1 &&
    assert_output_contains upgrade-old-stays "the old server is still running" &&
    assert_calls upgrade-old-stays "$FIRST_DEPLOYMENT
deployment server-1-deployment SUCCESS
serviceInstanceUpdate server-1 startCommand=
startCommand server-1
deployment server-deployment-old SUCCESS
$RESTORED_SETTINGS"
}

should_wait_for_the_old_server_to_be_removed() {
  printf 'SUCCESS\nREMOVING\nREMOVED\n' >"$STUB_DIR/old-server-statuses"
  run_deploy upgrade
  assert_exit_code upgrade-old-slow 0 &&
    assert_calls upgrade-old-slow "$FIRST_DEPLOYMENT
deployment server-1-deployment SUCCESS
serviceInstanceUpdate server-1 startCommand=
startCommand server-1
deployment server-deployment-old SUCCESS
deployment server-deployment-old REMOVING
${SECOND_DEPLOYMENT#*startCommand server-1
}
deployment server-1-deployment SUCCESS
serviceInstanceDeployV2 worker-1
deployment worker-1-deployment SUCCESS
$RESTORED_SETTINGS"
}

should_not_deploy_again_when_the_start_command_is_not_put_back() {
  export STUB_IGNORE_RESTORE=1
  run_deploy upgrade
  assert_exit_code upgrade-no-restore 1 &&
    assert_output_contains upgrade-no-restore 'start command is "node dist/main" instead of ""' &&
    assert_calls upgrade-no-restore "$FIRST_DEPLOYMENT
deployment server-1-deployment SUCCESS
serviceInstanceUpdate server-1 startCommand=
startCommand server-1
$RESTORED_SETTINGS"
}

should_repair_a_start_command_left_by_an_earlier_run() {
  printf 'node dist/main' >"$STUB_DIR/start-command"
  run_deploy upgrade
  assert_exit_code upgrade-leftover 0 &&
    [ ! -s "$STUB_DIR/start-command" ]
}

should_keep_worker_stopped_and_restore_settings_when_the_upgrade_fails() {
  printf 'SUCCESS\nDEPLOYING\nFAILED\n' >"$STUB_DIR/server-statuses"
  run_deploy upgrade
  assert_exit_code upgrade-failure 1 &&
    assert_output_contains upgrade-failure "the worker stays stopped" &&
    assert_calls upgrade-failure "$FIRST_DEPLOYMENT
deployment server-1-deployment SUCCESS
$SECOND_DEPLOYMENT
deployment server-1-deployment DEPLOYING
deployment server-1-deployment FAILED
$RESTORED_SETTINGS"
}

should_restore_settings_when_the_server_deploy_request_is_rejected() {
  export STUB_DEPLOY_ERROR=server-1
  run_deploy upgrade
  assert_exit_code upgrade-deploy-rejected 1 &&
    assert_calls upgrade-deploy-rejected "$FIRST_DEPLOYMENT
$RESTORED_SETTINGS"
}

should_not_upgrade_when_the_worker_cannot_be_stopped() {
  export STUB_STOP_ERROR=worker-deployment-old
  run_deploy upgrade
  assert_exit_code upgrade-stop-refused 1 &&
    assert_output_contains upgrade-stop-refused "Not Authorized" &&
    assert_calls upgrade-stop-refused "$FIRST_DEPLOYMENT
deployment server-1-deployment SUCCESS
serviceInstanceUpdate server-1 startCommand=
startCommand server-1
deployment server-deployment-old REMOVED
serviceInstanceUpdate server-1 healthcheckTimeout=3600
deploymentStop worker-deployment-old
$RESTORED_SETTINGS"
}

should_change_nothing_when_the_running_deployments_cannot_be_read() {
  export STUB_LIST_ERROR=1
  run_deploy upgrade
  assert_exit_code upgrade-list-refused 1 &&
    assert_output_contains upgrade-list-refused "Not Authorized" &&
    assert_calls upgrade-list-refused "projectToken
project
deployments server-1"
}

should_deploy_nothing_when_the_settings_update_is_refused() {
  export STUB_UPDATE_ERROR=1
  run_deploy upgrade
  assert_exit_code upgrade-update-refused 1 &&
    assert_output_contains upgrade-update-refused "Not Authorized" &&
    ! grep -q serviceInstanceDeployV2 "$STUB_DIR/calls"
}

should_time_out_a_server_deployment_that_never_settles() {
  printf 'SUCCESS\nDEPLOYING\n' >"$STUB_DIR/server-statuses"
  SERVER_DEPLOY_DEADLINE_SECONDS=0 run_deploy upgrade
  assert_exit_code upgrade-timeout 1 &&
    assert_output_contains upgrade-timeout "server-1-deployment: TIMEOUT" &&
    assert_output_contains upgrade-timeout "health-check timeout set to 300s"
}

should_stop_the_old_server_during_an_offline_upgrade() {
  printf 'DEPLOYING\nSUCCESS\n' >"$STUB_DIR/server-statuses"
  run_deploy upgrade-offline
  assert_exit_code offline-success 0 &&
    assert_calls offline-success "$OFFLINE_DEPLOYMENT
deploymentStop server-deployment-old
deployment server-1-deployment DEPLOYING
deployment server-1-deployment SUCCESS
serviceInstanceDeployV2 worker-1
deployment worker-1-deployment SUCCESS
serviceInstanceUpdate server-1 healthcheckTimeout=300"
}

should_fail_the_offline_upgrade_when_the_old_server_cannot_be_stopped() {
  export STUB_STOP_ERROR=server-deployment-old
  run_deploy upgrade-offline
  assert_exit_code offline-stop-refused 1 &&
    assert_output_contains offline-stop-refused "Not Authorized" &&
    assert_calls offline-stop-refused "$OFFLINE_DEPLOYMENT
deploymentStop server-deployment-old
serviceInstanceUpdate server-1 healthcheckTimeout=300"
}

should_keep_the_old_server_when_the_offline_deploy_is_rejected() {
  export STUB_DEPLOY_ERROR=server-1
  run_deploy upgrade-offline
  assert_exit_code offline-rejected 1 &&
    assert_calls offline-rejected "$OFFLINE_DEPLOYMENT
serviceInstanceUpdate server-1 healthcheckTimeout=300"
}

should_deploy_server_then_worker_without_touching_settings_on_routine() {
  run_deploy routine
  assert_exit_code routine 0 &&
    assert_calls routine "projectToken
project
serviceInstanceDeployV2 server-1
deployment server-1-deployment SUCCESS
serviceInstanceDeployV2 worker-1
deployment worker-1-deployment SUCCESS"
}

should_not_deploy_the_worker_when_routine_server_deploy_fails() {
  printf 'CRASHED\n' >"$STUB_DIR/server-statuses"
  run_deploy routine
  assert_exit_code routine-failure 1 &&
    assert_calls routine-failure "projectToken
project
serviceInstanceDeployV2 server-1
deployment server-1-deployment CRASHED"
}

should_fail_when_a_service_is_missing() {
  export STUB_WORKER_NAME="Something Else"
  run_deploy routine
  assert_exit_code missing-service 1 &&
    assert_output_contains missing-service 'service "Twenty Worker" not found'
}

should_reject_an_unknown_mode() {
  run_deploy rollback
  assert_exit_code unknown-mode 1 &&
    assert_output_contains unknown-mode "usage:" &&
    assert_calls unknown-mode ""
}

should_require_a_token() {
  TEST_TOKEN="" run_deploy routine
  assert_exit_code missing-token 1 &&
    assert_output_contains missing-token "RAILWAY_TOKEN is not set" &&
    assert_calls missing-token ""
}

it "upgrade: replaces the old server, then upgrades the database" should_replace_the_old_server_before_upgrading_the_database
it "upgrade: new version that does not start upgrades nothing" should_upgrade_nothing_when_the_new_version_does_not_start
it "upgrade: old server that stays upgrades nothing" should_upgrade_nothing_while_the_old_server_still_runs
it "upgrade: waits for the old server to be removed" should_wait_for_the_old_server_to_be_removed
it "upgrade: start command that is not put back stops the deploy" should_not_deploy_again_when_the_start_command_is_not_put_back
it "upgrade: start command left by an earlier run is repaired" should_repair_a_start_command_left_by_an_earlier_run
it "upgrade: failed upgrade keeps worker stopped" should_keep_worker_stopped_and_restore_settings_when_the_upgrade_fails
it "upgrade: rejected deploy request still restores the settings" should_restore_settings_when_the_server_deploy_request_is_rejected
it "upgrade: worker that cannot be stopped upgrades nothing" should_not_upgrade_when_the_worker_cannot_be_stopped
it "upgrade: unreadable running deployments change nothing" should_change_nothing_when_the_running_deployments_cannot_be_read
it "upgrade: refused settings update deploys nothing" should_deploy_nothing_when_the_settings_update_is_refused
it "upgrade: unsettled server deployment times out" should_time_out_a_server_deployment_that_never_settles
it "upgrade-offline: stops the old server and worker" should_stop_the_old_server_during_an_offline_upgrade
it "upgrade-offline: old server that cannot be stopped fails the deploy" should_fail_the_offline_upgrade_when_the_old_server_cannot_be_stopped
it "upgrade-offline: rejected deploy request keeps the old server" should_keep_the_old_server_when_the_offline_deploy_is_rejected
it "routine: deploys server then worker" should_deploy_server_then_worker_without_touching_settings_on_routine
it "routine: failed server skips worker" should_not_deploy_the_worker_when_routine_server_deploy_fails
it "fails on a missing service" should_fail_when_a_service_is_missing
it "rejects an unknown mode" should_reject_an_unknown_mode
it "requires a token" should_require_a_token

if [ "$FAILURES" -gt 0 ]; then
  printf '%s test(s) failed\n' "$FAILURES"
  exit 1
fi
printf 'all tests passed\n'
