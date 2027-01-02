import { parseCacheReadCounter } from "./reportedCounter.ts";

const COMPACTION_COUNTERS = [
  "input_tokens",
  "output_tokens",
  "cache_read_input_tokens",
  "cache_creation_input_tokens",
] as const;

/**
 * Anthropic reports a server-side compaction (on-demand `compaction: {type: "summarize"}` or a
 * `compact_*` context edit) only in `usage.iterations`. The top-level counters are the sum of the
 * non-compaction iterations, so an on-demand summarize reply has them all at 0 and a threshold
 * compaction leaves the summarizing pass out. Anthropic bills the sum over `iterations`
 * (https://platform.claude.com/docs/en/build-with-claude/compaction-threshold#understanding-usage).
 *
 * Returns a copy of `usage` whose top-level counters include every `type: "compaction"` entry.
 * Other iterations are already in the top level and are not added again; `advisor_message`
 * entries, which are priced at the advisor model's rates, are left out. Returns `usage` itself
 * when there is nothing to add, and never mutates it (the caller may forward it to the client).
 *
 * @param usage Claude `usage` object from a response body or a `message_start` / `message_delta` event.
 * @param createMissing When false, only counters already present are raised. A `message_delta`
 *   omits a counter to keep the `message_start` value, which the compaction count alone must not replace.
 * @returns The usage object to account from.
 */
export function foldClaudeCompactionUsage(
  usage: Record<string, unknown>,
  createMissing = true
): Record<string, unknown> {
  const iterations = usage.iterations;
  if (!Array.isArray(iterations)) return usage;

  const sums: Partial<Record<(typeof COMPACTION_COUNTERS)[number], number>> = {};
  for (const iteration of iterations) {
    if (!iteration || typeof iteration !== "object") continue;
    const entry = iteration as Record<string, unknown>;
    if (entry.type !== "compaction") continue;
    for (const key of COMPACTION_COUNTERS) {
      const count = parseCacheReadCounter(entry[key]);
      if (count) sums[key] = (sums[key] ?? 0) + count;
    }
  }

  let folded: Record<string, unknown> | null = null;
  for (const key of COMPACTION_COUNTERS) {
    const add = sums[key];
    if (!add) continue;
    const present = usage[key] !== undefined && usage[key] !== null;
    if (!present && !createMissing) continue;
    folded ??= { ...usage };
    folded[key] = (parseCacheReadCounter(usage[key]) ?? 0) + add;
  }
  return folded ?? usage;
}
