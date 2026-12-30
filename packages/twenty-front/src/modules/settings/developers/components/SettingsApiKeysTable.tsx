import { SettingsApiKeysFieldItemTableRow } from '@/settings/developers/components/SettingsApiKeysFieldItemTableRow';
import { API_KEYS_TABLE_GRID_COLUMNS } from '@/settings/developers/constants/ApiKeysTableGridColumns';
import { Table } from '@/ui/layout/table/components/Table';
import { TableBody } from '@/ui/layout/table/components/TableBody';
import { TableHeader } from '@/ui/layout/table/components/TableHeader';
import { TableRow } from '@/ui/layout/table/components/TableRow';
import { Trans } from '@lingui/react/macro';
import { SettingsPath } from 'twenty-shared/types';
import { getSettingsPath } from 'twenty-shared/utils';
import { useQuery } from '@apollo/client/react';
import { GetApiKeysDocument } from '~/generated-metadata/graphql';

export const SettingsApiKeysTable = () => {
  const { data: apiKeysData } = useQuery(GetApiKeysDocument);

  const apiKeys = apiKeysData?.apiKeys;

  return (
    <Table>
      <TableRow gridAutoColumns={API_KEYS_TABLE_GRID_COLUMNS}>
        <TableHeader>
          <Trans>Name</Trans>
        </TableHeader>
        <TableHeader>
          <Trans>Role</Trans>
        </TableHeader>
        <TableHeader>
          <Trans>Expiration</Trans>
        </TableHeader>
        <TableHeader>
          <Trans>Last used</Trans>
        </TableHeader>
        <TableHeader></TableHeader>
      </TableRow>
      {!!apiKeys?.length && (
        <TableBody>
          {apiKeys.map((apiKey) => (
            <SettingsApiKeysFieldItemTableRow
              key={apiKey.id}
              apiKey={apiKey}
              to={getSettingsPath(SettingsPath.ApiKeyDetail, {
                apiKeyId: apiKey.id,
              })}
            />
          ))}
        </TableBody>
      )}
    </Table>
  );
};
