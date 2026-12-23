import { isNumber, isString } from '@sniptt/guards';
import { isPlainObject } from 'twenty-shared/utils';

import { redactEmails } from '@/staff-telemetry/utils/redactEmails';
import {
  scrubExceptionMessage,
  scrubExceptionType,
} from '@/staff-telemetry/utils/scrubExceptionText';
import { scrubUrl } from '@/staff-telemetry/utils/scrubUrl';

// posthog-js parses every line of `error.stack` as a frame, including the lines
// of a multi-line message. Real frames carry a script URL, line and column that
// the message does not spell out. The URL is required because `stack` keeps the
// old lines when `message` is reassigned.
const SCRIPT_URL_PATTERN = /^https?:\/\//;

const isRealFrame = (
  frame: unknown,
  message: string,
): frame is Record<string, unknown> => {
  if (!isPlainObject(frame)) {
    return false;
  }

  const { filename, lineno, colno } = frame as Record<string, unknown>;

  return (
    isString(filename) &&
    SCRIPT_URL_PATTERN.test(filename) &&
    isNumber(lineno) &&
    isNumber(colno) &&
    !message.includes(`${filename}:${lineno}:${colno}`)
  );
};

const scrubFrame = (frame: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(frame).map(([key, value]) => {
      if (!isString(value)) {
        return [key, value];
      }

      const isLocation = key === 'filename' || key === 'abs_path';

      return [key, isLocation ? scrubUrl(value) : redactEmails(value)];
    }),
  );

const scrubStacktrace = (stacktrace: unknown, message: string) => {
  if (!isPlainObject(stacktrace)) {
    return undefined;
  }

  const { type, frames } = stacktrace as Record<string, unknown>;

  if (!Array.isArray(frames)) {
    return undefined;
  }

  return {
    type,
    frames: frames
      .filter((frame) => isRealFrame(frame, message))
      .map(scrubFrame),
  };
};

export const scrubException = (exception: Record<string, unknown>) => {
  const { type, value, mechanism, stacktrace } = exception;
  const scrubbedStacktrace = scrubStacktrace(
    stacktrace,
    isString(value) ? value : '',
  );

  return {
    type: scrubExceptionType(type),
    value: scrubExceptionMessage(value, type),
    ...(mechanism !== undefined && { mechanism }),
    ...(scrubbedStacktrace && { stacktrace: scrubbedStacktrace }),
  };
};
