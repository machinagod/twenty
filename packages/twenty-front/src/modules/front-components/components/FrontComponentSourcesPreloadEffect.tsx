import { useEffect } from 'react';
import { fetchFrontComponentSources } from 'twenty-front-component-renderer';
import { isDefined } from 'twenty-shared/utils';

import { useFrontComponentApplicationTokenPair } from '@/front-components/hooks/useFrontComponentApplicationTokenPair';
import { useFrontComponentSourceUrls } from '@/front-components/hooks/useFrontComponentSourceUrls';
import { frontComponentInitialApplicationAccessTokenComponentState } from '@/front-components/states/frontComponentInitialApplicationAccessTokenComponentState';
import { frontComponentSourcesPreloadComponentState } from '@/front-components/states/frontComponentSourcesPreloadComponentState';
import { type FrontComponentFieldsNeededToStartLoading } from '@/front-components/types/FrontComponentFieldsNeededToStartLoading';
import { useAtomComponentStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateValue';
import { useSetAtomComponentState } from '@/ui/utilities/state/jotai/hooks/useSetAtomComponentState';
import { logError } from '~/utils/logError';

type FrontComponentSourcesPreloadEffectProps = {
  frontComponentFieldsNeededToStartLoading: FrontComponentFieldsNeededToStartLoading;
};

export const FrontComponentSourcesPreloadEffect = ({
  frontComponentFieldsNeededToStartLoading,
}: FrontComponentSourcesPreloadEffectProps) => {
  const { applicationId, usesSdkClient } =
    frontComponentFieldsNeededToStartLoading;

  const { loadFrontComponentApplicationTokenPair } =
    useFrontComponentApplicationTokenPair();

  const frontComponentInitialApplicationAccessToken =
    useAtomComponentStateValue(
      frontComponentInitialApplicationAccessTokenComponentState,
    );
  const setFrontComponentSourcesPreload = useSetAtomComponentState(
    frontComponentSourcesPreloadComponentState,
  );

  const {
    componentUrl,
    sdkClientUrls,
    sharedDependenciesUrl,
    hasSharedDependencies,
    isSdkClientReady,
  } = useFrontComponentSourceUrls(frontComponentFieldsNeededToStartLoading);

  useEffect(() => {
    if (
      !isDefined(frontComponentInitialApplicationAccessToken) ||
      !isSdkClientReady
    ) {
      return;
    }

    let isCancelled = false;

    // The sources change whenever the application is deployed, by when the
    // token the page was opened with may have expired.
    const loadValidApplicationAccessToken = async () => {
      try {
        const { applicationAccessToken } =
          await loadFrontComponentApplicationTokenPair(applicationId);

        return applicationAccessToken.token;
      } catch (error) {
        logError(error);

        return frontComponentInitialApplicationAccessToken;
      }
    };

    const fetchSourcesOrUndefinedOnFailure = async (
      applicationAccessToken: string,
    ) => {
      try {
        return await fetchFrontComponentSources({
          componentUrl,
          sdkClientUrls,
          sharedDependenciesUrl,
          applicationAccessToken,
          shouldPrefetchSdkClientSources: usesSdkClient,
          shouldPrefetchSharedDependenciesSource: hasSharedDependencies,
        });
      } catch (error) {
        logError(error);

        return undefined;
      }
    };

    const preloadSources = async () => {
      const applicationAccessToken = await loadValidApplicationAccessToken();

      if (isCancelled) {
        return;
      }

      setFrontComponentSourcesPreload({
        applicationAccessToken,
        componentUrl,
        sdkClientUrls,
        sharedDependenciesUrl,
        shouldPrefetchSdkClientSources: usesSdkClient,
        shouldPrefetchSharedDependenciesSource: hasSharedDependencies,
        sourcesPromise: fetchSourcesOrUndefinedOnFailure(
          applicationAccessToken,
        ),
      });
    };

    preloadSources();

    return () => {
      isCancelled = true;
    };
  }, [
    applicationId,
    componentUrl,
    sdkClientUrls,
    sharedDependenciesUrl,
    frontComponentInitialApplicationAccessToken,
    isSdkClientReady,
    usesSdkClient,
    hasSharedDependencies,
    loadFrontComponentApplicationTokenPair,
    setFrontComponentSourcesPreload,
  ]);

  return null;
};
