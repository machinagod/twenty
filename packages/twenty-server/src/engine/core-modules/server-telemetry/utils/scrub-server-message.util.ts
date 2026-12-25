const SCAN_LIMIT = 20_000;
const MESSAGE_LIMIT = 1_000;

export const HIDDEN_SERVER_MESSAGE = '[hidden: mentions a secret]';

const SECRET_NAME =
  /passw|pwd|senha|secret|token|api[ _.-]?key|private[ _.-]?key|authorization|credential|cookie|iban|cvv|cvc|\botp\b/i;

const ANSI = /\u001b\[[0-9;]*m/g;
const EMAIL =
  /[\p{L}\p{N}._%+-]+(?:@|%40)[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)+/giu;
const URL_QUERY = /((?:[a-z]+:\/\/|\/)[^\s"'`<>?#]*)[?#][^\s"'`<>)\]]*/gi;
const URL_USER = /([a-z]+:\/\/)[^\s/@]+@/gi;
const COLUMN_VALUE = /=\([^)]*\)?/g;
const QUOTED = /"([^"\n]*)"|'([^'\n]*)'|`([^`\n]*)`|“([^”\n]*)”/g;
const IDENTIFIER = /^[A-Za-z_$][\w$.:-]{0,60}$/;
const AMOUNT =
  /(?:€|EUR|\$)\s?-?\d+(?:[.,]\d+)*|-?\d+(?:[.,]\d+)*\s?(?:€|EUR\b)/gi;
const UUID_OR_DATE =
  /\b[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\b|\b\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?Z?)?/gi;
const LONG_NUMBER = /\+?\d(?:[ ().-]{0,2}\d){6,}/g;

const dropObjects = (text: string) => {
  let kept = '';
  let depth = 0;

  for (const character of text) {
    if (character === '{') {
      kept += depth === 0 ? '{…}' : '';
      depth++;
    } else if (character === '}' && depth > 0) {
      depth--;
    } else if (depth === 0) {
      kept += character;
    }
  }

  return kept;
};

const maskLongNumbers = (text: string) => {
  let masked = '';
  let position = 0;

  for (const match of text.matchAll(UUID_OR_DATE)) {
    masked +=
      text.slice(position, match.index).replace(LONG_NUMBER, '[number]') +
      match[0];
    position = match.index + match[0].length;
  }

  return masked + text.slice(position).replace(LONG_NUMBER, '[number]');
};

// Keeps what happened, drops whom it happened to and for how much
export const scrubServerMessage = (rawMessage: unknown): string => {
  const text = String(rawMessage ?? '').replace(ANSI, '');

  if (text.length > SCAN_LIMIT || SECRET_NAME.test(text)) {
    return HIDDEN_SERVER_MESSAGE;
  }

  const scrubbed = dropObjects(text)
    .replace(URL_USER, '$1')
    .replace(EMAIL, 'redacted')
    .replace(URL_QUERY, '$1')
    .replace(COLUMN_VALUE, '=(…)')
    .replace(QUOTED, (quoted, ...groups) => {
      const value =
        groups.slice(0, 4).find((group) => group !== undefined) ?? '';

      return IDENTIFIER.test(value) && !/\d{7}/.test(value)
        ? quoted
        : `${quoted[0]}…${quoted.slice(-1)}`;
    })
    .replace(AMOUNT, '[amount]');

  return maskLongNumbers(scrubbed).trim().slice(0, MESSAGE_LIMIT);
};
