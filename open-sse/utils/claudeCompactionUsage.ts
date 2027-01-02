import { parseCacheReadCounter } from "./reportedCounter.ts";

// Cache writes are deliberately not folded: a compaction entry's cache write has no reliable
// 5m/1h split, and adding it to the aggregate alone would leave the tiers a reply (or its
// message_start) reports inconsistent with the total. The entries seen so far report 0.
const COMPACTION_COUNTERS = ["input_tokens", "output_tokens", "cache_read_input_tokens"] as const;

export type ClaudeCompactionTotals = Record<(typeof COMPACTION_COUNTERS)[number], number>;

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

/**
 * Sum the `type: "compaction"` entries of a Claude `usage.iterations` array.
 *
 * Anthropic reports a server-side compaction (on-demand `compaction: {type: "summarize"}` or a
 * `compact_*` context edit) only there: the top-level counters are the sum of the non-compaction
 * iterations, so an on-demand summarize reply has them all at 0 and a threshold compaction leaves
 * the summarizing pass out. Anthropic bills the sum over `iterations`
 * (https://platform.claude.com/docs/en/build-with-claude/compaction-threshold#understanding-usage).
 *
 * @param usage Claude `usage` object, or anything else (which has no compaction).
 * @returns Summed input, output and cache-read tokens, or null when no compaction entry has any.
 */
export function claudeCompactionTotals(usage: unknown): ClaudeCompactionTotals | null {
  const iterations = asRecord(usage)?.iterations;
  if (!Array.isArray(iterations)) return null;
  const totals: ClaudeCompactionTotals = {
    input_tokens: 0,
    output_tokens: 0,
    cache_read_input_tokens: 0,
  };
  for (const iteration of iterations) {
    const entry = asRecord(iteration);
    if (entry?.type !== "compaction") continue;
    for (const key of COMPACTION_COUNTERS) totals[key] += parseCacheReadCounter(entry[key]) ?? 0;
  }
  return Object.values(totals).some((count) => count > 0) ? totals : null;
}

/** Input and cache-read tokens a compaction adds to a Claude reply's prompt side. */
export function claudeCompactionInputTokens(usage: unknown): number {
  const totals = claudeCompactionTotals(usage);
  return totals ? totals.input_tokens + totals.cache_read_input_tokens : 0;
}

/**
 * Returns a copy of `usage` whose top-level input, output and cache-read counters include every
 * `type: "compaction"` entry. Other iterations are already in the top level and are not added
 * again; `advisor_message` entries, which are priced at the advisor model's rates, are left out.
 * Returns `usage` itself when there is nothing to add, and never mutates it (the caller may
 * forward it to the client).
 *
 * @param usage Claude `usage` object from a response body or a `message_start` / `message_delta` event.
 * @param createMissing When false, only counters already present are raised. A `message_delta`
 *   omits a counter to keep the `message_start` value, which the compaction count alone must not replace.
 * @returns The usage object to account from.
 */
export function foldClaudeCompactionUsage<T extends Record<string, unknown>>(
  usage: T,
  createMissing = true
): T {
  const totals = claudeCompactionTotals(usage);
  if (!totals) return usage;

  const folded: Record<string, unknown> = { ...usage };
  let changed = false;
  // An input the sanitizer rebuilt from the request body (`estimated`) already stands for the
  // whole prompt, compacted history included: only the compaction's output is still missing.
  const inputRepaired = usage.estimated === true;
  for (const key of COMPACTION_COUNTERS) {
    if (inputRepaired && key !== "output_tokens") continue;
    const add = totals[key];
    const present = usage[key] !== undefined && usage[key] !== null;
    if (!add || (!present && !createMissing)) continue;
    folded[key] = (parseCacheReadCounter(usage[key]) ?? 0) + add;
    changed = true;
  }
  return (changed ? folded : usage) as T;
}
