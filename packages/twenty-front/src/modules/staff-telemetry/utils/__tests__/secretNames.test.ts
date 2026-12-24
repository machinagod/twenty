import { STAFF_REPLAY_SECRET_FIELD_PATTERN } from '@/staff-telemetry/constants/StaffReplaySecretFieldPattern';
import { createStaffLogRecord } from '@/staff-telemetry/utils/createStaffLogRecord';
import { maskSensitiveText } from '@/staff-telemetry/utils/maskSensitiveText';

const NAMES = [
  // Every name replay matched before the list was shared with logs
  'pass',
  'password',
  'pwd',
  'senha',
  'palavra-passe',
  'palavra passe',
  'palavrapasse',
  'secret',
  'segredo',
  'token',
  'apikey',
  'api_key',
  'api-key',
  'API key',
  'api.key',
  'chave',
  'cvv',
  'cvc',
  'card',
  'cartao',
  'cartão',
  'iban',
  'otp',
  'totp',
  'hotp',
  'userotp',
  'credential',
  'cc-number',
  'one-time-code',
  // Added with the shared list, and plurals
  'private key',
  'authorization',
  'cookie',
  'pin',
  'pins',
  'userPin',
  'userPins',
  'pin code',
  'pinCodes',
  'passwords',
  'secrets',
  'tokens',
  'API keys',
  'chaves',
  'cards',
  'cartoes',
  'cartões',
  'palavras-passe',
  'ibans',
  'otps',
  'credentials',
  'cookies',
];

describe('secret names', () => {
  it.each(NAMES)('should take %s for a secret field name', (name) => {
    expect(STAFF_REPLAY_SECRET_FIELD_PATTERN.test(name)).toBe(true);
  });

  it.each(NAMES)('should mask the value of %s in replay and logs', (name) => {
    const json = JSON.stringify({ [name]: 'CANARY' });

    expect(maskSensitiveText(json)).not.toContain('CANARY');
    expect(createStaffLogRecord('log', [json])?.body).not.toContain('CANARY');
    expect(
      createStaffLogRecord('log', [`${name}: CANARY`])?.body,
    ).not.toContain('CANARY');
  });

  it.each([
    'password.confirm: CANARY',
    'user.password=CANARY',
    '"password": CANARY',
    "'password.confirm' = 'CANARY'",
    '"password" = CANARY',
    '"user.token": "CANARY"',
  ])('should mask the dotted or quoted label in replay: %s', (text) => {
    expect(maskSensitiveText(text)).not.toContain('CANARY');
  });

  it('should leave prose after a plain label in replay', () => {
    expect(maskSensitiveText('Password: required')).toBe('Password: required');
  });

  it.each(['shipping', 'spinner', 'nif', 'mapping', 'opinion'])(
    'should not take %s for a secret',
    (name) => {
      expect(STAFF_REPLAY_SECRET_FIELD_PATTERN.test(name)).toBe(false);
    },
  );

  it.each([
    'password=MySenhaPlanted: invalid',
    'token=abcSecretPlanted= rejected',
    'password=MyCookiePlanted: invalid',
    'token=abcAuthorizationPlanted= rejected',
    'password: hunter then Planted',
    'password="x" Planted',
    'password.confirm=Planted',
    'token: Cookie: a=Planted; b=2',
    'token=abc\nsecond line Planted',
  ])('should write nothing back after the label in %s', (text) => {
    expect(createStaffLogRecord('log', [text])?.body).not.toContain('Planted');
  });
});
