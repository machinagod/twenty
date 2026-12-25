import { isString } from '@sniptt/guards';
import { isDefined } from 'twenty-shared/utils';

import { STAFF_SESSION_HEADER } from '@/staff-telemetry/constants/StaffSessionHeader';
import { type StaffRequestFailure } from '@/staff-telemetry/types/StaffRequestFailure';
import { redactCredentialPath } from '@/staff-telemetry/utils/redactCredentialPath';
import { scrubPath } from '@/staff-telemetry/utils/scrubPath';

type InstrumentStaffFetchArgs = {
  fetchFunction: typeof fetch;
  apiOrigin: string;
  onFailure: (failure: StaffRequestFailure) => void;
  getSessionId?: () => string | undefined;
};

export const instrumentStaffFetch = ({
  fetchFunction,
  apiOrigin,
  onFailure,
  getSessionId,
}: InstrumentStaffFetchArgs): typeof fetch => {
  let isPageUnloading = false;

  window.addEventListener('pagehide', () => {
    isPageUnloading = true;
  });
  window.addEventListener('pageshow', () => {
    isPageUnloading = false;
  });

  // Same origin only: elsewhere an extra header would need the other server's consent
  const addSessionHeader = (input: string | URL, init?: RequestInit) => {
    try {
      const url = new URL(String(input), window.location.origin);
      const sessionId = getSessionId?.();

      if (url.origin !== window.location.origin || !isDefined(sessionId)) {
        return init;
      }

      const headers = new Headers(init?.headers);
      headers.set(STAFF_SESSION_HEADER, sessionId);

      return { ...init, headers };
    } catch {
      return init;
    }
  };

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
      const response = await fetchFunction(
        input,
        isString(input) || input instanceof URL
          ? addSessionHeader(input, init)
          : init,
      );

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
