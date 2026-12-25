import { isString } from '@sniptt/guards';

export const getErrorType = (name: unknown): string =>
  isString(name) && /^[A-Za-z][A-Za-z0-9_]{0,60}$/.test(name) ? name : 'Error';
