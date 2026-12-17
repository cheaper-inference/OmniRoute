import { toNumber } from "../../utils/numeric.ts";
import { readUsageEvidence, usableTokenCounter } from "../../utils/usageEvidence.ts";
import { isHermesTransport } from "./responsesToolHistory.ts";

/** A conflicting Hermes receipt remains available to accounting, but cannot prove a client hit. */
export function hasConflictingHermesRead(provider: unknown, value: unknown): boolean {
  if (!isHermesTransport(provider)) return false;
  const prompt = toRecord(value).prompt_tokens;
  return typeof prompt === "number" && (readChatCacheReadCounter(value) ?? 0) > prompt;
}

function toRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

// Only the legacy Chat fields accept positive numeric strings.
// A numeric string zero does not count as a reported zero.
function legacyCacheRead(value: unknown): unknown {
  return typeof value === "string" ? toNumber(value) || undefined : value;
}

// Share alias precedence across Chat → Claude JSON and SSE. Wire-specific clamping
// and stream state handling belong to the callers, not to evidence selection.
export function readChatCacheReadCounter(value: unknown): number | undefined {
  const usage = toRecord(value);
  if (
    usage.cache_evidence === "invalid" ||
    readUsageEvidence(usage)?.cacheRead.source === "unknown"
  ) {
    return undefined;
  }
  return [
    legacyCacheRead(toRecord(usage.prompt_tokens_details).cached_tokens),
    legacyCacheRead(usage.cached_tokens),
    toRecord(usage.input_tokens_details).cached_tokens,
    usage.cache_read_input_tokens,
  ].find(usableTokenCounter);
}
