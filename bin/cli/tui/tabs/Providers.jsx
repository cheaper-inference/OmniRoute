import React from "react";
import { Box, Text } from "ink";
import { HeaderSwr } from "../../tui-components/HeaderSwr.jsx";
import { DataTable } from "../../tui-components/DataTable.jsx";
import { StatusBadge } from "../../tui-components/StatusBadge.jsx";
import { getProviderHealth } from "../../../../src/shared/utils/providerConnectionStatus.ts";

const SCHEMA = [
  { key: "name", header: "Provider", width: 16 },
  { key: "status", header: "Status", width: 12, formatter: (v) => v },
  { key: "accounts", header: "Accounts", width: 10 },
];

export default function Providers({ baseUrl, apiKey }) {
  const fetcher = React.useCallback(async () => {
    const res = await fetch(`${baseUrl}/api/providers`, {
      headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : {},
    });
    return res.ok ? res.json() : [];
  }, [baseUrl, apiKey]);

  return (
    <Box flexDirection="column">
      <HeaderSwr
        fetcher={fetcher}
        interval={10000}
        render={(data) => {
          // One entry per account; the table has one row per provider.
          const connections = Array.isArray(data) ? data : (data?.connections ?? []);
          const byProvider = Map.groupBy(connections, (c) => c.provider);
          return (
            <DataTable
              rows={[...byProvider].map(([name, accounts]) => ({
                name,
                status: getProviderHealth(accounts),
                accounts: accounts.length,
              }))}
              schema={SCHEMA}
              selectable
            />
          );
        }}
      />
      <Box marginTop={1}>
        <Text dimColor>[↑↓] select [Enter] details [t] test [r] refresh</Text>
      </Box>
    </Box>
  );
}
