import { isNonEmptyString, isObject, isString } from '@sniptt/guards';
import { isDefined } from 'twenty-shared/utils';

import { STAFF_LOG_LIMITS } from '@/staff-telemetry/constants/StaffLogLimits';
import { endsBeforeSecret } from '@/staff-telemetry/utils/endsBeforeSecret';
import { hideText } from '@/staff-telemetry/utils/hideText';
import { maskLogPart } from '@/staff-telemetry/utils/maskLogPart';
import { scrubCutLogText } from '@/staff-telemetry/utils/scrubCutLogText';
import { scrubLogText } from '@/staff-telemetry/utils/scrubLogText';
import { doNotTranslate } from 'twenty-shared/i18n';

const FORMAT_SPECIFIER = /%[sdifoOc%]/g;

const describeError = ({ name, message, stack }: Error): string => {
  const title = `${name}: ${message}`;

  if (!isNonEmptyString(stack)) {
    return title;
  }

  return stack.includes(message) ? stack : `${title}\n${stack}`;
};

// One record's allowance, shared by all its arguments
type Budget = { characters: number; values: number };

type InspectText = (text: string) => void;

const serialize = (
  argument: unknown,
  inspect: InspectText,
  budget: Budget,
): string => {
  if (isString(argument)) {
    return argument;
  }

  if (argument instanceof Error) {
    return describeError(argument);
  }

  const isSpent = () => budget.values <= 0 || budget.characters <= 0;

  // Nothing of what follows is written, so none of it goes unchecked
  if (isSpent()) {
    return '';
  }

  // Scrubbed before encoding, which changes what patterns can match
  const encode = (raw: string): string => {
    inspect(raw);

    const text = scrubCutLogText(
      raw,
      STAFF_LOG_LIMITS.inputLength,
      scrubLogText,
    ).slice(0, budget.characters);

    budget.characters -= raw.length;

    return text;
  };

  const seen = new WeakSet<object>();

  const json = JSON.stringify(argument, (_key, value: unknown) => {
    if (isSpent()) {
      return undefined;
    }

    budget.values -= 1;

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
      budget.characters -= String(value).length;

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

    const entries: [string, unknown][] = [];

    const names = Object.keys(properties).slice(
      0,
      STAFF_LOG_LIMITS.objectValues,
    );

    for (const name of names) {
      if (isSpent()) {
        break;
      }

      entries.push([encode(name), properties[name]]);
    }

    return Object.fromEntries(entries);
  });

  return json ?? String(argument);
};

// Writes the arguments the way the console shows them. `inspect` sees every raw
// text that is written. Each piece is masked alone, since joining pieces can
// hide a secret's shape; the caller scrubs the whole line again
export const formatStaffLogArguments = (
  values: unknown[],
  inspect: InspectText = () => {},
): string => {
  const pending = [...values];
  const parts: string[] = [];
  const first = pending[0];
  const budget: Budget = {
    characters: STAFF_LOG_LIMITS.inputLength,
    values: STAFF_LOG_LIMITS.objectValues,
  };
  let length = 0;

  const mask = (raw: string): string => {
    inspect(raw);

    return scrubCutLogText(raw, STAFF_LOG_LIMITS.inputLength, maskLogPart);
  };

  const write = (argument: unknown): string => {
    // Past the allowance nothing more would be sent
    if (length > STAFF_LOG_LIMITS.inputLength) {
      return '';
    }

    const text = mask(serialize(argument, inspect, budget));

    length += text.length;

    return text;
  };

  if (isString(first)) {
    pending.shift();

    let text = '';
    let index = 0;

    for (const match of first.matchAll(FORMAT_SPECIFIER)) {
      const [specifier] = match;
      const literal = mask(first.slice(index, match.index));

      text += literal;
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

    parts.push(text + mask(first.slice(index)));
  }

  for (const argument of pending) {
    const previous = parts.at(-1) ?? '';
    const text = write(argument);

    parts.push(endsBeforeSecret(previous) ? hideText(text) : text);
  }

  return parts.join(' ');
};
