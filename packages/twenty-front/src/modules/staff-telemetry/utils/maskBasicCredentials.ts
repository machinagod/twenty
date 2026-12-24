import { hideText } from '@/staff-telemetry/utils/hideText';

const BASIC_CREDENTIALS_PATTERN =
  /(?<=(?:\b|(?<=\\[nrtbf]))[Bb]asic\s+)(?=[A-Za-z0-9+/]*(?:\d|[a-z][A-Z]|[+/=]))[A-Za-z0-9+/]{8,}={0,2}/g;

export const maskBasicCredentials = (text: string): string =>
  text.replace(BASIC_CREDENTIALS_PATTERN, hideText);
