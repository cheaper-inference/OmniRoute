import type { ProviderLimitsCacheEntry } from "@/lib/db/providerLimits";
import { retainEvrenTokenWindows } from "@omniroute/open-sse/services/usage/evren.ts";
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
  fetchedAt = quotaReadTime(usage)
): ProviderLimitsCacheEntry {
  const bankedResetCredits = Number(usage.bankedResetCredits);
  const bankedResetExpirations = normalizeBankedResetExpirations(usage.bankedResetExpirations);
  return {
    quotas: isRecord(usage.quotas) ? usage.quotas : null,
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

export function mergeProviderLimitsCacheEntry(
  provider: string,
  next: ProviderLimitsCacheEntry,
  previous: ProviderLimitsCacheEntry | null | undefined
): ProviderLimitsCacheEntry {
  if (!previous) return next;

  if (!next.quotas && next.message && hasUsableCachedData(provider, previous)) {
    return previous;
  }

  if (provider === "evren" && next.quotas) {
    return { ...next, quotas: retainEvrenTokenWindows(next.quotas, previous.quotas) };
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
