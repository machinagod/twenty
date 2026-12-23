import { isString } from '@sniptt/guards';
import { type CaptureResult } from 'posthog-js';
import { isPlainObject } from 'twenty-shared/utils';

import { redactEmails } from '@/staff-telemetry/utils/redactEmails';
import {
  scrubElements,
  scrubElementsChain,
} from '@/staff-telemetry/utils/scrubElements';
import {
  scrubExceptionMessage,
  scrubExceptionType,
} from '@/staff-telemetry/utils/scrubExceptionText';
import { scrubUrl } from '@/staff-telemetry/utils/scrubUrl';

const DROPPED_KEYS = new Set([
  '$el_text',
  '$title',
  'title',
  '$selected_content',
  '$dead_click_text',
  '$exception_steps',
  '$exception_fingerprint',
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

const scrubException = (exception: unknown) => {
  if (!isPlainObject(exception)) {
    return {};
  }

  const { type, value, ...rest } = exception as Record<string, unknown>;

  return {
    ...scrubProperties(rest),
    type: scrubExceptionType(type),
    value: scrubExceptionMessage(value, type),
  };
};

// Flat copies of the exception list, which posthog derives from it
const scrubExceptionCopy = (
  key: string,
  value: unknown,
  properties: Record<string, unknown>,
): unknown => {
  const values = Array.isArray(value) ? value : [value];
  const types = [properties.$exception_types].flat();

  switch (key) {
    case '$exception_list':
      return values.map(scrubException);
    case '$exception_types':
      return values.map(scrubExceptionType);
    case '$exception_type':
      return scrubExceptionType(value);
    case '$exception_values':
      return values.map((message, index) =>
        scrubExceptionMessage(message, types[index]),
      );
    default:
      return scrubExceptionMessage(value, properties.$exception_type);
  }
};

const EXCEPTION_KEYS = new Set([
  '$exception_list',
  '$exception_types',
  '$exception_type',
  '$exception_values',
  '$exception_message',
]);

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

        if (EXCEPTION_KEYS.has(key)) {
          return [
            key,
            scrubExceptionCopy(
              key,
              value,
              properties as Record<string, unknown>,
            ),
          ];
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
