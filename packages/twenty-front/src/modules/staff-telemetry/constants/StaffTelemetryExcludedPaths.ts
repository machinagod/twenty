import { AppPath } from 'twenty-shared/types';

export const STAFF_TELEMETRY_EXCLUDED_PATHS = [
  AppPath.SignInUp,
  AppPath.Invite,
  AppPath.ResetPassword,
  AppPath.Verify,
  AppPath.VerifyEmail,
  AppPath.Authorize,
  AppPath.FrontComponentPreview,
];
