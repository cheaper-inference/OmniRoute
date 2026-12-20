import { AsyncLocalStorage } from "node:async_hooks";
import { getQuotaCacheState } from "./quotaCacheState";

type State = ReturnType<typeof getQuotaCacheState>;
const readView = new AsyncLocalStorage<State>();
const boundedParkCache = new WeakMap<State, boolean>();
const codexOwnerCache = new WeakMap<State, Map<string, unknown>>();
const snapshotMissCache = new WeakMap<State, Set<string>>();

export function getRequestQuotaCacheState(): State {
  return readView.getStore() ?? getQuotaCacheState();
}

export function getReadViewBoundedParkEnabled(loader: () => boolean): boolean {
  const store = readView.getStore();
  if (!store) return loader();
  let cached = boundedParkCache.get(store);
  if (cached === undefined) {
    cached = loader();
    boundedParkCache.set(store, cached);
  }
  return cached;
}

export function getReadViewCodexOwner<T>(connectionId: string, loader: () => T): T {
  const store = readView.getStore();
  if (!store) return loader();
  let map = codexOwnerCache.get(store);
  if (!map) {
    map = new Map();
    codexOwnerCache.set(store, map);
  }
  if (map.has(connectionId)) return map.get(connectionId) as T;
  const value = loader();
  map.set(connectionId, value);
  return value;
}

export function hasReadViewSnapshotMiss(connectionId: string): boolean {
  const store = readView.getStore();
  return store ? (snapshotMissCache.get(store)?.has(connectionId) ?? false) : false;
}

export function markReadViewSnapshotMiss(connectionId: string): void {
  const store = readView.getStore();
  if (!store) return;
  let set = snapshotMissCache.get(store);
  if (!set) {
    set = new Set();
    snapshotMissCache.set(store, set);
  }
  set.add(connectionId);
}

/**
 * Snapshot hydration and reset advancement stay private to this synchronous read.
 * With `connectionId` only that connection's cache entry is cloned (the 30-second availability
 * poll evaluates one account at a time); without it every entry is cloned. A call nested inside
 * an active read view reuses that view and adds the requested connection to it.
 */
export function withQuotaCacheReadView<T>(read: () => T, connectionId?: string): T {
  const currentStore = readView.getStore();
  if (currentStore) {
    if (connectionId !== undefined && !currentStore.cache.has(connectionId)) {
      const state = getQuotaCacheState();
      const entry = state.cache.get(connectionId);
      if (entry) {
        currentStore.cache.set(connectionId, structuredClone(entry));
      }
    }
    return read();
  }

  const state = getQuotaCacheState();
  // Availability evaluates one account at a time. Cloning every account for every model
  // makes the 30-second dashboard poll quadratic; keep the same isolation with one entry.
  const entries =
    connectionId === undefined
      ? [...state.cache]
      : state.cache.has(connectionId)
        ? [[connectionId, state.cache.get(connectionId)!] as const]
        : [];
  return readView.run(
    {
      ...state,
      cache: new Map(entries.map(([id, entry]) => [id, structuredClone(entry)])),
      healthyUntil: new Map(state.healthyUntil),
      refreshingSet: new Set(),
    },
    read
  );
}
