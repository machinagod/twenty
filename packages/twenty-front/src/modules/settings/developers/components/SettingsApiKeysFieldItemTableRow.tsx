import { dateLocaleState } from '@/localization/states/dateLocaleState';
import { API_KEYS_TABLE_GRID_COLUMNS } from '@/settings/developers/constants/ApiKeysTableGridColumns';
import {
  formatExpiration,
  isExpired,
} from '@/settings/developers/utils/formatExpiration';
import { TableCell } from '@/ui/layout/table/components/TableCell';
import { TableRow } from '@/ui/layout/table/components/TableRow';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { styled } from '@linaria/react';
import { useLingui } from '@lingui/react/macro';
import { isDefined } from 'twenty-shared/utils';
import { IconChevronRight } from 'twenty-ui/icon';
import { useTheme } from 'twenty-ui/theme';
import { type ApiKey } from '~/generated-metadata/graphql';
import { beautifyPastDateRelativeToNow } from '~/utils/date-utils';

const StyledEllipsisLabel = styled.div`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

type ApiKeyType = Pick<
  ApiKey,
  'id' | 'name' | 'expiresAt' | 'revokedAt' | 'lastUsedAt'
> & {
  role?: { id: string; label: string; icon?: string | null } | null;
};

type SettingsApiKeysFieldItemTableRowProps = {
  apiKey: ApiKeyType;
  to: string;
};

export const SettingsApiKeysFieldItemTableRow = ({
  apiKey,
  to,
}: SettingsApiKeysFieldItemTableRowProps) => {
  const { t } = useLingui();
  const theme = useTheme();
  const formattedExpiration = formatExpiration(apiKey.expiresAt || null);

  const { localeCatalog } = useAtomStateValue(dateLocaleState);

  return (
    <TableRow gridAutoColumns={API_KEYS_TABLE_GRID_COLUMNS} to={to}>
      <TableCell
        color={theme.font.color.primary}
        whiteSpace="nowrap"
        overflow="hidden"
        textOverflow="ellipsis"
        clickable
      >
        <StyledEllipsisLabel>
          {apiKey.name || t`Unnamed API Key`}
        </StyledEllipsisLabel>
      </TableCell>

      <TableCell
        color={theme.font.color.tertiary}
        whiteSpace="nowrap"
        overflow="hidden"
        textOverflow="ellipsis"
        clickable
      >
        <StyledEllipsisLabel>{apiKey.role?.label || '-'}</StyledEllipsisLabel>
      </TableCell>

      <TableCell
        color={
          isExpired(apiKey.expiresAt || null)
            ? theme.font.color.danger
            : theme.font.color.tertiary
        }
        whiteSpace="nowrap"
        overflow="hidden"
        textOverflow="ellipsis"
        clickable
      >
        <StyledEllipsisLabel>{formattedExpiration}</StyledEllipsisLabel>
      </TableCell>

      <TableCell
        color={theme.font.color.tertiary}
        whiteSpace="nowrap"
        overflow="hidden"
        textOverflow="ellipsis"
        clickable
      >
        <StyledEllipsisLabel>
          {isDefined(apiKey.lastUsedAt)
            ? beautifyPastDateRelativeToNow(apiKey.lastUsedAt, localeCatalog)
            : '-'}
        </StyledEllipsisLabel>
      </TableCell>

      <TableCell align="right">
        <IconChevronRight
          size={theme.icon.size.md}
          color={theme.font.color.tertiary}
        />
      </TableCell>
    </TableRow>
  );
};
