import { isDefined } from 'twenty-shared/utils';

import { STAFF_REPLAY_MASKED_SELECTOR } from '@/staff-telemetry/constants/StaffReplayMaskedSelector';
import { STAFF_REPLAY_PORTAL_MASK_SELECTOR } from '@/staff-telemetry/constants/StaffReplayPortalMaskSelector';
import { STAFF_REPLAY_SECRET_PATH_PATTERN } from '@/staff-telemetry/constants/StaffReplaySecretPathPattern';

export const isReplayMaskedElement = (element: Element): boolean =>
  STAFF_REPLAY_SECRET_PATH_PATTERN.test(window.location.pathname) ||
  isDefined(element.closest(STAFF_REPLAY_MASKED_SELECTOR)) ||
  (!isDefined(element.closest('#root')) &&
    isDefined(document.querySelector(STAFF_REPLAY_PORTAL_MASK_SELECTOR)));
