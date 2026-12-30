# Upstream sync runbook (fork ← twentyhq/twenty)

This fork (`origin` = `git@github.com:machinagod/twenty.git`) tracks upstream
`twentyhq/twenty` (`upstream`) plus a small set of custom commits. We re-sync
**regularly**. This is the procedure — keep it current each time.

## Mental model

The fork is **the latest stable upstream release tag + N custom commits**, nothing
more. We track **release tags** (`twenty/vX.Y.Z`), NOT `main` — releases are
tested with predictable migrations; `main` is bleeding-edge. We never merge
upstream into a long-lived fork branch (that accumulates noise and hides the
custom surface). Instead we **replay our custom commits on top of a fresh release
tag** each sync, so `git log <tag>..main` shows exactly — and only — what we add.

Find the latest stable (non-prerelease) tag:
`gh api repos/twentyhq/twenty/releases/latest --jq .tag_name`.

## The custom surface (what makes this fork the fork)

As of the 2026-12-29 sync (release tag **`twenty/v2.76.0`** @ `eebb06888`), replayed from
the v2.74.0 line that prod runs (2.74.1). The first deploy of this sync crosses
v2.75-v2.76:

| Theme | Commits | Notes |
|-------|---------|-------|
| **record-scoping** | spike (filter builder) + feat (ORM-chokepoint enforcement) + settings UI + integration tests | The conflict risk. Since v2.4x upstream runs its own SQL builders instead of TypeORM's, and every read/write passes through `WorkspaceRepository.applyRowLevelPermissionPredicateForAlias()` (`twenty-orm/repository/workspace-repository.ts`, AGPL). Our hook is one call there (`applyRecordScopingForAlias`, right after the `markRowLevelPermissionApplied` guard). Since v2.46 upstream's own permission engine is Enterprise-licensed and the internal context carries `permissionsPrincipals` instead of role maps, so `workspace-orm.manager.ts` loads three AGPL cache keys itself (`recordScopingRulesByRoleId`, `roleIdsByTarget`, `rolesAccess`) into one `recordScoping` field (`RecordScopingWorkspaceContext`) → `ORMWorkspaceContext` → `WorkspaceDataSourceService.buildInternalContext` → `WorkspaceInternalContext`. Never import from `src/engine/permissions/` Enterprise files in our code (`types/sql-condition.type.ts` has no license header and is fine). Rules live in `core.recordScopingRule` (`metadata-modules/record-scoping-rule/`, registered in `metadata-engine.module.ts`, its cache module in `twenty-orm.module.ts`, the entity in `all-workspace-cache-entity-by-name.constant.ts` and the key in `workspace-cache-key.type.ts`). Front: our `record-scoping/` section replaces the Enterprise one in `SettingsRolePermissionsObjectLevelObjectForm.tsx`; on a sync, re-apply that swap if upstream edits the form. That leaves upstream's Enterprise `record-level-permissions/` UI unreferenced; it stays untouched (clean-room) and `knip.json` ignores that folder so the unused-files rule doesn't fail. The fork sits on its own patch version **2.45.1** (`TWENTY_CURRENT_VERSION`), which holds the `add-record-scoping-rule` instance command and the `copy-record-scoping-rules-from-env` workspace command; the 2.45.0 `import-record-scoping-rules-from-env` command is a kept no-op (see "Fork upgrade commands" below). The same hook applies a built-in mailbox-visibility rule to the messaging objects (`build-message-visibility-condition.util.ts`); outside the chokepoint it is wired into `TimelineMessagingService` / `GetMessagesService` (timeline threads), and the `CommonRecordVisibilityService` handlers that replaced the message post-query hooks in v2.5x (#28679): the admin bypass sits in `ApplyMessagesVisibilityRestrictionsService`, and thread-subject masking is our `messageThread` handler (`query-hooks/message-thread/`). Timeline list, count and thread search take a `restrictedUserWorkspaceId` (undefined for admins). On a sync, re-check those files and any new message read path that bypasses permission checks. See `packages/twenty-server/docs/RECORD_SCOPING.md`. |
| **staff telemetry** | PostHog for signed-in employees (masked replay, errors, failed requests) | Fork-owned `twenty-front/src/modules/staff-telemetry/`, `frontend/utils/get-staff-telemetry-front-env.util.ts` and `docs/STAFF_TELEMETRY.md`, plus the `posthog-js` dependency. Hook points in upstream files, one or two lines each: `index.tsx`, `ApolloFactory.ts` (link before `retryLink`), `WorkspaceAppProviders.tsx` (effect), `handleAppError.ts`, `CommandMenuItemErrorBoundary.tsx`, `render-frontend-html.util.ts` (`window._env_`). On a sync, check that any new public or signed-out route is in `StaffTelemetryExcludedPaths`. |
| **server telemetry** | Request and job traces, warnings and exceptions to PostHog, off without `SERVER_POSTHOG_KEY` | Fork-owned `core-modules/server-telemetry/`, `src/instrument-server-telemetry.ts` and `docs/SERVER_TELEMETRY.md`, plus `posthog-node` and OpenTelemetry's trace packages. Hook points in upstream files: `main.ts` (first import, `traceRequest`, flush on shutdown), `queue-worker.ts` (first import), `logger.service.ts`, `exception-handler.service.ts`, `bullmq.driver.ts` (`traceJob`). |
| **mailbox sync status** | REST endpoint for the Proposal Builder's mailbox alert | Fork-owned `metadata-modules/message-channel/{controllers,services,types}/mailbox-sync-status.*` and its integration spec. `GET /apps/mailbox-sync-statuses` lists every polled mailbox's sync status and failed sign-in, never its messages or credentials; only an app token without a user, whose role holds `READ_PRIVATE_CHANNELS`, may call it. Hook point: `message-channel-metadata.module.ts`. Drop if upstream gives apps the same (it already lists calendars: `calendarChannels`). |
| **API key last used** | "Last used" column in Settings > Developers | `core.apiKey.lastUsedAt` (2.76.1 instance command). Fork-owned `api-key/{api-key-last-used.module,services/api-key-last-used.service}.ts`; hook is one call in `JwtAuthStrategy.validateApiKey`. Written at most every 5 minutes per key and process, never awaited, and not in the `apiKeyMap` cache. |
| **iOS app links** | `/.well-known/apple-app-site-association` from `APPLE_APP_SITE_ASSOCIATION`, 404 without it | Lets an iOS app open links to the CRM. Hook points in upstream files: one route in `well-known.controller.ts`, one variable in `config-variables.ts` and a line in the endpoint permission snapshot; the controller spec is ours. Drop if upstream serves the file. |
| **deploy/telemetry** | Railway deploy config + telemetry-off (via env, not code default) | Disables telemetry through environment, keeps Railway config. |
| **deploy/fail-closed upgrade** | fix (entrypoint) | `packages/twenty-docker/twenty/entrypoint.sh`: a failed boot `upgrade` exits non-zero (override `UPGRADE_CONTINUE_ON_ERROR=true`), and init/upgrade run with `UPGRADE_PG_DATABASE_TIMEOUT_MS` (default 600000) instead of the 10s runtime timeout. Fixes the v2.20.0 prod incident. Upstream closed our PR #23013 unmerged, so we carry it. |
| **trash cleanup** | fix (server) | `trash-cleanup.service.ts`: a failing object no longer stops the nightly cleanup of the objects after it; the job still ends as failed and names the object. `PG_DATABASE_PRIMARY_TIMEOUT_MS` on the worker sets how long each lookup may take (default 10s). Drop if upstream ships the same. |
| **object permission save** | fix (server) | `object-permission.service.ts`: saving a role resends every override, and an unchanged one no longer loses its create flag (chat objects have create without update, so members could no longer attach a chat to a record). Drop if upstream ships the same. |
| **CI / image build** | GHCR production-image workflow + APP_VERSION semver fix + `railway-deploy.sh` | Builds `ghcr.io/machinagod/twenty:main`; bakes a valid semver `APP_VERSION`. The `deploy` job runs `.github/scripts/railway-deploy.sh` in `routine` or `upgrade` mode through the Railway public API (needs `RAILWAY_TOKEN`); tested by `CI Railway deploy script`. |
| **record-scoping CI** | `ci-record-scoping.yaml` | Dedicated gate — runs the record-scoping unit + integration tests (Postgres 18/Redis/ClickHouse services) on PRs touching `twenty-orm` and on push to `main`. Catches a silent ORM-chokepoint regression. |

### Fork upgrade commands

Never add a command to a version prod has already upgraded through. Within a
version the sequence is fast instance, then slow instance, then workspace
commands, and the cursor is a single position, so a new instance command in an
applied version sorts behind it and is silently skipped, while a new workspace
command after it still runs. That is how the 2026-10-10 deploy took prod down: the
2.45.0 `add-record-scoping-rule` table command never ran, the import that followed
it failed on the missing table, and the fail-closed entrypoint refused to boot.

Put fork commands in a fork patch version instead (`npx tsx
packages/twenty-server/scripts/bump-version.ts 2.45.1`; the folder stays `2-45`).
A whole version always runs after the previous one, and upstream's next minor
(2.46.0) still sorts after it. Once a command name has been attempted in prod,
keep it registered (as a no-op if superseded): the cursor is resolved by name and
an unknown name aborts the upgrade. So at the next sync keep `2.45.1` and `2.45.2`
in `TWENTY_PREVIOUS_VERSIONS` and their commands registered when replaying onto
upstream's tag, since prod's cursor will point at them.

**2.45.2** holds `add-retry-workflow-run-command-menu-item`. Upstream added the
workflow run Retry command (#21458) to the standard definition with no backfill, so
workspaces older than it never got the item. If upstream ships its own backfill, drop
nothing: the command skips a workspace that already has the item.

**2.74.1** holds `restore-member-chat-create-access`. The 2.72.0 switch to chat access
rules left Member able to create in the chat objects, and nothing else there. On
2026-12-22 the role's object permissions were removed and put back by hand, which lost
that access, so members could not attach a chat to a record. The command touches only
Member's chat object permissions that grant nothing. Keep `2.74.1` in
`TWENTY_PREVIOUS_VERSIONS` at the next sync, like the two above.

**2.76.1** holds `add-last-used-at-to-api-key`, the column behind "Last used" in the
API key list. Keep `2.76.1` in `TWENTY_PREVIOUS_VERSIONS` at the next sync too.

**Dropped commits get pruned, not carried.** The i18n message-compiler fix was a
custom commit until upstream shipped the same fix; at the 2026-06-24 sync it
cherry-picked to an empty diff and we `--skip`ped it. At the 2026-07-15 (v2.20.0)
sync the **content-visibility perf experiments** (fork PRs #6/#7, reverted by #8 as
"measured inert") were dropped entirely — an add+revert pair nets to nothing and is
pure conflict risk across a major upstream refactor. Only the 1-line `EventRow` CSS
fix that survived the revert was salvaged and carried as its own commit. When
upstream supersedes one of ours, drop it and delete its row here.

At the 2026-10-09 (v2.45.0) sync three more were dropped because upstream shipped
them: the **front-component decrypt** fix (upstream #23494, `getPublicEnvVariables`),
the **EventRow** `height: 'auto'` fix, and the **local logic-function IPC flush**
fix + its regression test (our upstream PR #22920, merged).

At the 2026-11-13 (v2.57.1) sync the 18 record-scoping and mailbox-visibility
commits were **ported as three consolidated commits** (server, regenerated clients,
Settings UI) instead of replayed one by one: v2.46-v2.57 rewrote the permission
layer every one of them touched, so a per-commit replay would have re-resolved the
same hook 18 times with no compilable state in between. The net diff
`twenty/v2.45.0..<last record-scoping commit>` was applied 3-way and then adapted.
The two AI structured-output fixes moved from the deleted
`agent-async-executor.service.ts` to `AgentRunTurnService.completeTurn`
(upstream #28076, one turn engine).

At the 2026-11-28 (v2.65.0) sync the 32 v2.57.1 commits were replayed onto the
tag (rebuilt from `twenty/v2.57.1..origin/chore/sync-twenty-v2.57.1`). Upstream
changes that touched the custom surface:
- **Several roles per user.** `userWorkspaceRoleMap` became `Record<string,
  string[]>`. Record scoping combines roles per operation through the AGPL
  `rolesPermissions` cache (see `RECORD_SCOPING.md`, "Users with several roles");
  mailbox admins are users with any admin role. `SqlCondition` became
  `SQLCondition`.
- **Upstream channel visibility** (`permissions/channel-visibility/`, v2.6x):
  every member reads messages through an individual role whose row-level rules
  follow each mailbox's visibility, and the 2.64 upgrade revokes role-wide access
  to the channel objects. The fork's admin bypass in the `message` masking
  handler became unreachable and was dropped (upstream's file is back as-is);
  admins now see another member's private content masked like upstream. The
  fork's row rule still hides other members' private mailboxes from non-admins,
  so the cases of upstream's `channel-visibility-rules`, `google/messaging/channel-visibility`
  and `timeline-channel-visibility` integration specs that expected a member to list
  masked rows are changed on the fork: the member lists nothing, and an admin or an
  API key gets the masked row. Re-apply them on a sync. Integration tests that insert mailboxes directly must call
  `syncChannelVisibilityRules()` (rules and record access groups are precomputed).
- **Settings > Roles** was rebuilt around object overrides: the object-level
  form is gone, upstream's Enterprise rule page lives in `rule-page/`, and the
  record-scoping section is mounted at the bottom of
  `SettingsRolePermissionsObjectOverridePanel` in place of its "New rule" button.
  The v2.57 `knip.json` ignore of `record-level-permissions/` was dropped (the
  folder no longer exists).
- Timeline threads gained a channel filter (`messageChannelIds`); the mailbox
  restriction is applied next to it. The migration runner gained enum-option
  changes, run after the fork's `statement_timeout`. The AI structured-output
  retry keeps upstream's stop handling (a stopped run spends no retry).
- **Sentry profiler** is now loaded only when Sentry is enabled and never on Bun
  (fork commit); see "Running on Bun" below.

At the 2026-12-21 (v2.74.0) sync the v2.65.0 branch was replayed onto the tag
(`twenty/v2.65.0..origin/chore/sync-twenty-v2.65.0`, 36 commits): the
non-record-scoping commits one by one, the five record-scoping commits as one
consolidated port (the net diff for their files, applied 3-way), then one
adaptation commit. Upstream changes that touched the custom surface:
- **Messaging visibility moved into the permission layer.** v2.7x removed the
  `CommonRecordVisibility` query hooks (`message`, `attachment`) and reads the
  timeline (threads, messages, participants, search) through permission-checked
  repositories. The fork's rule now reaches the timeline through the ORM
  chokepoint, so its explicit timeline SQL (`restrictedUserWorkspaceId` in
  `TimelineMessagingService` / `GetMessagesService`), the `messageThread`
  subject-masking handler and `MessageMailboxAdminService` were dropped and
  upstream's files are back as-is. An admin's timeline now masks another
  member's `METADATA` mailbox subject like the messages list does; the mailbox
  integration spec expects that. Upstream also added roles that bypass channel
  visibility (Settings) and a `NONE` channel visibility (2.72).
- **Settings > Roles** object override panel was rebuilt again: the
  record-scoping section is mounted under the panel's sections, in place of
  upstream's Enterprise "New rule" footer.
- **Entrypoint**: upstream's boot upgrade gained `--disable-database-pause`; the
  fork's fail-closed handling wraps it.
- **AI**: the structured-output constants moved to
  `ai-agent-execution/constants/`; a persona carries `application`.
- **S3 driver**: copies go through `copyObjectWithContentSha256`; the
  ConditionalRequestConflict retry uses it too.
- **Workspace migrations**: a `create` action carries `flatEntities`.
- The `claude.yml` removal commit was skipped (the tag has no such workflow).
- `twenty-client-sdk`'s generated metadata client was regenerated against a v2.74
  server on 2026-12-25 and holds the record-scoping operations, like the front
  client. `server-validation` prints the exact diff when it is out of date.
- The endpoint permission snapshot lists the fork's endpoints
  (`RecordScopingRuleResolver`, `MailboxSyncStatusController`): keep them on a sync.

At the 2026-12-29 (v2.76.0) sync the 70 v2.74.0 commits were replayed one by one,
then one adaptation commit. Upstream changes that touched the custom surface:
- **One index for role assignments.** v2.75 replaced `userWorkspaceRoleMap` with
  `roleIdsByTarget.userWorkspaceId` and dropped `roleIdsWithAllRecordsAccess`.
  Record scoping and mailbox visibility read `roleIdsByTarget` and
  `rolesAccess[roleId].canUpdateAllSettings`; a role missing from `rolesAccess` is
  not an admin, so the restriction stays on.
- **AI**: `completeTurn` also serves the new `assistant` persona, which upstream
  leaves out of the second structured-output request; the fork's reply parsing and
  retry sit inside that condition. The `ai-agent-execution/constants/` files are now
  named `.constant.ts`.
- **Settings > Roles** addresses objects and rules by `universalIdentifier`.
- **Bundled `twenty-ui` version**: upstream's spec reads it from the second-last
  entry of `TWENTY_PREVIOUS_VERSIONS`; ours skips the fork's patch versions, which
  npm doesn't have.
- **Security overrides**: upstream ships the `es-toolkit` and `e2b` fixes, so only
  the Alpine floors in the server image are left of that commit.

**History note (2026-07-15):** the 2026-06-24 v2.14.0 sync was landed as a **merge**
(`merge: roll fork main back to stable release twenty/v2.14.0`), not the clean
rebase-replay this runbook prescribes — so `twenty/v2.14.0..origin/main` was polluted
with ~12,900 old-lineage commits and the custom surface was hidden. The v2.20.0 sync
restored the clean model: the real custom surface (16 commits) was recovered from the
merge's first parent (`chore/sync-v2.14.0` tip), replayed onto a fresh `twenty/v2.20.0`,
and the fork branch was **reset** to that clean line (recovery tag `pre-2.20-sync-recovery`).
Keep future syncs rebase-only; never merge a release tag into `main`.

## Procedure

```bash
# 0. Clean tree. Fetch upstream tags + origin.
git fetch upstream --tags && git fetch origin

# 1. Resolve the latest stable release tag, and PREV_TAG = the tag current main
#    was built on (from this doc's "as of" line).
TAG=$(gh api repos/twentyhq/twenty/releases/latest --jq .tag_name)   # e.g. twenty/v2.14.0
echo "$TAG"

# 2. Record the current custom surface BEFORE rebasing (SHAs change after).
git log --oneline <PREV_TAG>..origin/main   # <- the commits to replay

# 3. Branch off the new tag and replay our customs onto it (rebase the existing
#    custom range). Resolve conflicts (record-scoping can drift — verify its ORM
#    hook points still exist). Drop any commit upstream has since shipped, and
#    `git rm` upstream's claude.yml if the new tag reintroduces it.
git switch -c chore/sync-$TAG "$TAG"
git rebase --onto "$TAG" <PREV_TAG> <custom-tip>

# 4. Verify the surface is exactly our custom commits, nothing else.
git log --oneline "$TAG"..HEAD

# 5. Green it on the branch (deps drift hard — yarn.lock is usually rewritten).
corepack yarn install
npx nx typecheck twenty-server && npx nx typecheck twenty-front
npx nx test twenty-server      # at least the record-scoping suites
npx nx build twenty-server && npx nx build twenty-front

#    CRITICAL: run the record-scoping integration test. It's the only thing that
#    proves the ORM chokepoint still APPLIES scoping after the rebase (unit tests
#    only cover the pure logic against a mock). Needs Postgres + Redis + ClickHouse
#    up and a seeded `test` DB — see "Record-scoping integration test" below.
#    test/integration/graphql/suites/record-scoping.integration-spec.ts

# 6. Push. NO prod touch yet — review before any deploy/migration.
git push -u origin chore/sync-$TAG
```

## Record-scoping integration test

`record-scoping.integration-spec.ts` proves the clean-room scoping feature is
wired into the workspace ORM (filters SELECTs/UPDATEs for a scoped role; admin
still sees all). It's the regression net that catches an upstream refactor
silently dropping the `applyRecordScoping()` call. It creates its rules through
the metadata API on a custom role (inert for every other suite), covers both
value sources, static-value (company / employees) and member-relative
(opportunity / `ownerId = me`), and checks the Roles permission, validation and
that deleting a rule lifts the scope without a restart.

### Prod config

Record scoping is **live in prod**. Since 2026-10 the rules are edited in
Settings > Roles and stored in `core.recordScopingRule`; the 2.45 upgrade
imported the old `RECORD_SCOPING_RULES` value (the `Member` role on
`opportunity`, `ownerId = me`). The env var is no longer read; remove it from
the Twenty service once the import is confirmed. The test's member-relative case
mirrors that rule, so a wiring regression is caught before deploy.

Worker jobs run in a system context (`shouldBypassPermissionChecks = true`), so
scoping never applies there. (If a worker path ever starts running user-context
queries, revisit.)

Local run (services + seeded `test` DB required — mirrors CI's `with-db-reset`):

```bash
# Services (CI uses postgres:18 / redis / clickhouse:25.8.8). Postgres must be
# >= 15 (2.34 upgrade uses NULLS NOT DISTINCT). If the local server is older, run
# 18 on a side port and point .env.test at it for the run (it is loaded with
# override: true, so an env var can't redirect it). Don't commit that edit.
docker run -d --name twenty-test-pg18 -e POSTGRES_PASSWORD=postgres -p 5433:5432 postgres:18
docker exec twenty-test-pg18 psql -U postgres -c 'create database test'
# Redis is required; ClickHouse is optional (ECONNREFUSED :8123 is audit noise).
docker run -d --name twenty-test-redis -p 6379:6379 redis
docker run -d --name twenty-test-clickhouse -e CLICKHOUSE_PASSWORD=clickhousePassword \
  -p 8123:8123 -p 9000:9000 clickhouse/clickhouse-server:25.8.8

# The app connects as PG role `postgres`; it must be superuser locally:
#   ALTER ROLE postgres WITH SUPERUSER CREATEDB CREATEROLE;
# Create + seed the test DB (also a good full-migration smoke test):
cd packages/twenty-server
NODE_ENV=test NODE_OPTIONS="--import tsx/esm" npx nx database:reset

# Run just this spec. NOTE: `nx jest` drops --config; call jest via yarn instead.
# (ClickHouse 'twenty' DB-missing errors in the log are unrelated audit noise.)
# Needs a bigger heap than the default or jest OOMs before any test runs.
NODE_ENV=test NODE_OPTIONS="--max-old-space-size=8192" corepack yarn jest \
  --config ./jest-integration.config.ts \
  test/integration/graphql/suites/record-scoping.integration-spec.ts
```

Gotcha: must run under the Node in `.nvmrc` (26 since v2.5x). `nx jest --config …` silently
ignores `--config` — invoke the jest binary through `yarn`, not the nx target.

## Fork CI / workflows (upstream automation that can't run here)

Upstream ships GitHub Actions that dispatch to `twentyhq/ci-privileged` and mint a
`twentyhq`-scoped app token (`TWENTY_WORKFLOW_DISPATCHER_*`). On this fork those
secrets don't exist, so the workflows fail (red checks) and can never work. They
are **disabled at the Actions level** (`gh workflow disable …`) rather than in
code — a disabled workflow is keyed by path, so the disable survives upstream
syncs without a per-sync code edit.

Disabled on the fork (2026-06-24) — all target twentyhq infra/secrets the fork
lacks: **Preview Environment Dispatch, PR Review Dispatch, CD deploy main, CD
deploy tag, App Prod-Parity E2E Dispatch, Visual Regression Dispatch, Website
Preview Dispatch, Post CI Comments, Auto-Draft External PRs, all six Crowdin
translation syncs, Release: create, AI Catalog Sync, Blocked Contributors Check.**
After each sync, re-check `gh workflow list` and disable any newly-(re)enabled
upstream-only workflow that shows red.

On 2026-12-24 the rest of the upstream CI was disabled too: only what validates
our changes and promotes them to production stays on. Enabled:

- **Build Railway image**: the deploy.
- **CI Server, CI Front, CI Shared, CI UI**: validation of pull requests. There is
  no run on push to `main` for these (**CI Main** is disabled).
- **CI Record Scoping** and **CI Railway deploy script**: the fork's own gates.
- The reusable workflows these call, which never start on their own.

Everything else is disabled. After each sync, re-check `gh workflow list` and
disable any newly added upstream workflow that has its own trigger.

Upstream runs some jobs on paid larger machines (`ubuntu-latest-8-cores` and the
like) that this account doesn't have. Such a job never starts: it waits 24 hours,
is cancelled, and fails the run. In **CI Front** the two that did
(`front-sb-build`, `front-build`) run on `ubuntu-latest`. After each sync, check
the enabled workflows for `-cores` and change any that came back.

**CI Server** installs only the marketplace apps (`packages/twenty-apps/public`)
that a pull request changes. Upstream installs all of them on every server
change; we have none installed, and those 21 jobs were the last to finish. The
app we do run, the Proposal Builder, has its own CI. Keep `changed-only: true`
and the job's `has_apps` condition on a sync.

### PR previews — none for now (deliberate)

There is **no PR-preview environment** on the fork, by decision (2026-06-24).

Railway's native PR Environments need a **GitHub-repo-connected service** to watch
for PRs. Every service in `twenty-crm` is image/plugin-based (`Twenty` and `Twenty
Worker` deploy `ghcr.io/machinagod/twenty:main`; Postgres/Redis are plugins) with
`source.repo = null`, so native PR envs have nothing to watch and won't trigger.

If a preview is ever wanted, the two real options are:
- **Per-PR image preview** — a workflow that builds `ghcr.io/machinagod/twenty:pr-<N>`
  on PR, deploys it to a reusable Railway `preview` env, runs migrations, comments
  the URL. Previews real PR code; moderate build + ongoing cost.
- **Connect the service to the repo** — point the Railway `Twenty` service at the
  GitHub repo (Railway builds the Dockerfile) so native PR envs work. Enables
  native previews but changes the prod deploy model away from the GHCR image.

For the upstream-sync PR specifically, the preview need is covered by the gated
deploy + re-profile, not a preview env.

## Deploy (separate, gated step — never bundled with the rebase)

Merging to `main` does **not** deploy — it only updates the branch. The prod
deploy is a **separate, manual** step (the gate): the `Build Railway image`
workflow (`build-railway-image.yaml`) runs on `workflow_dispatch` only. One
dispatch builds the `twenty` image, pushes `ghcr.io/machinagod/twenty:{main,<sha>}`,
then runs `.github/scripts/railway-deploy.sh` with the `mode` input. It needs repo
secret `RAILWAY_TOKEN` (a Railway *project token* scoped to twenty-crm/production);
without it the build still runs and the deploy is skipped with a warning.

- **`routine`** (default): a fresh deployment of the server, then the worker. The
  old server keeps serving until the new one is healthy, so no request is dropped.
- **`upgrade`** (every upstream sync): two server deployments, so that a server
  always answers and old code never runs against a half-migrated database.
  1. The new version starts **without** its boot upgrade (start command
     `node dist/main`, which replaces the image's entrypoint) and takes over from
     the old server on the database as it is. If it does not start, nothing was
     upgraded and the old server and worker keep running.
  2. The start command is put back, the old server is given time to finish, the
     worker is stopped and the health-check timeout goes up to 3600s. The new
     version is deployed again, this time with its boot upgrade (up to 70 min),
     while the first copy keeps serving. Then the worker is deployed.

  Both settings are **always** put back. If the second deployment fails, the worker
  stays stopped, the first copy keeps serving and the run fails.

  This relies on upstream's own rule for its cloud: a new version must run on a
  database that is not upgraded yet (`@WasIntroducedInUpgrade` and friends, see
  `packages/twenty-server/docs/UPGRADE_COMMANDS.md`). So **annotate the fork's own
  new columns too**, and sync often: the rule covers a few versions, not dozens.
  `CI upgrade overlap` rehearses both steps from the image prod runs to the branch,
  with requests running throughout. It runs on every `chore/sync-*` branch, and must
  pass before that sync is deployed in this mode. v2.74 to v2.76 passes, v2.45 to
  v2.76 does not. It uses the small demo data, so it cannot show how long a heavy
  migration locks a table: a request that needs that table waits, and may time out.
- **`upgrade-offline`** (a sync that `CI upgrade overlap` fails for): one server
  deployment with the boot upgrade, with the old server and the worker stopped, so
  **the CRM is down** until it is done. Pick a quiet time. If the deployment fails,
  the server and the worker stay stopped and the run fails.

`routine` and `upgrade` only avoid downtime with these settings on the `Twenty`
service:

- **No volume.** Railway never runs two deployments of a service that has one: it
  stops the old server before the new one boots, even with a health check. Files
  belong in the S3 bucket (`STORAGE_TYPE=S_3`), so the server needs no volume.
- **Overlap 15s**, for the edge to move to the new server.
- **Draining 75s**, longer than `HTTP_SERVER_DRAIN_TIMEOUT_MS` (60s in
  `drain-http-server.util.ts`), so open requests finish before the old server is
  killed.
- **Image auto-updates off** on both services. This workflow already deploys the
  new image; an auto-update deploys it a second time, and outside the upgrade modes.

The script drives Railway's public GraphQL API rather than the CLI on purpose:
`railway redeploy` reuses the previous deployment's settings snapshot (a changed
health-check timeout would be ignored), `railway environment edit` silently
ignores `deploy.*` settings, and `railway scale <region>=0` with one region
**moved** the worker to another region instead of stopping it. The script is
tested against a stub API (`.github/scripts/railway-deploy.test.sh`, run by
`CI Railway deploy script`).

An upgrade deploy runs **every upstream migration since the last sync** against
the live prod DB. Treat it as a maintenance operation:

1. **DB backup + restore-test first.** `pg_dump -Fc --no-owner --no-privileges` of
   the prod DB via `DATABASE_PUBLIC_URL` (from `railway variables -s Postgres --json`).
   Local `pg_dump` must be >= the server's major version (prod is PG 16); the
   `postgres:18` test container's `pg_dump` works. Note the current prod image tag
   (GHCR `:<sha>` of the running digest) as the rollback target.
2. **Rehearse the upgrade on a restored copy** the day before: restore into a local
   PG 18 DB, then run `node <server>/dist/command/command upgrade` from a directory
   holding its own `.env` (pointing at the copy, throwaway `APP_SECRET`) and a `dist`
   symlink to the server build (entity globs resolve relative to the cwd), then
   `upgrade:status --failed-only`. This finds failing steps and the heavy ones, but
   **its timings don't transfer**: prod disk is far slower. v2.20.0 → v2.45.0 took
   531s locally; on prod the `timelineActivity.searchVector` rebuild alone took 2000s
   (31s locally).
3. Maintenance window: budget at least an hour for a sync with big DDL.
4. Reset `main` to the sync branch tip (see the history note: not a GitHub merge
   button).
5. **Dispatch `Build Railway image`** (Actions tab → Run workflow, ref `main`,
   **mode `upgrade`**, or `upgrade-offline` if the rehearsal fails). Watch the run and the server logs (`railway logs -s Twenty`)
   for `Successfully migrated DB!`.
6. Verify: `railway ssh -s Twenty -- sh -c 'cd /app/packages/twenty-server && yarn command:prod upgrade:status --failed-only'`
   must show 0 failed; `/healthz` 200; the server logs
   `Record scoping enabled: N rule(s) loaded` on first request; the worker processes
   jobs.
7. Smoke-test record-scoping as a scoped user (it gates every workspace query) and
   re-profile the front-end perf scenarios.

### When an upgrade deploy fails

The entrypoint fails closed: a failed upgrade exits instead of serving on a
half-migrated DB, and the upgrade resumes where it stopped on the next attempt
(batched backfills commit per batch). Before retrying:

- **Look for orphaned upgrade queries.** The node-postgres query timeout is
  client-side: when an upgrade attempt dies or times out, its statement keeps
  running in Postgres, holding locks that make every retry wait and then fail
  (`lock timeout`, or a 5000-row batch stuck for the whole timeout). Check
  `pg_stat_activity` for long-running `ALTER TABLE` / `WITH rows_to_update`
  statements from a dead container and `pg_terminate_backend()` them — their work
  rolls back anyway.
- If a single statement legitimately needs longer than the migration timeout
  (`UPGRADE_PG_DATABASE_TIMEOUT_MS`, default 1h), raise it on the `Twenty` service;
  the variable change itself triggers a fresh deployment. Keep the health-check
  timeout at least as long (the `upgrade` mode sets 3600s).
- Then re-dispatch with mode `upgrade`.

## Watch-items

- **record-scoping is load-bearing** — it filters every workspace ORM query. A
  silent break = data leak or empty lists. It must compile *and* its tests pass
  before deploy; smoke-test after.
- **Cherry-pick "applied clean" ≠ "compiles."** Context matching only means the
  surrounding lines matched. Always typecheck — upstream may have renamed symbols
  the hook lines reference. *Example (v2.20.0 sync):* the front-component fix
  cherry-picked without conflict, but typecheck caught that upstream had renamed
  `SecretEncryptionService.decryptVersioned` → `decryptVersionedOrThrow`. The
  ORM-chokepoint patches applied *and* compiled only because those files had zero
  upstream drift — don't assume that holds next sync; typecheck is the gate.
- **Never merge a release tag into `main`; rebase-replay only.** The 2026-06-24
  sync merged `twenty/v2.14.0` in, which buried the custom surface under ~12,900
  old-lineage commits and broke `git log <tag>..main`. Recovering the real surface
  meant reading the merge's first parent. Always `git switch -c chore/sync-$TAG $TAG`
  then replay — the fork branch should be `$TAG` + N custom commits, first-parent-linear.
- **Upstream can rewrite the hook site outright.** v2.45.0 deleted every file the
  record-scoping hook lived in (TypeORM query builders, entity manager, datasource
  module) and moved row access into `WorkspaceRepository`. When the hook files show
  as `DU` (deleted upstream), don't resurrect them: take upstream's version, find
  where upstream applies its own row-level predicates, and hook in next to it.
- **The integration test is proven to catch a missing hook.** At v2.45.0, removing
  the `applyRecordScopingForAlias` call made 3 of its 6 cases fail (the scoped
  ones); the admin/in-scope cases keep passing, as they should.
- **Prod Postgres must be >= 15** from v2.34 on (`NULLS NOT DISTINCT`). Check the
  Railway Postgres version before deploying a sync that crosses 2.34.
- **Stale `tsgo` build info can crash typecheck** with a Go `stack overflow` in
  `affectedfileshandler.go` after a big jump. Delete
  `packages/twenty-server/dist/packages/twenty-server/tsconfig.tsbuildinfo` and rerun.
  Also rebuild `twenty-emails` if typecheck reports missing `renderEmail` exports.
- **Node major bumps with upstream.** v2.57 requires Node `^26.5.1` (`.nvmrc`
  26.12.1, 26.13.1 at v2.65); `yarn install` refuses anything else. Homebrew's
  `node@26` is just `node`, so `brew upgrade node` was used at the 2026-11-13 sync.
- **Running on Bun (not used in prod).** Since the v2.65 sync the server and
  worker run on Bun 1.4.5 with no shim: `bun --conditions=module-sync
  dist/main.js` (the flag resolves ESM-only `file-type`). Measured locally on the
  seeded test DB (2026-11-28): HTTP throughput +50-95% at 20 concurrent requests
  and ~1 GB lower peak RSS, but idle RSS is higher (server 1.19 GB vs 846 MB,
  worker 983 vs 853 MB on Node 26), so for a mostly idle CRM it costs memory.
  The Docker image stays on Node.
- **No Docker? Run Postgres 18 from Homebrew.** `brew install postgresql@18`
  (keg-only), `initdb` a throwaway data dir and `pg_ctl -o "-p 5433"`, then point
  `.env.test` at 5433 for the run. Colima's DNS has failed to reach Docker Hub.
- **Generated metadata clients need a live server.** `twenty-front:graphql:generate
  --configuration=metadata` and `twenty-client-sdk:generate-metadata-client`
  introspect `localhost:3000/metadata`; start one with `NODE_ENV=test npx nest
  start` against the seeded test DB. Take upstream's generated files on conflict,
  then regenerate.
- **Keep this file and the custom-surface table updated every sync** — it is the
  source of truth for what we replay.
