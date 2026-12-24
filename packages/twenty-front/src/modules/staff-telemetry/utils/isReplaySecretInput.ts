import { isDefined } from 'twenty-shared/utils';

import { STAFF_REPLAY_SECRET_FIELD_PATTERN } from '@/staff-telemetry/constants/StaffReplaySecretFieldPattern';

// A "show password" toggle turns the field into a text one
const seenPasswordInputs = new WeakSet<Element>();

const getLabelTexts = (element: Element) => [
  ...Array.from(
    (element as HTMLInputElement).labels ?? [],
    (label) => label.textContent,
  ),
  ...(element.getAttribute('aria-labelledby')?.split(' ') ?? []).map(
    (id) => element.ownerDocument.getElementById(id)?.textContent,
  ),
];

export const isReplaySecretInput = (element: Element): boolean => {
  const type = element.getAttribute('type')?.toLowerCase();

  if (type === 'password' || element.hasAttribute('data-rr-is-password')) {
    seenPasswordInputs.add(element);
  }

  return (
    type === 'hidden' ||
    seenPasswordInputs.has(element) ||
    [
      ...['name', 'id', 'placeholder', 'aria-label', 'autocomplete'].map(
        (name) => element.getAttribute(name),
      ),
      ...getLabelTexts(element),
    ].some(
      (text) => isDefined(text) && STAFF_REPLAY_SECRET_FIELD_PATTERN.test(text),
    )
  );
};
