import { z } from "zod";
import { connectionBelongsToProviderPage } from "../../providerPageUtils";
import type { ConnectionRowConnection } from "../components/connectionRowTypes";

// A create response is not the list projection. Only copy public row fields, never the key.
const savedRow = z.object({
  id: z.string().min(1),
  provider: z.string().min(1),
  name: z.string().optional(),
  authType: z.string().optional(),
  priority: z.number().optional(),
  isActive: z.boolean().optional(),
  testStatus: z.string().optional(),
  proxyEnabled: z.boolean().optional(),
  perKeyProxyEnabled: z.boolean().optional(),
  quotaVisible: z.boolean().optional(),
  defaultModel: z.string().nullish(),
  providerSpecificData: z.record(z.string(), z.unknown()).nullish(),
});

export function readSavedConnections(
  providerId: string,
  rows: readonly unknown[]
): ConnectionRowConnection[] {
  return rows.flatMap((row) => {
    const parsed = savedRow.safeParse(row);
    if (!parsed.success || !connectionBelongsToProviderPage(parsed.data.provider, providerId))
      return [];
    const { providerSpecificData, ...connection } = parsed.data;
    return [{ ...connection, providerSpecificData: providerSpecificData ?? undefined }];
  });
}

export function reconcileSavedConnections(
  current: ConnectionRowConnection[],
  incoming: ConnectionRowConnection[]
): ConnectionRowConnection[] {
  const rows = new Map(current.map((row) => [row.id, row]));
  for (const row of incoming) rows.set(row.id, row);
  return Array.from(rows.values());
}
