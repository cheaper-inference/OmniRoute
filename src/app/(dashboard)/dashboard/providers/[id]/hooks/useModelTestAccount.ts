import { useState } from "react";
import type { ConnectionRowConnection } from "../components/connectionRowTypes";
import type { ProviderMessageTranslator } from "../providerPageHelpers";

export function useModelTestAccount(
  providerId: string,
  connections: ConnectionRowConnection[],
  t: ProviderMessageTranslator
) {
  const [selection, setSelection] = useState<{ providerId: string; connectionId: string } | null>(
    null
  );
  const accounts = connections.filter((account) => account.id && account.isActive !== false);
  const connectionId = selection?.providerId === providerId ? selection.connectionId : undefined;
  const connection = connectionId
    ? (accounts.find((account) => account.id === connectionId) ?? null)
    : null;
  const error = connectionId && !connection ? t("modelTestAccountUnavailable") : undefined;

  return {
    accounts,
    connectionId,
    connection,
    error,
    select: (id: string) => setSelection(id ? { providerId, connectionId: id } : null),
  };
}
