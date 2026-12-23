// %40 covers addresses that reach us still URL encoded
export const redactEmails = (value: string): string =>
  value.replace(
    /[a-z0-9._+-]+(?:@|%40)[a-z0-9-]+(?:\.[a-z0-9-]+)+/gi,
    'redacted',
  );
