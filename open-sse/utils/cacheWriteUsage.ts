import { readUsageEvidence } from "./usageEvidence.ts";
import { isRegisteredFeatureFlagEnabled } from "./registeredFeatureFlag.ts";
/** Provider-reported cache-write tiers. TTL request hints are deliberately not inputs. */
export type CacheWriteStatus = "reported" | "partial" | "unknown" | "inconsistent" | "invalid";
export interface CacheWriteUsage {
  total: number | null;
  fiveMinute: number | null;
  oneHour: number | null;
  unknown: number | null;
  status: CacheWriteStatus;
}

type JsonRecord = Record<string, unknown>;
const record = (value: unknown): JsonRecord =>
  value !== null && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
const counter = (value: unknown): number | null =>
  typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
// The aggregate keeps the numeric-string tolerance normalizeUsage() always had for non-standard
// upstreams. Tier buckets are new to this feature and stay strict numbers.
const totalCounter = (value: unknown): number | null =>
  counter(typeof value === "string" && value.trim() !== "" ? Number(value) : value);

function sources(value: unknown) {
  const usage = record(value);
  const prompt = record(usage.prompt_tokens_details);
  const input = record(usage.input_tokens_details);
  return {
    usage,
    rawTotal:
      usage.cache_creation_input_tokens ??
      prompt.cache_creation_tokens ??
      input.cache_creation_tokens ??
      prompt.cache_creation_input_tokens ??
      input.cache_creation_input_tokens ??
      prompt.cache_write_tokens ??
      input.cache_write_tokens ??
      usage.cache_write_tokens ??
      usage.cacheCreation ??
      usage.cache_created_input_tokens, // DigitalOcean Chat Completions
    rawTiers: usage.cache_creation ?? prompt.cache_creation ?? input.cache_creation,
  };
}

function cacheWriteTotal(
  rawTotal: unknown,
  fiveMinute: number | null,
  oneHour: number | null,
  sum: number
): number | null {
  return (
    totalCounter(rawTotal) ??
    (rawTotal == null && fiveMinute !== null && oneHour !== null && Number.isFinite(sum)
      ? sum
      : null)
  );
}

function invalidCacheWriteCounters(
  rawTotal: unknown,
  rawTiers: unknown,
  tiers: JsonRecord,
  usage: JsonRecord,
  sum: number
): boolean {
  return (
    (rawTotal != null && totalCounter(rawTotal) === null) ||
    (rawTiers != null && (typeof rawTiers !== "object" || Array.isArray(rawTiers))) ||
    ["ephemeral_5m_input_tokens", "ephemeral_1h_input_tokens"].some(
      (key) => tiers[key] != null && counter(tiers[key]) === null
    ) ||
    usage.cache_creation_tier_status === "invalid" ||
    !Number.isFinite(sum)
  );
}

function cacheWriteStatus(
  invalid: boolean,
  inconsistent: boolean,
  fiveMinute: number | null,
  oneHour: number | null
): CacheWriteStatus {
  return invalid
    ? "invalid"
    : inconsistent
      ? "inconsistent"
      : fiveMinute !== null && oneHour !== null
        ? "reported"
        : fiveMinute !== null || oneHour !== null
          ? "partial"
          : "unknown";
}

export function readCacheWriteUsage(value: unknown): CacheWriteUsage {
  const { usage, rawTotal, rawTiers } = sources(value);
  const tiers = record(rawTiers);
  const fiveMinute = counter(tiers.ephemeral_5m_input_tokens);
  const oneHour = counter(tiers.ephemeral_1h_input_tokens);
  const sum = (fiveMinute ?? 0) + (oneHour ?? 0);
  const total =
    readUsageEvidence(value)?.cacheCreation.source === "unknown"
      ? null
      : cacheWriteTotal(rawTotal, fiveMinute, oneHour, sum);
  const invalid = invalidCacheWriteCounters(rawTotal, rawTiers, tiers, usage, sum);
  const inconsistent =
    usage.cache_creation_tier_status === "inconsistent" ||
    (total !== null && (sum > total || (fiveMinute !== null && oneHour !== null && sum !== total)));
  const status = cacheWriteStatus(invalid, inconsistent, fiveMinute, oneHour);
  return {
    total,
    fiveMinute,
    oneHour,
    unknown: total === null ? null : invalid || inconsistent ? total : total - sum,
    status,
  };
}

/** Rebuild only this feature's fields; keep unknown nested provider fields on wire paths. */
export function cacheCreationFields(value: unknown): JsonRecord {
  const { rawTiers } = sources(value);
  const diagnostic = readCacheWriteUsage(value);
  if (rawTiers == null)
    return ["invalid", "inconsistent"].includes(diagnostic.status)
      ? { cache_creation_tier_status: diagnostic.status }
      : {};
  const tiers = { ...record(rawTiers) };
  for (const key of ["ephemeral_5m_input_tokens", "ephemeral_1h_input_tokens"]) {
    if (counter(tiers[key]) === null) delete tiers[key];
  }
  return {
    cache_creation: tiers,
    ...(diagnostic.total !== null ? { cache_creation_input_tokens: diagnostic.total } : {}),
    ...(["invalid", "inconsistent"].includes(diagnostic.status)
      ? { cache_creation_tier_status: diagnostic.status }
      : {}),
  };
}

/**
 * Merge request-local cumulative receipts, never token deltas. Missing/invalid
 * buckets cannot erase valid evidence; explicit zero is a valid replacement.
 * Keep error evidence for the receipt even when a later fragment looks healthy.
 * Only feature metadata is returned, leaving ordinary token/cost merge policies
 * to the caller. Standalone projections must continue using cacheCreationFields.
 */
export function mergeCacheCreationFields(previous: unknown, incoming: unknown): JsonRecord {
  const before = cacheCreationFields(previous);
  const next = cacheCreationFields(incoming);
  const merged: JsonRecord = { ...before, ...next };
  if (before.cache_creation !== undefined || next.cache_creation !== undefined) {
    merged.cache_creation = { ...record(before.cache_creation), ...record(next.cache_creation) };
    // A partial snapshot's omitted total is not zero, nor a delta to add. Read
    // explicit totals before deriving a sum from the merged pair of buckets.
    const total =
      totalCounter(sources(incoming).rawTotal) ?? totalCounter(sources(previous).rawTotal);
    if (total !== null) merged.cache_creation_input_tokens = total;
  }
  const statuses = [readCacheWriteUsage(previous).status, readCacheWriteUsage(incoming).status];
  if (statuses.includes("invalid")) merged.cache_creation_tier_status = "invalid";
  else if (statuses.includes("inconsistent")) merged.cache_creation_tier_status = "inconsistent";
  return cacheCreationFields(merged);
}

export function storedCacheWriteUsage(
  total: unknown,
  fiveMinute: unknown,
  oneHour: unknown,
  status: unknown
): CacheWriteUsage {
  return readCacheWriteUsage({
    cache_creation_input_tokens: total,
    cache_creation: {
      ...(fiveMinute != null ? { ephemeral_5m_input_tokens: fiveMinute } : {}),
      ...(oneHour != null ? { ephemeral_1h_input_tokens: oneHour } : {}),
    },
    cache_creation_tier_status: status,
  });
}

export const CACHE_WRITE_USAGE_ALIAS_FLAG = "CACHE_WRITE_USAGE_ALIAS";

/**
 * Opt-in (CACHE_WRITE_USAGE_ALIAS): copy the written count to the OpenRouter-style
 * `cache_write_tokens` inside a usage details object, in place. The count and prompt_tokens stay.
 */
export function applyCacheWriteAlias<T extends JsonRecord>(
  details: T,
  written: unknown = details.cache_creation_tokens
): T {
  if (typeof written !== "number" || details.cache_write_tokens !== undefined) return details;
  if (!isRegisteredFeatureFlagEnabled(CACHE_WRITE_USAGE_ALIAS_FLAG)) return details;
  return Object.assign(details, { cache_write_tokens: written });
}
