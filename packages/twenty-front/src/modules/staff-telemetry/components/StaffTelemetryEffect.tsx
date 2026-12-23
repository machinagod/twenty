import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { useIsLogged } from '@/auth/hooks/useIsLogged';
import { currentUserState } from '@/auth/states/currentUserState';
import { currentWorkspaceMemberState } from '@/auth/states/currentWorkspaceMemberState';
import { isCurrentUserLoadedState } from '@/auth/states/isCurrentUserLoadedState';
import { isImpersonatingState } from '@/auth/states/isImpersonatingState';
import { staffTelemetry } from '@/staff-telemetry/services/staffTelemetry';
import { getStaffIdentity } from '@/staff-telemetry/utils/getStaffIdentity';
import { isStaffTelemetryExcludedPath } from '@/staff-telemetry/utils/isStaffTelemetryExcludedPath';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';

export const StaffTelemetryEffect = () => {
  const { pathname } = useLocation();
  const isLogged = useIsLogged();
  const isCurrentUserLoaded = useAtomStateValue(isCurrentUserLoadedState);
  const isImpersonating = useAtomStateValue(isImpersonatingState);
  const currentUser = useAtomStateValue(currentUserState);
  const currentWorkspaceMember = useAtomStateValue(currentWorkspaceMemberState);

  useEffect(() => {
    void staffTelemetry.sync({
      identity: getStaffIdentity({
        isLogged,
        isCurrentUserLoaded,
        isImpersonating,
        currentUser,
        currentWorkspaceMember,
      }),
      isPaused: isStaffTelemetryExcludedPath(pathname),
    });
  }, [
    pathname,
    isLogged,
    isCurrentUserLoaded,
    isImpersonating,
    currentUser,
    currentWorkspaceMember,
  ]);

  return <></>;
};
