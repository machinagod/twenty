import { type CaptureLogOptions } from '@posthog/types';
import { type PostHog } from 'posthog-js/dist/module.full.no-external';
import { doNotTranslate } from 'twenty-shared/i18n';
import { isDefined } from 'twenty-shared/utils';

import { STAFF_LOG_LIMITS } from '@/staff-telemetry/constants/StaffLogLimits';
import { STAFF_REPLAY_BLOCK_SELECTOR } from '@/staff-telemetry/constants/StaffReplayBlockSelector';
import { STAFF_REPLAY_PORTAL_MASK_SELECTOR } from '@/staff-telemetry/constants/StaffReplayPortalMaskSelector';
import { STAFF_REPLAY_SECRET_PATH_PATTERN } from '@/staff-telemetry/constants/StaffReplaySecretPathPattern';
import { STAFF_TELEMETRY_DISTINCT_ID_PREFIX } from '@/staff-telemetry/constants/StaffTelemetryDistinctIdPrefix';
import { STAFF_TELEMETRY_SUPER_PROPERTIES } from '@/staff-telemetry/constants/StaffTelemetrySuperProperties';
import { STAFF_TELEMETRY_UI_HOST } from '@/staff-telemetry/constants/StaffTelemetryUiHost';
import { type StaffConsoleMethod } from '@/staff-telemetry/types/StaffConsoleMethod';
import { type StaffIdentity } from '@/staff-telemetry/types/StaffIdentity';
import { type StaffRequestFailure } from '@/staff-telemetry/types/StaffRequestFailure';
import { type StaffTelemetryConfig } from '@/staff-telemetry/types/StaffTelemetryConfig';
import { createStaffLogRecord } from '@/staff-telemetry/utils/createStaffLogRecord';
import { getBrowserStaffTelemetryConfig } from '@/staff-telemetry/utils/getBrowserStaffTelemetryConfig';
import { isStaffTelemetryExcludedPath } from '@/staff-telemetry/utils/isStaffTelemetryExcludedPath';
import { maskReplayAttribute } from '@/staff-telemetry/utils/maskReplayAttribute';
import { maskReplayInput } from '@/staff-telemetry/utils/maskReplayInput';
import { maskReplayText } from '@/staff-telemetry/utils/maskReplayText';
import { scrubCaptureResult } from '@/staff-telemetry/utils/scrubCaptureResult';
import { scrubCapturedNetworkRequest } from '@/staff-telemetry/utils/scrubCapturedNetworkRequest';

type CreateStaffTelemetryArgs = {
  getConfig: () => StaffTelemetryConfig | null;
  loadPostHog: () => Promise<PostHog>;
};

type StaffSession = {
  identity: StaffIdentity | null;
  isPaused: boolean;
};

export const createStaffTelemetry = ({
  getConfig,
  loadPostHog,
}: CreateStaffTelemetryArgs) => {
  let client: PostHog | undefined;
  let clientPromise: Promise<PostHog> | undefined;
  let session: StaffSession = { identity: null, isPaused: false };
  let identifiedId: string | undefined;
  let isCapturing = false;
  const ownLogRecords = new WeakSet<CaptureLogOptions>();
  let logWindowStart = 0;
  let logWindowCount = 0;

  const identify = (posthog: PostHog, identity: StaffIdentity) => {
    const distinctId = posthog.get_distinct_id();

    // A previous employee's id survives in storage when sign out never ran here
    if (
      distinctId.startsWith(STAFF_TELEMETRY_DISTINCT_ID_PREFIX) &&
      distinctId !== identity.distinctId
    ) {
      posthog.reset();
    }

    posthog.register(STAFF_TELEMETRY_SUPER_PROPERTIES);
    posthog.identify(identity.distinctId, {
      email: identity.email,
      ...(isDefined(identity.name) && { name: identity.name }),
      staff: true,
    });
    identifiedId = identity.distinctId;
  };

  const initialize = (posthog: PostHog, config: StaffTelemetryConfig) => {
    posthog.init(config.key, {
      api_host: config.host,
      ui_host: STAFF_TELEMETRY_UI_HOST,
      defaults: '2026-08-30',
      persistence: 'localStorage',
      cross_subdomain_cookie: false,
      person_profiles: 'identified_only',
      capture_pageview: 'history_change',
      capture_pageleave: true,
      capture_exceptions: {
        capture_unhandled_errors: true,
        capture_unhandled_rejections: true,
        capture_console_errors: false,
      },
      error_tracking: { exception_steps: { enabled: false } },
      mask_personal_data_properties: true,
      disable_external_dependency_loading: true,
      capture_dead_clicks: true,
      rageclick: true,
      mask_all_text: true,
      capture_performance: { network_timing: true, web_vitals: false },
      save_referrer: false,
      save_campaign_params: false,
      enable_recording_console_log: false,
      // We read the console ourselves: PostHog's own capture cuts records before
      // they can be scrubbed and has no rate limit
      logs: {
        serviceName: doNotTranslate('crm-web'),
        environment: 'production',
        captureConsoleLogs: false,
        // The project setting can turn that capture on: drop all but our records
        beforeSend: (record) => (ownLogRecords.has(record) ? record : null),
      },
      disable_surveys: true,
      disable_product_tours: true,
      disable_conversations: true,
      advanced_disable_feature_flags: true,
      session_recording: {
        maskAllInputs: true,
        maskInputFn: maskReplayInput,
        // Every text and input goes through our functions, which hide secrets only
        maskTextSelector: '*',
        maskTextFn: maskReplayText,
        blockSelector: STAFF_REPLAY_BLOCK_SELECTOR,
        captureCanvas: { recordCanvas: false },
        collectFonts: false,
        maskAttributeFn: maskReplayAttribute,
        recordHeaders: false,
        recordBody: false,
        captureJsonLd: false,
        maskCapturedNetworkRequestFn: scrubCapturedNetworkRequest,
      },
      before_send: (result) =>
        result === null ||
        !isCapturing ||
        isStaffTelemetryExcludedPath(window.location.pathname)
          ? null
          : scrubCaptureResult(result),
    });
  };

  const applySession = (posthog: PostHog, config: StaffTelemetryConfig) => {
    const { identity, isPaused } = session;

    if (!isDefined(identity) || isPaused) {
      if (!isDefined(client)) {
        return;
      }

      isCapturing = false;
      posthog.stopSessionRecording();

      if (!isDefined(identity) && isDefined(identifiedId)) {
        posthog.reset();
        posthog.register(STAFF_TELEMETRY_SUPER_PROPERTIES);
        identifiedId = undefined;
      }

      return;
    }

    const wasCapturing = isCapturing;
    isCapturing = true;

    if (!isDefined(client)) {
      initialize(posthog, config);
      client = posthog;
      identify(posthog, identity);

      return;
    }

    if (identifiedId !== identity.distinctId) {
      identify(posthog, identity);
    }

    if (!wasCapturing) {
      posthog.startSessionRecording();
    }
  };

  const sync = async (nextSession: StaffSession) => {
    session = nextSession;

    const config = getConfig();
    const shouldStart =
      isDefined(nextSession.identity) && !nextSession.isPaused;

    if (!isDefined(config) || (!shouldStart && !isDefined(clientPromise))) {
      return;
    }

    try {
      clientPromise ??= loadPostHog();
      applySession(await clientPromise, config);
    } catch {
      // Telemetry must never break the app (blocked chunk, storage full)
      clientPromise = undefined;
    }
  };

  const captureRequestFailure = (failure: StaffRequestFailure) => {
    if (isCapturing) {
      client?.capture('staff_request_failed', failure);
    }
  };

  const getSessionId = () =>
    isCapturing ? client?.get_session_id() : undefined;

  const captureException = (error: unknown) => {
    if (isCapturing) {
      client?.captureException(error);
    }
  };

  const takeLogSlot = () => {
    const now = Date.now();

    if (now - logWindowStart >= STAFF_LOG_LIMITS.windowMs) {
      logWindowStart = now;
      logWindowCount = 0;
    }

    logWindowCount += 1;

    return logWindowCount <= STAFF_LOG_LIMITS.recordsPerWindow;
  };

  const captureConsoleLog = (method: StaffConsoleMethod, values: unknown[]) => {
    if (
      !isCapturing ||
      !isDefined(client) ||
      isStaffTelemetryExcludedPath(window.location.pathname) ||
      STAFF_REPLAY_SECRET_PATH_PATTERN.test(window.location.pathname) ||
      isDefined(document.querySelector(STAFF_REPLAY_PORTAL_MASK_SELECTOR)) ||
      !takeLogSlot()
    ) {
      return;
    }

    const record = createStaffLogRecord(method, values);

    if (isDefined(record)) {
      ownLogRecords.add(record);
      client.captureLog(record);
    }
  };

  return {
    sync,
    captureRequestFailure,
    getSessionId,
    captureException,
    captureConsoleLog,
  };
};

export const staffTelemetry = createStaffTelemetry({
  getConfig: getBrowserStaffTelemetryConfig,
  // Every extension is bundled: nothing is fetched and run from a third party
  loadPostHog: () =>
    import('posthog-js/dist/module.full.no-external').then(
      ({ posthog }) => posthog,
    ),
});
