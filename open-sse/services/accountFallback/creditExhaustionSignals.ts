// Re-exported from accountFallback.ts (its public import site). Lives in a leaf
// so adding a signal does not grow that file, which is frozen at its size cap.

// T10 (sub2api PR #1169): Signals that indicate billing credits are exhausted.
// Distinct from rate-limit 429 — the account won't recover until credits are added.
export const CREDITS_EXHAUSTED_SIGNALS = [
  "insufficient_quota",
  "billing_hard_limit_reached",
  "exceeded your current quota",
  "exceeded your current usage quota",
  "credit_balance_too_low",
  "your credit balance is too low",
  "credits exhausted",
  "out of credits",
  // No "payment required": as free text it is easy to echo. It still counts on a
  // 402, whose own wording it is (PAYMENT_REQUIRED_402_SIGNAL in creditsExhaustedForStatus.ts).
  "free tier of the model has been exhausted",
  // #8631: narrower than a bare "has been exhausted" — that generic phrase also
  // appears in Gemini's transient RPM/TPM 429 body ("Resource has been exhausted
  // (e.g. check quota)."), which must stay RATE_LIMIT_EXCEEDED, not terminal.
  // Anchoring on "tier" keeps free-tier depletion wording matched while excluding
  // Gemini's "resource has been exhausted" rate-limit phrasing.
  "tier has been exhausted",
  // #5239: providers (e.g. DeepSeek/GLM-style) return "Insufficient account balance"
  // on a depleted key. 402 is already terminalized by status, but catch non-402
  // out-of-credit bodies here too.
  "insufficient balance",
  "insufficient_balance",
  "insufficient account balance",
  "insufficient credit balance",
  // Command Code returns 400 "You have insufficient credits to make this
  // request. Please purchase more credits to continue using the service."
  // when the account's billing credits run out. Without this signal the
  // error stays unclassified (errorType=null), so the connection is never
  // marked credits_exhausted and keeps being re-selected on every request.
  "insufficient credits",
  "insufficient credit",
  // FriendliAI 403 when free tier credits are depleted via adaptive rate limits
  "exhausted all your credits",
  // Z.AI/GLM code 1113 reports an out-of-credit account as HTTP 429 with a
  // Chinese-only body and no Retry-After:
  //   {"error":{"code":"1113","message":"余额不足或无可用资源包,请充值。"}}
  // ("insufficient balance or no available resource package, please top up").
  // Without these it stayed a transient rate limit and the dead key kept being
  // re-selected on a short backoff. A bare "请充值" (top up) is deliberately NOT
  // a signal: Kimi/Qwen quota-window bodies also say it and stay QUOTA (#13194).
  "余额不足",
  "无可用资源包",
  "[1113]",
  // new-api family gateways (b.ai and other pooled resellers) report a dry key
  // as HTTP 400 with code `insufficient_user_quota`; the human message is often
  // localized, so the code is the only stable marker. Distinct from the
  // "insufficient_quota" entry above, which does not substring-match it.
  "insufficient_user_quota",
  // "You have run out of funds" / "Account is out of funds".
  "out of funds",
  // OpenAI grant credits: eligible ChatGPT Pro and Business subscriptions get
  // monthly API credits that need no payment method, and requests fail with
  // HTTP 429 `credit_balance_exhausted` once the balance is spent
  // (developers.openai.com/api/docs/guides/chatgpt-api-credits). Listed
  // separately from `insufficient_quota` because the response is not guaranteed
  // to carry that type or message — a handler that surfaces only `error.code`
  // would otherwise leave the account selected forever, since it cannot recover
  // until someone buys credits.
  "credit_balance_exhausted",
];

const STATUS_PREFIX_RE = /^\[\d{3}\]:\s*/;
const FREE_QUOTA_403_PROVIDERS = new Set([
  "alibaba",
  "alibaba-cn",
  "ali",
  "qwen",
  "siliconflow",
  "siliconflow-cn",
]);
const FREE_QUOTA_403_PREFIXES = [
  "the free quota has been exhausted",
  "your free quota has been exhausted",
  "free quota has been exhausted",
] as const;

function isFreeQuota403Provider(provider: string | null | undefined): boolean {
  if (typeof provider !== "string") return false;
  const normalized = provider.trim().toLowerCase();
  return FREE_QUOTA_403_PROVIDERS.has(normalized) || normalized.startsWith("openai-compatible-");
}

function extractUpstreamErrorMessage(errorText: string): string {
  const unprefixed = String(errorText || "")
    .trim()
    .replace(STATUS_PREFIX_RE, "")
    .trim();
  if (!unprefixed.startsWith("{")) return unprefixed;
  try {
    const parsed = JSON.parse(unprefixed) as Record<string, unknown> | null;
    if (!parsed || typeof parsed !== "object") return "";
    const inner =
      parsed.error && typeof parsed.error === "object"
        ? (parsed.error as Record<string, unknown>)
        : null;
    for (const candidate of [inner?.message, parsed.message, parsed.msg, parsed.detail]) {
      if (typeof candidate === "string") {
        return candidate.trim().replace(STATUS_PREFIX_RE, "").trim();
      }
    }
    return "";
  } catch {
    return "";
  }
}

/**
 * HTTP 403 free-quota exhaustion ("The free quota has been exhausted...").
 * Anchored to status 403, providers that return this error, and the start
 * of the extracted upstream message so echoed caller text on a 403 never matches.
 */
export function isFreeQuotaExhausted403(
  status: number,
  provider: string | null | undefined,
  errorText: string
): boolean {
  if (status !== 403 || !isFreeQuota403Provider(provider)) return false;
  const message = extractUpstreamErrorMessage(errorText).toLowerCase();
  return FREE_QUOTA_403_PREFIXES.some((prefix) => message.startsWith(prefix));
}

// DashScope words its per-minute token throttle like a billing error:
// https://www.alibabacloud.com/help/en/model-studio/error-code
const DASHSCOPE_PROVIDERS = new Set(["alibaba", "alibaba-cn", "qwen-cloud"]);
const DASHSCOPE_THROTTLE_TEXT = /exceeded your current quota|allocated quota exceeded/i;
// A spent free quota has the same code, and a spent Coding Plan window is worded alike: not throttles.
const DASHSCOPE_SPENT_ALLOWANCE = /\b(?:free|hour|week|month) allocated quota exceeded/i;

/** The throttle sentence with the token limit link after it. Two searches keep it linear. */
function hasDashScopeTokenLimitLink(text: string): boolean {
  const at = text.search(/exceeded your current quota/i);
  return at >= 0 && /error-code#token-limit/i.test(text.slice(at));
}

/** A 429 throttle that opens again within the minute. It is not spent credit. */
export function isDashScopeTokenThrottle(
  provider: string | null | undefined,
  errorText: string,
  code?: unknown
): boolean {
  const text = `${String(code ?? "")} ${errorText}`;
  if (DASHSCOPE_SPENT_ALLOWANCE.test(text)) return false;
  if (/Throttling\.AllocationQuota/i.test(text) || hasDashScopeTokenLimitLink(text)) return true;
  // Plan products (coding plan, token plan) bill in windows, so the code alone says nothing there.
  return (
    DASHSCOPE_PROVIDERS.has(provider || "") &&
    /\binsufficient_quota\b/.test(text) &&
    DASHSCOPE_THROTTLE_TEXT.test(text)
  );
}
