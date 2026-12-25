# Record-level locking (clean-room)

A production, **clean-room** record-level ("row level") locking feature: it
restricts which records of an object a given role may read and write, enforced at
the workspace ORM query chokepoint. It is built entirely under the repository's
default AGPL terms and is **independent of Twenty's `/* @license Enterprise */`
row-level-permission code** — it shares none of those files.

## 1. Why clean-room (licensing)

The root `LICENSE` is AGPLv3 **except** files marked `/* @license Enterprise */`,
which are under Twenty's commercial license. Twenty ships a row-level permission
feature, but **every file of it is Enterprise-licensed** (the
`row-level-permission-predicate` module, the `apply-/build-row-level-permission-*`
ORM utils). Those must not be copied, modified, or run outside a paid license.

This feature therefore:

- reuses **only** AGPL building blocks — the workspace repository and query
  builders (which have no Enterprise header) and `twenty-shared`;
- adds all new logic under the default AGPL terms;
- emits **no telemetry** and requires **no license key / phone-home** (unlike the
  enterprise feature, which is gated by `enterprisePlanService.isValid()` +
  `billingService.hasEntitlement(RLS)` and refreshes a validity token against
  `twenty.com`).

## 2. Configuration

Rules are edited per workspace in **Settings > Roles > (role) > Permissions >
Objects**: add or expand an object override and the **Record-level** section sits
at the bottom of its panel, where upstream offers its Enterprise "New rule"
button (v2.6x). Each rule belongs to one (role, object) pair and holds conditions
combined with AND or OR. Rules apply as soon as they are saved, with no restart.

### Users with several roles

Since v2.6x a user can hold several roles (`userWorkspaceRoleMap` maps a user
workspace to a list of role ids) and Twenty grants an operation when any of them
grants it. Scoping combines the roles per operation (read, update, soft delete,
destroy), counting only roles that hold that operation on **every record** of the
object (`rolesPermissions`, an AGPL cache):

- such a role with no rule on the object lifts the scope;
- such roles with rules each add their rules, ORed together;
- a role without the operation adds nothing, so a read-only role never unlocks
  writes and a role that cannot read never widens a scoped one;
- a user with rules on the object but no qualifying role matches nothing.

Rules are stored in `core.recordScopingRule` (one row per role and object, deleted
with the role or object) and managed through the metadata GraphQL API, which needs
the **Roles** settings permission:

```graphql
query { recordScopingRules(roleId: "...") { id objectMetadataId logicalOperator conditions { column operator staticValue currentWorkspaceMemberField } } }
mutation { upsertRecordScopingRule(input: { roleId: "...", objectMetadataId: "...", logicalOperator: "AND",
  conditions: [{ column: "ownerId", operator: "eq", currentWorkspaceMemberField: "id" }] }) { id } }
mutation { deleteRecordScopingRule(input: { roleId: "...", objectMetadataId: "..." }) { id } }
```

A condition compares a **direct column** of the object to either a static value or
a field of the signed-in member:

| Column | Example | Values |
|---|---|---|
| many-to-one relation to a workspace member, or an actor's member | `ownerId`, `createdByWorkspaceMemberId` | `currentWorkspaceMemberField: "id"` |
| other many-to-one relation, `UUID` | `companyId` | UUID, or `in` a list |
| `TEXT` | `email` | text, `in` a list, or `currentWorkspaceMemberField: "userEmail"` |
| `NUMBER`, `NUMERIC` | `employees` | number, or `in` a list |
| `BOOLEAN` | `isClient` | `true` / `false` |
| `SELECT` | `stage` | one of the field's options |
| `EMAILS` | `emails` | only `eq` with `currentWorkspaceMemberField: "userEmail"` |

Operators are `eq`, `neq` and `in`; a member value can't be used with `in`.

An `EMAILS` condition keeps the record when the member's email is the primary
email or any of the additional ones, compared trimmed and case-insensitively. It
renders to `LOWER(TRIM(<col>PrimaryEmail)) = :email OR EXISTS (SELECT 1 FROM
jsonb_array_elements_text(<col>AdditionalEmails) ...)`. This is how several
members share one record, e.g. a salesman (`comercial`) whose emails list every
person working under it, so the customers reached through it are shared too:

```json
{ "column": "comercialId", "operator": "in",
  "relatedRecords": { "objectMetadataId": "<comercial>", "logicalOperator": "AND",
    "conditions": [{ "column": "emails", "operator": "eq", "currentWorkspaceMemberField": "userEmail" }] } }
```

The validator stores `columnKind: "EMAILS"` on the condition so enforcement knows
how to render it without loading field metadata per query; clients never send it.
Anything else on an `EMAILS` column (a static value, `neq`, `in`, the member id)
is rejected, and a stored condition that is somehow not `eq` against a string
email matches nothing. Settings > Roles offers it as "My email".

A many-to-one relation can also match **related records**: the scoped record is
kept when its join column points at a record of the related object that matches
its own conditions. This is how a rule follows relations, e.g. people of the
companies the member owns:

```json
{ "column": "companyId", "operator": "in",
  "relatedRecords": { "objectMetadataId": "<company>", "logicalOperator": "AND",
    "conditions": [{ "column": "accountOwnerId", "operator": "eq", "currentWorkspaceMemberField": "id" }] } }
```

It renders to `"person"."companyId" IN (SELECT "id" FROM <company table> WHERE
...)`, which is valid in SELECT, UPDATE and DELETE. Related records nest up to
three levels (e.g. document lines -> documents -> companies). The subquery reads
the related table directly, so the related object's own scoping does not apply
inside it; the rule states the condition explicitly. If the related object no
longer exists, the rule fails closed. The
server validates every condition against the object's metadata
(`record-scoping-rule/utils/validate-record-scoping-conditions.util.ts`), so a
stored rule can always be rendered to a valid WHERE.

A one-to-many relation works the other way round: the condition sits on the
scoped record's `id`, and `matchColumn` names the related object's many-to-one
join column that points back at it. The record is kept when **any** related
record matches. This scopes objects with no owner of their own, e.g. a route
(`rota`) kept when one of its lines comes from a document of an owned company:

```json
{ "column": "id", "operator": "in",
  "relatedRecords": { "objectMetadataId": "<linhaCarga>", "matchColumn": "cargaId", "logicalOperator": "AND",
    "conditions": [{ "column": "sourceDocumentId", "operator": "in",
      "relatedRecords": { "objectMetadataId": "<documento>", "logicalOperator": "AND",
        "conditions": [{ "column": "companyId", "operator": "in",
          "relatedRecords": { "objectMetadataId": "<company>", "logicalOperator": "AND",
            "conditions": [{ "column": "accountOwnerId", "operator": "eq", "currentWorkspaceMemberField": "id" }] } }] } }] } }
```

It renders to `"rota"."id" IN (SELECT "cargaId" FROM <linhaCarga table> WHERE
...)`. `id` is accepted only in this form, `matchColumn` must be a many-to-one
join column of the related object that targets the scoped object, and the
operator must be `in`. It counts toward the same three-level nesting limit.
Settings > Roles offers it as "Any of <relation>" for one-to-many relations whose
inverse is a plain many-to-one.

Until 2026-10 the rules lived in the `RECORD_SCOPING_RULES` env var (authored by
role label and object name). The `upgrade:2-45:import-record-scoping-rules-from-env`
command copied them into the table on the first boot of that release; the env var
is no longer read and can be removed.

## 3. Architecture

### Data flow

1. **Store** — `RecordScopingRuleService` (`metadata-modules/record-scoping-rule/`)
   validates and upserts rules, then invalidates the workspace cache key
   `recordScopingRulesByRoleId`.
2. **Cache** — `WorkspaceRecordScopingRulesCacheService` groups the workspace's
   rows by role ID. `workspace-orm.manager.ts` reads that key, plus the
   `userWorkspaceRoleMap`, `roleIdsWithAllRecordsAccess` and `rolesPermissions`
   caches, when a
   workspace ORM context is loaded and stores them as one `recordScoping` field on
   `ORMWorkspaceContext`; `WorkspaceDataSourceService` copies it onto
   `WorkspaceInternalContext`. Upstream's own principals and record permissions
   are Enterprise-licensed, so the applier never reads them. Lite contexts carry
   no roles and are not scoped.
3. **Resolve values** — at query time, `utils/resolve-record-scoping.util.ts` turns
   the current role's rules + the current workspace member into concrete conditions.
4. **Build** — `utils/build-record-scoping-condition.util.ts` renders them to one
   parameterised, alias-qualified `SQLCondition` (`"alias"."column" = :param`).

### Enforcement chokepoint

Since v2.4x upstream replaced TypeORM's query builders with its own SQL builders
(`query-builder/workspace-select-query-builder.ts`,
`query-builder/workspace-mutation-query-builder.ts`). Every read and write now
goes through `WorkspaceRepository.applyRowLevelPermissionPredicateForAlias()`
(`repository/workspace-repository.ts`, AGPL), which runs once per table alias
(main + every join) for SELECT, count, UPDATE, DELETE, soft-delete and restore,
including the record-id pre-checks used by writes. Record scoping hooks in there
via `applyRecordScopingForAlias()`:

- main alias → `addRowAccessCondition()`: kept outside the caller's WHERE, so an
  `orWhere` cannot bypass it, and carried onto mutations built from the select;
- joined aliases → added to the join's ON clause, so related records owned by
  someone else come back as null instead of leaking through relations.

`shouldBypassPermissionChecks` (system/worker contexts) skips it, as before.

### Security model

- **Fail-closed.** If a member-relative value cannot resolve (no member, or missing
  field), the query is forced to match no rows (`1 = 0`) rather than dropping the
  condition. This is stricter than Twenty's enterprise builder, which silently skips
  unresolved member values.
- **Parameterised** values only (`:param` / `:...param`) — no string interpolation,
  no SQL injection surface.
- **Role-based.** Contexts without a user role (API keys, system contexts) are not
  scoped here and continue to rely on object/field permissions; the existing
  `shouldBypassPermissionChecks` bypass is honored.

### Mailbox visibility for messages (built-in rule)

Besides the configurable rules, the same chokepoint applies one built-in rule to
the standard messaging objects (`message`, `messageThread`,
`messageParticipant`, `messageChannelMessageAssociation`,
`messageChannelMessageAssociationMessageFolder`): a non-admin user only sees rows
synced through a mailbox they connected (`core.connectedAccount.userWorkspaceId`)
or through a channel shared with everyone (`SHARE_EVERYTHING`, for shared
addresses and groups). Before v2.6x upstream's channel visibility (`SUBJECT`,
`METADATA`) only masked content after the query, so every user could list every
thread, subject and participant.

Since v2.6x upstream reads every member's messages through an individual role
whose row-level rules follow each mailbox's visibility (`permissions/channel-visibility/`,
synced by `ChannelVisibilityRuleSyncService`; the 2.64 upgrade revokes role-wide
access to the channel objects). Both layers apply: upstream masks the content of
another member's `METADATA`/`SUBJECT` mailbox, and the fork's rule hides those rows
from non-admins altogether. Upstream's own channel-visibility integration tests
expected a member to *see* another member's masked rows; on the fork those cases
check that the member sees nothing and that an admin or an API key sees them masked.

- Code: `twenty-orm/record-scoping/utils/build-message-visibility-condition.util.ts`,
  added in `WorkspaceRepository.applyRecordScopingForAlias` next to the rules.
  Allowed channels are read in the same statement from `core.messageChannel` and
  `core.connectedAccount`, so there is no cache to invalidate. Threads are
  reached through `message.messageThreadId` (the association's own
  `messageThreadId` is not populated by the sync).
- Admins (users with any role that has `canUpdateAllSettings`, i.e.
  `roleIdsWithAllRecordsAccess`) are not restricted by the fork's rule, so they
  list every mailbox. Their individual role still masks another member's
  private content as its visibility allows.
- Since v2.7x upstream reads the person/company timeline (threads, messages,
  participants, search) through permission-checked repositories, so the fork's
  rule applies there through the ORM chokepoint like everywhere else, and an
  admin's timeline masks a subject the way the messages list does. The fork's
  explicit timeline SQL (`restrictedUserWorkspaceId`), its `messageThread`
  subject-masking handler and `MessageMailboxAdminService` were dropped at the
  v2.74.0 sync, together with upstream's `CommonRecordVisibility` hooks they
  plugged into.
- API keys, applications and system contexts are not restricted by the row rule.
- Messaging objects are system objects and not searchable, so global search and
  the AI search tools never return them; the integration spec guards that.

### Known limitations / next steps

- Relations are followed through related-record subqueries, many-to-one and
  one-to-many ("any related record matching"), three levels deep. Morph
  relations are not supported.
- One rule per (role, object). Mixing AND and OR needs two rules on different
  objects, not nested groups.
- Lite workspace contexts (`executeInWorkspaceContext(..., { lite: true })`, used by
  calendar/messaging sync) carry no roles and are not scoped.

## 4. Tests

Unit tests live next to each unit and run with no database:

```bash
cd packages/twenty-server && npx jest record-scoping
```

Coverage:

- `utils/__tests__/resolve-record-scoping.util.spec.ts` — owner=me, static, AND/OR,
  multi-rule AND, list member values, fail-closed (missing member / no member /
  no value source), no-op.
- `utils/__tests__/build-record-scoping-condition.util.spec.ts` — role/auth gating,
  alias-qualified SQL + parameters, `neq`/`in`, OR within a rule, AND across rules,
  per-alias parameter names, fail-closed `1 = 0`, email lists (primary or
  additional, nested in related records, fail-closed).
- `utils/__tests__/record-scoping-sql.spec.ts` — drives the **real** workspace
  select/mutation builders: scoped SELECT (an `orWhere` cannot escape it), count,
  DELETE, and a joined relation scoped on its ON clause.
- `twenty-orm/__tests__/workspace-orm.manager.spec.ts` — cached rules exposed on a
  full context, not loaded for lite contexts.
- `metadata-modules/record-scoping-rule/**/__tests__` — scopable columns, condition
  validation, the cache provider, the service, the resolver and the error filter.
- `upgrade-version-command/2-45/utils/__tests__` — the env import (parsing,
  label/name resolution, merging, the command itself) and the table migration.
- Front: `settings/roles/role-permissions/object-level-permissions/record-scoping`
  — column options, draft conversion, the condition row and the section.

The integration spec
`test/integration/graphql/suites/record-scoping.integration-spec.ts` is the gate
that proves the repository actually calls the hook (see `docs/UPSTREAM_SYNC.md`).

### End-to-end verification runbook

To verify against a live database:

1. In Settings > Roles, open a non-admin role, pick an object, and add a
   record-level condition such as Owner is Me. Save the rule.
2. As workspace member A (role `Member`), create records assigned to A and to B.
3. Confirm A's `findMany`/REST list returns only A's records, and that A's
   update/delete of B's record affects 0 rows. Repeat as B.
4. Confirm a role without a rule (e.g. `Admin`) sees everything.
