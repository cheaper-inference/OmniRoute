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

function applyEdits<T extends object>(before: T, current: T, incoming: T): T {
  const result = { ...incoming };
  for (const key of Object.keys(current) as (keyof T)[]) {
    if (!Object.is(before[key], current[key])) result[key] = current[key];
  }
  return result;
}

export function reconcileAfterSave(
  before: ConnectionRowConnection[],
  pending: ConnectionRowConnection[],
  incoming: ConnectionRowConnection[]
) {
  // A second save can start before React commits the first, or before the list includes it.
  const baseline = new Map([...before, ...pending].map((row) => [row.id, row]));
  const rows = reconcileSavedConnections(pending, incoming);
  return (current: ConnectionRowConnection[]) => {
    const result = new Map(rows.map((row) => [row.id, row]));
    for (const local of current) {
      const start = baseline.get(local.id);
      if (!start || start === local) continue;
      const row = result.get(local.id);
      if (!row) {
        // A PUT acknowledged after the list read also confirms the row still exists.
        result.set(local.id, local);
        continue;
      }
      const merged = applyEdits(start, local, row);
      if (local.providerSpecificData && local.providerSpecificData !== start.providerSpecificData) {
        merged.providerSpecificData = applyEdits(
          start.providerSpecificData ?? {},
          local.providerSpecificData,
          row.providerSpecificData ?? {}
        );
      }
      result.set(local.id, merged);
    }
    return Array.from(result.values());
  };
}
