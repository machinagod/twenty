import { type CapturedNetworkRequest } from 'posthog-js';

import { redactCredentialPath } from '@/staff-telemetry/utils/redactCredentialPath';
import { scrubUrl } from '@/staff-telemetry/utils/scrubUrl';

export const scrubCapturedNetworkRequest = ({
  requestHeaders: _requestHeaders,
  requestBody: _requestBody,
  responseHeaders: _responseHeaders,
  responseBody: _responseBody,
  ...request
}: CapturedNetworkRequest): CapturedNetworkRequest => ({
  ...request,
  name: redactCredentialPath(scrubUrl(request.name)),
});
