import { isNonEmptyString, isObject, isString } from '@sniptt/guards';
import { isDefined } from 'twenty-shared/utils';

import { STAFF_LOG_LIMITS } from '@/staff-telemetry/constants/StaffLogLimits';
import { doNotTranslate } from 'twenty-shared/i18n';

const FORMAT_SPECIFIER = /%[sdifoOc%]/g;

const describeError = ({ name, message, stack }: Error): string => {
  const title = `${name}: ${message}`;

  if (!isNonEmptyString(stack)) {
    return title;
  }

  return stack.includes(message) ? stack : `${title}\n${stack}`;
};

type PrepareText = (text: string) => string;

const serialize = (argument: unknown, prepare: PrepareText): string => {
  if (isString(argument)) {
    return prepare(argument);
  }

  if (argument instanceof Error) {
    return prepare(describeError(argument));
  }

  const seen = new WeakSet<object>();
  let visited = 0;

  const json = JSON.stringify(argument, (_key, value: unknown) => {
    visited += 1;

    if (visited > STAFF_LOG_LIMITS.objectValues) {
      return undefined;
    }

    if (isString(value)) {
      return prepare(value);
    }

    if (typeof value === 'bigint' || typeof value === 'symbol') {
      return prepare(String(value));
    }

    // Page content is what replay is for, not logs
    if (value instanceof Node || value === window) {
      return doNotTranslate('[page element]');
    }

    if (!isDefined(value) || !(isObject(value) || Array.isArray(value))) {
      return value;
    }

    if (Array.isArray(value) && value.length > STAFF_LOG_LIMITS.objectValues) {
      return value.slice(0, STAFF_LOG_LIMITS.objectValues);
    }

    if (seen.has(value)) {
      return doNotTranslate('[repeated]');
    }

    seen.add(value);

    if (Array.isArray(value)) {
      return value;
    }

    const properties =
      value instanceof Error
        ? {
            ...value,
            name: value.name,
            message: value.message,
            stack: value.stack,
          }
        : value;

    return Object.fromEntries(
      Object.entries(properties).map(([name, property]) => [
        prepare(name),
        property,
      ]),
    );
  });

  return json ?? prepare(String(argument));
};

// Writes the arguments the way the console shows them. `prepare` sees each raw
// string, keys included, before encoding changes what its patterns can match
export const formatStaffLogArguments = (
  values: unknown[],
  prepare: PrepareText = (text) => text,
): string => {
  const pending = [...values];
  const parts: string[] = [];
  const first = pending[0];

  if (isString(first)) {
    pending.shift();

    const format = prepare(first);
    let text = '';
    let index = 0;

    for (const match of format.matchAll(FORMAT_SPECIFIER)) {
      const [specifier] = match;

      text += format.slice(index, match.index);
      index = match.index + specifier.length;

      if (specifier === '%%') {
        text += '%';
      } else if (pending.length === 0) {
        text += specifier;
      } else if (specifier === '%c') {
        // A style for the browser console only
        pending.shift();
      } else {
        text += serialize(pending.shift(), prepare);
      }
    }

    parts.push(text + format.slice(index));
  }

  return [
    ...parts,
    ...pending.map((argument) => serialize(argument, prepare)),
  ].join(' ');
};
