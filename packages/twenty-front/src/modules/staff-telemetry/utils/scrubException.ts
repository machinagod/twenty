import { isNumber, isString } from '@sniptt/guards';
import { isDefined, isPlainObject } from 'twenty-shared/utils';

import {
  scrubExceptionMessage,
  scrubExceptionType,
} from '@/staff-telemetry/utils/scrubExceptionText';

// posthog-js parses every line of `error.stack` as a frame, including the lines
// of a message, which `stack` keeps even when `message` is reassigned. So a frame
// is sent only when it points at one of our own scripts, rebuilt field by field.
const SCRIPT_PATH_PATTERN = /\.m?js$/;

const FUNCTION_NAME_PATTERN = /^(?:(?:async|new) )?[\w$.<>\[\]]{1,100}$/;

const getOwnScriptUrl = (filename: unknown): string | undefined => {
  if (!isString(filename)) {
    return undefined;
  }

  try {
    const { origin, pathname } = new URL(filename);

    return origin === window.location.origin &&
      SCRIPT_PATH_PATTERN.test(pathname)
      ? `${origin}${pathname}`
      : undefined;
  } catch {
    return undefined;
  }
};

const scrubFrame = (frame: unknown) => {
  if (!isPlainObject(frame)) {
    return undefined;
  }

  const {
    platform,
    filename,
    function: functionName,
    lineno,
    colno,
    in_app,
    chunk_id,
  } = frame as Record<string, unknown>;
  const scriptUrl = getOwnScriptUrl(filename);

  if (!isDefined(scriptUrl) || !isNumber(lineno) || !isNumber(colno)) {
    return undefined;
  }

  return {
    platform,
    filename: scriptUrl,
    function:
      isString(functionName) && FUNCTION_NAME_PATTERN.test(functionName)
        ? functionName
        : '?',
    lineno,
    colno,
    in_app,
    ...(isDefined(chunk_id) && { chunk_id }),
  };
};

const scrubStacktrace = (stacktrace: unknown) => {
  if (!isPlainObject(stacktrace)) {
    return undefined;
  }

  const { type, frames } = stacktrace as Record<string, unknown>;

  if (!Array.isArray(frames)) {
    return undefined;
  }

  return { type, frames: frames.map(scrubFrame).filter(isDefined) };
};

export const scrubException = (exception: Record<string, unknown>) => {
  const { type, value, mechanism, stacktrace } = exception;
  const scrubbedStacktrace = scrubStacktrace(stacktrace);

  return {
    type: scrubExceptionType(type),
    value: scrubExceptionMessage(value, type),
    ...(mechanism !== undefined && { mechanism }),
    ...(scrubbedStacktrace && { stacktrace: scrubbedStacktrace }),
  };
};
