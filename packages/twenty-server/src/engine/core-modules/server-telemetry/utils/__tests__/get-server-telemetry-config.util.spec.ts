import { getServerTelemetryConfig } from 'src/engine/core-modules/server-telemetry/utils/get-server-telemetry-config.util';

describe('getServerTelemetryConfig', () => {
  it('should be off unless a project key is set', () => {
    expect(getServerTelemetryConfig({})).toBeNull();
    expect(getServerTelemetryConfig({ SERVER_POSTHOG_KEY: ' ' })).toBeNull();
    expect(getServerTelemetryConfig({ SERVER_POSTHOG_KEY: 'off' })).toBeNull();
  });

  it('should fill in what is not set', () => {
    expect(getServerTelemetryConfig({ SERVER_POSTHOG_KEY: 'phc_x' })).toEqual({
      key: 'phc_x',
      host: 'https://eu.i.posthog.com',
      serviceName: 'twenty-server',
      environment: 'production',
      version: 'unknown',
    });
    expect(
      getServerTelemetryConfig({
        SERVER_POSTHOG_KEY: 'phc_x',
        SERVER_POSTHOG_HOST: 'http://localhost:4999/',
        SERVER_POSTHOG_ENVIRONMENT: 'test',
        OTEL_SERVICE_NAME: 'worker',
        APP_VERSION: '1',
      }),
    ).toEqual({
      key: 'phc_x',
      host: 'http://localhost:4999',
      serviceName: 'worker',
      environment: 'test',
      version: '1',
    });
  });
});
