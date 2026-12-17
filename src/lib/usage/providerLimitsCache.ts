import {
  antigravityRemainingPercentage,
  hasMeasuredWindows,
  isAntigravityQuotaProvider,
} from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import { parseResetTime } from "@omniroute/open-sse/services/usage/quota.ts";
import { ACTIVE_TTL_MS } from "@/domain/quotaCacheState";
import type { ProviderLimitsCacheEntry } from "@/lib/db/providerLimits";
import { hasMeasuredQuotaReading } from "./measuredQuotaReading";
import { isCompleteUsageReading } from "./usageReading";
import { normalizeBankedResetExpirations } from "@/shared/utils/bankedResetExpirations";
import { projectClaudeExtraUsageDisplay } from "@/shared/utils/claudeExtraUsageDisplay";
import { sanitizeProviderBillingStatus } from "@/shared/utils/providerBilling";
import { GROK_BUILD_ADDITIONAL_CREDITS_URL } from "@/shared/utils/grokBilling";
import { parseCodexPaidCredits } from "@/lib/providers/codexPaidCredits";

const GROK_CLI_PROVIDER = "grok-cli";
const GLM_RESET_CARD_PROVIDERS = new Set(["glm", "glm-cn", "glmt", "zai"]);
const CODEX_PROVIDER = "codex";

/**
 * A background Codex poll does not read the reset-credit list (KEA-9159), so its entry has no
 * expirations. While the count is unchanged the credits are the same ones: keep the dates the
 * last on-demand refresh read, minus those that have passed. A different count means a credit
 * was spent or granted, so the old dates are dropped until the next on-demand refresh.
 */
function withCarriedCodexResetExpirations(
  next: ProviderLimitsCacheEntry,
  previous: ProviderLimitsCacheEntry,
  now = Date.now()
): ProviderLimitsCacheEntry {
  const count = next.bankedResetCredits;
  if (
    next.bankedResetExpirations !== undefined ||
    !previous.bankedResetExpirations ||
    typeof count !== "number" ||
    count <= 0 ||
    count !== previous.bankedResetCredits
  )
    return next;
  return {
    ...next,
    bankedResetExpirations: previous.bankedResetExpirations.filter((iso) => Date.parse(iso) > now),
  };
}

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function hasUsableCachedData(
  provider: string,
  cache: ProviderLimitsCacheEntry | null | undefined
): boolean {
  return Boolean(
    cache?.resetCreditRedemptionPending ||
    cache?.billing ||
    (cache?.quotas && Object.keys(cache.quotas).length > 0) ||
    (cache?.modelQuotas && Object.keys(cache.modelQuotas).length > 0) ||
    (provider === "claude" && cache?.extraUsage)
  );
}

function quotaReadTime(usage: JsonRecord): string {
  // A fetcher that serves its last known quota (e.g. Claude during a 429 cooldown) flags it
  // `_stale` with the original read time — keep that time instead of stamping it as fresh.
  return usage._stale === true && typeof usage._staleSince === "string"
    ? usage._staleSince
    : new Date().toISOString();
}

export function toProviderLimitsCacheEntry(
  usage: JsonRecord,
  source: string,
  fetchedAt = quotaReadTime(usage),
  provider?: string
): ProviderLimitsCacheEntry & { readFailed?: true } {
  if (hasMeasuredWindows(provider) && !hasMeasuredQuotaReading(usage)) {
    // This error envelope is for the caller only. There is no observation time to advance.
    return {
      readFailed: true,
      quotaProvider: provider,
      quotas: null,
      plan: usage.plan ?? null,
      message:
        typeof usage.message === "string" && usage.message.trim()
          ? usage.message
          : "No quota reading was available.",
      fetchedAt:
        usage._stale === true && typeof usage._staleSince === "string" ? usage._staleSince : "",
      source,
    };
  }
  return cacheEntryFromReading(usage, source, fetchedAt, provider);
}

function cacheEntryFromReading(
  usage: JsonRecord,
  source: string,
  fetchedAt: string,
  provider: string | undefined
): ProviderLimitsCacheEntry {
  const bankedResetCredits = Number(usage.bankedResetCredits);
  const bankedResetExpirations = normalizeBankedResetExpirations(usage.bankedResetExpirations);
  return {
    quotas: isRecord(usage.quotas) ? usage.quotas : null,
    ...(hasMeasuredWindows(provider)
      ? {
          quotaProvider: provider,
          ...(isCompleteUsageReading(usage) && { quotasComplete: true as const }),
        }
      : {}),
    ...(isRecord(usage.modelQuotas) ? { modelQuotas: usage.modelQuotas } : {}),
    plan: usage.plan ?? null,
    message: typeof usage.message === "string" ? usage.message : null,
    fetchedAt,
    source,
    ...(typeof usage.limitReached === "boolean" ? { limitReached: usage.limitReached } : {}),
    ...(typeof usage.sparkLimitReached === "boolean"
      ? { sparkLimitReached: usage.sparkLimitReached }
      : {}),
    ...(typeof usage.rateLimitReachedType === "string"
      ? { rateLimitReachedType: usage.rateLimitReachedType }
      : {}),
    bankedResetCredits: Number.isFinite(bankedResetCredits) ? bankedResetCredits : undefined,
    ...(typeof usage.resetCreditRedemptionAvailable === "boolean"
      ? { resetCreditRedemptionAvailable: usage.resetCreditRedemptionAvailable }
      : {}),
    ...(bankedResetExpirations ? { bankedResetExpirations } : {}),
    paidCredits: parseCodexPaidCredits(usage.paidCredits),
    billing: sanitizeProviderBillingStatus(usage.billing),
    quotaGroups: Array.isArray(usage.quotaGroups)
      ? (usage.quotaGroups as Array<Record<string, unknown>>)
      : undefined,
    ...(Array.isArray(usage.modelUsage)
      ? { modelUsage: usage.modelUsage as Array<Record<string, unknown>> }
      : {}),
    ...projectClaudeExtraUsageDisplay(usage.extraUsage),
  };
}

function retainedWindow(
  key: string,
  row: unknown,
  quotas: JsonRecord,
  previous: ProviderLimitsCacheEntry,
  now: number
) {
  if (!isRecord(row) || antigravityRemainingPercentage(row) === null) return null;
  const current = quotas[key];
  const previousReset = parseResetTime(row.resetAt);
  if (
    isRecord(current) &&
    (antigravityRemainingPercentage(current) !== null ||
      (current.resetAt && parseResetTime(current.resetAt) !== previousReset))
  )
    return null;
  const observedAt =
    typeof row.observedAt === "number"
      ? row.observedAt
      : Date.parse(typeof row.observedAt === "string" ? row.observedAt : previous.fetchedAt);
  const reset = previousReset ? Date.parse(previousReset) : Infinity;
  const retainedUntil = Math.min(
    observedAt + ACTIVE_TTL_MS,
    reset,
    typeof row.retainedUntil === "number" ? row.retainedUntil : Infinity
  );
  if (!(observedAt <= now && now < retainedUntil)) return null;
  return { ...row, observedAt, retainedUntil };
}

function keepMeasuredWindows(next: ProviderLimitsCacheEntry, previous: ProviderLimitsCacheEntry) {
  if (!previous.quotas || next.quotasComplete || next.plan !== previous.plan) return next;
  const now = Date.now();
  const quotas = { ...next.quotas };
  const groups = new Map((next.quotaGroups ?? []).map((group) => [group.id, group]));
  let changed = false;
  for (const [key, row] of Object.entries(previous.quotas)) {
    const retained = retainedWindow(key, row, quotas, previous, now);
    if (!retained) continue;
    quotas[key] = retained;
    changed = true;
    const match = /^(gemini|gemini_4_argon|claude_gpt)_(session|weekly)$/.exec(key);
    if (!match) continue;
    const [, id, name] = match;
    const group = groups.get(id) ?? previous.quotaGroups?.find((item) => item.id === id);
    if (!group) continue;
    // The old group's other windows have separate deadlines and must qualify independently.
    const windows = groups.has(id) && isRecord(group.windows) ? group.windows : {};
    groups.set(id, { ...group, windows: { ...windows, [name]: retained } });
  }
  return changed ? { ...next, quotas, quotaGroups: [...groups.values()] } : next;
}

export function mergeProviderLimitsCacheEntry(
  provider: string,
  next: ProviderLimitsCacheEntry,
  previous: ProviderLimitsCacheEntry | null | undefined
): ProviderLimitsCacheEntry {
  if (!previous || (previous.quotaProvider && previous.quotaProvider !== provider)) return next;
  if (hasMeasuredWindows(provider) && !hasMeasuredQuotaReading(next)) {
    return hasMeasuredQuotaReading(previous) ? previous : next;
  }

  const hasNextQuotas = Boolean(
    (next.quotas && Object.keys(next.quotas).length > 0) ||
    (next.modelQuotas && Object.keys(next.modelQuotas).length > 0)
  );
  if (!hasNextQuotas && next.message && hasUsableCachedData(provider, previous)) {
    return previous;
  }

  return carryForwardProviderLimits(provider, next, previous);
}

function carryForwardProviderLimits(
  provider: string,
  next: ProviderLimitsCacheEntry,
  previous: ProviderLimitsCacheEntry
): ProviderLimitsCacheEntry {
  if (
    isAntigravityQuotaProvider(provider) &&
    previous.quotaProvider === provider &&
    next.quotaProvider === provider
  ) {
    return keepMeasuredWindows(next, previous);
  }
  if (provider === CODEX_PROVIDER) return withCarriedCodexResetExpirations(next, previous);

  // A GLM quota refresh omits `bankedResetCredits` when the auxiliary reset-card
  // list request failed (fetchGlmResetCardCount → null). That "unknown" must not
  // erase a previously known count; an explicit number (including an
  // authoritative 0) always wins.
  if (
    GLM_RESET_CARD_PROVIDERS.has(provider) &&
    next.bankedResetCredits === undefined &&
    previous.bankedResetCredits !== undefined
  ) {
    return { ...next, bankedResetCredits: previous.bankedResetCredits };
  }

  if (provider !== GROK_CLI_PROVIDER) return next;

  const nextBilling = next.billing;
  const previousBilling = previous.billing;
  if (
    !nextBilling ||
    nextBilling.additionalCreditsUrl !== GROK_BUILD_ADDITIONAL_CREDITS_URL ||
    nextBilling.autoTopUp.available ||
    !previousBilling ||
    previousBilling.additionalCreditsUrl !== GROK_BUILD_ADDITIONAL_CREDITS_URL
  )
    return next;

  return {
    ...next,
    billing: {
      ...nextBilling,
      autoTopUp: previousBilling.autoTopUp,
    },
  };
}
