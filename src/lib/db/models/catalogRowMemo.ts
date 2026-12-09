import type { SqliteAdapter } from "../adapters/types";

// Bound both entry overhead and retained source text. Large rows still decode normally.
const MAX_ENTRIES = 256;
const MAX_ROW_SOURCE_LENGTH = 512 * 1024;
const MAX_TOTAL_SOURCE_LENGTH = 2 * 1024 * 1024;

// Decoded catalog data is JSON-derived and acyclic. Traverse iteratively so
// nesting in model metadata cannot overflow the stack on the initial read.
function freezeCatalogRow(value: unknown): void {
  const pending: unknown[] = [value];
  const seen = new WeakSet<object>();
  while (pending.length > 0) {
    const item = pending.pop();
    if (item === null || typeof item !== "object" || seen.has(item)) continue;
    seen.add(item);
    Object.freeze(item);
    for (const child of Object.values(item)) pending.push(child);
  }
}

/** Memoize a decoder that returns only JSON-derived data. */
export function createCatalogRowMemo<T>() {
  type Entry = { source: string; decoded: T };
  type State = { rows: Map<string, Entry>; sourceLength: number };
  const byDatabase = new WeakMap<SqliteAdapter, State>();

  return (db: SqliteAdapter, key: string, source: string, decode: () => T): T => {
    let state = byDatabase.get(db);
    if (!state) {
      state = { rows: new Map(), sourceLength: 0 };
      byDatabase.set(db, state);
    }

    // Read SQLite first, then compare the exact value. No TTL or invalidation race.
    const previous = state.rows.get(key);
    if (source.length > MAX_ROW_SOURCE_LENGTH) return decode();
    const decoded = previous?.source === source ? previous.decoded : decode();
    if (previous?.source !== source) freezeCatalogRow(decoded);
    if (previous) {
      state.rows.delete(key);
      state.sourceLength -= previous.source.length;
    }

    while (
      state.rows.size >= MAX_ENTRIES ||
      state.sourceLength + source.length > MAX_TOTAL_SOURCE_LENGTH
    ) {
      const oldest = state.rows.entries().next().value;
      if (!oldest) break;
      state.rows.delete(oldest[0]);
      state.sourceLength -= oldest[1].source.length;
    }
    state.rows.set(key, { source, decoded });
    state.sourceLength += source.length;
    return decoded;
  };
}
