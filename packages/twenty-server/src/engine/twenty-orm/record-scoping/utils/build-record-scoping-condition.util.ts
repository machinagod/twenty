import {
  type ObjectRecordsOperationType,
  type ObjectRecordsPermissions,
} from 'twenty-shared/types';
import { isDefined } from 'twenty-shared/utils';

import { isUserAuthContext } from 'src/engine/core-modules/auth/guards/is-user-auth-context.guard';
import { type WorkspaceAuthContext } from 'src/engine/core-modules/auth/types/workspace-auth-context.type';
import { type RoleIdsByTarget } from 'src/engine/metadata-modules/role-target/types/role-ids-by-target.type';
import { type RoleRecordsPermissions } from 'src/engine/permissions/types/role-records-permissions.type';
import {
  type CurrentWorkspaceMemberLike,
  type RecordScopingLogicalOperator,
  type RecordScopingRulesByRoleId,
  type ResolvedRecordScopingCondition,
  type ResolvedRecordScopingValueCondition,
} from 'src/engine/twenty-orm/record-scoping/types/record-scoping-rule.type';
import { resolveRecordScoping } from 'src/engine/twenty-orm/record-scoping/utils/resolve-record-scoping.util';
import { type SQLCondition } from 'src/engine/permissions/types/sql-condition.type';
import { escapeIdentifier } from 'src/engine/workspace-manager/workspace-migration/utils/remove-sql-injection.util';

const MATCH_NOTHING: SQLCondition = { sql: '1 = 0', parameters: {} };

// Builds the record-level scoping condition for the current user on one table
// alias, or undefined when no rule applies. The condition is alias-qualified
// because every workspace statement (SELECT, UPDATE, DELETE, soft-delete)
// aliases its tables, and joined aliases get the condition on their ON clause.
//
// A user can hold several roles, and Twenty grants an operation when any of
// them grants it, so the roles are combined per operation. Only a role that
// holds the operation on every record of the object counts:
// - such a role with no rule on the object lifts the scope;
// - such roles with rules each add their rules, ORed together;
// - a role without the operation adds nothing, so it can never widen what a
//   scoped role reaches (a read-only role does not unlock writes).
// When the user has rules on the object but no role qualifies, nothing
// matches.
export const buildRecordScopingCondition = ({
  alias,
  objectMetadataId,
  operationType,
  recordScopingRulesByRoleId,
  roleIdsByUserWorkspaceId,
  rolesPermissions,
  authContext,
  getRelatedTableName,
}: {
  alias: string;
  objectMetadataId: string;
  operationType: ObjectRecordsOperationType;
  recordScopingRulesByRoleId: RecordScopingRulesByRoleId | undefined;
  roleIdsByUserWorkspaceId: RoleIdsByTarget['userWorkspaceId'];
  rolesPermissions: Record<string, RoleRecordsPermissions>;
  authContext: WorkspaceAuthContext;
  // Escaped, schema-qualified table of an object, for related-record conditions.
  getRelatedTableName: (objectMetadataId: string) => string | undefined;
}): SQLCondition | undefined => {
  if (!recordScopingRulesByRoleId) {
    return undefined;
  }

  // Scoping is role-based; contexts without a user role (e.g. API keys) are not
  // scoped here and rely on object/field permissions instead.
  if (!isUserAuthContext(authContext)) {
    return undefined;
  }

  const roleIds = roleIdsByUserWorkspaceId[authContext.userWorkspaceId] ?? [];
  const rulesForObjectByRoleId = new Map(
    roleIds.map((roleId) => [
      roleId,
      (recordScopingRulesByRoleId[roleId] ?? []).filter(
        (rule) => rule.objectMetadataId === objectMetadataId,
      ),
    ]),
  );

  if (![...rulesForObjectByRoleId.values()].some((rules) => rules.length > 0)) {
    return undefined;
  }

  const baseParameterPrefix = `recordScoping_${alias.replace(/[^A-Za-z0-9_]/g, '_')}`;
  const roleConditions: SQLCondition[] = [];

  for (const [roleIndex, roleId] of roleIds.entries()) {
    if (
      !doesRoleGrantOperationOnAllRecords({
        rolePermissions: rolesPermissions[roleId],
        objectMetadataId,
        operationType,
      })
    ) {
      continue;
    }

    const rulesForObject = rulesForObjectByRoleId.get(roleId) ?? [];

    if (rulesForObject.length === 0) {
      return undefined;
    }

    const resolved = resolveRecordScoping({
      rules: rulesForObject,
      currentWorkspaceMember:
        authContext.workspaceMember as unknown as CurrentWorkspaceMemberLike,
    });

    if (resolved.kind === 'none') {
      return undefined;
    }

    if (resolved.kind === 'match-nothing') {
      continue;
    }

    // The first role keeps the historical parameter names; later roles get
    // their own so the ORed conditions never share a parameter.
    const roleCondition = renderConditionGroup({
      alias,
      parameterPrefix:
        roleIndex === 0
          ? baseParameterPrefix
          : `${baseParameterPrefix}_role${roleIndex}`,
      logicalOperator: resolved.logicalOperator,
      conditions: resolved.conditions,
      getRelatedTableName,
    });

    if (isDefined(roleCondition)) {
      roleConditions.push(roleCondition);
    }
  }

  if (roleConditions.length === 0) {
    return MATCH_NOTHING;
  }

  if (roleConditions.length === 1) {
    return roleConditions[0];
  }

  return {
    sql: `(${roleConditions.map(({ sql }) => sql).join(' OR ')})`,
    parameters: Object.assign(
      {},
      ...roleConditions.map(({ parameters }) => parameters),
    ),
  };
};

const ALL_RECORDS_PERMISSION_BY_OPERATION_TYPE = {
  create: 'canCreateAllRecords',
  read: 'canReadAllRecords',
  update: 'canUpdateAllRecords',
  softDelete: 'canSoftDeleteAllRecords',
  destroy: 'canDestroyAllRecords',
} as const satisfies Record<
  ObjectRecordsOperationType,
  keyof ObjectRecordsPermissions
>;

// Only an object-wide grant counts: a partial grant (canReadSomeRecords) is
// already a row-level restriction of its own.
const doesRoleGrantOperationOnAllRecords = ({
  rolePermissions,
  objectMetadataId,
  operationType,
}: {
  rolePermissions: RoleRecordsPermissions | undefined;
  objectMetadataId: string;
  operationType: ObjectRecordsOperationType;
}): boolean =>
  rolePermissions?.objects[objectMetadataId]?.[
    ALL_RECORDS_PERMISSION_BY_OPERATION_TYPE[operationType]
  ] === true;

// Undefined when a related object has no table any more: the caller fails closed.
const renderConditionGroup = ({
  alias,
  parameterPrefix,
  logicalOperator,
  conditions,
  getRelatedTableName,
}: {
  alias: string;
  parameterPrefix: string;
  logicalOperator: RecordScopingLogicalOperator;
  conditions: ResolvedRecordScopingCondition[];
  getRelatedTableName: (objectMetadataId: string) => string | undefined;
}): SQLCondition | undefined => {
  const renderedConditions: SQLCondition[] = [];

  for (const [index, condition] of conditions.entries()) {
    const parameterKey = `${parameterPrefix}_${index}`;
    const column = `${escapeIdentifier(alias)}.${escapeIdentifier(condition.column)}`;

    if (!('related' in condition)) {
      renderedConditions.push(
        condition.columnKind === 'EMAILS'
          ? renderEmailsCondition({ alias, condition, parameterKey })
          : renderValueCondition({ condition, column, parameterKey }),
      );
      continue;
    }

    const relatedTableName = getRelatedTableName(
      condition.related.objectMetadataId,
    );

    if (!isDefined(relatedTableName)) {
      return undefined;
    }

    // The parameter key is unique per position, so it doubles as a unique
    // subquery alias at any nesting depth.
    const relatedAlias = parameterKey;
    const relatedCondition = renderConditionGroup({
      alias: relatedAlias,
      parameterPrefix: parameterKey,
      logicalOperator: condition.related.logicalOperator,
      conditions: condition.related.conditions,
      getRelatedTableName,
    });

    if (!isDefined(relatedCondition)) {
      return undefined;
    }

    const selectedColumn = escapeIdentifier(
      condition.related.matchColumn ?? 'id',
    );

    renderedConditions.push({
      sql: `${column} IN (SELECT ${escapeIdentifier(relatedAlias)}.${selectedColumn} FROM ${relatedTableName} ${escapeIdentifier(relatedAlias)} WHERE ${relatedCondition.sql})`,
      parameters: relatedCondition.parameters,
    });
  }

  const separator = logicalOperator === 'OR' ? ' OR ' : ' AND ';

  return {
    sql: `(${renderedConditions.map(({ sql }) => sql).join(separator)})`,
    parameters: Object.assign(
      {},
      ...renderedConditions.map(({ parameters }) => parameters),
    ),
  };
};

// The validator only stores EMAILS conditions as "eq the member's email"; the
// primary and each additional email are compared trimmed and case-insensitively.
const renderEmailsCondition = ({
  alias,
  condition,
  parameterKey,
}: {
  alias: string;
  condition: ResolvedRecordScopingValueCondition;
  parameterKey: string;
}): SQLCondition => {
  if (condition.operator !== 'eq' || typeof condition.value !== 'string') {
    return MATCH_NOTHING;
  }

  const primaryEmail = `${escapeIdentifier(alias)}.${escapeIdentifier(`${condition.column}PrimaryEmail`)}`;
  const additionalEmails = `${escapeIdentifier(alias)}.${escapeIdentifier(`${condition.column}AdditionalEmails`)}`;
  const elementAlias = escapeIdentifier(`${parameterKey}_email`);

  return {
    sql: `(LOWER(TRIM(${primaryEmail})) = :${parameterKey} OR EXISTS (SELECT 1 FROM jsonb_array_elements_text(COALESCE(${additionalEmails}, '[]'::jsonb)) AS ${elementAlias}(value) WHERE LOWER(TRIM(${elementAlias}.value)) = :${parameterKey}))`,
    parameters: { [parameterKey]: condition.value.trim().toLowerCase() },
  };
};

const renderValueCondition = ({
  condition,
  column,
  parameterKey,
}: {
  condition: ResolvedRecordScopingValueCondition;
  column: string;
  parameterKey: string;
}): SQLCondition => {
  switch (condition.operator) {
    case 'eq':
      return {
        sql: `${column} = :${parameterKey}`,
        parameters: { [parameterKey]: condition.value },
      };
    case 'neq':
      return {
        sql: `${column} != :${parameterKey}`,
        parameters: { [parameterKey]: condition.value },
      };
    case 'in':
      return {
        sql: `${column} IN (:...${parameterKey})`,
        parameters: {
          [parameterKey]: Array.isArray(condition.value)
            ? condition.value
            : [condition.value],
        },
      };
  }
};
