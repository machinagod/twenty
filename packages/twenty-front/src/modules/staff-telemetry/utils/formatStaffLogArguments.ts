import { isNonEmptyString, isObject, isString } from '@sniptt/guards';
import { isDefined } from 'twenty-shared/utils';

import { STAFF_LOG_LIMITS } from '@/staff-telemetry/constants/StaffLogLimits';
import { cutLogText } from '@/staff-telemetry/utils/cutLogText';
import { doNotTranslate } from 'twenty-shared/i18n';

const FORMAT_SPECIFIER = /%[sdifoOc%]/g;

const describeError = ({ name, message, stack }: Error): string => {
  const title = `${name}: ${message}`;

  if (!isNonEmptyString(stack)) {
    return title;
  }

  return stack.includes(message) ? stack : `${title}\n${stack}`;
};

// Sees each raw string bound for encoding, and how much of it may be kept
type PrepareText = (text: string, length: number) => string;

// One record's allowance, shared by all its arguments
type Budget = { characters: number; values: number };

const serialize = (
  argument: unknown,
  prepare: PrepareText,
  budget: Budget,
): string => {
  // Not encoded, so the whole line is scrubbed once it is put together
  if (isString(argument)) {
    return argument;
  }

  if (argument instanceof Error) {
    return describeError(argument);
  }

  const encode = (raw: string): string => {
    // What is not sent need not be read
    if (budget.characters === 0) {
      return '';
    }

    const text = prepare(raw, budget.characters);

    budget.characters = Math.max(0, budget.characters - raw.length);

    return text;
  };

  const seen = new WeakSet<object>();

  const json = JSON.stringify(argument, (_key, value: unknown) => {
    budget.values -= 1;

    if (budget.values < 0) {
      return undefined;
    }

    if (isString(value)) {
      return encode(value);
    }

    if (typeof value === 'bigint' || typeof value === 'symbol') {
      return encode(String(value));
    }

    // Page content is what replay is for, not logs
    if (value instanceof Node || value === window) {
      return doNotTranslate('[page element]');
    }

    if (ArrayBuffer.isView(value) || value instanceof ArrayBuffer) {
      return doNotTranslate('[binary data]');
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

    const properties = (
      value instanceof Error
        ? {
            ...value,
            name: value.name,
            message: value.message,
            stack: value.stack,
          }
        : value
    ) as Record<string, unknown>;

    return Object.fromEntries(
      Object.keys(properties)
        .slice(0, STAFF_LOG_LIMITS.objectValues)
        .map((name) => [encode(name), properties[name]]),
    );
  });

  return json ?? String(argument);
};

// Writes the arguments the way the console shows them. Only the strings inside
// an encoded value are prepared here: encoding changes what patterns can match
export const formatStaffLogArguments = (
  values: unknown[],
  prepare: PrepareText = cutLogText,
): string => {
  const pending = [...values];
  const parts: string[] = [];
  const first = pending[0];
  const budget: Budget = {
    characters: STAFF_LOG_LIMITS.inputLength,
    values: STAFF_LOG_LIMITS.objectValues,
  };
  let length = 0;

  const write = (argument: unknown): string => {
    // Past the allowance nothing more would be sent
    if (length > STAFF_LOG_LIMITS.inputLength) {
      return '';
    }

    const text = serialize(argument, prepare, budget);

    length += text.length;

    return text;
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
        text += write(pending.shift());
      }
    }

    parts.push(text + first.slice(index));
  }

  for (const argument of pending) {
    parts.push(write(argument));
  }

  return parts.join(' ');
};
