import { getSentryProfilingIntegrations } from 'src/engine/core-modules/exception-handler/utils/get-sentry-profiling-integrations.util';

describe('getSentryProfilingIntegrations', () => {
  const profilingIntegration = { name: 'ProfilingIntegration' };
  let nodeProfilingIntegration: jest.Mock;
  let loadSentryProfilingNode: jest.Mock;

  beforeEach(() => {
    nodeProfilingIntegration = jest.fn().mockReturnValue(profilingIntegration);
    loadSentryProfilingNode = jest
      .fn()
      .mockReturnValue({ nodeProfilingIntegration });
  });

  it('should load the profiler and return its integration on Node', () => {
    expect(
      getSentryProfilingIntegrations({
        isBunRuntime: false,
        loadSentryProfilingNode,
      }),
    ).toEqual([profilingIntegration]);
    expect(loadSentryProfilingNode).toHaveBeenCalledTimes(1);
    expect(nodeProfilingIntegration).toHaveBeenCalledTimes(1);
  });

  it('should not load the profiler native addon on Bun', () => {
    expect(
      getSentryProfilingIntegrations({
        isBunRuntime: true,
        loadSentryProfilingNode,
      }),
    ).toEqual([]);
    expect(loadSentryProfilingNode).not.toHaveBeenCalled();
  });

  it('should detect the runtime from process.versions by default', () => {
    expect(getSentryProfilingIntegrations({ loadSentryProfilingNode })).toEqual(
      typeof process.versions.bun === 'string' ? [] : [profilingIntegration],
    );
  });

  it('should require @sentry/profiling-node by default', () => {
    const [integration] = getSentryProfilingIntegrations({
      isBunRuntime: false,
    });

    expect(integration?.name).toBe('ProfilingIntegration');
  });
});
