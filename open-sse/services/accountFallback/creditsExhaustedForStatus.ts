import { CREDITS_EXHAUSTED_SIGNALS, isFreeQuotaExhausted403 } from "./creditExhaustionSignals.ts";
import { isChatGPTSubscriptionSharingQuotaText } from "./chatgptSubscriptionQuota.ts";
import { isCreditsExhaustedWithSharedWallet } from "./sharedWalletCredits.ts";
import {
  isAnthropicAccountCreditExhausted,
  isAnthropicCreditProvider,
  isClaudeOAuthCreditExhausted,
} from "./anthropicAccountCredit.ts";
import { isUnrecognized403Terminal } from "./forbidden403Scope.ts";
import {
  isMoonshotAccountBalanceExhausted,
  resolveMoonshotOrigin,
} from "../usage/moonshotOpenPlatform.ts";

// Upstreams quote the CALLER's input back in their error bodies: a 400 or 422
// validation message ("Unknown parameter: '<x>'", pydantic's `input` field), a 404
// for an unknown model id ("model '<x>' not found"), a 413 or 5xx that repeats
// part of the request. A substring match on that text must not park a shared
// connection as credits_exhausted, so a credit TEXT signal counts only when it
// cannot have come from the caller's text:
//  - the upstream's structured error code or type (never the message) is a credit code, or
//  - the provider documents a message-only credit answer (allow-lists below, and the
//    native Moonshot Open Platform ids' empty-wallet 429), or
//  - the body is a fixed provider envelope (Anthropic's, OmniRoute's own).
// The anchor is required only where, without it, the error would NOT be terminal,
// so the gate never turns a credit body into a harsher terminal state:
//  - 402 keeps the plain text match: Payment Required is itself the upstream's
//    billing verdict, not text the caller chose;
//  - 401 keeps it: without the credit verdict a 401 parks the connection as "expired";
//  - 403 keeps it for a provider whose unrecognised 403 is FORBIDDEN ("banned"), the
//    same predicate classifyProviderError uses (forbidden403Scope.ts); an API-key or
//    no-credential provider's 403 is recoverable, so there the anchor is required.
// credits_exhausted is the milder terminal state: connectionRecovery re-checks it.
// Without the anchor the text still counts as a NON-terminal quota verdict
// (isCreditQuotaTextForStatus): quota_exhausted with a cooldown, never parking.

// Providers whose out-of-credit answer has no structured credit code, on any status:
//  - command-code: 400 "You have insufficient credits to make this request. ..."
//  - bai and other new-api family gateways: 400 "credit insufficient balance: ..."
//  - openai-compatible-*: operator-added nodes, where new-api gateways usually run.
const MESSAGE_ONLY_CREDIT_PROVIDERS = new Set(["command-code", "bai"]);
const MESSAGE_ONLY_CREDIT_PREFIX = "openai-compatible-";

// Providers whose out-of-credit answer is message-only on ONE status, so the
// message is trusted on that status alone:
//  - 429 Z.AI/GLM code 1113: {"error":{"code":"1113","message":"余额不足或无可用资源包,请充值。"}};
//    the classifier often receives only the extracted Chinese message.
//  - 403 FriendliAI: {"detail":"You've exhausted all your credits"} (#13040).
const MESSAGE_ONLY_CREDIT_PROVIDERS_BY_STATUS = new Map<number, Set<string>>([
  [429, new Set(["glm", "glm-cn", "glmt", "zai", "bigmodel"])],
  [403, new Set(["friendliai"])],
]);

// "payment required" is not a free-text signal: anywhere else it is easy to echo
// (a field or model id). On a 402 it is the status's own wording, so there it still
// counts, as it did when it sat in CREDITS_EXHAUSTED_SIGNALS.
const PAYMENT_REQUIRED_402_SIGNAL = "payment required";
const CREDIT_SIGNALS_402 = [...CREDITS_EXHAUSTED_SIGNALS, PAYMENT_REQUIRED_402_SIGNAL];

const CREDIT_ERROR_CODES = new Set([
  "insufficient_user_quota",
  "insufficient_quota",
  "insufficient_balance",
  "billing_hard_limit_reached",
  "credit_balance_too_low",
  "credit_balance_exhausted",
  // #10966: wallet/balance exhaustion some upstreams report on a 403 (error.type).
  "authz_insufficient_balance",
]);

// OmniRoute's own "all connections spent" answer, relayed by a chained OmniRoute
// (src/sse/handlers/credentialCooldownResponse.ts). Older versions sent it as a 401.
// Matched against the WHOLE message, so a quoted fragment never matches.
const OMNIROUTE_CREDITS_ENVELOPE =
  /^\[[^\]\r\n]{1,64}\] All \d{1,6} connection\(s\) credits exhausted — please reconnect in the dashboard$/;

function allowsMessageOnlyCredit(provider: string | null | undefined, status: number): boolean {
  if (typeof provider !== "string") return false;
  return (
    MESSAGE_ONLY_CREDIT_PROVIDERS.has(provider) ||
    provider.startsWith(MESSAGE_ONLY_CREDIT_PREFIX) ||
    MESSAGE_ONLY_CREDIT_PROVIDERS_BY_STATUS.get(status)?.has(provider) === true
  );
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
}

/** `code` / `type` of a parsed body, of its `error` object, and of a caller-held
 *  `upstreamBody` (checkFallbackError's structuredError). Never a message. */
function codesFromBody(body: unknown, depth = 0): string[] {
  if (!body || typeof body !== "object") return [];
  const root = asRecord(body);
  const inner = asRecord(root.error);
  const own = [inner.code, inner.type, root.code, root.type].filter(
    (v): v is string => typeof v === "string"
  );
  return depth === 0 && root.upstreamBody !== undefined
    ? [...own, ...structuredCodes(root.upstreamBody, depth + 1)]
    : own;
}

/** Structured codes carried by a value: a parsed body's `error.code` / `code` (and
 *  `type`), the same fields of a JSON text, or a text that is a bare code token. */
function structuredCodes(value: unknown, depth = 0): string[] {
  if (typeof value !== "string") return codesFromBody(value, depth);
  const trimmed = value.trim();
  if (!trimmed.startsWith("{")) return [trimmed];
  try {
    return codesFromBody(JSON.parse(trimmed), depth);
  } catch {
    return [];
  }
}

function hasCreditErrorCode(text: string, structured: unknown): boolean {
  const codes = [...structuredCodes(text), ...structuredCodes(structured)];
  return codes.some((code) => CREDIT_ERROR_CODES.has(code.trim().toLowerCase()));
}

/** The text, or its JSON `error.message`, is exactly OmniRoute's credits envelope. */
function isOmniRouteCreditsEnvelope(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed.startsWith("{")) return OMNIROUTE_CREDITS_ENVELOPE.test(trimmed);
  try {
    const message = asRecord(asRecord(JSON.parse(trimmed)).error).message;
    return typeof message === "string" && OMNIROUTE_CREDITS_ENVELOPE.test(message.trim());
  } catch {
    return false;
  }
}

/** Moonshot Open Platform's empty wallet is a message-only 429: anchored on 429 only
 *  (a 400 can echo caller text), for its native ids (those resolveMoonshotOrigin maps
 *  to api.moonshot.* by provider id). */
function isNativeMoonshotEmptyWallet(provider: string | null | undefined, text: string): boolean {
  if (typeof provider !== "string") return false;
  return resolveMoonshotOrigin({ provider }) !== null && isMoonshotAccountBalanceExhausted(text);
}

/** A credit signal in this text cannot be caller text echoed back (see the header). */
function isAnchoredCreditSignal(
  status: number,
  provider: string | null | undefined,
  text: string,
  structured: unknown
): boolean {
  return (
    allowsMessageOnlyCredit(provider, status) ||
    hasCreditErrorCode(text, structured) ||
    (isAnthropicCreditProvider(provider) && isAnthropicAccountCreditExhausted(text)) ||
    // Not on 400: production hands this check error.message, never the envelope.
    (status !== 400 && isClaudeOAuthCreditExhausted(provider, text)) ||
    (status === 429 && isNativeMoonshotEmptyWallet(provider, text)) ||
    isOmniRouteCreditsEnvelope(text)
  );
}

/** Whether this status/provider needs an anchor for a credit text signal (see the header). */
function creditTextNeedsAnchor(status: number, provider: string | null | undefined): boolean {
  if (status === 401) return false;
  if (status === 403) return !isUnrecognized403Terminal(provider);
  return true;
}

/**
 * Whether a quota/credit TEXT signal found in an upstream error may count at this
 * status. Used by the subscription/plan quota text checks in quotaTextCooldowns.ts,
 * which are renewing cooldowns, not terminal parking: every status except 400
 * keeps the plain text match there, and on 400 the signal needs the anchors above.
 */
export function quotaTextSignalCountsForStatus(
  status: number,
  provider: string | null | undefined,
  errorText: string,
  structured?: unknown
): boolean {
  // #23854: the ChatGPT Subscription Sharing prose is a 429 quota window;
  // keep explicit non-429 statuses (including 400 prose echoes) request-scoped.
  if (
    status !== 429 &&
    provider?.trim().toLowerCase() === "chatgpt" &&
    isChatGPTSubscriptionSharingQuotaText(errorText)
  ) {
    return false;
  }
  if (status !== 400) return true;
  return isAnchoredCreditSignal(status, provider, String(errorText || ""), structured);
}

/**
 * #21250/#21440: two provider forms are a credit/quota verdict by themselves, with no text
 * signal and no further anchor: Anthropic's account credit or usage-limit 400 envelope, and a
 * listed provider's free-quota 403. Both are fixed provider answers, never the caller's text.
 * They count in the non-terminal verdict below and in isCreditsExhaustedForStatus; whether
 * the connection is parked is still checkFallbackError's scope decision.
 */
function isProviderCreditForm(
  status: number,
  provider: string | null | undefined,
  text: string
): boolean {
  return (
    (status === 400 &&
      isAnthropicCreditProvider(provider) &&
      isAnthropicAccountCreditExhausted(text)) ||
    isFreeQuotaExhausted403(status, provider, text)
  );
}

/**
 * Non-terminal credit/quota verdict: a credit text signal (on 402 also "payment
 * required"), and on 400 the anchors above. Drives checkFallbackError's
 * quota_exhausted and its cooldown; parking, and classifyProviderError's
 * QUOTA_EXHAUSTED (terminal in chatCore), need isCreditsExhaustedForStatus.
 */
export function isCreditQuotaTextForStatus(
  status: number,
  provider: string | null | undefined,
  errorText: string,
  structured?: unknown
): boolean {
  const text = String(errorText || "");
  if (isProviderCreditForm(status, provider, text)) return true;
  if (status === 402) return isCreditsExhaustedWithSharedWallet(text, CREDIT_SIGNALS_402);
  if (!isCreditsExhaustedWithSharedWallet(text, CREDITS_EXHAUSTED_SIGNALS)) return false;
  return quotaTextSignalCountsForStatus(status, provider, text, structured);
}

/**
 * Status-aware credit exhaustion check shared by the classifier, the fallback
 * engine and terminal-status resolution. `structured` is what the caller holds
 * apart from the text: the upstream's error code, its parsed error body, or
 * checkFallbackError's structuredError. The text signal needs an anchor only where
 * the error would otherwise not be terminal (see the header); on 402 "payment
 * required" also counts.
 */
export function isCreditsExhaustedForStatus(
  status: number,
  provider: string | null | undefined,
  errorText: string,
  structured?: unknown
): boolean {
  const text = String(errorText || "");
  if (isProviderCreditForm(status, provider, text)) return true;
  if (!isCreditQuotaTextForStatus(status, provider, text, structured)) return false;
  if (status === 402 || !creditTextNeedsAnchor(status, provider)) return true;
  return isAnchoredCreditSignal(status, provider, text, structured);
}
