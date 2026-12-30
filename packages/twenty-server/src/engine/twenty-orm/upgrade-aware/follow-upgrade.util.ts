import { Logger } from '@nestjs/common';

import { type UpgradeAwareEntityMetadataAdapter } from 'src/engine/twenty-orm/upgrade-aware/upgrade-aware-entity-metadata.adapter';

const FOLLOW_UPGRADE_INTERVAL_MS = 1_000;

// A server started before the database upgrade serves while another process runs
// it (see railway-deploy.sh), so its entities must follow the columns that the
// upgrade adds, renames or drops. Stops once the upgrade is complete.
export const followUpgrade = ({
  adapter,
  intervalMs = FOLLOW_UPGRADE_INTERVAL_MS,
}: {
  adapter: Pick<
    UpgradeAwareEntityMetadataAdapter,
    'refresh' | 'isUpgradeComplete'
  >;
  intervalMs?: number;
}): void => {
  if (adapter.isUpgradeComplete()) {
    return;
  }

  const logger = new Logger(followUpgrade.name);

  const refreshAndReschedule = async () => {
    try {
      await adapter.refresh();
    } catch (error) {
      logger.warn(
        `Could not read the upgrade state, retrying: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }

    if (adapter.isUpgradeComplete()) {
      logger.log('Database upgrade complete');

      return;
    }

    schedule();
  };

  const schedule = () =>
    setTimeout(() => void refreshAndReschedule(), intervalMs).unref();

  logger.log('Serving a database that is not upgraded yet, following it');
  schedule();
};
