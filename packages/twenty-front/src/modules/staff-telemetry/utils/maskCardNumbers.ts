import { hideText } from '@/staff-telemetry/utils/hideText';

const DIGIT_RUN_PATTERN = /\d(?:[ \u00a0-]?\d)*/g;

const passesLuhnCheck = (digits: string): boolean =>
  [...digits].reverse().reduce((sum, digit, index) => {
    const value = Number(digit) * (index % 2 === 0 ? 1 : 2);

    return sum + (value > 9 ? value - 9 : value);
  }, 0) %
    10 ===
  0;

const isCardNumber = (digits: string): boolean =>
  digits.length >= 13 && digits.length <= 19 && passesLuhnCheck(digits);

// A card can sit next to other digits ("4111 ... 1111 123"), so every span of
// whole groups within a run is checked
const maskDigitRun = (run: string): string => {
  const parts = run.split(/([ \u00a0-])/);

  for (let start = 0; start < parts.length; start += 2) {
    for (let end = parts.length - 1; end >= start; end -= 2) {
      const span = parts.slice(start, end + 1);

      if (isCardNumber(span.filter((_, index) => index % 2 === 0).join(''))) {
        parts.splice(start, span.length, hideText(span.join('')));
        break;
      }
    }
  }

  return parts.join('');
};

export const maskCardNumbers = (text: string): string =>
  text.replace(DIGIT_RUN_PATTERN, maskDigitRun);
