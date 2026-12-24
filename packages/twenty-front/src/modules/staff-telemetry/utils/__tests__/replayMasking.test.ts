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

  const ORIGIN = window.location.origin;

  it('should show a product photo', () => {
    const image = render('<img data-target>');
    const url = 'https://cdn.pt/p/sofa-blue-2024-front-view-large.jpg?w=200';

    expect(maskReplayAttribute('src', url, image)).toBe(url);
    expect(maskReplayAttribute('src', '/images/a.png', image)).toBe(
      `${ORIGIN}/images/a.png`,
    );
    expect(
      maskReplayAttribute('src', 'data:image/png;base64,AA==', image),
    ).toBe('data:image/png;base64,AA==');
    expect(maskReplayAttribute('sizes', '50vw', image)).toBe('50vw');
  });

  it('should take the signature off a signed image URL', () => {
    const image = render('<img data-target>');
    const signed =
      'https://a:b@s3.pt/a.jpg?w=1&X-Amz-Signature=1&X-Goog-Date=2&token=3&sig=4&signature=5&key=6&Expires=7&auth=8&jwt=9&Key-Pair-Id=1&access_token=2&apiKey=3#frag';

    expect(maskReplayAttribute('src', signed, image)).toBe(
      'https://s3.pt/a.jpg?w=1',
    );
    expect(
      maskReplayAttribute(
        'src',
        `/_next/image?url=${encodeURIComponent('https://s3.pt/a.jpg?token=1')}&w=64`,
        image,
      ),
    ).toBe(
      `${ORIGIN}/_next/image?url=${encodeURIComponent('https://s3.pt/a.jpg')}&w=64`,
    );
  });

  it('should drop every parameter that is not an image option', () => {
    const image = render('<img data-target>');
    const options =
      'w=1&h=2&q=3&fit=cover&format=webp&width=4&height=5&quality=6';

    expect(
      maskReplayAttribute(
        'src',
        `https://cdn.pt/a.jpg?${options}&hmac=1&hash=2&s=3&v=4&download=5`,
        image,
      ),
    ).toBe(`https://cdn.pt/a.jpg?${options}`);
  });

  it.each([
    '/files/sk_live_abcdefgh/a-very-long-folder-name-for-the-product-photos/a.png',
    '/files/a-very-long-folder-name-for-the-product/re_abcdefgh123.png',
    '/files/whsec_abcdefgh12345678901234567890abcd.png',
    '/invite/abc/logo.png',
    '/files/aB3-dE6_gH9-jK2_mN5-pQ8_sT1-vW4_yZ7/a.png',
    '/files/aB3-dE6_gH9-jK2_mN5-pQ8_sT1-vW4_yZ7.png',
    '/files/aB3%2DdE6_gH9-jK2_mN5-pQ8_sT1-vW4_yZ7==',
  ])('should replace the image address with a key in %s', (url) => {
    expect(maskReplayAttribute('src', url, render('<img data-target>'))).toBe(
      '',
    );
  });

  it.each([
    '/p/a-very-long-product-photo-file-name-from-2024.jpg',
    '/files/20202020-1c25-4d02-bf25-6aeccf7ea419/20202020-1c25-4d02-bf25-6aeccf7ea420.png',
    '/p/sofa%20azul%ZZ.jpg',
  ])('should keep the long file name %s', (url) => {
    expect(maskReplayAttribute('src', url, render('<img data-target>'))).toBe(
      `${ORIGIN}${url}`,
    );
  });

  it.each([
    '/files/eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.abc/a.png',
    '/files/0123456789abcdef0123456789abcdef/a.png',
    '/files/sk_live_abcdefgh/a.png',
    'blob:https://crm.pt/1',
    'data:text/html,hello',
    'ftp://a.pt/a.png',
    'http://[',
  ])('should replace the image address %s', (url) => {
    expect(maskReplayAttribute('src', url, render('<img data-target>'))).toBe(
      '',
    );
  });

  it('should filter every candidate of a source set', () => {
    const source = render('<picture><source data-target></picture>');

    expect(
      maskReplayAttribute(
        'srcset',
        '/a.jpg?token=1 1x, data:image/png;base64,AA== 2x, blob:x 3x,/b.jpg?w=2',
        source,
      ),
    ).toBe(
      `${ORIGIN}/a.jpg 1x, data:image/png;base64,AA== 2x, ${ORIGIN}/b.jpg?w=2`,
    );
  });

  it('should hide images in masked areas and on secret screens', () => {
    const qrPath = 'M1 1h1v1h-1z';

    for (const [path, html] of [
      ['/objects/people', '<div data-ph-mask><img data-target></div>'],
      ['/settings/profile/two-factor-authentication/TOTP', '<img data-target>'],
    ]) {
      window.history.replaceState({}, '', path);
      const element = render(html);

      expect(maskReplayAttribute('src', '/a.png', element)).toBe('');
      expect(maskReplayAttribute('srcset', '/a.png 1x', element)).toBe('');
      expect(maskReplayAttribute('d', qrPath, element)).toBe('');
      expect(maskReplayAttribute('points', '1,1', element)).toBe('');
    }
  });

  it('should hide addresses of things other than images', () => {
    for (const html of ['<iframe data-target>', '<video data-target>']) {
      expect(maskReplayAttribute('src', '/a', render(html))).toBe('');
    }

    expect(maskReplayAttribute('src', '/a.png')).toBe('');
    expect(maskReplayAttribute('src', '/a.png', {} as unknown as Element)).toBe(
      '',
    );
    expect(maskReplayAttribute('d', 'M1 1', render('<path data-target>'))).toBe(
      'M1 1',
    );
  });

  it.each([
    '/settings/members',
    '/settings/members/1',
    '/objects/workflows',
    '/object/workflow/1',
    '/object/workflowRun/1',
    '/object/workflowVersion/1',
    '/workflows',
    '/workflow/20202020-1c25-4d02-bf25-6aeccf7ea419',
  ])('should also hide everything on %s', (path) => {
    window.history.replaceState({}, '', path);

    expect(maskReplayText('Ana', render('<span data-target></span>'))).toBe(
      '***',
    );
  });

  it.each(['/objects/people', '/workflow-templates', '/settings/experience'])(
    'should not hide everything on %s',
    (path) => {
      window.history.replaceState({}, '', path);

      expect(maskReplayText('Ana', render('<span data-target></span>'))).toBe(
        'Ana',
      );
    },
  );

  it.each([1, 2])(
    'should hide secret values in JSON escaped %i times',
    (depth) => {
      let text = JSON.stringify({
        password: 'hun ter "2" x',
        apiKey: 'abc def',
        name: 'Ana',
      });

      for (let level = 0; level < depth; level++) {
        text = JSON.stringify({ body: text });
      }

      const masked = maskSensitiveText(text);

      expect(masked).not.toMatch(/hun|ter|abc|def/);
      expect(masked).toContain('Ana');
      expect(masked).toHaveLength(text.length);
    },
  );

  it('should hide an escaped value that is cut off or written as code', () => {
    expect(maskSensitiveText('{\\"token\\":\\"hunter two')).not.toContain(
      'two',
    );
    expect(maskSensitiveText('password = \\"hunter two\\"')).not.toContain(
      'two',
    );
  });

  it('should hide what a step panel opens outside the app root', () => {
    render(
      '<div id="root"><div data-ph-mask="portals"></div><p>a</p></div><div><span data-target>b</span><img></div>',
    );
    const outside = document.querySelector('[data-target]') as Element;
    const inside = document.querySelector('p') as Element;

    expect(maskReplayText('Ana', outside)).toBe('***');
    expect(
      maskReplayAttribute(
        'src',
        '/a.png',
        document.querySelector('img') as Element,
      ),
    ).toBe('');
    expect(maskReplayText('Ana', inside)).toBe('Ana');

    document.querySelector('[data-ph-mask]')?.remove();

    expect(maskReplayText('Ana', outside)).toBe('Ana');
  });

  it.each([
    ['{"password":"hunter2","name":"Ana"}', 'hunter2'],
    ['{"client_secret": "a \\"b\\" c", "name":"Ana"}', 'a \\"b\\" c'],
    ['{"apiKey":12345,"name":"Ana"}', '12345'],
    ["{'x-api-key': 'hunter2', 'name':'Ana'}", 'hunter2'],
    ['{"Authorization":"Token hunter2","name":"Ana"}', 'Token'],
    ['{"refreshToken": "hunter2', 'hunter2'],
    ['{"credentials":{"user":"ana","value":"hunter2"}}', 'hunter2'],
    ["const password = 'hunter2';", 'hunter2'],
    ['token: "hunter2"', 'hunter2'],
    ['Authorization: Basic YW5hOmh1bnRlcjI=', 'YW5hOmh1bnRlcjI'],
  ])('should hide the secret value in %s', (text, secret) => {
    const masked = maskSensitiveText(text);

    expect(masked).not.toContain(secret);
    expect(masked).toHaveLength(text.length);
  });

  it.each([
    '{"name":"Ana","nif":"123456789"}',
    'Basic information',
    'Basic Information about the company',
    'Token: refresh it tomorrow',
    'Password reset requested by Ana',
  ])('should leave %s as it is', (text) => {
    expect(maskSensitiveText(text)).toBe(text);
  });
});
