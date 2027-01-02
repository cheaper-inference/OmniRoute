import { parseCacheReadCounter } from "./reportedCounter.ts";

const COMPACTION_COUNTERS = [
  "input_tokens",
  "output_tokens",
  "cache_read_input_tokens",
  "cache_creation_input_tokens",
] as const;
const CACHE_WRITE_TIERS = ["ephemeral_5m_input_tokens", "ephemeral_1h_input_tokens"] as const;

type CompactionCounter = (typeof COMPACTION_COUNTERS)[number];
type CacheWriteTier = (typeof CACHE_WRITE_TIERS)[number];

export type ClaudeCompactionTotals = Record<CompactionCounter | CacheWriteTier, number>;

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
 * @returns The summed counters, or null when there is no compaction entry with tokens.
 */
export function claudeCompactionTotals(usage: unknown): ClaudeCompactionTotals | null {
  const iterations = asRecord(usage)?.iterations;
  if (!Array.isArray(iterations)) return null;
  const totals: ClaudeCompactionTotals = {
    input_tokens: 0,
    output_tokens: 0,
    cache_read_input_tokens: 0,
    cache_creation_input_tokens: 0,
    ephemeral_5m_input_tokens: 0,
    ephemeral_1h_input_tokens: 0,
  };
  let found = false;
  for (const iteration of iterations) {
    const entry = asRecord(iteration);
    if (entry?.type !== "compaction") continue;
    const tiers = asRecord(entry.cache_creation);
    for (const key of COMPACTION_COUNTERS) totals[key] += parseCacheReadCounter(entry[key]) ?? 0;
    for (const key of CACHE_WRITE_TIERS) totals[key] += parseCacheReadCounter(tiers?.[key]) ?? 0;
    found = true;
  }
  return found && Object.values(totals).some((count) => count > 0) ? totals : null;
}

/** Input, cache-read and cache-write tokens a compaction adds to a Claude reply's prompt side. */
export function claudeCompactionInputTokens(usage: unknown): number {
  const totals = claudeCompactionTotals(usage);
  return totals
    ? totals.input_tokens + totals.cache_read_input_tokens + totals.cache_creation_input_tokens
    : 0;
}

/**
 * Returns a copy of `usage` whose top-level counters include every `type: "compaction"` entry.
 * Other iterations are already in the top level and are not added again; `advisor_message`
 * entries, which are priced at the advisor model's rates, are left out. Reported cache-write
 * tiers are folded into the tiers the top level reports, so they keep adding up to the aggregate;
 * a compaction cache write without tiers goes to the 5-minute tier (Anthropic's default TTL) when
 * the top level reports that tier, and otherwise stays an unattributed part of the aggregate. A
 * tier the top level does not report stays unreported. Returns `usage` itself when there is nothing to add, and never mutates it (the
 * caller may forward it to the client).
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

  const tiers = asRecord(usage.cache_creation);
  const cacheWriteFolded = folded.cache_creation_input_tokens !== usage.cache_creation_input_tokens;
  if (tiers && cacheWriteFolded) {
    const reportedTierSum = totals.ephemeral_5m_input_tokens + totals.ephemeral_1h_input_tokens;
    const unattributed = Math.max(0, totals.cache_creation_input_tokens - reportedTierSum);
    const nextTiers: Record<string, unknown> = { ...tiers };
    for (const key of CACHE_WRITE_TIERS) {
      const add = totals[key] + (key === "ephemeral_5m_input_tokens" ? unattributed : 0);
      // An unreported tier stays unreported: it is unknown, not zero.
      if (!add || parseCacheReadCounter(tiers[key]) === null) continue;
      nextTiers[key] = (parseCacheReadCounter(tiers[key]) ?? 0) + add;
    }
    folded.cache_creation = nextTiers;
  }
  return (changed ? folded : usage) as T;
}
