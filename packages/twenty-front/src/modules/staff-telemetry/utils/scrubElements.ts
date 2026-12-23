import { isPlainObject } from 'twenty-shared/utils';

import { STAFF_TELEMETRY_SAFE_ELEMENT_ATTRIBUTES } from '@/staff-telemetry/constants/StaffTelemetrySafeElementAttributes';
import { redactEmails } from '@/staff-telemetry/utils/redactEmails';

const isSafeAttribute = (name: string, value: unknown) =>
  STAFF_TELEMETRY_SAFE_ELEMENT_ATTRIBUTES.has(name) &&
  !(
    (name === 'attr_id' || name === 'attr__id') &&
    typeof value === 'string' &&
    redactEmails(value) !== value
  );

export const scrubElements = (elements: unknown[]): unknown[] =>
  elements.filter(isPlainObject).map((element) =>
    Object.fromEntries(
      Object.entries(element)
        .filter(([name, value]) => isSafeAttribute(name, value))
        .map(([name, value]) => [
          name,
          typeof value === 'string' ? redactEmails(value) : value,
        ]),
    ),
  );

// Chain format: `tag.class:name="value"name="value";tag…`
export const scrubElementsChain = (chain: string): string =>
  (chain.match(/(?:"(?:\\.|[^"\\])*"|[^;"])+/g) ?? [])
    .map((element) => {
      const separatorIndex = element.indexOf(':');

      if (separatorIndex === -1) {
        return redactEmails(element);
      }

      const attributes = [
        ...element
          .slice(separatorIndex + 1)
          .matchAll(/([^"=]+)="((?:\\.|[^"\\])*)"/g),
      ]
        .filter(([, name, value]) => isSafeAttribute(name, value))
        .map(([attribute]) => redactEmails(attribute));

      return `${redactEmails(element.slice(0, separatorIndex))}:${attributes.join('')}`;
    })
    .join(';');
