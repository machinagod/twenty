import { isNonEmptyString } from '@sniptt/guards';

import { type ServerTelemetryConfig } from 'src/engine/core-modules/server-telemetry/types/server-telemetry-config.type';

// Fork only, see docs/SERVER_TELEMETRY.md. Unset or empty leaves it off.
export const getServerTelemetryConfig = (
  environment: Record<string, string | undefined>,
): ServerTelemetryConfig | null => {
  const key = environment.SERVER_POSTHOG_KEY?.trim();

  if (!isNonEmptyString(key) || !key.startsWith('phc_')) {
    return null;
  }

  return {
    key,
    host: (
      environment.SERVER_POSTHOG_HOST || 'https://eu.i.posthog.com'
    ).replace(/\/+$/, ''),
    serviceName: environment.OTEL_SERVICE_NAME || 'twenty-server',
    environment: environment.SERVER_POSTHOG_ENVIRONMENT || 'production',
    version: environment.APP_VERSION || 'unknown',
  };
};
