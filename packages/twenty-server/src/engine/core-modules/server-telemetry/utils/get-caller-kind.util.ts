import { isNonEmptyString } from '@sniptt/guards';

export const getCallerKind = (userAgent: string | undefined): string => {
  if (!isNonEmptyString(userAgent)) {
    return 'none';
  }

  if (/bot|crawl|spider|preview|scan/i.test(userAgent)) {
    return 'bot';
  }

  return userAgent.startsWith('Mozilla/') ? 'browser' : 'script';
};
