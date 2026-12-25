import { SpanKind } from '@opentelemetry/api';
import { type ReadableSpan } from '@opentelemetry/sdk-trace-base';

import { MinuteBudget } from 'src/engine/core-modules/server-telemetry/minute-budget';
import { SelectiveSpanProcessor } from 'src/engine/core-modules/server-telemetry/selective-span-processor';

const LIMITS = {
  slowMs: 1_000,
  detailSampleRate: 0.02,
  spansPerTrace: 3,
  tracesFollowedAtOnce: 10,
  tracesPerMinute: 60,
  tracesBurst: 100,
  detailSpansPerMinute: 6,
  detailSpansBurst: 5,
};

const buildSpan = ({
  id,
  traceId = 'a',
  parentId,
  kind = SpanKind.INTERNAL,
  durationMs = 1,
  statusCode = 0,
  attributes = {},
}: {
  id: string;
  traceId?: string;
  parentId?: string;
  kind?: SpanKind;
  durationMs?: number;
  statusCode?: number;
  attributes?: ReadableSpan['attributes'];
}) =>
  ({
    name: id,
    kind,
    spanContext: () => ({ traceId, spanId: id, traceFlags: 1 }),
    parentSpanContext: parentId
      ? { traceId, spanId: parentId, traceFlags: 1 }
      : undefined,
    duration: [Math.floor(durationMs / 1_000), (durationMs % 1_000) * 1e6],
    status: { code: statusCode },
    attributes,
    events: [],
  }) as unknown as ReadableSpan;

const setup = ({ random = 0.5, limits = LIMITS } = {}) => {
  let time = 0;
  const next = {
    onStart: jest.fn(),
    onEnd: jest.fn(),
    forceFlush: jest.fn(),
    shutdown: jest.fn(),
  };
  const processor = new SelectiveSpanProcessor({
    next,
    limits,
    now: () => time,
    random: () => random,
  });

  return {
    next,
    processor,
    wait: (durationMs: number) => {
      time += durationMs;
    },
    names: () => next.onEnd.mock.calls.map(([span]) => span.name),
    run: (
      root: Omit<Parameters<typeof buildSpan>[0], 'id'> = {},
      stepCount = 5,
    ) => {
      const { traceId } = root;
      const rootSpan = buildSpan({
        id: 'root',
        kind: SpanKind.SERVER,
        ...root,
      });

      processor.onStart(rootSpan);
      Array.from({ length: stepCount }, (_, index) =>
        buildSpan({
          id: `step ${index}`,
          traceId,
          parentId: 'root',
          durationMs: index,
        }),
      ).forEach((step) => {
        processor.onStart(step);
        processor.onEnd(step);
      });
      processor.onEnd(rootSpan);
    },
  };
};

describe('SelectiveSpanProcessor', () => {
  it('should send one span for an ordinary request, job or open stream', () => {
    const { run, names } = setup();

    run();
    run({ traceId: 'b', kind: SpanKind.CONSUMER, durationMs: 60_000 });
    run({ traceId: 'c', durationMs: 60_000, attributes: { stream: true } });

    expect(names()).toEqual(['root', 'root', 'root']);
  });

  it.each([
    ['slow', { durationMs: 1_500 }, 0.5],
    ['error', { statusCode: 2 }, 0.5],
    ['sample', {}, 0.01],
  ])('should send the slowest steps when %s', (reason, root, random) => {
    const { run, names, next } = setup({ random });

    run(root, 50);

    expect(names()).toEqual(['root', 'step 49', 'step 48', 'step 47']);
    expect(next.onEnd.mock.calls[0][0].attributes).toEqual({
      'sample.reason': reason,
      'sample.kept': 3,
    });
  });

  it('should stay within its budgets, which refill', () => {
    const { run, names, wait } = setup();

    ['a', 'b', 'c'].forEach((traceId) => run({ traceId, durationMs: 1_500 }));
    expect(names()).toHaveLength(3 + 5);
    wait(30_000);
    run({ traceId: 'd', durationMs: 1_500 });
    expect(names()).toHaveLength(3 + 5 + 1 + 3);

    const capped = setup({ limits: { ...LIMITS, tracesBurst: 2 } });

    ['a', 'b', 'c'].forEach((traceId) => capped.run({ traceId }));
    expect(capped.names()).toHaveLength(2);
  });

  it('should leave out statements outside any request, and late steps', () => {
    const { run, processor, names } = setup({
      limits: { ...LIMITS, tracesFollowedAtOnce: 0 },
    });

    run({ kind: SpanKind.CLIENT }, 0);
    processor.onEnd(buildSpan({ id: 'late', parentId: 'root' }));

    expect(names()).toEqual([]);
  });

  it('should never throw, and pass on flush and shutdown', async () => {
    const { run, processor, next } = setup();

    next.onEnd.mockImplementation(() => {
      throw new Error('full');
    });
    expect(() => run()).not.toThrow();
    await processor.forceFlush();
    await processor.shutdown();
    expect(next.forceFlush).toHaveBeenCalled();
    expect(next.shutdown).toHaveBeenCalled();
  });
});

describe('MinuteBudget', () => {
  it('should start full and use the clock by default', () => {
    const budget = new MinuteBudget({ perMinute: 60, burst: 3 });

    expect(budget.take(5)).toBe(3);
    expect(budget.take(1)).toBe(0);
  });
});
