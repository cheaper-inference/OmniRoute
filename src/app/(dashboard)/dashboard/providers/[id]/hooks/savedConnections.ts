import { useCallback, useRef, useState, type SetStateAction } from "react";
import { z } from "zod";
import { sanitizeRateLimitOverrides } from "@/lib/db/providers/columns";
import { sanitizeProviderSpecificDataForResponse } from "@/lib/providers/requestDefaults";
import { connectionBelongsToProviderPage } from "../../providerPageUtils";
import type { ConnectionRowConnection as Row } from "../components/connectionRowTypes";
import { normalizeCodexLimitPolicy } from "../providerPageHelpers";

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
  providerSpecificData: z
    .record(z.string(), z.unknown())
    .nullish()
    .transform((value) => sanitizeProviderSpecificDataForResponse(value)),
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
type ConnectionState = { rows: Row[]; edits: Map<symbol, Edits> };

// Complete once: pass confirmed rows, [] for a recovery read, or no argument to discard.
export type BeginConnectionSave = () => (created?: readonly unknown[]) => void;

// Each POST has its own start time, but only the latest list read can finish.
const LIST_READ = Symbol("list read");
const PUBLIC_FIELDS = Object.keys(savedRow.shape);

function applyEdits(row: Row, patch?: Partial<Row>): Row {
  if (!patch) return row;
  const merged = { ...row, ...patch };
  if (patch.providerSpecificData) {
    const data = { ...row.providerSpecificData, ...patch.providerSpecificData };
    const prior = row.providerSpecificData?.codexLimitPolicy;
    const policy = patch.providerSpecificData.codexLimitPolicy;
    if (prior && typeof prior === "object" && policy && typeof policy === "object") {
      data.codexLimitPolicy = { ...prior, ...policy };
    }
    merged.providerSpecificData = data;
  }
  return merged;
}

function projectSavedRow(row: Saved, previous?: Row): Row {
  const prior = previous?.provider === row.provider ? savedRow.safeParse(previous).data : undefined;
  // POST omits cleared model and provider data, but can leave the health interval untouched.
  return {
    ...prior,
    ...row,
    defaultModel: row.defaultModel,
    providerSpecificData: row.providerSpecificData,
    healthCheckInterval:
      ("healthCheckInterval" in row ? row.healthCheckInterval : prior?.healthCheckInterval) ??
      undefined,
  };
}

function beginSaveRead(saved: Saved[], request?: symbol, ignored?: ReadonlySet<string>) {
  return (state: ConnectionState): ConnectionState => {
    const edits = new Map(state.edits);
    const read = new Map(edits.get(LIST_READ));
    const submitted = request && edits.get(request);
    if (request) edits.delete(request);
    const rows = new Map(state.rows.map((row) => [row.id, row]));
    for (const row of saved) {
      const projected = projectSavedRow(row, rows.get(row.id));
      // A later upsert supersedes older edits to this ID, not edits to other rows.
      read.delete(row.id);
      rows.set(row.id, applyEdits(projected, submitted?.get(row.id)));
    }
    if (submitted) {
      for (const [id, patch] of submitted) {
        if (!ignored?.has(id)) read.set(id, applyEdits(read.get(id) ?? {}, patch));
      }
    }
    edits.set(LIST_READ, read);
    return { rows: saved.length ? Array.from(rows.values()) : state.rows, edits };
  };
}

function changedFields<T extends object>(before: T, after: T, keys = Object.keys(after)) {
  const patch: Partial<T> = {};
  for (const key of keys as (keyof T)[]) {
    if (key in after && !Object.is(before[key], after[key])) patch[key] = after[key];
  }
  return patch;
}

function rowChanges(before: Row, after: Row) {
  const patch = changedFields(before, after, PUBLIC_FIELDS);
  if (patch.providerSpecificData) {
    const prior = before.providerSpecificData ?? {};
    const data = sanitizeProviderSpecificDataForResponse(
      changedFields(prior, patch.providerSpecificData)
    );
    if (data?.codexLimitPolicy) {
      data.codexLimitPolicy = changedFields(
        normalizeCodexLimitPolicy(prior.codexLimitPolicy),
        normalizeCodexLimitPolicy(data.codexLimitPolicy)
      );
    }
    if (data && Object.keys(data).length) patch.providerSpecificData = data;
    else delete patch.providerSpecificData;
  }
  return patch;
}

function editConnectionRows(update: SetStateAction<Row[]>) {
  return (state: ConnectionState): ConnectionState => {
    const rows = typeof update === "function" ? update(state.rows) : update;
    if (!state.edits.size) return { ...state, rows };
    // Record each transition, even if two acknowledged toggles return to the initial value.
    const edits = new Map<symbol, Edits>();
    for (const [request, changes] of state.edits) edits.set(request, new Map(changes));
    const before = new Map(state.rows.map((row) => [row.id, row]));
    for (const row of rows) {
      const start = before.get(row.id);
      if (!row.id || !start || start === row) continue;
      const patch = rowChanges(start, row);
      if (!Object.keys(patch).length) continue;
      for (const changes of edits.values()) {
        changes.set(row.id, applyEdits(changes.get(row.id) ?? {}, patch));
      }
    }
    return { rows, edits };
  };
}

function discardSave(request: symbol) {
  return (state: ConnectionState): ConnectionState => {
    const edits = new Map(state.edits);
    edits.delete(request);
    return { ...state, edits };
  };
}

function indexReadRows(incoming: Row[], current: Row[], ignored?: ReadonlySet<string>) {
  const result = new Map(incoming.map((row) => [row.id, row]));
  if (!ignored?.size) return result;
  // A superseded save's list cannot replace a newer row or undo its deletion.
  const visible = new Map(current.map((row) => [row.id, row]));
  for (const id of ignored) {
    const row = visible.get(id);
    if (row) result.set(id, row);
    else result.delete(id);
  }
  return result;
}

function finishConnectionRead(
  incoming: Row[] | null,
  pending: ReadonlySet<string>,
  ignored?: ReadonlySet<string>
) {
  return (state: ConnectionState): ConnectionState => {
    const edits = new Map(state.edits);
    const read = edits.get(LIST_READ);
    edits.delete(LIST_READ);
    if (!incoming || !read) return { rows: incoming ?? state.rows, edits };
    const result = indexReadRows(incoming, state.rows, ignored);
    for (const local of state.rows) {
      if (!local.id) continue;
      const patch = read.get(local.id);
      const server = result.get(local.id);
      if (!server) {
        if (pending.has(local.id) || patch) result.set(local.id, local);
      } else if (patch) {
        result.set(local.id, applyEdits(server, patch));
      }
    }
    return { rows: Array.from(result.values()), edits };
  };
}

export function useConnectionRows(providerId: string) {
  const [{ rows: connections }, setRows] = useState<ConnectionState>({
    rows: [],
    edits: new Map(),
  });
  const pendingIds = useRef<Set<string> | null>(null);
  // Insertion order lets each confirmed upsert retire just its IDs in older submissions.
  const requests = useRef(new Map<symbol, Set<string>>());
  const setConnections = useCallback((update: SetStateAction<Row[]>) => {
    setRows(editConnectionRows(update));
  }, []);
  const resetPending = useCallback(() => {
    pendingIds.current = null;
    requests.current.clear();
    setRows((state) => (state.edits.size ? { rows: state.rows, edits: new Map() } : state));
  }, []);
  function forgetDeleted(ids: Iterable<string>) {
    const removed = new Set(ids);
    for (const ignored of requests.current.values()) {
      for (const id of removed) ignored.add(id);
    }
    setRows((state) => ({ ...state, rows: state.rows.filter((row) => !removed.has(row.id)) }));
  }
  function beginSave(refresh: (created: readonly unknown[], request: symbol) => Promise<boolean>) {
    const request = Symbol();
    requests.current.set(request, new Set());
    setRows((state) => ({ ...state, edits: new Map(state.edits).set(request, new Map()) }));
    return (created?: readonly unknown[]) => {
      if (!requests.current.has(request)) return;
      if (created) void refresh(created, request);
      else setRows(discardSave(request));
      requests.current.delete(request);
    };
  }
  const startRead = useCallback(
    (created?: readonly unknown[], request?: symbol) => {
      // Recovery passes []; an ordinary refresh (including deletion) ends read protection.
      const ignored = request && requests.current.get(request);
      const saved = readSavedConnections(providerId, created ?? []).filter(
        (row) => !ignored?.has(row.id)
      );
      if (request) {
        for (const [token, older] of requests.current) {
          if (token === request) break;
          for (const row of saved) older.add(row.id);
        }
      }
      const pending = new Set(created ? pendingIds.current : null);
      for (const row of saved) pending.add(row.id);
      if (created) setRows(beginSaveRead(saved, request, ignored));
      else if (pendingIds.current) setRows(discardSave(LIST_READ));
      pendingIds.current = created ? pending : null;
      return {
        hasPending: pending.size > 0,
        finish(rows: Row[] | null) {
          if (pendingIds.current) {
            const unlisted = new Set(pending);
            for (const row of rows ?? []) if (row.id) unlisted.delete(row.id);
            pendingIds.current = unlisted.size ? unlisted : null;
          }
          setRows(finishConnectionRead(rows, pending, ignored));
        },
      };
    },
    [providerId]
  );
  return { connections, setConnections, beginSave, startRead, resetPending, forgetDeleted };
}
