import {
  type ReadableSpan,
  type SpanProcessor,
} from '@opentelemetry/sdk-trace-base';
import { SpanKind, SpanStatusCode } from '@opentelemetry/api';
import { isDefined } from 'twenty-shared/utils';

import { type SERVER_TELEMETRY_LIMITS } from 'src/engine/core-modules/server-telemetry/constants/server-telemetry-limits.constant';
import { MinuteBudget } from 'src/engine/core-modules/server-telemetry/minute-budget';
import { cleanSpan } from 'src/engine/core-modules/server-telemetry/utils/clean-span.util';

type FollowedTrace = { rootSpanId: string; spans: ReadableSpan[] };

type SelectiveSpanProcessorArgs = {
  next: SpanProcessor;
  limits: Omit<typeof SERVER_TELEMETRY_LIMITS, 'logsPerMinute'>;
  now?: () => number;
  random?: () => number;
};

const getDurationMs = ({ duration }: ReadableSpan) =>
  duration[0] * 1_000 + duration[1] / 1e6;

const bySlowest = (first: ReadableSpan, second: ReadableSpan) =>
  getDurationMs(second) - getDurationMs(first);

// Every request and job keeps its own span; the steps inside go along only when it failed, was slow or is in the sample
export class SelectiveSpanProcessor implements SpanProcessor {
  private readonly followedTraces = new Map<string, FollowedTrace>();
  private readonly next: SpanProcessor;
  private readonly limits: SelectiveSpanProcessorArgs['limits'];
  private readonly random: () => number;
  private readonly traceBudget: MinuteBudget;
  private readonly detailBudget: MinuteBudget;

  constructor({
    next,
    limits,
    now,
    random = Math.random,
  }: SelectiveSpanProcessorArgs) {
    this.next = next;
    this.limits = limits;
    this.random = random;
    this.traceBudget = new MinuteBudget({
      perMinute: limits.tracesPerMinute,
      burst: limits.tracesBurst,
      now,
    });
    this.detailBudget = new MinuteBudget({
      perMinute: limits.detailSpansPerMinute,
      burst: limits.detailSpansBurst,
      now,
    });
  }

  onStart(span: Pick<ReadableSpan, 'spanContext'>): void {
    const { traceId, spanId } = span.spanContext();

    if (
      !this.followedTraces.has(traceId) &&
      this.followedTraces.size < this.limits.tracesFollowedAtOnce
    ) {
      this.followedTraces.set(traceId, { rootSpanId: spanId, spans: [] });
    }
  }

  onEnd(span: ReadableSpan): void {
    try {
      const { traceId, spanId } = span.spanContext();
      const trace = this.followedTraces.get(traceId);

      if (isDefined(trace) && trace.rootSpanId !== spanId) {
        this.hold(trace, span);
      } else if (isDefined(trace) || !isDefined(span.parentSpanContext)) {
        this.followedTraces.delete(traceId);
        this.finish(span, trace?.spans ?? []);
      }
    } catch {
      // Telemetry never breaks a request
    }
  }

  forceFlush(): Promise<void> {
    return this.next.forceFlush();
  }

  shutdown(): Promise<void> {
    return this.next.shutdown();
  }

  // Only the slowest are sent, so a long trace need not be held whole
  private hold(trace: FollowedTrace, span: ReadableSpan) {
    trace.spans.push(span);

    if (trace.spans.length >= this.limits.spansPerTrace * 4) {
      trace.spans = trace.spans
        .sort(bySlowest)
        .slice(0, this.limits.spansPerTrace);
    }
  }

  private finish(root: ReadableSpan, steps: ReadableSpan[]) {
    // Statements run outside any request or job are housekeeping
    if (root.kind === SpanKind.CLIENT || this.traceBudget.take(1) === 0) {
      return;
    }

    const reason = this.getDetailReason(root);
    const wanted = isDefined(reason)
      ? steps.sort(bySlowest).slice(0, this.limits.spansPerTrace)
      : [];
    const sent = wanted.slice(0, this.detailBudget.take(wanted.length));

    this.next.onEnd(
      cleanSpan(root, {
        'sample.reason': reason ?? 'summary',
        'sample.kept': sent.length,
      }),
    );
    sent.forEach((span) => this.next.onEnd(cleanSpan(span)));
  }

  private getDetailReason(
    root: ReadableSpan,
  ): 'error' | 'slow' | 'sample' | null {
    if (root.status.code === SpanStatusCode.ERROR) {
      return 'error';
    }

    // Jobs and open streams last long as a matter of course
    const isRequest =
      root.kind === SpanKind.SERVER && root.attributes.stream !== true;

    if (isRequest && getDurationMs(root) >= this.limits.slowMs) {
      return 'slow';
    }

    return this.random() < this.limits.detailSampleRate ? 'sample' : null;
  }
}
