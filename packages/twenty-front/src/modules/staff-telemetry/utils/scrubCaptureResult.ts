import { isString } from '@sniptt/guards';
import { type CaptureResult } from 'posthog-js';
import { doNotTranslate } from 'twenty-shared/i18n';
import { isPlainObject } from 'twenty-shared/utils';

import { redactEmails } from '@/staff-telemetry/utils/redactEmails';
import {
  scrubElements,
  scrubElementsChain,
} from '@/staff-telemetry/utils/scrubElements';
import { scrubUrl } from '@/staff-telemetry/utils/scrubUrl';

const DROPPED_KEYS = new Set([
  '$el_text',
  '$title',
  'title',
  '$selected_content',
  '$dead_click_text',
]);

const UNTOUCHED_KEYS = new Set([
  'token',
  'distinct_id',
  '$user_id',
  '$anon_distinct_id',
  '$device_id',
  '$session_id',
  '$window_id',
  '$snapshot_data',
]);

const URL_KEY_PATTERN = /url|pathname|referrer|href/i;

const scrubHeatmapData = (heatmapData: Record<string, unknown>) =>
  Object.entries(heatmapData).reduce<Record<string, unknown>>(
    (scrubbed, [url, points]) => {
      const key = scrubUrl(url);
      const previousPoints = scrubbed[key];

      scrubbed[key] =
        Array.isArray(previousPoints) && Array.isArray(points)
          ? [...previousPoints, ...points]
          : points;

      return scrubbed;
    },
    {},
  );

const scrubValue = (value: unknown, key: string): unknown => {
  if (isString(value)) {
    if (value.startsWith('$direct')) {
      return value;
    }

    return URL_KEY_PATTERN.test(key) || /^(https?|mailto|tel):/i.test(value)
      ? scrubUrl(value)
      : redactEmails(value);
  }

  if (Array.isArray(value)) {
    return value.map((item) => scrubValue(item, key));
  }

  if (isPlainObject(value)) {
    return scrubProperties(value, key);
  }

  return value;
};

// GraphQL error messages quote the offending record, so they never leave
const scrubException = (exception: unknown) =>
  isPlainObject(exception) && exception.type === 'CombinedGraphQLErrors'
    ? { ...exception, value: doNotTranslate('GraphQL error') }
    : exception;

const scrubProperties = (
  properties: object,
  parentKey = '',
): Record<string, unknown> =>
  Object.fromEntries(
    Object.entries(properties)
      .filter(([key]) => !DROPPED_KEYS.has(key))
      .map(([key, value]) => {
        const isIdentityProperty =
          parentKey === '$set' && (key === 'email' || key === 'name');

        if (UNTOUCHED_KEYS.has(key) || isIdentityProperty) {
          return [key, value];
        }

        if (key === '$elements' && Array.isArray(value)) {
          return [key, scrubElements(value)];
        }

        if (key === '$elements_chain' && isString(value)) {
          return [key, scrubElementsChain(value)];
        }

        if (key === '$heatmap_data' && isPlainObject(value)) {
          return [key, scrubHeatmapData(value)];
        }

        if (key === '$exception_list' && Array.isArray(value)) {
          return [key, scrubValue(value.map(scrubException), key)];
        }

        return [key, scrubValue(value, key)];
      }),
  );

export const scrubCaptureResult = (result: CaptureResult): CaptureResult => ({
  ...result,
  properties: scrubProperties(result.properties),
  ...(result.$set && { $set: scrubProperties(result.$set, '$set') }),
  ...(result.$set_once && { $set_once: scrubProperties(result.$set_once) }),
});
