import { type ApiKeyEntity } from 'src/engine/core-modules/api-key/api-key.entity';

export const API_KEY_ENTITY_NON_CACHED_PROPERTIES = [
  'workspace',
  // Written every few minutes without a cache invalidation, so a cached value would be stale.
  'lastUsedAt',
] as const satisfies ReadonlyArray<keyof ApiKeyEntity>;
