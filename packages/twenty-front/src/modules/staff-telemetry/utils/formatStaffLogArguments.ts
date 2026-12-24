import { isNonEmptyString, isObject, isString } from '@sniptt/guards';
import { isDefined } from 'twenty-shared/utils';

import { STAFF_LOG_LIMITS } from '@/staff-telemetry/constants/StaffLogLimits';
import { STAFF_REPLAY_SECRET_FIELD_PATTERN } from '@/staff-telemetry/constants/StaffReplaySecretFieldPattern';
import { doNotTranslate } from 'twenty-shared/i18n';

const HIDDEN = '***';

// `password`, `token:` or `apiKey =` before the value it names
const NAMING_A_SECRET = new RegExp(
  `(?:${STAFF_REPLAY_SECRET_FIELD_PATTERN.source})[\\w-]*["']?\\s*[:=]?\\s*$`,
  'i',
);

const FORMAT_SPECIFIER = /%[sdifoOc%]/g;

const namesASecret = (value: unknown): boolean =>
  isString(value) && STAFF_REPLAY_SECRET_FIELD_PATTERN.test(value);

const describeError = ({ name, message, stack }: Error): string => {
  const title = `${name}: ${message}`;

  if (!isNonEmptyString(stack)) {
    return title;
  }

  return stack.includes(message) ? stack : `${title}\n${stack}`;
};

const serialize = (argument: unknown): string => {
  if (isString(argument)) {
    return argument;
  }

  if (argument instanceof Error) {
    return describeError(argument);
  }

  const seen = new WeakSet<object>();
  let visited = 0;

  const json = JSON.stringify(
    argument,
    function (this: Record<string, unknown>, key: string, value: unknown) {
      visited += 1;

      if (visited > STAFF_LOG_LIMITS.objectValues) {
        return undefined;
      }

      // Secret by its own key, or a `{ name: 'password', value }` pair
      if (
        namesASecret(key) ||
        (key === 'value' &&
          [this.name, this.key, this.field, this.type].some(namesASecret))
      ) {
        return HIDDEN;
      }

      if (typeof value === 'bigint' || typeof value === 'symbol') {
        return String(value);
      }

      // Page content is what replay is for, not logs
      if (value instanceof Node || value === window) {
        return doNotTranslate('[page element]');
      }

      if (!isDefined(value) || !(isObject(value) || Array.isArray(value))) {
        return value;
      }

      if (
        Array.isArray(value) &&
        value.length > STAFF_LOG_LIMITS.objectValues
      ) {
        return value.slice(0, STAFF_LOG_LIMITS.objectValues);
      }

      if (seen.has(value)) {
        return doNotTranslate('[repeated]');
      }

      seen.add(value);

      return value instanceof Error
        ? {
            ...value,
            name: value.name,
            message: value.message,
            stack: value.stack,
          }
        : value;
    },
  );

  return json ?? String(argument);
};

// Writes the arguments the way the console shows them, without the values that
// their neighbours name as secret
export const formatStaffLogArguments = (values: unknown[]): string => {
  const pending = [...values];
  const parts: string[] = [];
  const first = pending[0];

  const take = (label: unknown): string => {
    const value = pending.shift();

    return isString(label) && NAMING_A_SECRET.test(label)
      ? HIDDEN
      : serialize(value);
  };

  if (isString(first)) {
    pending.shift();

    let text = '';
    let index = 0;

    for (const match of first.matchAll(FORMAT_SPECIFIER)) {
      const [specifier] = match;

      text += first.slice(index, match.index);
      index = match.index + specifier.length;

      if (specifier === '%%') {
        text += '%';
      } else if (pending.length === 0) {
        text += specifier;
      } else if (specifier === '%c') {
        // A style for the browser console only
        pending.shift();
      } else {
        text += take(text);
      }
    }

    parts.push(text + first.slice(index));
  }

  while (pending.length > 0) {
    parts.push(take(parts[parts.length - 1]));
  }

  return parts.join(' ');
};
