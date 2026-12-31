import { provisionalActiveTabIdComponentState } from '@/page-layout/states/provisionalActiveTabIdComponentState';
import { type PageLayoutTab } from '@/page-layout/types/PageLayoutTab';
import { getPageLayoutTabListInitialActiveTabId } from '@/page-layout/utils/getPageLayoutTabListInitialActiveTabId';
import { useWorkspaceSurface } from '@/ui/layout/hooks/useWorkspaceSurface';
import { activeTabIdComponentState } from '@/ui/layout/tab-list/states/activeTabIdComponentState';
import { type TabListProps } from '@/ui/layout/tab-list/types/TabListProps';
import { parseTabRouteHash } from '@/ui/layout/tab-list/utils/parseTabRouteHash';
import { useIsMobile } from 'twenty-ui/utilities';
import { useAtomComponentStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateValue';
import { useStore } from 'jotai';
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { isDefined } from 'twenty-shared/utils';

type PageLayoutTabListEffectProps = Pick<
  TabListProps,
  'componentInstanceId' | 'onChangeTab'
> & {
  tabs: PageLayoutTab[];
  isInEditMode: boolean;
  isTargetRecordLoading?: boolean;
  defaultTabToFocusOnMobileAndSidePanelId?: string;
};

export const PageLayoutTabListEffect = ({
  tabs,
  isInEditMode,
  isTargetRecordLoading = false,
  onChangeTab,
  componentInstanceId,
  defaultTabToFocusOnMobileAndSidePanelId,
}: PageLayoutTabListEffectProps) => {
  const activeTabId = useAtomComponentStateValue(
    activeTabIdComponentState,
    componentInstanceId,
  );

  const store = useStore();
  const isMobile = useIsMobile();
  const workspaceSurface = useWorkspaceSurface();
  const isInSidePanel = workspaceSurface.type === 'side-panel';
  const { hash, search, state } = useLocation();
  const navigate = useNavigate();

  const initialTabParams = {
    tabs,
    defaultTabToFocusOnMobileAndSidePanelId,
    isMobile,
    isInSidePanel,
  };
  const initialActiveTabId = getPageLayoutTabListInitialActiveTabId({
    ...initialTabParams,
    activeTabId,
  });
  const openingTabId = getPageLayoutTabListInitialActiveTabId({
    ...initialTabParams,
    activeTabId: null,
  });

  const shouldSyncWithUrl = !isInEditMode && workspaceSurface.ownsRouteLocation;
  const { tabId: routeTabId } = parseTabRouteHash(hash);
  const isTabChosenByUrl =
    shouldSyncWithUrl && tabs.some((tab) => tab.id === routeTabId);
  const nextActiveTabId = isTabChosenByUrl ? routeTabId : initialActiveTabId;
  const isActiveTabInTabs = tabs.some((tab) => tab.id === activeTabId);

  useEffect(() => {
    const activeTabIdAtom = activeTabIdComponentState.atomFamily({
      instanceId: componentInstanceId,
    });
    const provisionalActiveTabIdAtom =
      provisionalActiveTabIdComponentState.atomFamily({
        instanceId: componentInstanceId,
      });
    const currentActiveTabId = store.get(activeTabIdAtom);
    let tabIdToActivate = nextActiveTabId;

    // Tabs whose rule reads the record only show up once it has loaded, so the
    // tab picked before that is provisional unless the person chose it.
    if (isTargetRecordLoading) {
      if (!isActiveTabInTabs && !isTabChosenByUrl) {
        store.set(provisionalActiveTabIdAtom, nextActiveTabId);
      }
    } else {
      const provisionalActiveTabId = store.get(provisionalActiveTabIdAtom);
      store.set(provisionalActiveTabIdAtom, null);

      if (
        !isTabChosenByUrl &&
        isDefined(provisionalActiveTabId) &&
        provisionalActiveTabId === currentActiveTabId
      ) {
        tabIdToActivate = openingTabId;
      }
    }

    if (currentActiveTabId === tabIdToActivate) {
      return;
    }

    store.set(activeTabIdAtom, tabIdToActivate);
    onChangeTab?.(tabIdToActivate ?? '');
  }, [
    componentInstanceId,
    isActiveTabInTabs,
    isTabChosenByUrl,
    isTargetRecordLoading,
    nextActiveTabId,
    onChangeTab,
    openingTabId,
    store,
  ]);

  useEffect(() => {
    // Cancelling customization can re-pin the active tab; replace its stale hash
    // without overwriting another deep link or the main URL from a panel.
    if (
      shouldSyncWithUrl &&
      isDefined(activeTabId) &&
      isDefined(initialActiveTabId) &&
      activeTabId !== initialActiveTabId &&
      hash === `#${activeTabId}`
    ) {
      navigate(
        { hash: `#${initialActiveTabId}`, search },
        { replace: true, state },
      );
    }
  }, [
    activeTabId,
    hash,
    initialActiveTabId,
    navigate,
    search,
    state,
    shouldSyncWithUrl,
  ]);

  return null;
};
