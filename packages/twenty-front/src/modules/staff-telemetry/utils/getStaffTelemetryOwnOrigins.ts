import { REACT_APP_SERVER_BASE_URL } from '~/config';

export const getStaffTelemetryOwnOrigins = (): string[] => [
  window.location.origin,
  new URL(REACT_APP_SERVER_BASE_URL, window.location.origin).origin,
];
