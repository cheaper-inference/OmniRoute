import { getDbInstance } from "../db/core";
import type { Memory } from "./types";

export type MemoryRef = { id: string; updated: number };

export function injectedMemoryRefs(memories: Memory[]): MemoryRef[] {
  // Match formatMemoryContext: blank entries were never sent to the model.
  return memories
    .filter((memory) => memory.content.trim())
    .map(({ id, updatedAt }) => ({ id, updated: updatedAt.getTime() }));
}

export function memoriesCurrent(
  owner: string,
  refs: MemoryRef[],
  audit?: { missing: number }
): boolean {
  if (!refs.length) return true;
  // Read only the revisions in this snapshot, bypassing the per-ID object cache.
  // New memories for this owner must not invalidate an otherwise stable prefix.
  try {
    const placeholders = refs.map(() => "?").join(",");
    const rows = getDbInstance()
      .prepare(
        `SELECT id, updated_at FROM memories
         WHERE api_key_id = ? AND id IN (${placeholders})
           AND (expires_at IS NULL OR datetime(expires_at) > datetime('now'))`
      )
      .all(owner, ...refs.map((ref) => ref.id)) as { id: string; updated_at: string }[];
    const versions = new Map(rows.map((row) => [row.id, Date.parse(row.updated_at)]));
    if (audit) audit.missing = refs.filter((r) => !versions.has(r.id)).length;
    return refs.every(({ id, updated }) => versions.get(id) === updated);
  } catch {
    // If the store cannot verify the snapshot, run the normal injector instead.
    return false;
  }
}
