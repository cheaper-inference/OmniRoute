/**
 * Text-based quota-exhaustion classifiers for the account-fallback engine.
 *
 * Extracted out of `accountFallback.ts` (frozen at its file-size-baseline
 * cap — see `config/quality/file-size-baseline.json`) so a new quota-text
 * signal (Issue #3709) could be added without growing that file. These are
 * pure functions with no dependency back on `accountFallback.ts`, so there
 * is no circular import (`npm run check:cycles`).
 *
 * @module services/quotaTextCooldowns
 */

import { RateLimitReason } from "../config/constants.ts";
import { parseDayGranularityResetMs, parseIsoDateTimeResetMs } from "./quotaResetParsing.ts";
import { quotaTextSignalCountsForStatus } from "./accountFallback/creditsExhaustedForStatus.ts";
import { isChatGPTSubscriptionSharingQuota } from "./accountFallback/chatgptSubscriptionQuota.ts";

type RateLimitReasonValue = (typeof RateLimitReason)[keyof typeof RateLimitReason];

export interface QuotaTextFallback {
  shouldFallback: true;
  cooldownMs: number;
  reason: RateLimitReasonValue;
  usedUpstreamRetryHint?: boolean;
  /** Mirrors accountFallback.ts's RetryHintProvenance — kept local to avoid a circular import. */
  retryHintSource?:
    "header" | "google_rpc_retry_info" | "body" | "body_structured" | "body_iso_reset";
  quotaResetHintMs?: number;
}

// ─── Issue #2321 — Subscription (5h) usage-limit text ──────────────────────
//
// Anthropic OAuth (Claude Pro/Team) returns 429 with "Usage Limit Reached"
// for the 5-hour subscription quota. Without a dedicated branch the request
// falls through to the generic 429 retry path (~5s base cooldown).

/** #18058: an explicit model entitlement is not depleted account-wide credits. */
export function isClaudeModelCreditEntitlementText(errorText: string | null | undefined): boolean {
  return errorText?.toLowerCase().includes("usage credits are required for this model") ?? false;
}

/** Claude's monthly spend cap: a billing month, not a window, so it does not renew by itself. */
export function isClaudeMonthlySpendLimitText(lower: string, provider?: string | null): boolean {
  return provider === "claude" && lower.includes("monthly spend limit");
}

/** Claude-only subscription wording, isolated to keep the generic classifier bounded. */
function isClaudeSubscriptionQuotaText(lower: string, provider?: string | null): boolean {
  return (
    provider === "claude" &&
    (lower.includes("this request would exceed your account's rate limit") ||
      isClaudeMonthlySpendLimitText(lower, provider) ||
      isClaudeModelCreditEntitlementText(lower))
  );
}

export function isSubscriptionQuotaText(lower: string, provider?: string | null): boolean {
  return (
    lower.includes("usage limit reached") ||
    lower.includes("usage limit has been") ||
    lower.includes("claude pro usage limit") ||
    lower.includes("you've reached your usage limit") ||
    lower.includes("you have reached your usage limit") ||
    lower.includes("exceeds your plan") ||
    lower.includes("plan limit") ||
    lower.includes("plan's set usage limit") ||
    lower.includes("plan limit exceeded") ||
    lower.includes("usage limit exceeded") ||
    // Z.ai / Zhipu: an expired package, a plan without the model, and the Chinese wording of the
    // 5-hour usage cap (code 1308, "已达到 5 小时的使用上限").
    lower.includes("package has expired") ||
    lower.includes("plan does not yet include") ||
    lower.includes("使用上限") ||
    // Model and account subscription limits are Claude-only, not generic RPM.
    isClaudeSubscriptionQuotaText(lower, provider)
  );
}

// OpenCode Zen / Go answer an account cap with a typed 429 whatever the message says. A free-tier
// refusal (FreeUsageLimitError) is a different case and is not listed.
const TYPED_ACCOUNT_CAP_IDS = new Set([
  "gousagelimiterror",
  "budgetlimiterror",
  "creditlimitexceeded",
]);
// Z.ai / Zhipu business codes: 1308 = usage cap that resets in hours, 1310 = weekly/monthly cap.
const ZAI_USAGE_CAP_CODES = new Set(["1308", "1310"]);
const ZAI_PROVIDERS = new Set(["glm", "glm-cn", "glmt", "zai", "bigmodel"]);

/** The global and the China site of the MiniMax API (same error codes). */
export const MINIMAX_API_PROVIDERS: ReadonlySet<string> = new Set(["minimax", "minimax-cn"]);

/**
 * MiniMax code 2056, written as "(2056)" in the message: a 5-hour usage window of the plan is
 * spent (https://platform.minimax.io/docs/api-reference/errorcode).
 */
export function isMinimaxSpentWindow(provider?: string | null, errorText?: string): boolean {
  return MINIMAX_API_PROVIDERS.has(provider ?? "") && !!errorText?.includes("(2056)");
}

/**
 * A 429 that names a spent account cap: by its structured code or type, whatever the message
 * says, or by a marker in `errorText` for ChatGPT (#23854) and MiniMax only.
 */
export function isTypedAccountCap(
  error?: { code?: unknown; type?: unknown } | null,
  provider?: string | null,
  errorText?: string
): boolean {
  if (isChatGPTSubscriptionSharingQuota(provider, 429, errorText, error)) return true;
  if (isMinimaxSpentWindow(provider, errorText)) return true;
  const values = [error?.code, error?.type].map((v) =>
    typeof v === "string" || typeof v === "number" ? String(v).toLowerCase() : ""
  );
  if (values.some((v) => TYPED_ACCOUNT_CAP_IDS.has(v))) return true;
  return (
    !!provider && ZAI_PROVIDERS.has(provider) && values.some((v) => ZAI_USAGE_CAP_CODES.has(v))
  );
}

/**
 * Status-aware form of isSubscriptionQuotaText, under the same contract as the
 * credit signal (creditsExhaustedForStatus.ts): a 400 often quotes the caller's
 * own input back in its message, so on 400 the phrase counts only with a
 * structured credit/quota code or for a provider whose documented 400 form is
 * message-only. Every other status keeps the plain text match.
 */
export function isSubscriptionQuotaForStatus(
  status: number,
  provider: string | null | undefined,
  errorText: string,
  structured?: unknown
): boolean {
  const text = String(errorText || "");
  // #23854: provider-scoped and 429-gated for the ChatGPT sharing-limit prose;
  // structured code matches any status.
  if (isChatGPTSubscriptionSharingQuota(provider, status, text, structured)) return true;
  return (
    isSubscriptionQuotaText(text.toLowerCase(), provider) &&
    quotaTextSignalCountsForStatus(status, provider, text, structured)
  );
}

export const SUBSCRIPTION_QUOTA_COOLDOWN_MS = 60 * 60 * 1000; // 1 hour

/** Same value space as accountFallback.ts's RetryHintProvenance (kept local to avoid a circular import). */
export type QuotaTextHintProvenance =
  "header" | "google_rpc_retry_info" | "body" | "body_structured" | "body_iso_reset";

/**
 * Builds the QUOTA_EXHAUSTED fallback for the subscription-quota text above.
 * Honor upstream Retry-After / reset hints only when the caller's profile
 * enables them (via `getUpstreamRetryHint`); otherwise apply a local 1h
 * cooldown so all Pro accounts on the same subscription tier stop cycling
 * through tight retries. (We deliberately do not use COOLDOWN_MS.paymentRequired
 * — that constant is 2 minutes, shorter than the recovery time of a
 * subscription quota.)
 *
 * `getUpstreamRetryHint` (whole hint, so the provenance survives to callers:
 * auth.ts's per-model 402/403 branch treats only an actually-applied upstream
 * hint as authoritative when shortening a lock) and `parseRetryFromErrorText`
 * are injected by the caller (accountFallback.ts) to avoid importing back into that file.
 */
export function buildSubscriptionQuotaFallback(
  errorStr: string,
  getUpstreamRetryHint: () => { retryAfterMs: number; provenance: QuotaTextHintProvenance } | null,
  parseRetryFromErrorText: (text: string, provider?: string | null) => number | null,
  provider?: string | null,
  detectRetryHint?: () => { retryAfterMs: number; provenance: QuotaTextHintProvenance } | null
): QuotaTextFallback | null {
  if (!isSubscriptionQuotaText(errorStr.toLowerCase(), provider)) return null;
  const hint = getUpstreamRetryHint();
  const detected = detectRetryHint ? detectRetryHint() : null;
  const bodyHint = detected?.retryAfterMs ?? parseRetryFromErrorText(errorStr, provider);
  return {
    shouldFallback: true,
    cooldownMs: hint?.retryAfterMs ?? SUBSCRIPTION_QUOTA_COOLDOWN_MS,
    reason: RateLimitReason.QUOTA_EXHAUSTED,
    usedUpstreamRetryHint: Boolean(hint?.retryAfterMs),
    // Keep the applied hint's provenance: callers decide which cooldowns may shorten
    // an existing lock from provenance, and a locally scaled cooldown (no applied
    // hint) must never look authoritative (#CO-402 review).
    retryHintSource: hint?.provenance ?? detected?.provenance,
    quotaResetHintMs: bodyHint ?? undefined,
  };
}

// ─── Issue #3709 — Ollama Cloud weekly usage cap ───────────────────────────
//
// Ollama Cloud free-tier accounts have a hard WEEKLY request cap. On cap the
// upstream returns 429 "you (<account>) have reached your weekly usage
// limit". ollama-cloud is an apikey-category provider (not oauth), so the
// `shouldUseQuotaSignal` gate in `checkFallbackError` (oauth-only) skips the
// subscription-quota-text branch above for its 429s — without a dedicated,
// ungated check the account fell through to the generic 429 backoff
// (~1s, capped at 2min) and got retried every few minutes for the rest of
// the week (one account took 285x429 in 48h — issue #3709).
//
// The exact weekly reset anchor (UTC Monday? rolling 7d from first request?)
// is not publicly documented by Ollama, so this uses a fixed 24h cooldown —
// short enough to recover promptly once the real window resets, long enough
// to stop the every-5-minute retry storm. The phrase match is generic (not
// ollama-specific), so any other provider using the same wording benefits.
const WEEKLY_QUOTA_COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours

// Opt-in (QUOTA_MONTHLY_TEXT_COOLDOWN=1): named monthly cap wording ("monthly quota limit
// exceeded", "monthly usage limit reached", "you have reached your monthly usage limit") gets
// the same long cooldown as the weekly cap. A bare "monthly" is not a marker; it must sit next
// to quota/usage/limit wording, with the exhaustion word before or after it.
const MONTHLY_CAP_AFTER =
  /\bmonthly\b[^.]{0,40}\b(?:quota|usage|limit)\b[^.]{0,40}\b(?:exceeded|reached|exhausted|used up)\b/;
const MONTHLY_CAP_BEFORE =
  /\b(?:exceeded|reached|exhausted|used up)\b[^.]{0,40}\bmonthly\b[^.]{0,40}\b(?:quota|usage|limit)\b/;

function isMonthlyCapText(lower: string): boolean {
  return (
    process.env.QUOTA_MONTHLY_TEXT_COOLDOWN === "1" &&
    (MONTHLY_CAP_AFTER.test(lower) || MONTHLY_CAP_BEFORE.test(lower))
  );
}

export function isWeeklyUsageLimitText(lower: string): boolean {
  return (
    isMonthlyCapText(lower) ||
    lower.includes("weekly usage limit") ||
    lower.includes("weekly limit reached") ||
    lower.includes("reached your weekly") ||
    lower.includes("1-week quota") ||
    lower.includes("week quota") ||
    lower.includes("weekly/monthly limit") ||
    (lower.includes("weekly") && lower.includes("quota") && lower.includes("exhaust"))
  );
}

const MAX_WEEKLY_QUOTA_COOLDOWN_MS = 30 * 24 * 60 * 60 * 1000;

export function buildWeeklyQuotaFallback(
  errorStr: string,
  nowMs: number = Date.now(),
  provider?: string | null
): QuotaTextFallback | null {
  if (!isWeeklyUsageLimitText(errorStr.toLowerCase())) return null;
  const parsedResetMs = parseDayGranularityResetMs(
    errorStr,
    MAX_WEEKLY_QUOTA_COOLDOWN_MS,
    nowMs,
    provider
  );
  const cooldownMs =
    typeof parsedResetMs === "number" && parsedResetMs > 0
      ? parsedResetMs
      : WEEKLY_QUOTA_COOLDOWN_MS;
  // Provenance follows the selected hint: a "resets in N days" countdown wins over an ISO
  // instant in parseDayGranularityResetMs and must stay capped by maxCooldownMs.
  const isoResetMs = parseIsoDateTimeResetMs(
    errorStr,
    MAX_WEEKLY_QUOTA_COOLDOWN_MS,
    nowMs,
    provider
  );
  const isIso = isoResetMs !== null && isoResetMs === parsedResetMs;
  return {
    shouldFallback: true,
    cooldownMs,
    reason: RateLimitReason.QUOTA_EXHAUSTED,
    usedUpstreamRetryHint: typeof parsedResetMs === "number" && parsedResetMs > 0,
    retryHintSource: isIso ? "body_iso_reset" : "body",
    quotaResetHintMs:
      typeof parsedResetMs === "number" && parsedResetMs > 0 ? parsedResetMs : undefined,
  };
}

// ─── Issue #7071 — Ollama Cloud 5-hour SESSION usage cap ───────────────────
//
// Ollama Cloud also enforces a rolling 5-hour "session" usage cap, sibling to
// the weekly cap above (#3709/#6638). On cap the upstream returns 429 with a
// body like "you (<account>) have reached your session usage limit". Same
// root cause as the weekly gap: neither the generic subscription-quota-text
// classifier nor the weekly one recognize "session" wording, so the account
// fell through to the generic 429 backoff and got retried within the same
// 5-hour window instead of cooling down for it — combo/LKGP routing cycled
// back to the "exhausted" account instead of advancing to the next one.
//
// Patterns are scoped to "session ... usage limit" / "session limit reached"
// / "reached your session ... usage limit" phrasing (not a bare "session"
// match) so unrelated "session expired"/"session token invalid" auth errors
// from other providers are not misclassified as quota-exhausted.
const SESSION_QUOTA_COOLDOWN_MS = 5 * 60 * 60 * 1000; // 5 hours

export function isSessionUsageLimitText(lower: string): boolean {
  return (
    lower.includes("session usage limit") ||
    lower.includes("session limit reached") ||
    (lower.includes("reached your session") && lower.includes("usage limit"))
  );
}

export function buildSessionQuotaFallback(errorStr: string): QuotaTextFallback | null {
  if (!isSessionUsageLimitText(errorStr.toLowerCase())) return null;
  return {
    shouldFallback: true,
    cooldownMs: SESSION_QUOTA_COOLDOWN_MS,
    reason: RateLimitReason.QUOTA_EXHAUSTED,
  };
}

// xAI Grok Build free-tier per-model rolling 24h token cap. Live 429:
// "You've used all the included free usage for model grok-4.6 for now.
//  Usage resets over a rolling 24-hour window — tokens (actual/limit): N/M."
// Grok Build is passthroughModels, so this stays a model lockout (not a
// connection park). Combo must treat it as quota_exhausted so it does not
// wait comboCooldownWait.maxWaitMs (~30s) and retry the same login.
const ROLLING_24H_QUOTA_COOLDOWN_MS = 24 * 60 * 60 * 1000;

export function isRolling24hUsageLimitText(lower: string): boolean {
  return (
    lower.includes("used all the included free usage") ||
    (lower.includes("rolling 24-hour window") && lower.includes("tokens (actual/limit)"))
  );
}

export function buildRolling24hQuotaFallback(errorStr: string): QuotaTextFallback | null {
  if (!isRolling24hUsageLimitText(errorStr.toLowerCase())) return null;
  return {
    shouldFallback: true,
    cooldownMs: ROLLING_24H_QUOTA_COOLDOWN_MS,
    reason: RateLimitReason.QUOTA_EXHAUSTED,
    quotaResetHintMs: ROLLING_24H_QUOTA_COOLDOWN_MS,
  };
}
