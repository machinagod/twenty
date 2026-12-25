import { isDefined } from 'twenty-shared/utils';

import { instrumentStaffConsole } from '@/staff-telemetry/services/instrumentStaffConsole';
import { instrumentStaffFetch } from '@/staff-telemetry/services/instrumentStaffFetch';
import { staffTelemetry } from '@/staff-telemetry/services/staffTelemetry';
import { getBrowserStaffTelemetryConfig } from '@/staff-telemetry/utils/getBrowserStaffTelemetryConfig';
import { REACT_APP_SERVER_BASE_URL } from '~/config';

// Before the first render, so that clients holding on to fetch or console get the wrapper
export const initializeStaffTelemetry = () => {
  if (!isDefined(getBrowserStaffTelemetryConfig())) {
    return;
  }

  window.fetch = instrumentStaffFetch({
    fetchFunction: window.fetch.bind(window),
    apiOrigin: new URL(REACT_APP_SERVER_BASE_URL, window.location.origin)
      .origin,
    onFailure: staffTelemetry.captureRequestFailure,
    getSessionId: staffTelemetry.getSessionId,
  });

  instrumentStaffConsole({
    target: window.console,
    onLog: staffTelemetry.captureConsoleLog,
  });
};
