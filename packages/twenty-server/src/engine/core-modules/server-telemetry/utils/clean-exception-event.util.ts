import { isArray, isString } from '@sniptt/guards';
import { isDefined } from 'twenty-shared/utils';

import { getErrorType } from 'src/engine/core-modules/server-telemetry/utils/get-error-type.util';
import { scrubServerMessage } from 'src/engine/core-modules/server-telemetry/utils/scrub-server-message.util';

type Properties = Record<string, unknown>;

const FRAME_KEYS = [
  'platform',
  'function',
  'module',
  'lineno',
  'colno',
  'in_app',
  'lang',
];

const EVENT_KEYS = [
  '$exception_level',
  '$lib',
  '$lib_version',
  '$is_server',
  '$geoip_disable',
  '$trace_id',
  '$span_id',
  'handled',
];

const pick = (source: Properties, keys: string[]): Properties =>
  Object.fromEntries(
    keys
      .filter((key) => isDefined(source[key]))
      .map((key) => [key, source[key]]),
  );

// The source lines of the file are not sent
const cleanFrame = (frame: Properties): Properties => ({
  ...pick(frame, FRAME_KEYS),
  ...(isString(frame.filename) && {
    filename: frame.filename.replace(/^.*\/node_modules\//, 'node_modules/'),
  }),
});

const cleanException = (exception: Properties): Properties => {
  const stacktrace = exception.stacktrace as
    | { type?: string; frames?: Properties[] }
    | undefined;

  return {
    type: getErrorType(exception.type),
    value: scrubServerMessage(exception.value).slice(0, 500),
    mechanism: exception.mechanism,
    ...(isArray(stacktrace?.frames) && {
      stacktrace: {
        type: stacktrace.type,
        frames: stacktrace.frames.slice(-50).map(cleanFrame),
      },
    }),
  };
};

// Exceptions only, rebuilt from the parts that are allowed
export const cleanExceptionEvent = <
  Event extends { event: string; properties?: Properties },
>(
  event: Event | null,
  labels: Record<string, string>,
): Event | null => {
  if (event?.event !== '$exception') {
    return null;
  }

  const properties = event.properties ?? {};
  const exceptions = (properties.$exception_list ?? []) as Properties[];

  return {
    ...event,
    properties: {
      ...labels,
      ...pick(properties, EVENT_KEYS),
      $exception_list: exceptions.slice(0, 5).map(cleanException),
      $process_person_profile: false,
    },
  };
};
