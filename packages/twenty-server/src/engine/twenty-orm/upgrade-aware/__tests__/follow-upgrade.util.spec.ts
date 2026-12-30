import { followUpgrade } from 'src/engine/twenty-orm/upgrade-aware/follow-upgrade.util';

const INTERVAL_MS = 1_000;

const createAdapter = ({ refreshesUntilComplete = 0 } = {}) => {
  let refreshCount = 0;

  return {
    refresh: jest.fn(async () => {
      refreshCount++;
    }),
    isUpgradeComplete: jest.fn(() => refreshCount >= refreshesUntilComplete),
  };
};

describe('followUpgrade', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should not read the upgrade state when the upgrade is already complete', async () => {
    const adapter = createAdapter();

    followUpgrade({ adapter, intervalMs: INTERVAL_MS });
    await jest.advanceTimersByTimeAsync(INTERVAL_MS * 5);

    expect(adapter.refresh).not.toHaveBeenCalled();
  });

  it('should refresh until the upgrade is complete, then stop', async () => {
    const adapter = createAdapter({ refreshesUntilComplete: 3 });

    followUpgrade({ adapter, intervalMs: INTERVAL_MS });
    await jest.advanceTimersByTimeAsync(INTERVAL_MS * 2);
    expect(adapter.refresh).toHaveBeenCalledTimes(2);

    await jest.advanceTimersByTimeAsync(INTERVAL_MS * 10);
    expect(adapter.refresh).toHaveBeenCalledTimes(3);
  });

  it('should keep following after a failed refresh', async () => {
    const adapter = createAdapter({ refreshesUntilComplete: 1 });

    adapter.refresh.mockRejectedValueOnce(new Error('connection lost'));

    followUpgrade({ adapter, intervalMs: INTERVAL_MS });
    await jest.advanceTimersByTimeAsync(INTERVAL_MS * 2);

    expect(adapter.refresh).toHaveBeenCalledTimes(2);
  });
});
