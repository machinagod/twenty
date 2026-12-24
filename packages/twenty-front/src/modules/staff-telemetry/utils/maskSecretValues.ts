import { STAFF_REPLAY_SECRET_FIELD_PATTERN } from '@/staff-telemetry/constants/StaffReplaySecretFieldPattern';
import { hideText } from '@/staff-telemetry/utils/hideText';
import { maskBasicCredentials } from '@/staff-telemetry/utils/maskBasicCredentials';

const SECRET_NAME = `[\\w.-]*(?:${STAFF_REPLAY_SECRET_FIELD_PATTERN.source})[\\w.-]*`;

// Over as many lines as it takes to close, or to the end where it never does
const QUOTED_VALUE = ['"', "'", '`']
  .map((quote) => `${quote}(?:[^${quote}\\\\]|\\\\[\\s\\S])*${quote}?`)
  .join('|');

// JSON inside a JSON string, its quotes escaped once or more
const ESCAPED_VALUE = String.raw`(?<slashes>\\+)(?<quote>["'])[\s\S]*?(?:(?<!\\)\k<slashes>\k<quote>|$)`;

// Where a value may start, found without consuming any text, and what it spans
const SECRET_VALUE_RULES = [
  // A JSON key. Where its value is an object or a list, the rest is hidden too
  {
    start: new RegExp(
      `(?=[^,}\\]\\s=>])(?<=["']${SECRET_NAME}\\\\*["']\\s*[:=]\\s*)`,
      'gi',
    ),
    value: new RegExp(
      `[[{][\\s\\S]*|${ESCAPED_VALUE}|${QUOTED_VALUE}|[^,}\\]\\s]+`,
      'iy',
    ),
  },
  // The same written as code: a quoted value, or an object or list
  {
    start: new RegExp(
      `(?=[[{"'\`\\\\])(?<=\\b${SECRET_NAME}\\s*[:=]\\s*)`,
      'gi',
    ),
    value: new RegExp(`[[{][\\s\\S]*|${ESCAPED_VALUE}|${QUOTED_VALUE}`, 'iy'),
  },
  // A dotted label (`password.confirm: x`) is code, not prose on the screen
  {
    start: new RegExp(
      `(?=[^\\s"'\`\\\\[{=])(?<=(?<![\\w.-])(?=[\\w-]*\\.)${SECRET_NAME}\\s*[:=]\\s*)`,
      'gi',
    ),
    value: /[^\s"',;&})\]]+/y,
  },
];

// Every key is read on its own, from the untouched text: an unclosed quote makes
// one value run into the next key, whose value must still be hidden
export const maskSecretValues = (text: string): string => {
  let masked = text;

  for (const { start, value } of SECRET_VALUE_RULES) {
    let hiddenTo = 0;

    for (const { index } of text.matchAll(start)) {
      value.lastIndex = index;

      const end = index + (value.exec(text)?.[0].length ?? 0);
      const from = Math.max(index, hiddenTo);

      if (end > from) {
        masked =
          masked.slice(0, from) +
          hideText(masked.slice(from, end)) +
          masked.slice(end);
        hiddenTo = end;
      }
    }
  }

  return maskBasicCredentials(masked);
};
