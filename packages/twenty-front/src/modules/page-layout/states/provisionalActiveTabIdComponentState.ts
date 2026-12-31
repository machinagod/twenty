import { TabListComponentInstanceContext } from '@/ui/layout/tab-list/states/contexts/TabListComponentInstanceContext';
import { createAtomComponentState } from '@/ui/utilities/state/jotai/utils/createAtomComponentState';

// The tab the page picked by itself while the record was still loading.
export const provisionalActiveTabIdComponentState = createAtomComponentState<
  string | null
>({
  key: 'provisionalActiveTabIdComponentState',
  defaultValue: null,
  componentInstanceContext: TabListComponentInstanceContext,
});
