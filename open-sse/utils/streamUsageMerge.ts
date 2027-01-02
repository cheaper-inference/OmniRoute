import { mergeCacheCreationFields } from "./cacheWriteUsage.ts";
import { mergeUsageEvidence } from "./usageEvidence.ts";
import { claudeCompactionTotals } from "./claudeCompactionUsage.ts";
import type { UsageLike } from "./usageTracking.ts";

export function mergeUsageSnapshot(current: UsageLike | null, incoming: UsageLike): UsageLike {
  if (!current) return { ...incoming };
  return {
    ...current,
    ...incoming,
    usage_evidence: mergeUsageEvidence(current, incoming),
    // A provider may split usage across snapshots. Undefined fields do not
    // erase earlier evidence; explicit zero is meaningful (a cache miss).
    ...(incoming.cache_evidence === "invalid"
      ? { cached_tokens: undefined, cache_evidence: "invalid" }
      : incoming.cached_tokens !== undefined
        ? { cached_tokens: incoming.cached_tokens }
        : {}),
    ...(incoming.cache_read_input_tokens !== undefined
      ? { cache_read_input_tokens: incoming.cache_read_input_tokens }
      : {}),
    ...(incoming.cache_creation_input_tokens !== undefined
      ? { cache_creation_input_tokens: incoming.cache_creation_input_tokens }
      : {}),
    ...(incoming.cache_evidence !== undefined ? { cache_evidence: incoming.cache_evidence } : {}),
  };
}

/** Keep the merged receipt on both the fully parsed and buffered Responses paths. */
export function mergeResponsesUsage(current: UsageLike | null, value: unknown): UsageLike | null {
  if (!value) return current;
  return {
    ...mergeUsageSnapshot(current, value as UsageLike),
    ...mergeCacheCreationFields(current, value),
  };
}

/** Native output repair without projecting inclusive prompt totals onto fresh input. */
export function repairClaudeFinalWireUsage(
  value: unknown,
  receipt: UsageLike | null | undefined
): boolean {
  const event = value as { type?: string; usage?: UsageLike };
  if (event?.type !== "message_delta" || !receipt) return false;
  // The receipt counts a compaction's output for accounting; the wire keeps it in iterations only.
  const compactionOutput = claudeCompactionTotals(event.usage)?.output_tokens ?? 0;
  const output = Math.max(
    0,
    (receipt.completion_tokens ?? receipt.output_tokens ?? 0) - compactionOutput
  );
  if (event.usage?.output_tokens === output) return false;
  event.usage = {
    ...event.usage,
    output_tokens: output,
    usage_evidence: receipt.usage_evidence,
    ...(receipt.estimated ? { estimated: true } : {}),
  };
  return true;
}
