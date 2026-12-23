import { isNonEmptyString } from '@sniptt/guards';
import { isDefined } from 'twenty-shared/utils';

import { type CurrentUser } from '@/auth/states/currentUserState';
import { type CurrentWorkspaceMember } from '@/auth/states/currentWorkspaceMemberState';
import { STAFF_TELEMETRY_DISTINCT_ID_PREFIX } from '@/staff-telemetry/constants/StaffTelemetryDistinctIdPrefix';
import { type StaffIdentity } from '@/staff-telemetry/types/StaffIdentity';

type GetStaffIdentityArgs = {
  isLogged: boolean;
  isCurrentUserLoaded: boolean;
  isImpersonating: boolean;
  currentUser: Pick<CurrentUser, 'email'> | null;
  currentWorkspaceMember: Pick<CurrentWorkspaceMember, 'name'> | null;
};

// Impersonation is excluded: the session would be filed under the wrong person
export const getStaffIdentity = ({
  isLogged,
  isCurrentUserLoaded,
  isImpersonating,
  currentUser,
  currentWorkspaceMember,
}: GetStaffIdentityArgs): StaffIdentity | null => {
  if (
    !isLogged ||
    !isCurrentUserLoaded ||
    isImpersonating ||
    !isDefined(currentWorkspaceMember) ||
    !isNonEmptyString(currentUser?.email)
  ) {
    return null;
  }

  const email = currentUser.email.trim().toLowerCase();
  const name = [
    currentWorkspaceMember.name?.firstName,
    currentWorkspaceMember.name?.lastName,
  ]
    .filter(isNonEmptyString)
    .join(' ');

  return {
    distinctId: `${STAFF_TELEMETRY_DISTINCT_ID_PREFIX}${email}`,
    email,
    ...(isNonEmptyString(name) && { name }),
  };
};
