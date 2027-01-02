/**
 * Provider-specific error rules.
 *
 * Different providers expose different quota signals:
 *   - Opencode: account-wide quota. A 429 with `x-ratelimit-remaining-requests: 0`
 *     means the whole organization is out — we must lock the connection, not
 *     a specific model, so the combo router falls back to a different provider.
 *   - Minimax: per-model quota. A 429 with `x-model-quota-remaining: <model>=0`
 *     means only that model is locked — the rest of the connection stays healthy.
 *
 * New providers register a `ProviderErrorRule[]` in `providerRuleRegistry`. Rules
 * are evaluated BEFORE the global ERROR_RULES in classifyError. If no rule
 * matches, behavior falls through to the existing global text/status rules.
 *
 * Adding a new provider = create one ProviderErrorRule[] and register it below.
 * No changes to classifyError, lockModel, or updateProviderConnection needed.
 */

import type { ConfiguredErrorReason } from "./errorConfig.ts";
import { extractJsonErrorFields } from "../utils/tencentEnvelope.ts";

export type ProviderErrorRule = {
  id: string;
  match: (ctx: {
    status: number;
    headers: Record<string, string>;
    body: unknown;
  }) => ProviderErrorRuleMatch | null;
};

export type ProviderErrorRuleMatch = {
  reason: ConfiguredErrorReason;
  /**
   * Intended lock scope. #10334: for a BUILT-IN catalog rule, this field is
   * CONSUMED end-to-end only for providers in `HONORS_RULE_LOCK_SCOPE_PROVIDERS`
   * (agentrouter + the opencode family, gated by `honorsRuleLockScope()`) — for
   * `checkFallbackError` surfaces it as `ruleScope` on its return value for the
   * persistence layer to honor instead of re-deriving scope from
   * `hasPerModelQuota()`. For every other built-in-rule provider it remains
   * INFORMATIONAL. #11104: an OPERATOR-declared rule (`OperatorProviderErrorRule`)
   * is exempt from this allowlist — `honorsRuleLockScope()` always returns true
   * when the provider has one, since the operator already opted in by declaring
   * the rule. Widening `HONORS_RULE_LOCK_SCOPE_PROVIDERS` itself (for a new
   * built-in catalog rule) is tracked as a follow-up — see
   * `docs/architecture/RESILIENCE_GUIDE.md` §7.
   */
  scope: "model" | "provider" | "connection";
  /** Optional explicit cooldown; falls back to the existing per-reason defaults. */
  cooldownMs?: number;
  /**
   * Set by the operator catch-all default when it carries no explicit `reason`, so the
   * reason was only inferred from the HTTP status. `classifyError()` then lets the
   * error-text classification win, as it does without a default.
   */
  reasonFromStatus?: true;
  /**
   * Set when the match came from the operator catch-all default. `checkFallbackError()`
   * then uses the LONGER of `cooldownMs` and the provider's own retry hint
   * (Retry-After / x-ratelimit-reset / body hint), so the default never cuts a real
   * upstream reset short. Explicit rules keep their exact `cooldownMs`.
   */
  fromOperatorDefault?: true;
};

/**
 * Operator-declared per-provider error rule (settings-driven).
 *
 * Mirrors the catalog `ProviderErrorRule` but is data-only so an operator can
 * add a scope/cooldown/reason override for a provider without editing this
 * file. `match` is a plain case-insensitive SUBSTRING of the error body — never
 * a RegExp — so an operator-supplied pattern can never introduce a ReDoS on the
 * error-classification hot path. Bounded to <= 50 rules total by the settings
 * schema. An operator rule is consulted BEFORE the built-in `providerRuleRegistry`
 * and wins on the first match for a provider — AND over its populated fields
 * (`status` omitted = any status; `match` omitted = any body).
 */
export type OperatorProviderErrorRule = {
  /** Omitted = any status. At least one of `status` / `match` is required (schema-enforced). */
  status?: number;
  /** Omitted/empty = any body. When both are set, BOTH must match (AND). */
  match?: string;
  scope: "model" | "provider" | "connection";
  reason?: ConfiguredErrorReason;
  cooldownMs?: number;
};

/**
 * Operator-declared per-provider catch-all, applied only when neither an
 * operator rule nor a built-in catalog rule matched. Opt-in: absent = the
 * pre-existing behavior. Limited to `CATCH_ALL_STATUSES` so request-shape 4xx
 * errors (400/404/409/413/422) and bare 401 auth failures keep their own paths.
 */
export type OperatorProviderErrorDefault = {
  cooldownMs: number;
  scope?: "model" | "provider" | "connection";
  reason?: ConfiguredErrorReason;
};

// Backed by globalThis so startup hydration (`instrumentation.ts` →
// `applyRuntimeSettings` → `setOperatorProviderErrorRules` /
// `setOperatorProviderErrorDefaults`) and live settings updates share state
// across the separate Next.js standalone webpack chunks / module graphs that
// serve `/v1/*` requests (same #2470 / #5312 / #5777 / #13995 pattern).
const OPERATOR_RULES_GLOBAL_KEY = "__omniroute_operatorProviderErrorRules__";
const OPERATOR_DEFAULTS_GLOBAL_KEY = "__omniroute_operatorProviderErrorDefaults__";

type OperatorErrorRuleGlobalStore = {
  [OPERATOR_RULES_GLOBAL_KEY]?: Record<string, OperatorProviderErrorRule[]>;
  [OPERATOR_DEFAULTS_GLOBAL_KEY]?: Record<string, OperatorProviderErrorDefault>;
};

const operatorErrorRuleStore = globalThis as unknown as OperatorErrorRuleGlobalStore;

function getOperatorProviderErrorRules(): Record<string, OperatorProviderErrorRule[]> {
  return operatorErrorRuleStore[OPERATOR_RULES_GLOBAL_KEY] ?? {};
}

function getOperatorProviderErrorDefaults(): Record<string, OperatorProviderErrorDefault> {
  return operatorErrorRuleStore[OPERATOR_DEFAULTS_GLOBAL_KEY] ?? {};
}

/** Inject the operator catch-all defaults (same lifecycle as `setOperatorProviderErrorRules`). */
export function setOperatorProviderErrorDefaults(
  defaults: Record<string, OperatorProviderErrorDefault> | undefined | null
): void {
  const next: Record<string, OperatorProviderErrorDefault> = {};
  if (defaults) {
    for (const [provider, value] of Object.entries(defaults)) {
      if (value && typeof value.cooldownMs === "number" && value.cooldownMs > 0) {
        next[provider.toLowerCase()] = value;
      }
    }
  }
  operatorErrorRuleStore[OPERATOR_DEFAULTS_GLOBAL_KEY] = next;
}

/** True when an operator rule's populated fields all match (AND over status + substring). */
function operatorRuleMatches(rule: OperatorProviderErrorRule, status: number, lowered: string) {
  if (rule.status === undefined && !rule.match) return false;
  if (rule.status !== undefined && rule.status !== status) return false;
  return !rule.match || lowered.includes(rule.match.toLowerCase());
}

const CATCH_ALL_STATUSES = new Set([402, 403, 408, 429]);

/** Status-derived reason for a catch-all hit — mirrors classifyError's status fallback. */
function catchAllReason(status: number): ConfiguredErrorReason {
  if (status === 402) return "quota_exhausted";
  if (status === 403) return "auth_error";
  if (status === 429) return "rate_limit_exceeded";
  if (status === 503 || status === 529) return "model_capacity";
  return "server_error";
}

function matchOperatorDefault(
  key: string,
  status: number,
  defaults: Record<string, OperatorProviderErrorDefault>
): ProviderErrorRuleMatch | null {
  const fallback = defaults[key];
  if (!fallback || !(CATCH_ALL_STATUSES.has(status) || status >= 500)) return null;
  return {
    reason: fallback.reason ?? catchAllReason(status),
    scope: fallback.scope ?? "connection",
    cooldownMs: fallback.cooldownMs,
    fromOperatorDefault: true,
    ...(fallback.reason ? {} : { reasonFromStatus: true as const }),
  };
}

/**
 * Inject operator-declared rules. Called from the runtime-settings applier
 * (`applyRuntimeSettings`) once at boot and on every settings update, with the
 * value validated by the settings schema. Pass `undefined`/empty/null to clear.
 * Provider keys are lowercased so lookups are case-insensitive.
 */
export function setOperatorProviderErrorRules(
  rules: Record<string, OperatorProviderErrorRule[]> | undefined | null
): void {
  const next: Record<string, OperatorProviderErrorRule[]> = {};
  if (rules) {
    for (const [provider, list] of Object.entries(rules)) {
      if (Array.isArray(list) && list.length > 0) {
        next[provider.toLowerCase()] = list;
      }
    }
  }
  operatorErrorRuleStore[OPERATOR_RULES_GLOBAL_KEY] = next;
}

// "OpenCode Go usage limit reached (monthly, resets in 9d 7h). ..." (also "5-hour,
// resets in 3h 34m"): the paid plan's own window, so it belongs to the account.
const OPENCODE_GO_PLAN_LIMIT_RULE: ProviderErrorRule = {
  id: "opencode-go-plan-limit",
  match: ({ status, body }) => {
    if (status !== 429) return null;
    const cooldownMs = parseGoPlanLimitResetMs(JSON.stringify(body ?? ""));
    if (cooldownMs === null) return null;
    return { reason: "quota_exhausted", scope: "connection", cooldownMs };
  },
};

// ─── Opencode ───────────────────────────────────────────────────────────────────
// Opencode Go uses an account-wide quota. The body usually says "rate limit
// reached" but the presence of `x-ratelimit-remaining-requests: 0` is the
// tell. Without this rule, an exhausted org quota would be classified as
// RATE_LIMIT_EXCEEDED (~5s cooldown), causing the combo to keep retrying
// every model on the same provider until the 5h window resets.
//
// Scope note: `scope: "connection"` (not "provider") is correct because the
// upstream quota is per egress IP for the free tier (the opencode free tier
// is IP-bucketed, not account-bucketed — see #9611) and per account for paid
// plans; a single OmniRoute provider entry maps to one user account. Multiple
// OmniRoute connections under the same provider name mean the user has
// multiple upstream accounts — locking at the provider level would disable
// every one of them when only one is exhausted. See Issue #2 (Monthly quota
// exhausted treated as transient 429) and #10880 (egress-bucketed cooldown).
function buildOpencodeRules(): ProviderErrorRule[] {
  return [
    {
      // A 400/429 reading "endpoint is unavailable" fails over to a short model-scope
      // cooldown so the next request skips the refused model instead of
      // retrying it. First: the body marker is the most specific signal and
      // wins over the generic header/counter rules below on conflicts.
      id: "opencode-endpoint-unavailable",
      match: ({ status, body }) => {
        if (status !== 400 && status !== 429) return null;
        const text = JSON.stringify(body ?? "").toLowerCase();
        if (!text.includes("endpoint is unavailable")) return null;
        return {
          reason: "model_capacity",
          scope: "model",
          cooldownMs: 300_000,
        };
      },
    },
    {
      id: "opencode-monthly-quota-resets-in",
      match: ({ status, body }) => {
        if (status !== 429) return null;
        // The exact body envelope we observe in the wild:
        //   "[429] Monthly usage limit reached. Resets in 13 days. To continue
        //    using this model now, enable usage from your available balance: ..."
        // Also covers the headers-less case where only the body carries the
        // reset hint (the opencode-quota-exhausted-headers rule above requires
        // headers, but the upstream sometimes omits them).
        const text = JSON.stringify(body ?? "").toLowerCase();
        if (!text.includes("monthly usage limit reached")) return null;
        const cooldownMs = parseResetCountdownMs(text);
        if (cooldownMs === null) return null;
        return {
          reason: "quota_exhausted",
          scope: "connection",
          cooldownMs,
        };
      },
    },
    OPENCODE_GO_PLAN_LIMIT_RULE,
    {
      id: "opencode-quota-exhausted-headers",
      match: ({ status, headers }) => {
        if (status !== 429) return null;
        const remainingRequests = headers["x-ratelimit-remaining-requests"];
        if (remainingRequests === "0") {
          return { reason: "quota_exhausted", scope: "connection" };
        }
        const remainingTokens = headers["x-ratelimit-remaining-tokens"];
        if (remainingTokens === "0") {
          return { reason: "quota_exhausted", scope: "connection" };
        }
        return null;
      },
    },
    {
      id: "opencode-quota-exhausted-body",
      match: ({ status, body }) => {
        if (status !== 429) return null;
        const text = JSON.stringify(body ?? "").toLowerCase();
        if (
          text.includes("organization_quota_exceeded") ||
          text.includes("account_quota_exceeded") ||
          text.includes("plan_limit_reached")
        ) {
          return { reason: "quota_exhausted", scope: "connection" };
        }
        return null;
      },
    },
    {
      id: "opencode-400-model-unavailable",
      match: ({ status, body }) => {
        if (status !== 400) return null;
        const text = JSON.stringify(body ?? "").toLowerCase();
        if (!text.includes("upstream request failed: model is unavailable.")) return null;
        return {
          reason: "model_capacity",
          scope: "model",
          cooldownMs: 3_600_000,
        };
      },
    },
  ];
}

// ─── Minimax ────────────────────────────────────────────────────────────────
// Minimax returns per-model quota info via custom headers. The body is generic
// "rate limit exceeded" so we MUST read the headers. Other models on the same
// connection stay healthy; only the named model gets locked.
function buildMinimaxRules(): ProviderErrorRule[] {
  return [
    {
      id: "minimax-per-model-quota",
      match: ({ status, headers }) => {
        if (status !== 429) return null;
        // Header pattern: "x-model-quota-remaining: haiku=0,sonnet=42,opus=100"
        const headerVal = headers["x-model-quota-remaining"];
        if (!headerVal) return null;
        // If any model reports 0 remaining, the request was rejected for that
        // model. We classify as quota_exhausted so lockModel is called with
        // scope=model instead of poisoning the whole connection.
        const exhausted = headerVal.split(",").some((pair) => pair.split("=")[1]?.trim() === "0");
        if (exhausted) {
          return { reason: "quota_exhausted", scope: "model" };
        }
        return null;
      },
    },
  ];
}

/** Cloudflare error code for a model gated to the Workers Paid plan. */
const CLOUDFLARE_PAID_PLAN_MODEL_CODE = 5035;
const CLOUDFLARE_ENVELOPE_MAX_DEPTH = 4;

function parseEnvelopeText(text: string): unknown {
  const start = text.indexOf("{");
  if (start < 0) return null;
  try {
    return JSON.parse(text.slice(start));
  } catch {
    return null;
  }
}

/**
 * Error codes in a Cloudflare envelope: `errors[].code`, also when the envelope is nested
 * under `error` or arrives as text (optionally after a prefix such as "[403]: ").
 */
function cloudflareErrorCodes(body: unknown, depth = 0): number[] {
  if (body == null || depth > CLOUDFLARE_ENVELOPE_MAX_DEPTH) return [];
  if (typeof body === "string") return cloudflareErrorCodes(parseEnvelopeText(body), depth + 1);
  if (Array.isArray(body)) return body.flatMap((item) => cloudflareErrorCodes(item, depth + 1));
  if (typeof body !== "object") return [];
  const record = body as Record<string, unknown>;
  const code = Number(record.code);
  return [
    ...(Number.isFinite(code) ? [code] : []),
    ...cloudflareErrorCodes(record.errors, depth + 1),
    ...cloudflareErrorCodes(record.error, depth + 1),
  ];
}

// ─── Cloudflare Workers AI ─────────────────────────────────────────────────────
// Free tier = 10,000 Neurons/day, shared across the WHOLE account
// (docs/reference/FREE_TIERS.md; official: developers.cloudflare.com/
// workers-ai/platform/errors/). The exhaustion body doesn't match any
// QUOTA_PATTERNS keyword so it falls through to rate_limit and gets
// retried every ~60s against a budget that only resets at UTC midnight.
// Issue #6980.
function buildCloudflareAiRules(): ProviderErrorRule[] {
  return [
    {
      id: "cloudflare-ai-daily-neuron-allocation",
      match: ({ status, body }) => {
        if (status !== 429) return null;
        const text = JSON.stringify(body ?? "").toLowerCase();
        // Body: "you have used up your daily free allocation of 10,000 neurons,
        //        please upgrade to Cloudflare's Workers Paid plan..."
        if (!text.includes("daily free allocation")) return null;
        // No cooldownMs: recordModelLockoutFailure already sets
        // quota_exhausted without one to "next UTC midnight".
        return { reason: "quota_exhausted", scope: "connection" };
      },
    },
    {
      // HTTP 403 + code 5035: "Model X is not available on the Workers Free plan".
      // The gate is per MODEL — the same token keeps serving every free model — so
      // only the model is locked. cloudflare-ai is not in
      // HONORS_RULE_LOCK_SCOPE_PROVIDERS; markAccountUnavailable consumes this
      // match directly (Cloudflare branch) instead of the generic apikey-403
      // connection cooldown. The gate lasts until the account upgrades, so the
      // 6h cooldown is only clamped down by the model-lockout maxCooldownMs.
      id: "cloudflare-ai-model-requires-paid-plan",
      match: ({ status, body }) => {
        if (status !== 403) return null;
        // Matched by the code, not the English message, so a reworded or wrapped envelope
        // still locks only the model.
        if (!cloudflareErrorCodes(body).includes(CLOUDFLARE_PAID_PLAN_MODEL_CODE)) return null;
        return { reason: "auth_error", scope: "model", cooldownMs: 6 * 60 * 60 * 1000 };
      },
    },
  ];
}

// ─── OpenRouter ─────────────────────────────────────────────────────────────
// #6842: OpenRouter returns 402 for both a negative account balance and a
// depleted per-key credit cap. The global `status_402` rule already maps this
// to `quota_exhausted` with a zero cooldown (immediate fallback to the next
// connection), but leaves the scope ambiguous and doesn't stop the SAME
// connection from being reselected instantly (credits genuinely need a
// top-up, not a timed wait). This explicit rule locks the whole connection
// (scope: "connection" — credits are account-wide, not per-model) for a real
// cooldown so combo routing skips it instead of hot-looping back onto it.
function buildOpenrouterRules(): ProviderErrorRule[] {
  return [
    {
      id: "openrouter-credit-exhausted-402",
      match: ({ status }) => {
        if (status !== 402) return null;
        return { reason: "quota_exhausted", scope: "connection", cooldownMs: 2 * 60 * 1000 };
      },
    },
  ];
}

// ─── AgentRouter ────────────────────────────────────────────────────────────
// agentrouter.org misstates temporary quota exhaustion as 403/400 with a
// Chinese body. upstreamStatusRestatement.ts rewrites the status to 429
// BEFORE classification, so rules here accept both the raw 403/400 and the
// restated 429 (text is the real discriminator either way). Both the raw 403
// path AND the restated 429 path reach these rules in production:
// checkFallbackError's `honorsRuleLockScope("agentrouter")` pre-check
// (#10334) consults these rules BEFORE the generic apikey-category FORBIDDEN
// branch, and the restated 429 reaches them via the existing provider-rule
// lookup in the configured-rule branch. Both paths use resolveRuleMatchBody,
// the only mechanism in checkFallbackError that hands agentrouter's rules the
// full error text instead of just {code, type}.
//  - "额度不足": account-wide temporary quota → quota_exhausted, scope
//    "connection" (mirror of the Opencode account-wide rationale above).
//    `scope` on ProviderErrorRuleMatch is CONSUMED for agentrouter (#10334,
//    exclusive allowlist via `honorsRuleLockScope`): checkFallbackError
//    surfaces it as `ruleScope` on its return value. Whether the persistence
//    layer (markAccountUnavailable / combo target exhaustion) actually
//    switches from `hasPerModelQuota()`-derived scope to honoring `ruleScope`
//    is Tasks 2/3 of #10334 — this task only surfaces the field.
//  - "无权访问模型": declares auth_error/scope "model" (intent: lock only the
//    model so the connection keeps serving the rest — Model Lockout tier).
//    This rule now fires on the production 403 path (#10334): the
//    `honorsRuleLockScope` pre-check matches it and returns its declared
//    reason/cooldown/scope before the generic apikey-FORBIDDEN early-return
//    ever runs. A live `无权访问模型` 403 therefore no longer falls through to
//    the base apikey-provider 403 handling.
function buildAgentrouterRules(): ProviderErrorRule[] {
  const AGENTROUTER_ERROR_STATUSES = new Set([400, 403, 429]);
  return [
    {
      id: "agentrouter-user-quota-exhausted",
      match: ({ status, body }) => {
        if (!AGENTROUTER_ERROR_STATUSES.has(status)) return null;
        const text = JSON.stringify(body ?? "").toLowerCase();
        if (!text.includes("额度不足")) return null;
        return { reason: "quota_exhausted", scope: "connection" };
      },
    },
    {
      id: "agentrouter-model-access-denied",
      match: ({ status, body }) => {
        if (status !== 403) return null;
        const text = JSON.stringify(body ?? "").toLowerCase();
        if (!text.includes("无权访问模型")) return null;
        // Declares a 6h cooldown, but the effective cooldown is NOT 6h: the
        // model-lockout persistence layer (recordModelLockoutFailure, called from
        // markAccountUnavailable) clamps every base cooldown — this one included —
        // to the configured model-lockout maxCooldownMs, which defaults to
        // 1_800_000ms / 30min (src/lib/resilience/modelLockoutSettings.ts,
        // DEFAULT_MODEL_LOCKOUT_SETTINGS.maxCooldownMs). So in practice this is
        // "locked for ~30min by default (up to 6h if an operator raises the model-
        // lockout cap in settings)", not "until the operator fixes the key's model
        // grants" — it is a recoverable window, not a real fix-driven unlock.
        return { reason: "auth_error", scope: "model", cooldownMs: 6 * 60 * 60 * 1000 };
      },
    },
  ];
}

// ─── CodeBuddy Intl ─────────────────────────────────────────────────────────
// CodeBuddy Intl wraps its WAF / anti-abuse block in an HTTP 400 code 11128
// "request illegal". The block is connection-wide (every request fails while it lasts
// and the identical request succeeds minutes later), so it is throttling semantics on
// a non-standard 400 — the same shape as the MiMoCode high-frequency 400 (#4976), and
// classified the same way: rate_limit_exceeded at connection scope with no explicit
// cooldown, so the scaled exponential backoff applies and repeated blocks back off
// further instead of re-firing into the block at cooldown 0.
// Code 11128 is overloaded: "first message is not system prompt" is request-scoped and
// keeps the generic zero-cooldown 400, so the rule matches the text, never the code.
const CODEBUDDY_INTL_RULE_FAMILY = ["codebuddy-intl", "cbai"];
const CODEBUDDY_CN_RULE_FAMILY = ["codebuddy-cn", "cbcn"];
const CODEBUDDY_RULE_FAMILY = new Set([...CODEBUDDY_CN_RULE_FAMILY, ...CODEBUDDY_INTL_RULE_FAMILY]);

const CODEBUDDY_RESTRICTIONS = [
  {
    codes: ["11158", "model_not_in_plan"],
    text: /model_not_in_plan|当前账号类型暂不支持该模型|your account type does not support this model|is not allowed for user type/i,
    result: { reason: "model_capacity", scope: "model", cooldownMs: 120_000 },
  },
  {
    codes: ["11140"],
    text: /account has been restricted due to unusual activity|账号存在异常行为/i,
    result: { reason: "rate_limit_exceeded", scope: "connection", cooldownMs: 1_800_000 },
  },
  {
    codes: ["14018"],
    text: /credits exhausted|额度已用尽/i,
    result: { reason: "quota_exhausted", scope: "connection", cooldownMs: 120_000 },
  },
] satisfies Array<{
  codes: string[];
  text: RegExp;
  result: ProviderErrorRuleMatch;
}>;

export function normalizeCodeBuddyErrorCode(
  provider: string | null | undefined,
  code: unknown,
  body?: unknown
): unknown {
  if (!provider || !CODEBUDDY_RULE_FAMILY.has(provider.toLowerCase())) {
    return code;
  }
  if (typeof code === "number") {
    const normalized = String(code);
    return CODEBUDDY_RESTRICTIONS.some((rule) => rule.codes.includes(normalized))
      ? normalized
      : code;
  }
  if ((code === undefined || code === null || code === "") && body !== undefined) {
    const extracted = extractCodeBuddyCode(body);
    if (extracted && CODEBUDDY_RESTRICTIONS.some((rule) => rule.codes.includes(extracted))) {
      return extracted;
    }
  }
  return code;
}

function parseCodeBuddyError(body: unknown): unknown {
  if (typeof body !== "string" || !body.trimStart().startsWith("{")) return body;
  try {
    return JSON.parse(body) as unknown;
  } catch {
    return body;
  }
}

const CODEBUDDY_ACCOUNT_RESTRICTION_RE =
  /account has been restricted due to unusual activity|账号存在异常行为/i;

/** The code as a trimmed lower-case string, or null when it is missing or blank. */
function nonBlankCodeBuddyCode(value: unknown): string | null {
  if (value === undefined || value === null) return null;
  const text = String(value).trim();
  return text === "" ? null : text.toLowerCase();
}

/** `err_code`, `data.code` or `data.err_code` of a parsed CodeBuddy error object. */
function nestedCodeBuddyCode(parsed: unknown): unknown {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return undefined;
  const rec = parsed as Record<string, unknown>;
  const data =
    rec.data && typeof rec.data === "object" ? (rec.data as Record<string, unknown>) : null;
  return rec.err_code ?? data?.code ?? data?.err_code;
}

function extractCodeBuddyCode(body: unknown, errorCode?: string | null): string {
  const explicit = nonBlankCodeBuddyCode(errorCode);
  if (explicit) return explicit;
  const parsed = parseCodeBuddyError(body);
  const { errorCode: extracted, message } = extractJsonErrorFields(parsed);
  const fromBody =
    nonBlankCodeBuddyCode(extracted) ?? nonBlankCodeBuddyCode(nestedCodeBuddyCode(parsed));
  if (fromBody) return fromBody;
  const text = typeof message === "string" ? message : typeof body === "string" ? body : "";
  return String(/^\s*(\d+):/.exec(text)?.[1] ?? "").toLowerCase();
}

/**
 * Explicit Tencent/CodeBuddy account restriction (error code 11140 or restriction text)
 * returned on HTTP 400 or HTTP 403.
 */
export function isCodeBuddyAccountRestriction(
  provider: string | null | undefined,
  status: number,
  body: unknown,
  errorCode?: string | null
): boolean {
  if ((status !== 400 && status !== 403) || !provider) return false;
  if (!CODEBUDDY_RULE_FAMILY.has(provider.toLowerCase())) return false;
  const code = extractCodeBuddyCode(body, errorCode);
  if (code === "11140") return true;
  const text = typeof body === "string" ? body : JSON.stringify(body ?? "");
  return CODEBUDDY_ACCOUNT_RESTRICTION_RE.test(text);
}

/**
 * CodeBuddy Intl HTTP 403 "request illegal" WAF/restriction rejection.
 * Kept distinct from getCodebuddyRequestIllegalMatch (HTTP 400 only) so existing
 * 400-only rule contracts remain intact while suppressing useless OAuth refresh on 403.
 */
export function isCodeBuddyIntlRequestIllegal403(
  provider: string | null | undefined,
  status: number,
  body: unknown
): boolean {
  if (status !== 403 || !provider) return false;
  if (!CODEBUDDY_INTL_RULE_FAMILY.includes(provider.toLowerCase())) return false;
  const text = (typeof body === "string" ? body : JSON.stringify(body ?? "")).toLowerCase();
  return text.includes("request illegal") && !text.includes("first message is not system prompt");
}

/**
 * Whether an explicit CodeBuddy account restriction must immediately halt sibling
 * account rotation and combo fallback (all CodeBuddy Intl 400/403 restrictions, plus
 * HTTP 403 restrictions across the full CodeBuddy family; preserves the existing
 * HTTP 400 30-minute API-key cooldown contract on codebuddy-cn).
 */
export function shouldAbortFallbackOnCodeBuddyRestriction(
  provider: string | null | undefined,
  status: number,
  body: unknown,
  errorCode?: string | null
): boolean {
  if (!isCodeBuddyAccountRestriction(provider, status, body, errorCode)) return false;
  if (status === 403) return true;
  return Boolean(provider && CODEBUDDY_INTL_RULE_FAMILY.includes(provider.toLowerCase()));
}

/** Whether the provider is in the CodeBuddy family (CN and Intl, with their aliases). */
export function isCodeBuddyProviderFamily(provider: string | null | undefined): boolean {
  return Boolean(provider && CODEBUDDY_RULE_FAMILY.has(provider.toLowerCase()));
}

/** Every CodeBuddy family id, so a combo can skip the family for the rest of a request. */
export function codeBuddyProviderFamilyIds(): string[] {
  return [...CODEBUDDY_RULE_FAMILY];
}

/**
 * A CodeBuddy 11140 restriction (400/403) or an Intl 403 "request illegal": a new token
 * gets the same answer, so the OAuth refresh is skipped. A null body keeps the refresh.
 */
export function isCodeBuddyRefreshUseless(
  provider: string,
  status: number,
  bodyText: string | null
): boolean {
  if (bodyText === null) return false;
  return (
    isCodeBuddyAccountRestriction(provider, status, bodyText) ||
    isCodeBuddyIntlRequestIllegal403(provider, status, bodyText)
  );
}

const codeBuddyRestrictionRule: ProviderErrorRule = {
  id: "codebuddy-restriction",
  match: ({ status, body }) => {
    if (status !== 400 && status !== 403) return null;
    const { errorCode, message } = extractJsonErrorFields(parseCodeBuddyError(body));
    const text = typeof message === "string" ? message : typeof body === "string" ? body : "";
    const code = extractCodeBuddyCode(body, errorCode != null ? String(errorCode) : null);
    const matched = CODEBUDDY_RESTRICTIONS.find(
      (rule) => rule.codes.includes(code) || rule.text.test(text)
    );
    if (!matched) return null;
    if (status === 403 && !matched.codes.includes("11140")) return null;
    return matched.result;
  },
};

function buildCodebuddyIntlRules(): ProviderErrorRule[] {
  return [
    {
      id: "codebuddy-intl-request-illegal",
      match: ({ status, body }) => {
        if (status !== 400) return null;
        const text = (typeof body === "string" ? body : JSON.stringify(body ?? "")).toLowerCase();
        if (!text.includes("request illegal")) return null;
        if (text.includes("first message is not system prompt")) return null;
        return { reason: "rate_limit_exceeded", scope: "connection" };
      },
    },
  ];
}

/** Providers sharing the opencode upstream envelope, hence the opencode catalog rules. */
const OPENCODE_RULE_FAMILY = ["opencode-zen", "opencode-go", "opencode-cli"];

/**
 * Global registry. Provider name → ordered list of rules (first match wins).
 * Add new providers here; the matcher in classifyError will pick them up
 * automatically.
 */
export const providerRuleRegistry = new Map<string, ProviderErrorRule[]>([
  ...OPENCODE_RULE_FAMILY.map((id): [string, ProviderErrorRule[]] => [id, buildOpencodeRules()]),
  ["minimax", buildMinimaxRules()],
  ["minimax-passthrough", buildMinimaxRules()],
  ["cloudflare-ai", buildCloudflareAiRules()],
  ["openrouter", buildOpenrouterRules()],
  ["agentrouter", buildAgentrouterRules()],
  ...CODEBUDDY_CN_RULE_FAMILY.map((id): [string, ProviderErrorRule[]] => [
    id,
    [codeBuddyRestrictionRule],
  ]),
  ...CODEBUDDY_INTL_RULE_FAMILY.map((id): [string, ProviderErrorRule[]] => [
    id,
    [codeBuddyRestrictionRule, ...buildCodebuddyIntlRules()],
  ]),
]);

/**
 * Providers whose ProviderErrorRuleMatch.scope is actually CONSUMED at the
 * persistence layer (markAccountUnavailable / combo target exhaustion) to pick
 * connection-vs-model lock scope. EXCLUSIVE allowlist by owner decision
 * (2026-08-14, issue #10334) — deliberately SEPARATE from
 * FULL_TEXT_RULE_PROVIDERS: that set controls what body a rule matches against
 * (input), this one controls whether the matched scope changes caller behavior
 * (output). A provider could need one without the other.
 *
 * Providers with an operator-declared rule (`setOperatorProviderErrorRules`)
 * are honored too, without being added here: the allowlist exists to gate
 * BUILT-IN catalog rules, which change default behavior for every operator
 * running that provider — an operator rule is already an explicit, per-operator
 * opt-in, so gating it a second time behind this list would make the settings
 * mechanism (#11104) silently inert for every provider except the ones listed
 * below. See `hasOperatorRuleForProvider`.
 */
const HONORS_RULE_LOCK_SCOPE_PROVIDERS = new Set(["agentrouter", ...OPENCODE_RULE_FAMILY]);

export function honorsRuleLockScope(provider: string | null | undefined): boolean {
  if (!provider) return false;
  const key = provider.toLowerCase();
  return HONORS_RULE_LOCK_SCOPE_PROVIDERS.has(key) || hasOperatorRuleForProvider(key);
}

/**
 * Providers whose upstream quota is bucketed by EGRESS IP, not by account —
 * the opencode free tier is IP-bucketed, not account-bucketed (see #9611).
 * When such a provider answers 429 quota_exhausted or
 * rate_limit_exceeded (see the markAccountUnavailable branch comment — the
 * real opencode 429 arrives as rate_limit_exceeded on that path), every
 * connection egressing through that IP shares the exhausted budget, so the
 * lock is applied at egress-IP scope (see markAccountUnavailable /
 * applyEgressIpLockout). EXCLUSIVE allowlist by design — same pattern as
 * HONORS_RULE_LOCK_SCOPE_PROVIDERS (#10334): a provider must opt in, and any
 * widening is an explicit owner decision.
 */
// Default free-tier set (#9611). PAID plans are account-bucketed, not
// IP-bucketed, so operators running paid subscriptions can disable or trim
// the egress-IP lockout via OMNIROUTE_EGRESS_IP_LOCK_PROVIDERS:
//   unset            → default set below (free-tier behavior)
//   none/off/false/0 → empty set (egress-IP lockout fully disabled)
//   "a,b,c"          → exact replacement set
// Static default as a plain lookup table; the runtime set is env-derived
// (dynamic membership), so a Set is the right structure there.
const EGRESS_BUCKETED_LOCK_PROVIDERS_DEFAULT: Record<string, true> = {
  "opencode-go": true,
  "opencode-cli": true,
};

/**
 * Pure parser for OMNIROUTE_EGRESS_IP_LOCK_PROVIDERS (exported for tests).
 * Returns the effective provider set: default free-tier family when unset,
 * empty for none/off/false/0, otherwise the comma-separated replacement set.
 */
export function egressIpLockProvidersFromEnv(
  raw: string | undefined,
  fallback: Record<string, true> = EGRESS_BUCKETED_LOCK_PROVIDERS_DEFAULT
): Set<string> {
  const trimmed = raw?.trim();
  if (trimmed === undefined || trimmed === "") return new Set(Object.keys(fallback));
  if (/^(none|off|false|0)$/i.test(trimmed)) return new Set<string>();
  return new Set(
    trimmed
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
  );
}

const EGRESS_BUCKETED_LOCK_PROVIDERS = egressIpLockProvidersFromEnv(
  process.env.OMNIROUTE_EGRESS_IP_LOCK_PROVIDERS
);

/**
 * Feature-flag reader injected by a module that is allowed to read the flag store
 * (`open-sse/services/accountFallback.ts` registers `isRegisteredFeatureFlagEnabled`). This file
 * stays free of `src/` imports: it is reachable from client bundles and the
 * open-sse → src boundary is ratcheted. Unregistered or throwing reader = flag off, so
 * every flag below fails closed to the release default.
 */
let featureFlagReader: ((key: string) => boolean) | null = null;

export function setProviderErrorRuleFlagReader(reader: ((key: string) => boolean) | null): void {
  featureFlagReader = reader;
}

function isRuleFlagEnabled(key: string): boolean {
  if (!featureFlagReader) return false;
  try {
    return featureFlagReader(key) === true;
  } catch {
    return false;
  }
}

/**
 * Opt-in (#16797): OpenCode Zen joins the default egress-IP lock family. Off by default
 * because Zen is keyed (account-bucketed paid plans would see one 429 park every sibling
 * connection sharing an egress IP). An explicit OMNIROUTE_EGRESS_IP_LOCK_PROVIDERS value
 * (a list or `none`) always wins over the flag.
 */
export const OPENCODE_ZEN_EGRESS_IP_LOCK_FLAG = "OPENCODE_ZEN_EGRESS_IP_LOCK_ENABLED";
const OPENCODE_ZEN_PROVIDER_ID = "opencode-zen";

/**
 * Pure resolver for the effective egress-lock set (exported for tests): the explicit env
 * value wins; otherwise the default family, plus `opencode-zen` when the opt-in flag is on.
 */
export function resolveEgressIpLockProviders(
  raw: string | undefined,
  zenOptIn: boolean
): Set<string> {
  const set = egressIpLockProvidersFromEnv(raw);
  if (zenOptIn && (raw === undefined || raw.trim() === "")) set.add(OPENCODE_ZEN_PROVIDER_ID);
  return set;
}

const EGRESS_LOCK_ENV_IS_EXPLICIT = Boolean(process.env.OMNIROUTE_EGRESS_IP_LOCK_PROVIDERS?.trim());
const EGRESS_BUCKETED_LOCK_PROVIDERS_WITH_ZEN = resolveEgressIpLockProviders(
  process.env.OMNIROUTE_EGRESS_IP_LOCK_PROVIDERS,
  true
);

/** The effective set: the flag is read per call so a dashboard override applies live. */
function effectiveEgressBucketedLockProviders(): Set<string> {
  if (EGRESS_LOCK_ENV_IS_EXPLICIT) return EGRESS_BUCKETED_LOCK_PROVIDERS;
  return isRuleFlagEnabled(OPENCODE_ZEN_EGRESS_IP_LOCK_FLAG)
    ? EGRESS_BUCKETED_LOCK_PROVIDERS_WITH_ZEN
    : EGRESS_BUCKETED_LOCK_PROVIDERS;
}

export function isEgressBucketedLockScope(provider: string | null | undefined): boolean {
  if (!provider) return false;
  const key = provider.toLowerCase();
  if (EGRESS_BUCKETED_LOCK_PROVIDERS.has(key)) return true;
  // Only an opencode-zen lookup ever reads the flag store (hot path for everyone else).
  return key === OPENCODE_ZEN_PROVIDER_ID && effectiveEgressBucketedLockProviders().has(key);
}

/**
 * The same allowlist as a sorted array, for callers that must express it as
 * data rather than a predicate (the sibling lookup in `applyEgressIpLockout`
 * binds it into a SQL `IN (...)`). Single source of truth on purpose: a
 * literal provider list duplicated in a query would silently NOT follow a
 * widening of `EGRESS_BUCKETED_LOCK_PROVIDERS`, leaving the opt-in half
 * applied.
 */
export function egressBucketedLockProviders(): string[] {
  return [...effectiveEgressBucketedLockProviders()].sort();
}

/**
 * Pure parser for OMNIROUTE_EGRESS_QUOTA_ROTATION_PROVIDERS (exported for tests).
 * Only the literal `all` widens the quota-refusal egress scope; anything else — including a
 * provider list — is ignored rather than guessed, because the widened scope parks a pool
 * member for EVERY provider, and a typo must not silently turn that on.
 */
export function egressQuotaRotationAllFromEnv(raw: string | undefined): boolean {
  return (raw ?? "").trim().toLowerCase() === "all";
}

/**
 * Providers whose 429 is treated as per-egress-IP QUOTA evidence: the pool member the refusal
 * came through is set aside so the next pick egresses elsewhere. True for the IP-bucketed
 * family above (#9611) and, when the operator sets
 * OMNIROUTE_EGRESS_QUOTA_ROTATION_PROVIDERS=all, for every provider — the free and keyless
 * ones answer 429 per IP too, because there is no account key to bucket by.
 *
 * Read per call, not at module load: this is an operator switch on a refusal path (one env
 * lookup per response outcome, never on the request's selection hot path), so it applies
 * live. Unset keeps the pre-existing scope byte-for-byte.
 *
 * WIDENING TRADE-OFF: the refusal store is keyed by egress address, not by
 * (provider, egress), so a widened 429 parks that member for every provider until the period
 * elapses (5 min, doubling to 15 min). Only the per-address quota providers justify that;
 * an account-scoped 429 parks a member other providers could still use.
 */
export function rotatesEgressOnQuotaRefusal(provider: string | null | undefined): boolean {
  return (
    isEgressBucketedLockScope(provider) ||
    egressQuotaRotationAllFromEnv(process.env.OMNIROUTE_EGRESS_QUOTA_ROTATION_PROVIDERS)
  );
}

/**
 * Providers whose BUILT-IN catalog rules match on the FULL upstream error
 * text. checkFallbackError's rule lookup normally passes only the structured
 * error ({code, type} — message stripped by the combo callers), which is
 * enough for header/status/code rules but blind to body-text markers like
 * agentrouter's "额度不足". Providers in this set get the raw error text as
 * the match body instead. EXCLUSIVE allowlist by owner decision (2026-08-13):
 * adding a provider here is an explicit opt-in — the default path for every
 * other provider must remain byte-for-byte unchanged.
 *
 * Operator-declared rules bypass this allowlist entirely (see
 * `hasOperatorRuleForProvider`): the operator's `match` is a literal substring
 * of the error body by construction, so a rule that never sees body text could
 * never match anything, defeating the point of declaring it.
 */
const FULL_TEXT_RULE_PROVIDERS = new Set(["agentrouter"]);

/**
 * Opt-in widenings of FULL_TEXT_RULE_PROVIDERS (#16797), one flag per provider family.
 * The opencode and cloudflare-ai catalog rules above match on body-text markers
 * ("organization_quota_exceeded", "monthly usage limit reached", "daily free
 * allocation", ...) that the stripped structured error never carries, so today they
 * cannot fire through checkFallbackError. Letting them fire changes the classification
 * (rate_limit → quota_exhausted) and the cooldown/lock scope, hence default-off flags.
 */
export const OPENCODE_FULL_TEXT_ERROR_RULES_FLAG = "OPENCODE_FULL_TEXT_ERROR_RULES_ENABLED";
export const CLOUDFLARE_AI_FULL_TEXT_ERROR_RULES_FLAG =
  "CLOUDFLARE_AI_FULL_TEXT_ERROR_RULES_ENABLED";
const OPT_IN_FULL_TEXT_RULE_PROVIDERS: ReadonlyArray<{
  flag: string;
  providers: ReadonlySet<string>;
}> = [
  { flag: OPENCODE_FULL_TEXT_ERROR_RULES_FLAG, providers: new Set(OPENCODE_RULE_FAMILY) },
  { flag: CLOUDFLARE_AI_FULL_TEXT_ERROR_RULES_FLAG, providers: new Set(["cloudflare-ai"]) },
];

function usesFullTextRuleBody(key: string): boolean {
  if (FULL_TEXT_RULE_PROVIDERS.has(key)) return true;
  const optIn = OPT_IN_FULL_TEXT_RULE_PROVIDERS.find((entry) => entry.providers.has(key));
  return !!optIn && isRuleFlagEnabled(optIn.flag);
}

/**
 * True when an operator has declared at least one rule for this provider via
 * `settings.providerErrorRules` (injected through `setOperatorProviderErrorRules`).
 * Presence of the rule IS the opt-in — no separate allowlist to maintain, and
 * no widening decision needed as new operators configure new providers.
 */
export function hasOperatorRuleForProvider(provider: string | null | undefined): boolean {
  if (!provider) return false;
  const key = provider.toLowerCase();
  const rules = getOperatorProviderErrorRules()[key];
  return (!!rules && rules.length > 0) || !!getOperatorProviderErrorDefaults()[key];
}

/**
 * Resolve the body handed to getProviderErrorRuleMatch inside
 * checkFallbackError: full error text for FULL_TEXT_RULE_PROVIDERS or any
 * provider with an operator-declared rule, the structured error for everyone
 * else.
 */
export function resolveRuleMatchBody(
  provider: string | null | undefined,
  structuredError: unknown,
  errorText: string | null | undefined
): unknown {
  if (
    provider &&
    (usesFullTextRuleBody(provider.toLowerCase()) || hasOperatorRuleForProvider(provider)) &&
    errorText
  ) {
    return errorText;
  }
  return structuredError ?? null;
}

/**
 * First operator-declared rule that matches, ignoring the built-in catalog and the
 * catch-all default. For a caller that has its own classification and lets only an
 * explicit operator rule override it.
 */
export function getOperatorErrorRuleMatch(
  provider: string | null | undefined,
  status: number,
  body?: unknown,
  operatorRules?: Record<string, OperatorProviderErrorRule[]>
): ProviderErrorRuleMatch | null {
  if (!provider) return null;
  const opRules = (operatorRules ?? getOperatorProviderErrorRules())?.[provider.toLowerCase()];
  if (!opRules || opRules.length === 0) return null;
  const text = typeof body === "string" ? body : JSON.stringify(body ?? "");
  const lowered = text.toLowerCase();
  for (const r of opRules) {
    if (operatorRuleMatches(r, status, lowered)) {
      return { reason: r.reason ?? "quota_exhausted", scope: r.scope, cooldownMs: r.cooldownMs };
    }
  }
  return null;
}

/**
 * Returns the first matching rule for a provider, or null if none match.
 * Callers use this to (a) classify the reason and (b) decide whether to
 * lock just the model or the whole connection.
 */
export function getProviderErrorRuleMatch(
  provider: string | null | undefined,
  status: number,
  headers: Headers | Record<string, string> | null | undefined,
  body?: unknown,
  operatorRules?: Record<string, OperatorProviderErrorRule[]>,
  operatorDefaults?: Record<string, OperatorProviderErrorDefault>
): ProviderErrorRuleMatch | null {
  if (!provider) return null;
  const key = provider.toLowerCase();

  // Operator-declared rules win first: an operator can override any catalog
  // rule for a provider without editing this file. `operatorRules` is the
  // injected source (tests / direct callers); when omitted we fall back to the
  // settings-backed cache populated by `setOperatorProviderErrorRules`.
  const operatorMatch = getOperatorErrorRuleMatch(provider, status, body, operatorRules);
  if (operatorMatch) return operatorMatch;

  const defaults = operatorDefaults ?? getOperatorProviderErrorDefaults();
  const rules = providerRuleRegistry.get(key);
  if (!rules) return matchOperatorDefault(key, status, defaults);
  // Normalize headers: accept either a `Headers` object (from `fetch()`) or
  // a plain record. Provider rules access headers via plain object indexing.
  const safeHeaders: Record<string, string> = !headers
    ? {}
    : typeof (headers as Headers).get === "function"
      ? Object.fromEntries((headers as Headers).entries())
      : Object.fromEntries(
          Object.entries(headers as Record<string, string>).map(([key, value]) => [
            key.toLowerCase(),
            value,
          ])
        );
  for (const rule of rules) {
    const match = rule.match({ status, headers: safeHeaders, body });
    if (match) return match;
  }
  return matchOperatorDefault(key, status, defaults);
}

/**
 * Parse a "Resets in N <unit>" countdown phrase from an upstream error body.
 *
 * Returns the cooldown in milliseconds, or null if no recognizable phrase is
 * present. Supports the units observed across OpenCode-Go / Workplace /
 * Deepseek envelopes: `days`, `day`, `hours`, `hour`, `minutes`, `minute`,
 * `seconds`, `second`. Variants like `Resets in 13 days.`, `resets in 2 hours`
 * and `Resets in 30 minutes.` all parse correctly.
 *
 * Input must already be lowercased — callers pass a `.toLowerCase()`'d body
 * because the upstream envelopes are case-inconsistent.
 *
 * Fix C / Issue #2: this is what lets a single rule declare an explicit
 * cooldown of "13 days" instead of falling through to the engine's scaled
 * ~60s default.
 */
export function parseResetCountdownMs(text: string): number | null {
  if (typeof text !== "string" || text.length === 0) return null;
  const match = text.match(
    /resets?\s+in\s+(\d+)\s+(day|days|hour|hours|minute|minutes|second|seconds)\b/
  );
  if (!match) return null;
  const n = Number(match[1]);
  if (!Number.isFinite(n) || n <= 0) return null;
  const unit = match[2];
  switch (unit) {
    case "day":
    case "days":
      return n * 86_400_000;
    case "hour":
    case "hours":
      return n * 3_600_000;
    case "minute":
    case "minutes":
      return n * 60_000;
    case "second":
    case "seconds":
      return n * 1_000;
    default:
      return null;
  }
}

/**
 * Opencode-family "Upstream request failed: Model is unavailable." 400/429: the rule's
 * model-scope match, or null for any other provider, status or rule. Takes the raw
 * error text so it stays independent of FULL_TEXT_RULE_PROVIDERS (#10880).
 */
export function getOpencodeModelUnavailableMatch(
  provider: string | null | undefined,
  status: number,
  headers: Headers | Record<string, string> | null | undefined,
  errorText: unknown
): ProviderErrorRuleMatch | null {
  if (
    (status !== 400 && status !== 429) ||
    !provider ||
    !OPENCODE_RULE_FAMILY.includes(provider.toLowerCase())
  ) {
    return null;
  }
  const match = getProviderErrorRuleMatch(provider, status, headers, errorText);
  return match?.scope === "model" && match.reason === "model_capacity" ? match : null;
}

const GO_PLAN_LIMIT_RE =
  /opencode go usage limit reached \([^(),]{1,20}, resets in (?:(\d{1,2})d)? ?(?:(\d{1,2})h)? ?(?:(\d{1,2})m)? ?(?:(\d{1,2})s)?\)/i;

// The regex accepts up to "99d"; a monthly window never needs more than 30 days.
const MAX_GO_PLAN_LIMIT_RESET_MS = 30 * 24 * 60 * 60 * 1000;

/**
 * The reset countdown of an OpenCode Go plan-limit message in ms, capped at 30 days, or null
 * for other text.
 */
function parseGoPlanLimitResetMs(text: string): number | null {
  const match = GO_PLAN_LIMIT_RE.exec(text);
  if (!match) return null;
  const [days, hours, minutes, seconds] = match.slice(1).map((part) => Number(part ?? 0));
  const ms = (((days * 24 + hours) * 60 + minutes) * 60 + seconds) * 1000;
  return ms ? Math.min(ms, MAX_GO_PLAN_LIMIT_RESET_MS) : null;
}

/**
 * OpenCode Go plan-limit 429: the rule's connection-scope match with the stated reset, or
 * null for any other provider, status or text. Takes the raw error text so it stays
 * independent of the full-text flag (same approach as getOpencodeModelUnavailableMatch).
 */
export function getOpencodeGoPlanLimitMatch(
  provider: string | null | undefined,
  status: number,
  headers: Headers | Record<string, string> | null | undefined,
  errorText: string
): ProviderErrorRuleMatch | null {
  if (
    status !== 429 ||
    !provider ||
    !OPENCODE_RULE_FAMILY.includes(provider.toLowerCase()) ||
    parseGoPlanLimitResetMs(errorText) === null
  ) {
    return null;
  }
  return getProviderErrorRuleMatch(provider, status, headers, errorText);
}

/**
 * CodeBuddy Intl 400 "request illegal" WAF block: the rule's connection-scope backoff
 * match, or null for any other provider, status or body. Takes the raw error text so
 * it stays independent of FULL_TEXT_RULE_PROVIDERS (same approach as
 * getOpencodeModelUnavailableMatch, #10880).
 */
export function getCodebuddyRequestIllegalMatch(
  provider: string | null | undefined,
  status: number,
  headers: Headers | Record<string, string> | null | undefined,
  errorText: unknown
): ProviderErrorRuleMatch | null {
  if (status !== 400 || !provider || !CODEBUDDY_INTL_RULE_FAMILY.includes(provider.toLowerCase())) {
    return null;
  }
  const match = getProviderErrorRuleMatch(provider, status, headers, errorText);
  return match?.reason === "rate_limit_exceeded" && match.cooldownMs === undefined ? match : null;
}

/** CodeBuddy uses HTTP 400 for both entitlement failures and account throttling. */
export function getCodeBuddyBadRequestMatch(
  provider: string | null | undefined,
  status: number,
  headers: Headers | Record<string, string> | null | undefined,
  errorText: unknown,
  errorCode?: string | null
): ProviderErrorRuleMatch | null {
  if (status !== 400 || !provider || !CODEBUDDY_RULE_FAMILY.has(provider.toLowerCase())) {
    return null;
  }
  return (
    getProviderErrorRuleMatch(provider, status, headers, errorText) ??
    (errorCode
      ? codeBuddyRestrictionRule.match({ status, headers: {}, body: { code: errorCode } })
      : null)
  );
}
