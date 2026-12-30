import { MockedProvider } from '@apollo/client/testing/react';
import { act, render, waitFor } from '@testing-library/react';
import { createStore, Provider as JotaiProvider } from 'jotai';
import { fetchFrontComponentSources } from 'twenty-front-component-renderer';

import { FrontComponentSourcesPreloadEffect } from '@/front-components/components/FrontComponentSourcesPreloadEffect';
import { FrontComponentInstanceContext } from '@/front-components/states/contexts/FrontComponentInstanceContext';
import { frontComponentApplicationTokenPairFamilyState } from '@/front-components/states/frontComponentApplicationTokenPairFamilyState';
import { frontComponentInitialApplicationAccessTokenComponentState } from '@/front-components/states/frontComponentInitialApplicationAccessTokenComponentState';
import { frontComponentSourcesPreloadComponentState } from '@/front-components/states/frontComponentSourcesPreloadComponentState';
import { type FrontComponentFieldsNeededToStartLoading } from '@/front-components/types/FrontComponentFieldsNeededToStartLoading';
import { RenewApplicationTokenDocument } from '~/generated-metadata/graphql';
import { logError } from '~/utils/logError';

const mockMutate = jest.fn();

jest.mock('@apollo/client/react', () => ({
  ...jest.requireActual('@apollo/client/react'),
  useApolloClient: () => ({ mutate: mockMutate }),
}));

jest.mock('twenty-front-component-renderer', () => ({
  fetchFrontComponentSources: jest.fn(),
}));

jest.mock(
  '@/front-components/hooks/useOnApplicationSdkClientChecksumsUpdated',
  () => ({ useOnApplicationSdkClientChecksumsUpdated: jest.fn() }),
);

jest.mock('~/utils/logError', () => ({ logError: jest.fn() }));

const APPLICATION_ID = 'application-id';
const INSTANCE_ID = 'instance-id';
const MINUTE_IN_MS = 60 * 1000;
const SOURCES = { componentSource: 'source' };

const fetchFrontComponentSourcesMock = jest.mocked(fetchFrontComponentSources);

const buildTokenPair = (accessToken: string, minutesLeft: number) => {
  const expiresAt = new Date(
    Date.now() + minutesLeft * MINUTE_IN_MS,
  ).toISOString();

  return {
    __typename: 'ApplicationTokenPair' as const,
    applicationAccessToken: {
      __typename: 'AuthToken' as const,
      token: accessToken,
      expiresAt,
    },
    applicationRefreshToken: {
      __typename: 'AuthToken' as const,
      token: 'refresh',
      expiresAt,
    },
  };
};

const buildFrontComponentFields = (
  builtComponentChecksum: string,
): FrontComponentFieldsNeededToStartLoading => ({
  id: 'front-component-id',
  applicationId: APPLICATION_ID,
  builtComponentChecksum,
  usesSdkClient: false,
  frontComponentSharedDependenciesChecksum: null,
});

const setup = () => {
  const store = createStore();

  const storeTokenPair = (accessToken: string, minutesLeft: number) =>
    store.set(
      frontComponentApplicationTokenPairFamilyState.atomFamily(APPLICATION_ID),
      { ...buildTokenPair(accessToken, minutesLeft), obtainedAt: 0 },
    );

  const getSourcesPreload = () =>
    store.get(
      frontComponentSourcesPreloadComponentState.atomFamily({
        instanceId: INSTANCE_ID,
      }),
    );

  const buildUi = (builtComponentChecksum: string) => (
    <MockedProvider>
      <JotaiProvider store={store}>
        <FrontComponentInstanceContext.Provider
          value={{ instanceId: INSTANCE_ID }}
        >
          <FrontComponentSourcesPreloadEffect
            frontComponentFieldsNeededToStartLoading={buildFrontComponentFields(
              builtComponentChecksum,
            )}
          />
        </FrontComponentInstanceContext.Provider>
      </JotaiProvider>
    </MockedProvider>
  );

  storeTokenPair('opening-access', 30);
  store.set(
    frontComponentInitialApplicationAccessTokenComponentState.atomFamily({
      instanceId: INSTANCE_ID,
    }),
    'opening-access',
  );

  const { rerender, unmount } = render(buildUi('first-checksum'));

  return {
    deploy: () => rerender(buildUi('second-checksum')),
    getSourcesPreload,
    storeTokenPair,
    unmount,
  };
};

const waitForPreloadOf = async (
  getSourcesPreload: ReturnType<typeof setup>['getSourcesPreload'],
  checksum: string,
) =>
  waitFor(() =>
    expect(getSourcesPreload()?.componentUrl).toEqual(
      expect.stringContaining(checksum),
    ),
  );

describe('FrontComponentSourcesPreloadEffect', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    fetchFrontComponentSourcesMock.mockResolvedValue(SOURCES);
  });

  it('should load the sources with the token the page was opened with while it is valid', async () => {
    const { deploy, getSourcesPreload } = setup();

    await waitForPreloadOf(getSourcesPreload, 'first-checksum');
    deploy();
    await waitForPreloadOf(getSourcesPreload, 'second-checksum');

    expect(mockMutate).not.toHaveBeenCalled();
    expect(getSourcesPreload()?.applicationAccessToken).toBe('opening-access');
    await expect(getSourcesPreload()?.sourcesPromise).resolves.toBe(SOURCES);
  });

  it('should load newly deployed sources with a renewed token once the opening one expired', async () => {
    const { deploy, getSourcesPreload, storeTokenPair } = setup();

    await waitForPreloadOf(getSourcesPreload, 'first-checksum');
    storeTokenPair('opening-access', -10);
    mockMutate.mockResolvedValue({
      data: { renewApplicationToken: buildTokenPair('renewed-access', 30) },
    });
    deploy();
    await waitForPreloadOf(getSourcesPreload, 'second-checksum');

    expect(mockMutate).toHaveBeenCalledWith(
      expect.objectContaining({ mutation: RenewApplicationTokenDocument }),
    );
    expect(fetchFrontComponentSourcesMock).toHaveBeenLastCalledWith(
      expect.objectContaining({
        componentUrl: expect.stringContaining('second-checksum'),
        applicationAccessToken: 'renewed-access',
      }),
    );
    expect(getSourcesPreload()?.applicationAccessToken).toBe('renewed-access');
  });

  it('should still try with the opening token when renewing it fails', async () => {
    const { deploy, getSourcesPreload, storeTokenPair } = setup();
    const renewalError = new Error('offline');

    await waitForPreloadOf(getSourcesPreload, 'first-checksum');
    storeTokenPair('opening-access', -10);
    mockMutate.mockRejectedValue(renewalError);
    fetchFrontComponentSourcesMock.mockRejectedValue(new Error('401'));
    deploy();
    await waitForPreloadOf(getSourcesPreload, 'second-checksum');

    expect(logError).toHaveBeenCalledWith(renewalError);
    expect(getSourcesPreload()?.applicationAccessToken).toBe('opening-access');
    await expect(getSourcesPreload()?.sourcesPromise).resolves.toBeUndefined();
  });

  it('should not load sources once the page is closed', async () => {
    const { deploy, getSourcesPreload, storeTokenPair, unmount } = setup();
    let resolveRenewal: (value: unknown) => void = () => undefined;

    await waitForPreloadOf(getSourcesPreload, 'first-checksum');
    storeTokenPair('opening-access', -10);
    mockMutate.mockReturnValue(
      new Promise((resolve) => {
        resolveRenewal = resolve;
      }),
    );
    deploy();
    await waitFor(() => expect(mockMutate).toHaveBeenCalled());
    unmount();
    await act(async () =>
      resolveRenewal({
        data: { renewApplicationToken: buildTokenPair('renewed-access', 30) },
      }),
    );

    expect(fetchFrontComponentSourcesMock).toHaveBeenCalledTimes(1);
  });
});
