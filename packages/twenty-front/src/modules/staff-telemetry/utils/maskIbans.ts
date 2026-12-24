import { isDefined } from 'twenty-shared/utils';

import { hideText } from '@/staff-telemetry/utils/hideText';

const IBAN_START_PATTERN = /(?:\b|(?<=\\[nrtbf]))[a-z]{2}\d{2}/gi;

const IBAN_CANDIDATE_PATTERN = /^[a-z]{2}\d{2}(?:[ \u00a0]?[a-z0-9]){11,30}/i;

const passesMod97Check = (candidate: string): boolean => {
  const compact = candidate.replace(/[ \u00a0]/g, '').toUpperCase();

  if (compact.length < 15) {
    return false;
  }

  const remainder = [...compact.slice(4), ...compact.slice(0, 4)].reduce(
    (current, character) => {
      const value = parseInt(character, 36);

      return (current * (value > 9 ? 100 : 10) + value) % 97;
    },
    0,
  );

  return remainder === 1;
};

// The candidate can run on into the next words, so it is shortened word by word
const findIbanLength = (text: string): number => {
  const candidate = IBAN_CANDIDATE_PATTERN.exec(text)?.[0];

  if (!isDefined(candidate)) {
    return 0;
  }

  for (let length = candidate.length; length >= 15; length--) {
    const isAtWordEnd = !/[a-z0-9]/i.test(text.charAt(length));

    if (isAtWordEnd && passesMod97Check(candidate.slice(0, length))) {
      return length;
    }
  }

  return 0;
};

export const maskIbans = (text: string): string =>
  [...text.matchAll(IBAN_START_PATTERN)].reduce((masked, { index }) => {
    const length = findIbanLength(text.slice(index));

    return (
      masked.slice(0, index) +
      hideText(masked.slice(index, index + length)) +
      masked.slice(index + length)
    );
  }, text);
