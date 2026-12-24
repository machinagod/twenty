import { AppPath } from 'twenty-shared/types';

import { STAFF_REPLAY_SECRET_SETTINGS_PAGES } from '@/staff-telemetry/constants/StaffReplaySecretSettingsPages';

// Screens that show or edit a secret, where everything is masked: settings
// pages, the workflow objects' record pages, and the workflow screens with
// their step inputs and raw run data
export const STAFF_REPLAY_SECRET_PATH_PATTERN = new RegExp(
  `^(${[
    `/settings/(${STAFF_REPLAY_SECRET_SETTINGS_PAGES.join('|')})`,
    '/objects?/workflow(Run|Version)?s?',
    ...[AppPath.WorkflowIndexPage, AppPath.WorkflowCoreShowPage].map(
      (path) => path.split('/:')[0],
    ),
  ].join('|')})(/|$)`,
  'i',
);
