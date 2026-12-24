import { maskReplayAttribute } from '@/staff-telemetry/utils/maskReplayAttribute';
import { maskReplayInput } from '@/staff-telemetry/utils/maskReplayInput';
import { maskReplayText } from '@/staff-telemetry/utils/maskReplayText';
import { maskSensitiveText } from '@/staff-telemetry/utils/maskSensitiveText';

// Made up, and assembled so that secret scanners leave it alone
const API_KEY = ['sk', 'live', '51H8xQ2eZvKYlo2C'].join('_');

const render = (html: string) => {
  document.body.innerHTML = html;

  return document.querySelector('[data-target]') as Element;
};

const hidden = (value: string) => value.replace(/\S/g, '*');

describe('session replay masking', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/objects/people');
  });

  it.each([
    'Ana Silva',
    'ana.silva@hotel.pt',
    '123456789',
    '+351 912 345 678',
    'Rua do Sol 12, 4000-123 Porto',
    '1 250,00 €',
    '2026-12-24T10:00:00.000Z',
    '20202020-1c25-4d02-bf25-6aeccf7ea419',
    '/object/person/20202020-1c25-4d02-bf25-6aeccf7ea419',
    'https://hotel.pt/pages/a-very-long-page-name-from-2026-about-us',
    'pneumonoultramicroscopicsilicovolcanoconiosis',
    '1234 5678 9012 3456',
    'PT50 0002 0123 1234 5678 9015 5',
    'PT50 0002 0123 1',
    'AB12 CDEF GHIJ KL MNO',
    'AB12 is the room',
  ])('should leave %s visible', (value) => {
    expect(maskSensitiveText(value)).toBe(value);
  });

  it.each([
    ['4111 1111 1111 1111', ''],
    ['4111-1111-1111-1111', ''],
    ['378282246310005', ''],
    ['4111\u00a01111\u00a01111\u00a01111', ''],
    ['PT50 0002 0123 1234 5678 9015 4', ''],
    ['PT50000201231234567890154', ''],
    ['GB82 WEST 1234 5698 7654 32', ''],
    [API_KEY, ''],
    ['whsec_abcdEFGH1234', ''],
    ['re_123abcDEF_456', ''],
    ['phc_abcdefghijklmnop', ''],
    ['sk-proj-abcdefghij1234567890', ''],
    ['AKIAIOSFODNN7EXAMPLE', ''],
    ['eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.abc-_123', ''],
    ['Bearer abc123', ''],
    ['0123456789abcdef0123456789abcdef', ''],
    ['wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY', ''],
  ])('should mask %s', (secret) => {
    expect(maskSensitiveText(secret)).toBe(hidden(secret));
    expect(maskSensitiveText(`Ana: ${secret} (ok)`)).toBe(
      `Ana: ${hidden(secret)} (ok)`,
    );
  });

  it('should mask only the sensitive part of a longer text', () => {
    expect(maskSensitiveText('4111 1111 1111 1111 123')).toBe(
      '**** **** **** **** 123',
    );
    expect(
      maskSensitiveText('PT50 0002 0123 1234 5678 9015 4 paid by Ana'),
    ).toBe('**** **** **** **** **** **** * paid by Ana');
    expect(maskSensitiveText('https://crm.pt/invite/abc123?x=1')).toBe(
      'https://crm.pt/invite/******?x=1',
    );
    expect(maskSensitiveText('/a?api_key=abc&name=Ana')).toBe(
      '/a?api_key=***&name=Ana',
    );
  });

  it('should show table text and hide the cards and IBANs in it', () => {
    const cell = render('<table><tr><td data-target></td></tr></table>');

    expect(maskReplayText('Ana 123456789 ana@hotel.pt', cell)).toBe(
      'Ana 123456789 ana@hotel.pt',
    );
    expect(maskReplayText('4111 1111 1111 1111', cell)).toBe(
      '**** **** **** ****',
    );
    expect(maskReplayText('PT50000201231234567890154', cell)).toBe(
      hidden('PT50000201231234567890154'),
    );
    expect(maskReplayText(`Your key: ${API_KEY}`, cell)).toBe(
      `Your key: ${hidden(API_KEY)}`,
    );
  });

  it('should hide everything under data-ph-mask and ph-mask', () => {
    for (const wrapper of ['data-ph-mask', 'class="ph-mask"']) {
      const span = render(`<div ${wrapper}><span data-target></span></div>`);

      expect(maskReplayText('Ana Silva', span)).toBe('*** *****');
      expect(maskReplayInput('Ana', span)).toBe('***');
      expect(maskReplayAttribute('title', 'Ana', span)).toBe('');
    }
  });

  it.each([
    '/settings/developers/apis/1',
    '/settings/developers/webhooks/1',
    '/settings/profile/two-factor-authentication/TOTP',
    '/settings/admin-panel/config-variables/X',
    '/settings/app-preferences/accounts/new-imap-smtp-caldav-connection',
    '/settings/applications/1',
  ])('should hide everything on %s', (path) => {
    window.history.replaceState({}, '', path);
    const input = render('<input data-target name="description">');

    expect(maskReplayText('Ana Silva', input)).toBe('*** *****');
    expect(maskReplayInput('Ana', input)).toBe('***');
    expect(maskReplayAttribute('aria-label', 'Ana', input)).toBe('');
  });

  it('should show an ordinary input', () => {
    const input = render('<input data-target name="firstName">');

    expect(maskReplayInput('Ana', input)).toBe('Ana');
    expect(maskReplayAttribute('value', 'Ana', input)).toBe('Ana');
    expect(maskReplayInput('4111111111111111', input)).toBe('****************');
  });

  it.each([
    'type="password"',
    'type="hidden"',
    'autocomplete="current-password"',
    'autocomplete="cc-number"',
    'autocomplete="one-time-code"',
    'name="apiKey"',
    'id="client-secret"',
    'placeholder="Palavra-passe"',
    'aria-label="CVV"',
    'name="cartão"',
    'data-rr-is-password="true"',
  ])('should hide an input with %s', (attributes) => {
    const input = render(`<input data-target ${attributes}>`);

    expect(maskReplayInput('hunter2', input)).toBe('*******');
    expect(maskReplayAttribute('value', 'hunter2', input)).toBe('*******');
  });

  it('should read the associated label', () => {
    const labelled = render(
      '<label for="a">Senha</label><input id="a" data-target>',
    );

    expect(maskReplayInput('hunter2', labelled)).toBe('*******');

    const labelledBy = render(
      '<span id="l">Token</span><input aria-labelledby="l" data-target>',
    );

    expect(maskReplayInput('hunter2', labelledBy)).toBe('*******');
  });

  it('should show a value on an element that takes no label', () => {
    expect(maskReplayInput('Ana', render('<div data-target></div>'))).toBe(
      'Ana',
    );
  });

  it('should show an input whose label is missing', () => {
    const input = render('<input aria-labelledby="gone" data-target>');

    expect(maskReplayInput('Ana', input)).toBe('Ana');
  });

  it('should keep a password hidden after it is shown', () => {
    const input = render('<input type="password" data-target>');

    expect(maskReplayInput('hunter2', input)).toBe('*******');
    input.setAttribute('type', 'text');
    expect(maskReplayInput('hunter2', input)).toBe('*******');
  });

  it('should treat textarea content as the field value', () => {
    const secret = render('<textarea name="secret" data-target></textarea>');

    expect(maskReplayText('hunter2', secret)).toBe('*******');

    const note = render('<textarea name="note" data-target></textarea>');

    expect(maskReplayText('Call Ana', note)).toBe('Call Ana');
  });

  it('should filter the readable attributes', () => {
    const element = render('<div data-target></div>');

    for (const name of ['title', 'aria-label', 'alt', 'placeholder', 'value']) {
      expect(maskReplayAttribute(name, 'Ana', element)).toBe('Ana');
      expect(maskReplayAttribute(name, API_KEY, element)).toBe(hidden(API_KEY));
    }
  });

  it('should fail closed', () => {
    const broken = {
      closest: () => {
        throw new Error('broken');
      },
      matches: () => false,
    } as unknown as Element;

    expect(maskReplayText('Ana', broken)).toBe('***');
    expect(maskReplayInput('Ana', broken)).toBe('***');
    expect(maskReplayAttribute('title', 'Ana', broken)).toBe('');
    expect(maskReplayAttribute('value', 'Ana', undefined)).toBe('');
    expect(maskReplayAttribute('title', 'Ana', {} as Element)).toBe('');
    expect(maskReplayText('Ana', null)).toBe('***');
    expect(maskReplayInput('Ana')).toBe('***');
  });
});
