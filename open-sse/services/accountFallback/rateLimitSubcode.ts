/**
 * open-sse/services/accountFallback/rateLimitSubcode.ts
 *
 * Provider rate-limit SUBCODE classification: a 429 whose body carries a
 * structured `error.code` tells far more than the status does. The status
 * alone collapses "account RPM used up", "account concurrency full", "platform
 * overloaded" and "monthly spend cap reached" into one generic backoff ladder —
 * which is exactly wrong for three of them: a concurrency-full account is
 * healthy-but-busy (retrying it in place is a storm), an overloaded platform
 * wants a LONGER backoff, and a spend cap wants NO retry at all plus an alert.
 *
 * This module is the pure half (zero I/O, zero imports):
 *   classifyRateLimitCode(provider, errorCode)  → class | null
 *   rateLimitPolicyFor(class)                   → retry policy
 *   rateLimitPolicyParams(policy)               → concrete knobs for the caller
 * The caller (checkFallbackError) turns the knobs into a verdict using the
 * existing fallback machinery; nothing here touches cooldown state.
 *
 * Opt-in by provider: only providers present in RATE_LIMIT_SUBCODE_TABLE are
 * classified. Every other provider — and every unknown code — returns null and
 * keeps the pre-existing generic 429 path byte-for-byte (zero regression).
 *
 * Code matching is exact after normalization (trim, case-fold, drop `.`, `_`,
 * `-`, whitespace) so vendor variants such as `RateLimitExceeded.EndpointRPMExceeded`
 * and `RateLimitExceededEndpointRPMExceeded` both resolve; nothing is matched by
 * substring, so an unrelated code cannot be misclassified by accident.
 */

export const RATE_LIMIT_SUBCODE_CLASSES = [
  "account-rpm",
  "account-tpm",
  "account-concurrency",
  "endpoint-limit",
  "platform-overload",
  "quota-park",
] as const;

export type RateLimitSubcodeClass = (typeof RATE_LIMIT_SUBCODE_CLASSES)[number];

export const RATE_LIMIT_POLICIES = [
  "backoff-slow",
  "concurrency-hold",
  "backoff-long",
  "halt-alert",
] as const;

export type RateLimitRetryPolicy = (typeof RATE_LIMIT_POLICIES)[number];

export interface RateLimitPolicyParams {
  /** Multiplier on the scaled base cooldown for backoff policies; 0 = use cooldownMs as-is. */
  cooldownMultiplier: number;
  /** Fixed cooldown (ms) when cooldownMultiplier is 0. */
  cooldownMs: number;
  /** Retry in place is forbidden: the caller must fail over on the first refusal. */
  failOverImmediately: boolean;
  /** The refusal says nothing about the account's health: do not count a provider-breaker failure. */
  skipProviderBreaker: boolean;
  /** Stop retrying this connection until the cooldown lapses (park it as exhausted). */
  halt: boolean;
  /** Operator-facing alert is warranted (spend cap reached). */
  alert: boolean;
  /** Suggested transient scale on the connection's effective concurrency cap (1 = unchanged). */
  concurrencyScale: number;
}

export const RATE_LIMIT_POLICY_BY_CLASS: Readonly<
  Record<RateLimitSubcodeClass, RateLimitRetryPolicy>
> = {
  "account-rpm": "backoff-slow",
  "account-tpm": "backoff-slow",
  "endpoint-limit": "backoff-slow",
  "account-concurrency": "concurrency-hold",
  "platform-overload": "backoff-long",
  "quota-park": "halt-alert",
};

/** Parking time for a quota-parked connection: re-probe once a day, not once a minute. */
export const SPEND_CAP_COOLDOWN_MS = 24 * 60 * 60 * 1000;
/** Concurrency-full: same fixed short cooldown as the text-based concurrency-limit verdict. */
export const CONCURRENCY_HOLD_COOLDOWN_MS = 1_000;

export const RATE_LIMIT_POLICY_PARAMS: Readonly<
  Record<RateLimitRetryPolicy, RateLimitPolicyParams>
> = {
  "backoff-slow": {
    cooldownMultiplier: 2,
    cooldownMs: 0,
    failOverImmediately: false,
    skipProviderBreaker: false,
    halt: false,
    alert: false,
    concurrencyScale: 1,
  },
  "concurrency-hold": {
    cooldownMultiplier: 0,
    cooldownMs: CONCURRENCY_HOLD_COOLDOWN_MS,
    failOverImmediately: true,
    skipProviderBreaker: true,
    halt: false,
    alert: false,
    concurrencyScale: 0.8,
  },
  "backoff-long": {
    cooldownMultiplier: 4,
    cooldownMs: 0,
    failOverImmediately: false,
    skipProviderBreaker: true,
    halt: false,
    alert: false,
    concurrencyScale: 0.5,
  },
  "halt-alert": {
    cooldownMultiplier: 0,
    cooldownMs: SPEND_CAP_COOLDOWN_MS,
    failOverImmediately: true,
    skipProviderBreaker: true,
    halt: true,
    alert: true,
    concurrencyScale: 1,
  },
};

/**
 * Ark platform `error.code` → class. Keys are matched after
 * normalizeRateLimitCode(); keep the vendor's documented spelling here.
 *
 * Volcano Engine Ark (方舟) codes — verified against the official error-code
 * reference (docs.volcengine.com/docs/ark/error-codes, 2026-12-02): the eight
 * codes from the operator's table match verbatim; the rest of the documented
 * 429 family is registered with the same class semantics. SessionQuotaExceeded
 * (Managed Agent sessions) is deliberately omitted — it limits concurrent
 * agent sessions, not model-call rate.
 */
const ARK_PLATFORM_SUBCODES: Readonly<Record<string, RateLimitSubcodeClass>> = {
  // account × model per-minute rates (RPM/TPM/Flex TPM/IPM) — slow backoff
  ModelAccountRpmRateLimitExceeded: "account-rpm",
  ModelAccountTpmRateLimitExceeded: "account-tpm",
  ModelAccountFlexTpmRateLimitExceeded: "account-tpm",
  ModelAccountIpmRateLimitExceeded: "account-rpm",
  APIAccountRpmRateLimitExceeded: "account-rpm",
  AccountRateLimitExceeded: "account-rpm",
  // account concurrent cap — hold concurrency, fail over, no retry storm
  ModelAccountConcurrentRequestsLimitExceeded: "account-concurrency",
  // endpoint-level limits (incl. Flex TPM) — slow backoff
  "RateLimitExceeded.EndpointRPMExceeded": "endpoint-limit",
  "RateLimitExceeded.EndpointTPMExceeded": "endpoint-limit",
  "RateLimitExceeded.EndpointFlexTPMExceeded": "endpoint-limit",
  // platform overload / burst protection — long backoff
  ServerOverloaded: "platform-overload",
  RequestBurstTooFast: "platform-overload",
  // hard quota walls — stop retrying and park (SetLimitExceeded = the
  // operator-configured usage cap; QuotaExceeded = plan/TPD quota with reset)
  SetLimitExceeded: "quota-park",
  QuotaExceeded: "quota-park",
  "QuotaExceeded.AgentPlanQuotaExceeded": "quota-park",
  ModelAccountTpdRateLimitExceeded: "quota-park",
  AccountQuotaExceeded: "quota-park",
};

/**
 * provider → upstream `error.code` → class, keyed by the registered providers that the Ark
 * platform serves. No provider is registered as `ark`.
 */
export const RATE_LIMIT_SUBCODE_TABLE: Readonly<
  Record<string, Readonly<Record<string, RateLimitSubcodeClass>>>
> = {
  volcengine: ARK_PLATFORM_SUBCODES,
  doubao: ARK_PLATFORM_SUBCODES,
  byteplus: ARK_PLATFORM_SUBCODES,
};

export function normalizeRateLimitCode(code: unknown): string {
  if (typeof code !== "string") return "";
  return code
    .trim()
    .toLowerCase()
    .replace(/[._\s-]+/g, "");
}

type ProviderSubcodes = Readonly<Map<string, RateLimitSubcodeClass>>;
type SubcodeTable = Readonly<Map<string, ProviderSubcodes>>;

const normalizedTable: SubcodeTable = new Map(
  Object.entries(RATE_LIMIT_SUBCODE_TABLE).map(([provider, codes]) => [
    provider.toLowerCase(),
    new Map(Object.entries(codes).map(([code, cls]) => [normalizeRateLimitCode(code), cls])),
  ])
);

/** class for a provider's structured 429 code; null when the provider is not opted in or the code is unknown. */
export function classifyRateLimitCode(
  provider: string | null | undefined,
  errorCode: unknown
): RateLimitSubcodeClass | null {
  if (!provider) return null;
  const codes = normalizedTable.get(provider.trim().toLowerCase());
  if (!codes) return null;
  const key = normalizeRateLimitCode(errorCode);
  if (!key) return null;
  return codes.get(key) ?? null;
}

export function rateLimitPolicyFor(cls: RateLimitSubcodeClass): RateLimitRetryPolicy {
  return RATE_LIMIT_POLICY_BY_CLASS[cls];
}

export function rateLimitPolicyParams(policy: RateLimitRetryPolicy): RateLimitPolicyParams {
  return RATE_LIMIT_POLICY_PARAMS[policy];
}

export interface RateLimitSubcodeVerdict {
  class: RateLimitSubcodeClass;
  policy: RateLimitRetryPolicy;
  params: RateLimitPolicyParams;
}

/** class + policy + params in one call; null when nothing is opted in / known. */
export function resolveRateLimitSubcode(
  provider: string | null | undefined,
  errorCode: unknown
): RateLimitSubcodeVerdict | null {
  const cls = classifyRateLimitCode(provider, errorCode);
  if (!cls) return null;
  const policy = rateLimitPolicyFor(cls);
  return { class: cls, policy, params: rateLimitPolicyParams(policy) };
}
