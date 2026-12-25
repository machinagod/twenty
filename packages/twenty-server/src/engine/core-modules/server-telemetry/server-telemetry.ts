import {
  context,
  type Span,
  SpanKind,
  SpanStatusCode,
  trace,
} from '@opentelemetry/api';
import { AsyncLocalStorageContextManager } from '@opentelemetry/context-async-hooks';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-proto';
import { PgInstrumentation } from '@opentelemetry/instrumentation-pg';
import { resourceFromAttributes } from '@opentelemetry/resources';
import {
  BasicTracerProvider,
  BatchSpanProcessor,
} from '@opentelemetry/sdk-trace-base';
import { isString } from '@sniptt/guards';
import { type NextFunction, type Request, type Response } from 'express';
import { PostHog } from 'posthog-node';
import { isDefined } from 'twenty-shared/utils';

import { SERVER_TELEMETRY_LIMITS } from 'src/engine/core-modules/server-telemetry/constants/server-telemetry-limits.constant';
import { SelectiveSpanProcessor } from 'src/engine/core-modules/server-telemetry/selective-span-processor';
import { type ServerLogEntry } from 'src/engine/core-modules/server-telemetry/types/server-log-entry.type';
import { type ServerTelemetryConfig } from 'src/engine/core-modules/server-telemetry/types/server-telemetry-config.type';
import { buildServerLogEntry } from 'src/engine/core-modules/server-telemetry/utils/build-server-log-entry.util';
import { cleanExceptionEvent } from 'src/engine/core-modules/server-telemetry/utils/clean-exception-event.util';
import { getCallerKind } from 'src/engine/core-modules/server-telemetry/utils/get-caller-kind.util';
import { getRequestRoute } from 'src/engine/core-modules/server-telemetry/utils/get-request-route.util';
import { getServerTelemetryConfig } from 'src/engine/core-modules/server-telemetry/utils/get-server-telemetry-config.util';

const REQUEST_TIMEOUT_MS = 5_000;
const SHUTDOWN_TIMEOUT_MS = 3_000;
const HEALTH_PATH = '/healthz';
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

type ServerTelemetry = {
  config: ServerTelemetryConfig;
  posthog: PostHog;
  tracerProvider: BasicTracerProvider;
};

let telemetry: ServerTelemetry | null = null;

const createPostHog = (config: ServerTelemetryConfig) => {
  const labels = {
    app: config.serviceName,
    audience: 'server',
    environment: config.environment,
    version: config.version,
  };

  return new PostHog(config.key, {
    host: config.host,
    requestTimeout: REQUEST_TIMEOUT_MS,
    fetchRetryCount: 1,
    maxQueueSize: 500,
    before_send: (event) => cleanExceptionEvent(event, labels),
    logs: {
      serviceName: config.serviceName,
      serviceVersion: config.version,
      environment: config.environment,
      rateCap: {
        maxLogs: SERVER_TELEMETRY_LIMITS.logsPerMinute,
        windowMs: 60_000,
      },
    },
  });
};

const createTracerProvider = (config: ServerTelemetryConfig) =>
  new BasicTracerProvider({
    resource: resourceFromAttributes({
      'service.name': config.serviceName,
      'service.version': config.version,
      'deployment.environment.name': config.environment,
    }),
    spanProcessors: [
      new SelectiveSpanProcessor({
        limits: SERVER_TELEMETRY_LIMITS,
        next: new BatchSpanProcessor(
          new OTLPTraceExporter({
            url: `${config.host}/i/v1/traces`,
            headers: { Authorization: `Bearer ${config.key}` },
            timeoutMillis: REQUEST_TIMEOUT_MS,
          }),
          { maxQueueSize: 2_048, exportTimeoutMillis: REQUEST_TIMEOUT_MS },
        ),
      }),
    ],
  });

// Must run before anything loads pg. Whatever goes wrong here, the process starts and works as usual.
export const startServerTelemetry = (
  environment: Record<string, string | undefined> = process.env,
): boolean => {
  try {
    const config = getServerTelemetryConfig(environment);

    if (!isDefined(config) || isDefined(telemetry)) {
      return false;
    }

    const tracerProvider = createTracerProvider(config);

    context.setGlobalContextManager(
      new AsyncLocalStorageContextManager().enable(),
    );
    trace.setGlobalTracerProvider(tracerProvider);
    new PgInstrumentation({ requireParentSpan: true }).setTracerProvider(
      tracerProvider,
    );
    telemetry = { config, tracerProvider, posthog: createPostHog(config) };

    return true;
  } catch {
    return false;
  }
};

export const stopServerTelemetry = async (): Promise<void> => {
  if (!isDefined(telemetry)) {
    return;
  }

  const { posthog, tracerProvider } = telemetry;

  telemetry = null;

  let timeout: NodeJS.Timeout | undefined;

  await Promise.race([
    Promise.allSettled([
      posthog.shutdown(SHUTDOWN_TIMEOUT_MS),
      tracerProvider.shutdown(),
    ]),
    new Promise((resolve) => {
      timeout = setTimeout(resolve, SHUTDOWN_TIMEOUT_MS);
    }),
  ]);
  clearTimeout(timeout);
};

const getActiveSpanContext = () => trace.getActiveSpan()?.spanContext();

export const reportServerLog = (args: {
  level: ServerLogEntry['level'];
  message: unknown;
  parameters: unknown[];
}): void => {
  if (!isDefined(telemetry)) {
    return;
  }

  try {
    const entry = buildServerLogEntry(args);
    const spanContext = getActiveSpanContext();

    if (isDefined(entry)) {
      telemetry.posthog.captureLog({
        ...entry,
        ...(isDefined(spanContext) && {
          trace_id: spanContext.traceId,
          span_id: spanContext.spanId,
        }),
      });
    }
  } catch {
    // Telemetry never breaks what was being logged
  }
};

export const reportServerExceptions = (
  exceptions: ReadonlyArray<unknown>,
): void => {
  if (!isDefined(telemetry)) {
    return;
  }

  try {
    const spanContext = getActiveSpanContext();

    for (const exception of exceptions.slice(0, 5)) {
      telemetry.posthog.captureException(
        exception,
        `server:${telemetry.config.serviceName}`,
        isDefined(spanContext)
          ? { $trace_id: spanContext.traceId, $span_id: spanContext.spanId }
          : {},
      );
    }
  } catch {
    // Telemetry never hides the exception it was given
  }
};

const getOperationName = (body: unknown): string | undefined => {
  const operationName = (body as { operationName?: unknown } | undefined)
    ?.operationName;

  return isString(operationName) && /^\w{1,80}$/.test(operationName)
    ? operationName
    : undefined;
};

const finishRequestSpan = (
  span: Span,
  request: Request,
  response: Response,
) => {
  const operationName = getOperationName(request.body);
  const route = getRequestRoute(request.originalUrl);

  span.updateName(
    [request.method, route, operationName].filter(isDefined).join(' '),
  );
  span.setAttributes({
    'http.request.method': request.method,
    'http.route': route,
    'http.response.status_code': response.statusCode,
    caller: getCallerKind(request.headers['user-agent']),
    ...(isDefined(operationName) && {
      'graphql.operation.name': operationName,
    }),
    ...(String(response.getHeader('content-type')).startsWith(
      'text/event-stream',
    ) && { stream: true }),
  });

  const sessionId = request.headers['x-posthog-session-id'];

  if (isString(sessionId) && UUID.test(sessionId)) {
    span.setAttribute('sessionId', sessionId);
  }

  if (response.statusCode >= 500) {
    span.setStatus({ code: SpanStatusCode.ERROR });
  }
};

export const traceRequest = (
  request: Request,
  response: Response,
  next: NextFunction,
): void => {
  if (!isDefined(telemetry) || request.path === HEALTH_PATH) {
    next();

    return;
  }

  const span = trace
    .getTracer('server')
    .startSpan('request', { kind: SpanKind.SERVER });

  response.once('close', () => {
    try {
      finishRequestSpan(span, request, response);
    } finally {
      span.end();
    }
  });
  context.with(trace.setSpan(context.active(), span), next);
};

export const traceJob = async <Result>(
  job: { queueName: string; name: string; attemptsMade: number },
  run: () => Promise<Result>,
): Promise<Result> => {
  if (!isDefined(telemetry)) {
    return run();
  }

  return trace.getTracer('worker').startActiveSpan(
    job.name,
    {
      kind: SpanKind.CONSUMER,
      attributes: {
        'messaging.destination.name': job.queueName,
        'job.name': job.name,
        'job.attempt': job.attemptsMade + 1,
      },
    },
    async (span) => {
      try {
        return await run();
      } catch (error) {
        span.recordException(error as Error);
        span.setStatus({
          code: SpanStatusCode.ERROR,
          message: (error as Error)?.message,
        });
        throw error;
      } finally {
        span.end();
      }
    },
  );
};
