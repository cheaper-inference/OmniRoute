import { useCallback, useRef, useState, type SetStateAction } from "react";
import { z } from "zod";
import { sanitizeRateLimitOverrides } from "@/lib/db/providers/columns";
import { sanitizeProviderSpecificDataForResponse } from "@/lib/providers/requestDefaults";
import { connectionBelongsToProviderPage } from "../../providerPageUtils";
import type { ConnectionRowConnection as Row } from "../components/connectionRowTypes";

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
  rateLimitProtection: z.boolean().optional(),
  rateLimitAutoProtected: z.boolean().optional(),
  defaultModel: z.string().nullish(),
  maxConcurrent: z.number().int().min(-1).nullish(),
  rateLimitOverrides: z
    .record(z.string(), z.unknown())
    .transform((value) => sanitizeRateLimitOverrides(value).sanitized)
    .nullish(),
  healthCheckInterval: z.number().int().nonnegative().nullish(),
  projectId: z.string().nullish(),
  providerSpecificData: z.record(z.string(), z.unknown()).nullish(),
});

function readSavedConnections(providerId: string, rows: readonly unknown[]) {
  return rows.flatMap((row) => {
    const parsed = savedRow.safeParse(row);
    if (!parsed.success || !connectionBelongsToProviderPage(parsed.data.provider, providerId))
      return [];
    return [parsed.data];
  });
}

type Saved = z.infer<typeof savedRow>;
type Edits = Map<string, Partial<Row>>;
type ConnectionState = { rows: Row[]; edits?: Edits };

function beginSaveRead(saved: Saved[]) {
  return (state: ConnectionState): ConnectionState => {
    const rows = new Map(state.rows.map((row) => [row.id, row]));
    for (const row of saved) {
      // A sparse same-ID confirmation must not clear settings on the next unrelated edit.
      const previous = rows.get(row.id);
      const prior =
        previous?.provider === row.provider ? savedRow.safeParse(previous).data : undefined;
      // POST writes these fields even when blank, and cleanNulls omits the cleared values.
      rows.set(row.id, {
        ...prior,
        ...row,
        defaultModel: row.defaultModel,
        healthCheckInterval:
          ("healthCheckInterval" in row ? row.healthCheckInterval : prior?.healthCheckInterval) ??
          undefined,
        providerSpecificData: sanitizeProviderSpecificDataForResponse(row.providerSpecificData),
      });
    }
    return { rows: saved.length ? Array.from(rows.values()) : state.rows, edits: new Map() };
  };
}

function changedFields<T extends object>(before: T, after: T, previous?: Partial<T>) {
  const patch: Partial<T> = { ...previous };
  for (const key of Object.keys(after) as (keyof T)[]) {
    if (!Object.is(before[key], after[key])) patch[key] = after[key];
  }
  return patch;
}

function editConnectionRows(update: SetStateAction<Row[]>) {
  return (state: ConnectionState): ConnectionState => {
    const rows = typeof update === "function" ? update(state.rows) : update;
    if (!state.edits) return { rows };
    // Record each transition, even if two acknowledged toggles return to the initial value.
    const edits = new Map(state.edits);
    const before = new Map(state.rows.map((row) => [row.id, row]));
    for (const row of rows) {
      const start = before.get(row.id);
      if (!row.id || !start || start === row) continue;
      const previous = edits.get(row.id);
      const patch = changedFields(start, row, previous);
      if (row.providerSpecificData && row.providerSpecificData !== start.providerSpecificData) {
        patch.providerSpecificData = changedFields(
          start.providerSpecificData ?? {},
          row.providerSpecificData,
          previous?.providerSpecificData
        );
      }
      edits.set(row.id, patch);
    }
    return { rows, edits };
  };
}

function finishConnectionRead(incoming: Row[] | null, pending: ReadonlySet<string>) {
  return ({ rows, edits }: ConnectionState): ConnectionState => {
    if (!incoming) return { rows };
    if (!pending.size) return { rows: incoming };
    const result = new Map(incoming.map((row) => [row.id, row]));
    for (const local of rows) {
      if (!local.id) continue;
      const patch = edits?.get(local.id);
      const server = result.get(local.id);
      if (!server) {
        if (pending.has(local.id) || patch) result.set(local.id, local);
      } else if (patch) {
        const merged = { ...server, ...patch };
        if (patch.providerSpecificData) {
          merged.providerSpecificData = {
            ...server.providerSpecificData,
            ...patch.providerSpecificData,
          };
        }
        result.set(local.id, merged);
      }
    }
    return { rows: Array.from(result.values()) };
  };
}

export function useConnectionRows(providerId: string) {
  const [{ rows: connections }, setRows] = useState<ConnectionState>({ rows: [] });
  const pendingIds = useRef(new Set<string>());
  const setConnections = useCallback((update: SetStateAction<Row[]>) => {
    setRows(editConnectionRows(update));
  }, []);
  const resetPending = useCallback(() => {
    pendingIds.current = new Set();
  }, []);
  const startRead = useCallback(
    (created?: readonly unknown[]) => {
      // Save recovery passes an empty batch. Ordinary refreshes (including deletion) reset protection.
      const saved = readSavedConnections(providerId, created ?? []);
      const pending = new Set(created ? pendingIds.current : []);
      for (const row of saved) pending.add(row.id);
      pendingIds.current = pending;
      if (pending.size) setRows(beginSaveRead(saved));
      return {
        hasPending: pending.size > 0,
        finish(rows: Row[] | null) {
          if (rows && pending.size) {
            const unlisted = new Set(pending);
            for (const row of rows) if (row.id) unlisted.delete(row.id);
            pendingIds.current = unlisted;
          }
          setRows(finishConnectionRead(rows, pending));
        },
      };
    },
    [providerId]
  );
  return { connections, setConnections, startRead, resetPending };
}
