import React from "react";
import { Box, Text } from "ink";
import { HeaderSwr } from "../../tui-components/HeaderSwr.jsx";
import { DataTable } from "../../tui-components/DataTable.jsx";
import { KeyMaskedDisplay } from "../../tui-components/KeyMaskedDisplay.jsx";

// The widths fit a whole id on one line of an 80-column terminal, so that it can be copied.
const SCHEMA = [
  { key: "label", header: "Label", width: 16 },
  { key: "key", header: "Key", width: 15 },
  { key: "id", header: "ID", width: 36 },
  { key: "active", header: "Active", width: 6, formatter: (v) => (v ? "✓" : "✗") },
];

export default function Keys({ baseUrl, apiKey }) {
  const fetcher = React.useCallback(async () => {
    const res = await fetch(`${baseUrl}/api/v1/registered-keys`, {
      headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : {},
    });
    return res.ok ? res.json() : [];
  }, [baseUrl, apiKey]);

  return (
    <Box flexDirection="column">
      <HeaderSwr
        fetcher={fetcher}
        interval={15000}
        render={(data) => {
          const rows = Array.isArray(data) ? data : (data?.keys ?? []);
          return (
            <DataTable
              rows={rows.map((k) => ({
                label: k.name,
                key: `${k.keyPrefix}***`,
                id: k.id,
                active: k.isActive,
              }))}
              schema={SCHEMA}
              selectable
            />
          );
        }}
      />
      <Box marginTop={1}>
        <Text dimColor>[↑↓] select [a] add [r] revoke [R] reveal [c] copy</Text>
      </Box>
    </Box>
  );
}
