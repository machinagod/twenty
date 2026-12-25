import { type Attributes } from '@opentelemetry/api';
import { type ReadableSpan } from '@opentelemetry/sdk-trace-base';
import { isNonEmptyString, isString } from '@sniptt/guards';
import { isDefined } from 'twenty-shared/utils';

import { getErrorType } from 'src/engine/core-modules/server-telemetry/utils/get-error-type.util';
import { scrubServerMessage } from 'src/engine/core-modules/server-telemetry/utils/scrub-server-message.util';
import { scrubSqlText } from 'src/engine/core-modules/server-telemetry/utils/scrub-sql-text.util';

// Written by our own request and job wrappers, which check them
const OWN_ATTRIBUTES = [
  'http.request.method',
  'http.route',
  'http.response.status_code',
  'graphql.operation.name',
  'messaging.destination.name',
  'job.name',
  'job.attempt',
  'caller',
  'stream',
  'sessionId',
];

const isDatabaseSpan = (span: ReadableSpan) =>
  isDefined(span.attributes['db.system']) ||
  isDefined(span.attributes['db.system.name']);

const cleanAttributes = (span: ReadableSpan): Attributes => {
  if (isDatabaseSpan(span)) {
    const text = scrubSqlText(
      span.attributes['db.query.text'] ?? span.attributes['db.statement'],
    );

    return {
      'db.system.name': 'postgresql',
      ...(isDefined(text) && { 'db.query.text': text }),
    };
  }

  return Object.fromEntries(
    OWN_ATTRIBUTES.filter((key) => isDefined(span.attributes[key])).map(
      (key) => [key, span.attributes[key]],
    ),
  );
};

// The instrumentation puts the database's name after the verb
const cleanName = (span: ReadableSpan) =>
  isDatabaseSpan(span) ? span.name.split(' ', 1)[0].slice(0, 60) : span.name;

export const cleanSpan = (
  span: ReadableSpan,
  extraAttributes: Attributes = {},
): ReadableSpan => {
  const errorType = span.events.find(({ name }) => name === 'exception')
    ?.attributes?.['exception.type'];

  return {
    name: cleanName(span),
    kind: span.kind,
    spanContext: () => span.spanContext(),
    parentSpanContext: span.parentSpanContext,
    startTime: span.startTime,
    endTime: span.endTime,
    duration: span.duration,
    ended: span.ended,
    status: {
      code: span.status.code,
      ...(isNonEmptyString(span.status.message) && {
        message: scrubServerMessage(span.status.message).slice(0, 300),
      }),
    },
    attributes: {
      ...cleanAttributes(span),
      ...(isString(errorType) && { 'error.type': getErrorType(errorType) }),
      ...extraAttributes,
    },
    links: [],
    events: [],
    resource: span.resource,
    instrumentationScope: span.instrumentationScope,
    droppedAttributesCount: 0,
    droppedEventsCount: 0,
    droppedLinksCount: 0,
  };
};
