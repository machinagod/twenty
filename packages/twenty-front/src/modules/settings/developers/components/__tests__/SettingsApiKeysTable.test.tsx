import { i18n } from '@lingui/core';
import { I18nProvider } from '@lingui/react';
import { render, screen } from '@testing-library/react';
import { subHours } from 'date-fns';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from 'twenty-ui/theme';

import { SettingsApiKeysTable } from '@/settings/developers/components/SettingsApiKeysTable';
import { GetApiKeysDocument } from '~/generated-metadata/graphql';
import { getJestMetadataAndApolloMocksWrapper } from '~/testing/jest/getJestMetadataAndApolloMocksWrapper';

const renderTable = (lastUsedAt: string | null) =>
  render(
    <I18nProvider i18n={i18n}>
      <ThemeProvider colorScheme="light">
        <MemoryRouter>
          <SettingsApiKeysTable />
        </MemoryRouter>
      </ThemeProvider>
    </I18nProvider>,
    {
      wrapper: getJestMetadataAndApolloMocksWrapper({
        apolloMocks: [
          {
            request: { query: GetApiKeysDocument },
            result: {
              data: {
                apiKeys: [
                  {
                    __typename: 'ApiKey',
                    id: 'api-key-id',
                    name: 'Store integration',
                    expiresAt: '2999-01-01T00:00:00.000Z',
                    revokedAt: null,
                    lastUsedAt,
                    role: {
                      __typename: 'Role',
                      id: 'role-id',
                      label: 'Admin',
                      icon: null,
                    },
                  },
                ],
              },
            },
          },
        ],
      }),
    },
  );

describe('SettingsApiKeysTable', () => {
  it('shows how long ago a key was last used', async () => {
    renderTable(subHours(new Date(), 2).toISOString());

    expect(await screen.findByText('Store integration')).toBeInTheDocument();
    expect(screen.getByText('Last used')).toBeInTheDocument();
    expect(screen.getByText('about 2 hours ago')).toBeInTheDocument();
  });

  it('shows a dash for a key with no recorded use', async () => {
    renderTable(null);

    expect(await screen.findByText('Store integration')).toBeInTheDocument();
    expect(screen.getByText('-')).toBeInTheDocument();
  });
});
