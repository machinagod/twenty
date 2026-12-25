import { EventEmitter } from 'events';

import { trace } from '@opentelemetry/api';
import { type Request, type Response } from 'express';

import {
  reportServerExceptions,
  reportServerLog,
  startServerTelemetry,
  stopServerTelemetry,
  traceJob,
  traceRequest,
} from 'src/engine/core-modules/server-telemetry/server-telemetry';

const mockExport = jest.fn();
const mockPostHog = {
  captureLog: jest.fn(),
  captureException: jest.fn(),
  shutdown: jest.fn(),
};

jest.mock('posthog-node', () => ({ PostHog: jest.fn(() => mockPostHog) }));
jest.mock('@opentelemetry/instrumentation-pg', () => ({
  PgInstrumentation: jest.fn(() => ({ setTracerProvider: jest.fn() })),
}));
jest.mock('@opentelemetry/exporter-trace-otlp-proto', () => ({
  OTLPTraceExporter: jest.fn(() => ({
    export: (spans: unknown[], done: (result: { code: number }) => void) => {
      mockExport(spans);
      done({ code: 0 });
    },
    shutdown: async () => undefined,
  })),
}));

const SESSION = '019b0c5e-7a51-7a52-8f0e-3f1c4a5b6c7d';
const JOB = { queueName: 'mail', name: 'SendMail', attemptsMade: 0 };

const serve = ({
  request = {},
  status = 200,
  contentType = 'application/json',
  handler = () => {},
}: {
  request?: Partial<Request>;
  status?: number;
  contentType?: string;
  handler?: () => void;
}) => {
  const response = Object.assign(new EventEmitter(), {
    statusCode: status,
    getHeader: () => contentType,
  });
  const next = jest.fn(handler);

  traceRequest(
    {
      method: 'POST',
      path: '/graphql',
      originalUrl: '/graphql',
      headers: {},
      ...request,
    } as Request,
    response as unknown as Response,
    next,
  );
  response.emit('close');

  return next;
};

const sentSpans = async () => {
  await stopServerTelemetry();

  return mockExport.mock.calls.flatMap(([spans]) => spans);
};

describe('server telemetry', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    mockPostHog.shutdown.mockResolvedValue(undefined);
  });

  afterEach(async () => {
    await stopServerTelemetry();
    trace.disable();
    jest.restoreAllMocks();
  });

  describe('when no key is set', () => {
    it('should only pass requests and jobs through', async () => {
      expect(startServerTelemetry({})).toBe(false);
      expect(serve({})).toHaveBeenCalledTimes(1);
      await expect(traceJob(JOB, async () => 'done')).resolves.toBe('done');
      reportServerLog({ level: 'warn', message: 'x', parameters: [] });
      reportServerExceptions([new Error('x')]);

      expect(mockPostHog.captureLog).not.toHaveBeenCalled();
      expect(mockPostHog.captureException).not.toHaveBeenCalled();
      expect(await sentSpans()).toEqual([]);
    });
  });

  describe('when a key is set', () => {
    beforeEach(() => {
      startServerTelemetry({ SERVER_POSTHOG_KEY: 'phc_x' });
    });

    it('should start once', () => {
      expect(startServerTelemetry({ SERVER_POSTHOG_KEY: 'phc_x' })).toBe(false);
    });

    it('should describe a request without its data', async () => {
      serve({
        request: {
          originalUrl: '/rest/people/ana@x.pt?name=Ana',
          headers: { 'x-posthog-session-id': SESSION, cookie: 'sid=1' },
        },
      });

      const [span] = await sentSpans();

      expect(span.name).toBe('POST /rest/people/:x');
      expect(span.attributes).toEqual({
        'http.request.method': 'POST',
        'http.route': '/rest/people/:x',
        'http.response.status_code': 200,
        caller: 'none',
        sessionId: SESSION,
        'sample.reason': 'summary',
        'sample.kept': 0,
      });
    });

    it('should tie logs and exceptions to the failed request', async () => {
      const error = new Error('boom');

      serve({
        request: { body: { operationName: 'FindPeople' } },
        status: 500,
        handler: () => {
          reportServerLog({ level: 'error', message: error, parameters: [] });
          reportServerExceptions([error]);
        },
      });

      const [span] = await sentSpans();
      const { traceId, spanId } = span.spanContext();

      expect(span.name).toBe('POST /graphql FindPeople');
      expect(span.attributes['sample.reason']).toBe('error');
      expect(mockPostHog.captureLog).toHaveBeenCalledWith(
        expect.objectContaining({
          body: 'boom',
          trace_id: traceId,
          span_id: spanId,
        }),
      );
      expect(mockPostHog.captureException).toHaveBeenCalledWith(
        error,
        'server:twenty-server',
        { $trace_id: traceId, $span_id: spanId },
      );
    });

    it('should mark open streams and skip health checks', async () => {
      serve({ contentType: 'text/event-stream; charset=utf-8' });
      expect(serve({ request: { path: '/healthz' } })).toHaveBeenCalled();

      const spans = await sentSpans();

      expect(spans).toHaveLength(1);
      expect(spans[0].attributes.stream).toBe(true);
    });

    it('should report a failed job and hand its error back', async () => {
      const error = new Error('no customer ana@x.pt');

      await expect(
        traceJob(JOB, async () => {
          throw error;
        }),
      ).rejects.toBe(error);

      const [span] = await sentSpans();

      expect(span.name).toBe('SendMail');
      expect(span.status.message).toBe('no customer redacted');
      expect(span.attributes).toMatchObject({
        'messaging.destination.name': 'mail',
        'job.attempt': 1,
        'error.type': 'Error',
        'sample.reason': 'error',
      });
    });

    it('should never fail because of PostHog', async () => {
      mockPostHog.captureLog.mockImplementation(() => {
        throw new Error('queue full');
      });
      mockPostHog.captureException.mockImplementation(() => {
        throw new Error('queue full');
      });

      expect(() => {
        reportServerLog({ level: 'warn', message: 'x', parameters: [] });
        reportServerExceptions([new Error('x')]);
      }).not.toThrow();
    });
  });
});
