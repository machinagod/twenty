import { isString } from '@sniptt/guards';
import { doNotTranslate } from 'twenty-shared/i18n';

const TYPES_WITH_MESSAGE = new Set([
  'TypeError',
  'ReferenceError',
  'RangeError',
]);

const IDENTIFIER = String.raw`[A-Za-z_$][\w$]{0,60}`;

// Messages quote records, and even the engine echoes values into these types,
// so only whole messages made of identifiers are kept
const SAFE_MESSAGE_PATTERNS = [
  String.raw`Cannot (read|set) properties of (undefined|null) \((reading|setting) '${IDENTIFIER}'\)`,
  String.raw`${IDENTIFIER}(\.${IDENTIFIER})* is not (defined|a function|iterable|a constructor)`,
  String.raw`Cannot access '${IDENTIFIER}' before initialization`,
  doNotTranslate('Maximum call stack size exceeded'),
  String.raw`(undefined|null) is not an object \(evaluating '[\w$.?]{1,100}'\)`,
].map((pattern) => new RegExp(`^${pattern}$`));

// The type is `error.name`, which app code can set to the message
const TYPE_PATTERN = /^[A-Za-z]*(Error|Errors|Exception|Rejection)$/;

export const scrubExceptionType = (type: unknown): string =>
  isString(type) && TYPE_PATTERN.test(type) ? type : doNotTranslate('Error');

export const scrubExceptionMessage = (
  message: unknown,
  type: unknown,
): string =>
  isString(type) &&
  TYPES_WITH_MESSAGE.has(type) &&
  isString(message) &&
  SAFE_MESSAGE_PATTERNS.some((pattern) => pattern.test(message))
    ? message
    : doNotTranslate('message withheld');
