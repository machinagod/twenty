type SentryProfilingNodeModule = typeof import('@sentry/profiling-node');

type SentryProfilingIntegration = ReturnType<
  SentryProfilingNodeModule['nodeProfilingIntegration']
>;

// @sentry/profiling-node loads a V8-ABI native addon as soon as it is imported.
// It is required here, only once Sentry is enabled, so a server without Sentry
// never loads the addon, and it is skipped on Bun, where that addon crashes the
// process at load.
export const getSentryProfilingIntegrations = ({
  isBunRuntime = typeof process.versions.bun === 'string',
  loadSentryProfilingNode = (): SentryProfilingNodeModule =>
    require('@sentry/profiling-node'),
}: {
  isBunRuntime?: boolean;
  loadSentryProfilingNode?: () => SentryProfilingNodeModule;
} = {}): SentryProfilingIntegration[] => {
  if (isBunRuntime) {
    return [];
  }

  return [loadSentryProfilingNode().nodeProfilingIntegration()];
};
