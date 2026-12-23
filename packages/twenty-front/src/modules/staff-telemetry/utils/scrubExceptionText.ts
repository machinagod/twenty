import { isString } from '@sniptt/guards';
import { doNotTranslate } from 'twenty-shared/i18n';

import { redactEmails } from '@/staff-telemetry/utils/redactEmails';

// Messages quote records (a rewrapped GraphQL error is a plain Error), so only
// those the JavaScript engine writes itself are kept.
const TYPES_WITH_MESSAGE = new Set([
  'TypeError',
  'ReferenceError',
  'RangeError',
]);

// The type is `error.name`, which app code can set to the message
const TYPE_PATTERN = /^[A-Za-z]*(Error|Errors|Exception|Rejection)$/;

const URL_QUERY_PATTERN = /([^\s"'<>?#]*\/[^\s"'<>?#]*)[?#][^\s"'<>]*/g;

export const scrubExceptionType = (type: unknown): string =>
  isString(type) && TYPE_PATTERN.test(type) ? type : doNotTranslate('Error');

export const scrubExceptionMessage = (
  message: unknown,
  type: unknown,
): string =>
  isString(type) && TYPES_WITH_MESSAGE.has(type) && isString(message)
    ? redactEmails(message.replace(URL_QUERY_PATTERN, '$1'))
    : doNotTranslate('message withheld');
