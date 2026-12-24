import { isString } from '@sniptt/guards';
import { isDefined } from 'twenty-shared/utils';

import { type StaffRequestFailure } from '@/staff-telemetry/types/StaffRequestFailure';
import { redactCredentialPath } from '@/staff-telemetry/utils/redactCredentialPath';
import { scrubPath } from '@/staff-telemetry/utils/scrubPath';

type InstrumentStaffFetchArgs = {
  fetchFunction: typeof fetch;
  apiOrigin: string;
  onFailure: (failure: StaffRequestFailure) => void;
};

export const instrumentStaffFetch = ({
  fetchFunction,
  apiOrigin,
  onFailure,
}: InstrumentStaffFetchArgs): typeof fetch => {
  let isPageUnloading = false;

  window.addEventListener('pagehide', () => {
    isPageUnloading = true;
  });
  window.addEventListener('pageshow', () => {
    isPageUnloading = false;
  });

  return async (input, init) => {
    const startedAt = performance.now();
    const request = isString(input) || input instanceof URL ? undefined : input;

    const report = (status: number) => {
      try {
        const url = new URL(
          request?.url ?? String(input),
          window.location.origin,
        );

        if (url.origin !== apiOrigin) {
          return;
        }

        onFailure({
          method: (init?.method ?? request?.method ?? 'GET').toUpperCase(),
          path: redactCredentialPath(scrubPath(url.pathname)),
          status,
          duration_ms: Math.round(performance.now() - startedAt),
        });
      } catch {
        // Reporting must not change what the caller receives
      }
    };

    try {
      const response = await fetchFunction(input, init);

      if (response.status >= 400) {
        report(response.status);
      }

      return response;
    } catch (error) {
      const signal = init?.signal ?? request?.signal;
      const isAborted =
        signal?.aborted === true ||
        (isDefined(error) && (error as Error).name === 'AbortError');

      if (!isAborted && !isPageUnloading) {
        report(0);
      }

      throw error;
    }
  };
};
