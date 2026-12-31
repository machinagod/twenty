import { PageLayoutTabListEffect } from '@/page-layout/components/PageLayoutTabListEffect';
import { makeTab } from '@/page-layout/testing/pageLayoutDraftFixtures';
import { WorkspaceSurfaceContext } from '@/ui/layout/contexts/WorkspaceSurfaceContext';
import { activeTabIdComponentState } from '@/ui/layout/tab-list/states/activeTabIdComponentState';
import { act, render } from '@testing-library/react';
import { createStore, Provider } from 'jotai';
import { MemoryRouter } from 'react-router-dom';

jest.mock('twenty-ui/utilities', () => ({
  ...jest.requireActual('twenty-ui/utilities'),
  useIsMobile: () => false,
}));

const TAB_LIST_ID = 'tab-list';
const activeTabIdAtom = activeTabIdComponentState.atomFamily({
  instanceId: TAB_LIST_ID,
});

const decisionTab = makeTab('decision', [], 0);
const noteTab = makeTab('note', [], 1);
const filesTab = makeTab('files', [], 2);

const TABS_BEFORE_RECORD_LOADED = [noteTab, filesTab];
const TABS_ONCE_RECORD_LOADED = [decisionTab, noteTab, filesTab];

const renderTabListEffect = ({
  initialActiveTabId = null,
  url = '/object/task/task-id',
  isInSidePanel = false,
  isTargetRecordLoading = true,
}: {
  initialActiveTabId?: string | null;
  url?: string;
  isInSidePanel?: boolean;
  isTargetRecordLoading?: boolean;
} = {}) => {
  const store = createStore();
  store.set(activeTabIdAtom, initialActiveTabId);

  const buildElement = (isLoading: boolean) => (
    <Provider store={store}>
      <MemoryRouter initialEntries={[url]}>
        <WorkspaceSurfaceContext.Provider
          value={{
            type: isInSidePanel ? 'side-panel' : 'main',
            instanceId: isInSidePanel ? 'side-panel' : 'main',
            ownsRouteLocation: !isInSidePanel,
          }}
        >
          <PageLayoutTabListEffect
            componentInstanceId={TAB_LIST_ID}
            isInEditMode={false}
            isTargetRecordLoading={isLoading}
            tabs={
              isLoading ? TABS_BEFORE_RECORD_LOADED : TABS_ONCE_RECORD_LOADED
            }
          />
        </WorkspaceSurfaceContext.Provider>
      </MemoryRouter>
    </Provider>
  );

  const { rerender } = render(buildElement(isTargetRecordLoading));

  return {
    getActiveTabId: () => store.get(activeTabIdAtom),
    chooseTab: (tabId: string) => act(() => store.set(activeTabIdAtom, tabId)),
    finishLoadingRecord: () => rerender(buildElement(false)),
    reloadRecord: () => rerender(buildElement(true)),
  };
};

describe('PageLayoutTabListEffect', () => {
  it.each([{ isInSidePanel: false }, { isInSidePanel: true }])(
    'opens on the first tab the loaded record shows (side panel: $isInSidePanel)',
    ({ isInSidePanel }) => {
      const { getActiveTabId, finishLoadingRecord } = renderTabListEffect({
        isInSidePanel,
      });

      expect(getActiveTabId()).toBe('note');

      finishLoadingRecord();

      expect(getActiveTabId()).toBe('decision');
    },
  );

  it('keeps the tab chosen while the record was loading', () => {
    const { getActiveTabId, chooseTab, finishLoadingRecord } =
      renderTabListEffect();

    chooseTab('files');
    finishLoadingRecord();

    expect(getActiveTabId()).toBe('files');
  });

  it('keeps the tab named in the address', () => {
    const { getActiveTabId, finishLoadingRecord } = renderTabListEffect({
      url: '/object/task/task-id#note',
    });

    finishLoadingRecord();

    expect(getActiveTabId()).toBe('note');
  });

  it('keeps the tab the record was last left on', () => {
    const { getActiveTabId, finishLoadingRecord } = renderTabListEffect({
      initialActiveTabId: 'note',
    });

    finishLoadingRecord();

    expect(getActiveTabId()).toBe('note');
  });

  it('keeps a tab chosen after the record loaded', () => {
    const { getActiveTabId, chooseTab, finishLoadingRecord, reloadRecord } =
      renderTabListEffect();

    finishLoadingRecord();
    chooseTab('note');
    reloadRecord();
    finishLoadingRecord();

    expect(getActiveTabId()).toBe('note');
  });
});
