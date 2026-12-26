import { createHash } from "node:crypto";

import { PIN_REASONS, type HistoryPinReason, type PinEntry } from "./types.ts";

const REASON_RANK = new Map<string, number>(PIN_REASONS.map((reason, index) => [reason, index]));

function comparePinEntries(a: PinEntry, b: PinEntry): number {
  const rankDiff =
    (REASON_RANK.get(a[0]) ?? PIN_REASONS.length) - (REASON_RANK.get(b[0]) ?? PIN_REASONS.length);
  return rankDiff !== 0 ? rankDiff : a[1] - b[1];
}

/**
 * Canonical `[reason, originalIndex]` pairs: de-duplicated and ordered by the fixed
 * reason table first, then ascending numeric original index.
 */
export function canonicalizePinEntries(
  entries: readonly (readonly [string, number])[]
): PinEntry[] {
  const unique = new Map<string, PinEntry>();
  for (const [reason, index] of entries) {
    if (!REASON_RANK.has(reason)) {
      throw new Error(`Unknown pin reason: ${reason}`);
    }
    if (!Number.isInteger(index) || index < 1) {
      throw new Error(`Pin index must be a positive integer: ${index}`);
    }
    const key = `${reason}\u0000${index}`;
    if (!unique.has(key)) unique.set(key, [reason as HistoryPinReason, index]);
  }
  return [...unique.values()].sort(comparePinEntries);
}

export function pinSignatureOf(entries: readonly (readonly [string, number])[]): string {
  const canonical = canonicalizePinEntries(entries);
  return createHash("sha256").update(JSON.stringify(canonical), "utf8").digest("hex");
}

/**
 * Local plan generation label. `null` bounds are only valid together and encode
 * an empty window.
 */
export function formatCacheEpoch(
  epoch: number,
  windowStart: number | null,
  windowEnd: number | null,
  pinSignature: string
): string {
  if ((windowStart === null) !== (windowEnd === null)) {
    throw new Error("windowStart and windowEnd must both be null or both be set");
  }
  return `${epoch}:${windowStart === null ? "null" : windowStart}:${windowEnd === null ? "null" : windowEnd}:${pinSignature}`;
}
