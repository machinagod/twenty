import { createStaffLogRecord } from '@/staff-telemetry/utils/createStaffLogRecord';
import { maskSensitiveText } from '@/staff-telemetry/utils/maskSensitiveText';

const SHAPES = [
  'Bearer PlantedBearer123',
  ['sk', 'live', 'PlantedKey12345'].join('_'),
  ['sk', 'PlantedKey1234567890'].join('-'),
  'AKIAPLANTEDPLANTED12',
  'PT50000201231234567890154',
  '4111111111111111',
  'Basic UGxhbnRlZDpzM2NyM3Q=',
];

const PLANTED = /PlantedBearer|PlantedKey|PLANTEDPLANTED|PT5000|4111|UGxhbnRlZ/;

const bodyOf = (...values: unknown[]) =>
  createStaffLogRecord('error', values)?.body ?? '';

describe('shape masking across encodings', () => {
  it.each(SHAPES)('should mask %s after a newline', (shape) => {
    const text = `failed\n${shape}`;

    for (const values of [
      [text],
      [{ a: { b: [text] } }],
      [new Error(text)],
      ['context', { cause: new Error(text) }],
      [{ [text]: 1 }],
      ['%o', { a: `\u001b${shape}` }],
      // Encoded by the app itself before it was logged
      [JSON.stringify({ a: text })],
    ]) {
      expect(bodyOf(...values)).not.toMatch(PLANTED);
    }

    expect(maskSensitiveText(`failed\\n${shape}`)).not.toMatch(PLANTED);
  });

  it('should find a secret name at the start of a line in an object', () => {
    expect(bodyOf({ a: 'failed\npin: 1234' })).toBe(
      '[hidden: mentions a secret]',
    );
    expect(bodyOf('{"a":"failed\\npin: 1234"}')).toBe(
      '[hidden: mentions a secret]',
    );
  });
});

describe('secret label timing', () => {
  it.each([40, 4000])('should not backtrack over %i labels', (count) => {
    const text = `token: ${'tokentoken: '.repeat(count)}`;
    const start = Date.now();

    maskSensitiveText(text);
    bodyOf(text);

    expect(Date.now() - start).toBeLessThan(1000);
  });
});
