import { getStaffTelemetryConfig } from '@/staff-telemetry/utils/getStaffTelemetryConfig';

export const getBrowserStaffTelemetryConfig = () =>
  getStaffTelemetryConfig({
    environmentVariables: window._env_,
    isProductionBuild: process.env.IS_DEV_ENV === 'false',
    hostname: window.location.hostname,
    isWebdriver: navigator.webdriver === true,
    userAgent: navigator.userAgent,
  });
