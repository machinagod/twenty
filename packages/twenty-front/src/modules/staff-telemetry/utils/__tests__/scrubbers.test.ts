import { type CaptureResult } from 'posthog-js';

import { maskReplayAttribute } from '@/staff-telemetry/utils/maskReplayAttribute';
import { redactEmails } from '@/staff-telemetry/utils/redactEmails';
import { scrubCapturedNetworkRequest } from '@/staff-telemetry/utils/scrubCapturedNetworkRequest';
import { scrubCaptureResult } from '@/staff-telemetry/utils/scrubCaptureResult';
import { scrubExceptionMessage } from '@/staff-telemetry/utils/scrubExceptionText';
import {
  scrubElements,
  scrubElementsChain,
} from '@/staff-telemetry/utils/scrubElements';
import { scrubPath } from '@/staff-telemetry/utils/scrubPath';
import { scrubUrl } from '@/staff-telemetry/utils/scrubUrl';

const ORIGIN = window.location.origin;

const capture = (
  properties: Record<string, unknown>,
  extra: Partial<CaptureResult> = {},
) =>
  scrubCaptureResult({
    uuid: 'uuid',
    event: '$autocapture',
    properties,
    ...extra,
  });

describe('redactEmails', () => {
  it('should redact plain and URL encoded addresses', () => {
    expect(redactEmails('a ana.silva+x@hotel.co.pt b')).toBe('a redacted b');
    expect(redactEmails('/p/ana%40hotel.pt')).toBe('/p/redacted');
  });
});

describe('scrubPath and scrubUrl', () => {
  it('should survive a malformed encoding', () => {
    expect(scrubPath('/a%E0%A4%A')).toBe('/a%E0%A4%A');
  });

  it('should drop query, fragment, addresses and invite secrets', () => {
    expect(scrubPath('/objects/people?filter=Ana#x')).toBe('/objects/people');
    expect(scrubPath('/invite/abc123')).toBe('/invite/redacted');
    expect(scrubPath('/reset-password/tok')).toBe('/reset-password/redacted');
    expect(scrubUrl(`${ORIGIN}/a/ana%40hotel.pt?q=1#h`)).toBe(
      `${ORIGIN}/a/redacted`,
    );
    expect(scrubUrl('/rest/people?email=a@b.pt')).toBe('/rest/people');
  });

  it('should keep only the origin of third party URLs', () => {
    expect(scrubUrl('https://twenty-icons.com/customer.pt')).toBe(
      'https://twenty-icons.com',
    );
    expect(scrubUrl('mailto:ana@hotel.pt?subject=x')).toBe('mailto:');
    expect(scrubUrl('http://[')).toBe('redacted');
    expect(scrubUrl('$direct?x')).toBe('$direct');
  });
});

describe('scrubElements', () => {
  it('should keep ids without addresses and non text values', () => {
    expect(scrubElements([{ attr_id: 'save', nth_child: 2 }])).toEqual([
      { attr_id: 'save', nth_child: 2 },
    ]);
    expect(scrubElementsChain('span.a@b.pt;button:attr_id="save"')).toBe(
      'redacted;button:attr_id="save"',
    );
    expect(scrubElementsChain('')).toBe('');
  });

  it('should keep only safe element attributes', () => {
    expect(
      scrubElements([
        {
          tag_name: 'a',
          $el_text: 'Hotel Sol',
          attr__class: 'row',
          attr__href: '/object/person/1',
          'attr__aria-label': 'Ana',
          attr_id: 'ana@hotel.pt',
        },
        'not an element',
      ]),
    ).toEqual([{ tag_name: 'a', attr__class: 'row' }]);
  });

  it('should filter the string chain, including quoted separators', () => {
    expect(
      scrubElementsChain(
        'a.row:text="Sol; Lda"attr__class="row"href="/x"attr__title="A\\"B";div:nth-child="1";span',
      ),
    ).toBe('a.row:attr__class="row";div:nth-child="1";span');
  });
});

describe('scrubCaptureResult', () => {
  it('should remove text, titles and query strings', () => {
    const { properties } = capture({
      $title: 'Hotel Sol',
      title: 'Hotel Sol',
      $el_text: 'Ana',
      $current_url: `${ORIGIN}/objects/people?filter=Ana`,
      $pathname: '/objects/people',
      $referrer: '$direct',
      $external_click_url: 'https://hotel.pt/a?b=1',
      $elements: [{ tag_name: 'div', attr__title: 'Ana' }],
      $elements_chain: 'div:attr__title="Ana"',
      note: 'write to ana@hotel.pt',
      nested: [{ url: '/a?b=1' }],
      count: 2,
      distinct_id: 'staff:me@higitotal.pt',
    });

    expect(properties).toEqual({
      $current_url: `${ORIGIN}/objects/people`,
      $pathname: '/objects/people',
      $referrer: '$direct',
      $external_click_url: 'https://hotel.pt',
      $elements: [{ tag_name: 'div' }],
      $elements_chain: 'div:',
      note: 'write to redacted',
      nested: [{ url: '/a' }],
      count: 2,
      distinct_id: 'staff:me@higitotal.pt',
    });
  });

  it('should keep the employee identity and scrub initial URLs', () => {
    const result = capture(
      { $set: { email: 'me@higitotal.pt', name: 'Me' } },
      {
        $set: { email: 'me@higitotal.pt' },
        $set_once: { $initial_current_url: `${ORIGIN}/a?b=1` },
      },
    );

    expect(result.properties.$set).toEqual({
      email: 'me@higitotal.pt',
      name: 'Me',
    });
    expect(result.$set).toEqual({ email: 'me@higitotal.pt' });
    expect(result.$set_once).toEqual({
      $initial_current_url: `${ORIGIN}/a`,
    });
  });

  it('should merge heatmap keys that only differ by query', () => {
    const { properties } = capture({
      $heatmap_data: { [`${ORIGIN}/a?q=1`]: [1], [`${ORIGIN}/a?q=2`]: [2] },
    });

    expect(properties.$heatmap_data).toEqual({ [`${ORIGIN}/a`]: [1, 2] });
  });

  it('should withhold a rewrapped GraphQL error naming a record', () => {
    const graphqlError = { message: 'Duplicate company Hotel Sol' };
    const rewrapped = new Error(graphqlError.message);
    const { properties } = capture({
      $exception_list: [
        {
          type: rewrapped.name,
          value: rewrapped.message,
          mechanism: { type: 'generic', handled: true },
          stacktrace: {
            type: 'raw',
            frames: [
              {
                filename: `${ORIGIN}/assets/a.js?v=1#x`,
                function: 'save',
                lineno: 3,
                colno: 7,
              },
            ],
          },
        },
        { type: 'CombinedGraphQLErrors', value: 'Hotel Sol' },
        // handleAppError renames errors to their message
        { type: 'Hotel Sol already exists', value: 'Hotel Sol already exists' },
        'Hotel Sol',
      ],
    });

    expect(properties.$exception_list).toEqual([
      {
        type: 'Error',
        value: 'message withheld',
        mechanism: { type: 'generic', handled: true },
        stacktrace: {
          type: 'raw',
          frames: [
            {
              filename: `${ORIGIN}/assets/a.js`,
              function: 'save',
              lineno: 3,
              colno: 7,
            },
          ],
        },
      },
      { type: 'CombinedGraphQLErrors', value: 'message withheld' },
      { type: 'Error', value: 'message withheld' },
    ]);
    expect(JSON.stringify(properties)).not.toContain('Hotel Sol');
  });

  const captureFrames = (frames: unknown[], value = 'x') => {
    const { properties } = capture({
      $exception_list: [
        { type: 'Error', value, stacktrace: { type: 'raw', frames } },
      ],
    });

    return properties.$exception_list[0].stacktrace.frames;
  };

  const frame = {
    platform: 'web:javascript',
    filename: `${ORIGIN}/assets/a.js`,
    function: 'save',
    lineno: 3,
    colno: 7,
    in_app: true,
  };

  it('should rebuild our own script frames from the allowlist', () => {
    expect(
      captureFrames([
        {
          ...frame,
          filename: `${ORIGIN}/assets/a.mjs?v=Sol#Sol`,
          chunk_id: 'abc',
          abs_path: 'Hotel Sol',
          context_line: 'Hotel Sol',
          vars: { name: 'Hotel Sol' },
        },
      ]),
    ).toEqual([
      { ...frame, filename: `${ORIGIN}/assets/a.mjs`, chunk_id: 'abc' },
    ]);
  });

  it('should drop stale message lines after the message is reassigned', () => {
    const error = new Error('dup\n    at Hotel Sol (Hotel:1:2)');
    error.message = 'changed';

    expect(
      captureFrames(
        [
          {
            ...frame,
            filename: 'Hotel:',
            function: 'Hotel Sol',
            lineno: 1,
            colno: 2,
          },
          { ...frame, filename: 'Hotel Sol' },
          frame,
        ],
        error.message,
      ),
    ).toEqual([frame]);
  });

  it.each([
    'https://hotel.pt/assets/a.js',
    `${ORIGIN}/objects/Hotel`,
    `${ORIGIN}/assets/a.json`,
    '/assets/a.js',
    '',
    undefined,
  ])('should drop a frame from %j', (filename) => {
    expect(captureFrames([{ ...frame, filename }])).toEqual([]);
  });

  it('should drop frames without a line and column', () => {
    expect(
      captureFrames([
        { ...frame, lineno: undefined },
        { ...frame, colno: '7' },
        'Hotel Sol',
      ]),
    ).toEqual([]);
  });

  it.each([
    'save',
    'async save',
    'new Store',
    'Object.<anonymous>',
    'Array[0].map',
  ])('should keep the function name %s', (name) => {
    expect(captureFrames([{ ...frame, function: name }])).toEqual([
      { ...frame, function: name },
    ]);
  });

  it.each([
    'Hotel Sol',
    'ana@hotel.pt',
    'a'.repeat(101),
    'async Hotel Sol',
    undefined,
  ])('should replace the function name %j', (name) => {
    expect(captureFrames([{ ...frame, function: name }])).toEqual([
      { ...frame, function: '?' },
    ]);
  });

  it('should drop a stacktrace without a frame list', () => {
    const { properties } = capture({
      $exception_list: [
        { type: 'Error', value: 'x', stacktrace: { frames: 'Hotel Sol' } },
        { type: 'Error', value: 1, stacktrace: 'Hotel Sol' },
      ],
    });

    expect(properties.$exception_list).toEqual([
      { type: 'Error', value: 'message withheld' },
      { type: 'Error', value: 'message withheld' },
    ]);
  });

  it.each([
    "Cannot read properties of undefined (reading 'name')",
    "Cannot set properties of null (setting '$value_1')",
    'company is not defined',
    'record.fields.map is not a function',
    'items is not iterable',
    'Foo is not a constructor',
    "Cannot access 'value' before initialization",
    'Maximum call stack size exceeded',
    "undefined is not an object (evaluating 'a?.b.c')",
    "null is not an object (evaluating 'record.name')",
  ])('should keep the engine message %s', (message) => {
    for (const type of ['TypeError', 'ReferenceError', 'RangeError']) {
      expect(scrubExceptionMessage(message, type)).toBe(message);
    }

    expect(scrubExceptionMessage(message, 'Error')).toBe('message withheld');
  });

  it.each([
    "Cannot use 'in' operator to search for 'x' in Acme Lda",
    "Cannot create property 'a' on string 'Acme Lda'",
    'Invalid time value: Acme',
    "Cannot read properties of undefined (reading 'Acme Lda')",
    `Cannot read properties of undefined (reading '${'a'.repeat(62)}')`,
    'Acme Lda is not a function',
    'x is not a function at /a?q=Acme',
    'ana@hotel.pt is not defined',
    'undefined is not an object (evaluating \'a["Acme"]\')',
    'Acme: Maximum call stack size exceeded',
    'company is not defined\nAcme Lda',
    'company is not defined\n',
    undefined,
  ])('should withhold the whole message %j', (message) => {
    for (const type of ['TypeError', 'ReferenceError', 'RangeError']) {
      expect(scrubExceptionMessage(message, type)).toBe('message withheld');
    }
  });

  it('should apply the same rule to flat exception properties', () => {
    const { properties } = capture({
      $exception_types: ['TypeError', 'Error'],
      $exception_values: ['x is not defined', 'Hotel Sol'],
      $exception_type: 'Error',
      $exception_message: 'Hotel Sol',
      $exception_steps: [{ message: 'Hotel Sol' }],
      $exception_fingerprint: 'Hotel Sol',
    });

    expect(properties).toEqual({
      $exception_types: ['TypeError', 'Error'],
      $exception_values: ['x is not defined', 'message withheld'],
      $exception_type: 'Error',
      $exception_message: 'message withheld',
    });
  });

  it('should withhold flat messages without a type', () => {
    expect(
      capture({ $exception_values: 'Hotel Sol' }).properties.$exception_values,
    ).toEqual(['message withheld']);
  });

  it('should leave replay data to the replay masking', () => {
    const snapshot = [{ data: 'a@b.pt' }];

    expect(capture({ $snapshot_data: snapshot }).properties).toEqual({
      $snapshot_data: snapshot,
    });
  });
});

describe('maskReplayAttribute', () => {
  it('should hide links and data values', () => {
    for (const name of ['href', 'data-value', 'rr_src', 'rr_dataURL']) {
      expect(maskReplayAttribute(name, 'Hotel Sol')).toBe('');
    }

    expect(
      maskReplayAttribute('href', '/a', document.createElement('link')),
    ).toBe('');
  });

  it('should keep what the replay needs to draw the page', () => {
    expect(maskReplayAttribute('class', 'row')).toBe('row');
    expect(maskReplayAttribute('rr_width', '10px')).toBe('10px');
    expect(maskReplayAttribute('data-state', 'open')).toBe('open');
    expect(
      maskReplayAttribute(
        'style',
        'width: 1px; background: url("https://x.pt/a(1).png")',
      ),
    ).toBe('width: 1px; background: none');
    const stylesheet = document.createElement('link');
    stylesheet.setAttribute('rel', 'stylesheet');

    expect(
      maskReplayAttribute('href', `${ORIGIN}/assets/a.css?v=1`, stylesheet),
    ).toBe(`${ORIGIN}/assets/a.css`);
  });
});

describe('scrubCapturedNetworkRequest', () => {
  it('should drop headers, bodies and query strings', () => {
    expect(
      scrubCapturedNetworkRequest({
        name: `${ORIGIN}/graphql?token=1`,
        requestHeaders: { authorization: 'x' },
        requestBody: 'x',
        responseHeaders: {},
        responseBody: 'x',
        duration: 1,
      } as never),
    ).toEqual({ name: `${ORIGIN}/graphql`, duration: 1 });
  });
});

describe('scrubCapturedNetworkRequest paths', () => {
  const scrubName = (name: string) =>
    scrubCapturedNetworkRequest({ name } as never).name;

  const jwt = ['eyJhbGciOiJIUzI1NiJ9', 'eyJzdWIiOiIxIn0', 'abc'].join('.');
  const uuid = '20202020-1c25-4d02-bf25-6aeccf7ea419';

  it.each([
    `/files/attachment/${jwt}/a.pdf`,
    `/files/attachment/${encodeURIComponent(jwt)}/a.pdf`,
    '/files/0123456789abcdef0123456789abcdef/a.png',
    '/files/aB3-dE6_gH9-jK2_mN5-pQ8_sT1-vW4_yZ7/a.png',
    '/files/sk_live_abcdefgh/a.png',
  ])('should not send the credential in %s', (path) => {
    expect(scrubName(`${ORIGIN}${path}`)).toBe(`${ORIGIN}/redacted`);
    expect(scrubName(path)).toBe('/redacted');
  });

  it('should keep ordinary paths, without their token query', () => {
    expect(scrubName(`${ORIGIN}/files/${uuid}/a.png?token=${jwt}`)).toBe(
      `${ORIGIN}/files/${uuid}/a.png`,
    );
    expect(scrubName(`https://cdn.pt/files/${jwt}`)).toBe('https://cdn.pt');
  });
});
