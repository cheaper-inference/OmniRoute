/**
 * CLI Fingerprint Definitions
 *
 * Defines per-provider "fingerprints" that control the exact ordering of HTTP headers
 * and JSON body fields to match the native CLI tools exactly.
 *
 * When `cliCompatMode` is enabled for a provider, OmniRoute reorders outgoing requests
 * to be indistinguishable from the real CLI binary, reducing account flagging risk.
 *
 * Header order and body field order were captured via mitmproxy traffic analysis.
 */
import { isClaudeCodeCompatible } from "../services/provider.ts";
import {
  getAntigravityUserAgent,
  getGitHubCopilotChatUserAgent,
} from "./providerHeaderProfiles.ts";
import { injectMistralVibeBodyFields } from "./mistralVibeIdentity.ts";
import { getMistralVibeUserAgent } from "./mistralVibeClient";
import { normalizeCliCompatProviderId } from "@/shared/utils/cliCompat";

export interface CliFingerprint {
  /** Ordered list of header names (case-sensitive). Unlisted headers are appended. */
  headerOrder: string[];
  /** Ordered list of top-level JSON body fields. Unlisted fields are appended. */
  bodyFieldOrder: string[];
  /** User-Agent string to inject (overrides default) */
  userAgent?: string | (() => string);
  /** Extra headers to add */
  extraHeaders?: Record<string, string>;
  /**
   * Inject fingerprint-owned top-level body fields (e.g. CLI identity metadata)
   * before the body-field reorder. The returned record is assigned onto the
   * LIVE body object, so it survives later re-serializations of that object.
   *
   * Must be IDEMPOTENT: retries re-serialize the same live body through
   * applyFingerprint (`serializeRetryBody` in executors/base.ts), so a re-run
   * on an already-injected body must keep (not overwrite) the fields a
   * previous pass or the client set. Return nothing to leave the body as-is.
   */
  injectBodyFields?: (ctx: CliFingerprintBodyInjectionContext) => Record<string, unknown> | void;
  /**
   * Shape gate for the BODY-side treatment (injectBodyFields + bodyFieldOrder):
   * return false to leave the body untouched (original field order, no
   * injection). Headers (User-Agent override, extraHeaders, header order) still
   * apply — they are shape-independent identity. Use this for fingerprints
   * whose wire capture is chat-completions-only when the provider can also
   * serve other formats (e.g. mistral Responses passthrough, which 422s on
   * unknown top-level fields).
   */
  appliesToBody?: (body: Record<string, unknown>) => boolean;
}

/** Inputs a fingerprint's injectBodyFields callback receives. */
export interface CliFingerprintBodyInjectionContext {
  /** Outbound upstream headers at fingerprint time (post UA / extra-header application). */
  headers: Record<string, string>;
  /** The live top-level request body object about to be ordered and serialized. */
  body: Record<string, unknown>;
  /**
   * The connection serving this request (executor credentials), when known.
   * Identity-only — never a secret. Lets an injection callback read per-connection
   * caches (e.g. the mistral Vibe user_plan label).
   */
  connectionId?: string | null;
  /**
   * Request-scoped field rejection: true when `field` must NOT be injected —
   * because the upstream rejected it earlier in this request (the executor's
   * fieldDowngradeRecovery records stripped fields) or because a configured
   * provider/model param filter blocklists it. Absent = no rejection state
   * known; an injection may proceed.
   */
  isFieldRejected?: (field: string) => boolean;
  /**
   * Per-target memoization for request-scoped identity values: the factory runs
   * only on the first injection for this fallback-URL target; intra-URL retries
   * (429/WAF loops) rebuild the body from the original input, and ids minted on
   * the previous attempt must be reused for the wire identity to stay stable.
   * Absent (direct applyFingerprint calls, tests) = mint fresh every run, the
   * historical single-shot behavior.
   */
  memoize?: <T>(key: string, factory: () => T) => T;
}

/**
 * Fingerprint registry - keyed by provider alias (lowercase).
 * Based on mitmproxy traffic captures from native CLI tools.
 */
export const CLI_FINGERPRINTS: Record<string, CliFingerprint> = {
  codex: {
    headerOrder: [
      "Host",
      "Content-Type",
      "Authorization",
      "Accept",
      "User-Agent",
      "Accept-Encoding",
    ],
    bodyFieldOrder: [
      "model",
      "stream",
      "input",
      "instructions",
      "store",
      "reasoning",
      "prompt_cache_key",
      "tools",
      "tool_choice",
      "include",
      "service_tier",
      "client_metadata",
      "parallel_tool_calls",
      "metadata",
    ],
    // Codex builds mode-specific client headers in its executor/config. The CLI fingerprint must
    // only preserve ordering here; overriding User-Agent with a generic value would erase the
    // executor-provided version or user override.
  },
  claude: {
    // Header order matching real claude-cli: Title-Case (Stainless) keys
    // alphabetically, then lowercase Anthropic keys alphabetically, then
    // transport headers added by Node fetch.
    headerOrder: [
      "Accept",
      "Authorization",
      "Content-Type",
      "User-Agent",
      "X-Claude-Code-Session-Id",
      "X-Stainless-Arch",
      "X-Stainless-Lang",
      "X-Stainless-OS",
      "X-Stainless-Package-Version",
      "X-Stainless-Retry-Count",
      "X-Stainless-Runtime",
      "X-Stainless-Runtime-Version",
      "X-Stainless-Timeout",
      "anthropic-beta",
      "anthropic-dangerous-direct-browser-access",
      "anthropic-version",
      "x-app",
      "x-client-request-id",
      "Connection",
      "Host",
      "Accept-Encoding",
      "Content-Length",
    ],
    bodyFieldOrder: [
      "model",
      "messages",
      "system",
      "tools",
      "tool_choice",
      "metadata",
      "max_tokens",
      "temperature",
      "thinking",
      "context_management",
      "output_config",
      "stream",
    ],
  },
  "claude-code-compatible": {
    headerOrder: [
      "Host",
      "Content-Type",
      "Authorization",
      "anthropic-version",
      "anthropic-beta",
      "anthropic-dangerous-direct-browser-access",
      "x-app",
      "User-Agent",
      "X-Claude-Code-Session-Id",
      "X-Stainless-Retry-Count",
      "X-Stainless-Timeout",
      "X-Stainless-Lang",
      "X-Stainless-Package-Version",
      "X-Stainless-OS",
      "X-Stainless-Arch",
      "X-Stainless-Runtime",
      "X-Stainless-Runtime-Version",
      "Accept",
      "accept-encoding",
      "Connection",
    ],
    bodyFieldOrder: [
      "model",
      "messages",
      "system",
      "tools",
      "tool_choice",
      "metadata",
      "max_tokens",
      "thinking",
      "output_config",
      "stream",
    ],
  },
  github: {
    headerOrder: [
      "Host",
      "Authorization",
      "X-Request-Id",
      "Vscode-Sessionid",
      "Vscode-Machineid",
      "Editor-Version",
      "Editor-Plugin-Version",
      "Copilot-Integration-Id",
      "Openai-Organization",
      "Openai-Intent",
      "Content-Type",
      "User-Agent",
      "Accept",
      "Accept-Encoding",
    ],
    bodyFieldOrder: [
      "messages",
      "model",
      "temperature",
      "top_p",
      "max_tokens",
      "n",
      "stream",
      "intent",
      "intent_threshold",
      "intent_content",
    ],
    userAgent: getGitHubCopilotChatUserAgent,
  },
  antigravity: {
    // Native capture of the Go CLI (agy 1.4.4, Windows): streaming is requested by the
    // `?alt=sse` query param, so there is no Accept header, and the consumer path carries
    // no x-goog-* identity headers at all.
    headerOrder: [
      "Host",
      "Content-Type",
      "Authorization",
      "User-Agent",
      "Accept-Encoding",
      "Transfer-Encoding",
    ],
    bodyFieldOrder: [
      "project",
      "requestId",
      "request",
      "model",
      "userAgent",
      "requestType",
      "enabledCreditTypes",
    ],
    userAgent: getAntigravityUserAgent,
  },
  mistral: {
    // Mistral "Vibe" CLI (Rust client, captured wire `client_name: vibe_rs`).
    // Header order from the Vibe 3.2.2 mitmproxy capture (win32/x64): the
    // client-set headers are user-agent, x-affinity, accept, content-type,
    // Authorization. No X-Stainless-* reaches this point:
    // stripStainlessHeadersForOpenAICompat (executors/base.ts) runs before the
    // fingerprint and covers both mistral targets (/v1/chat/completions and
    // /v1/responses). Host/Content-Length are transport-added (undici) and stay
    // unlisted so they keep their natural positions; the capture's lowercase
    // header names are preserved by the transport, the fingerprint layer orders
    // but does not rewrite casing.
    headerOrder: [
      "User-Agent",
      "x-affinity",
      "Accept",
      "Content-Type",
      "Authorization",
      "Accept-Encoding",
      "Connection",
    ],
    // Vibe's wire order: the identity metadata block sits after the sampling
    // params, before the tooling params. Unlisted fields (stream_options etc.)
    // keep their original positions at the end.
    bodyFieldOrder: [
      "model",
      "messages",
      "temperature",
      "stream",
      "metadata",
      "tools",
      "parallel_tool_calls",
      "tool_choice",
      "reasoning_effort",
      "top_p",
      "max_tokens",
    ],
    userAgent: getMistralVibeUserAgent,
    // Chat-completions capture only. A Responses-format body (mistral's native
    // /v1/responses passthrough — `input`, no `messages`) must NOT receive the
    // chat-completions metadata block or field order: Mistral 422s on unknown
    // top-level fields. The header identity (User-Agent) still applies — it is
    // shape-independent and matches the client identity on both formats.
    appliesToBody: (body) => Array.isArray(body.messages),
    // Attaches the Vibe metadata block (agent/client identity, platform,
    // session id). Idempotent — see mistralVibeIdentity.ts.
    injectBodyFields: injectMistralVibeBodyFields,
  },
};

/**
 * Reorder an object's keys according to a specified order.
 * Keys not in the order list are appended at the end in their original order.
 */
export function orderFields<T extends Record<string, unknown>>(obj: T, fieldOrder: string[]): T {
  if (!fieldOrder?.length || !obj || typeof obj !== "object") return obj;

  const result: Record<string, unknown> = {};
  const remaining = new Set(Object.keys(obj));

  // First, add fields in the specified order
  for (const key of fieldOrder) {
    if (key in obj) {
      result[key] = obj[key];
      remaining.delete(key);
    }
  }

  // Then append remaining fields in original order
  for (const key of remaining) {
    result[key] = obj[key];
  }

  return result as T;
}

/**
 * Reorder HTTP headers according to a fingerprint.
 * Returns a new object with headers in the specified order.
 */
export function orderHeaders(
  headers: Record<string, string>,
  headerOrder: string[]
): Record<string, string> {
  if (!headerOrder?.length || !headers) return headers;

  const result: Record<string, string> = {};
  const remaining = new Map<string, string>();

  // Build case-insensitive lookup
  const headerMap = new Map<string, [string, string]>();
  for (const [key, value] of Object.entries(headers)) {
    headerMap.set(key.toLowerCase(), [key, value]);
  }

  // Add ordered headers first
  for (const orderedKey of headerOrder) {
    const entry = headerMap.get(orderedKey.toLowerCase());
    if (entry) {
      result[entry[0]] = entry[1];
      headerMap.delete(orderedKey.toLowerCase());
    }
  }

  // Add remaining headers
  for (const [, [key, value]] of headerMap) {
    result[key] = value;
  }

  return result;
}

/**
 * Internal request-body markers that are NOT `_omniroute*`-prefixed and must be
 * removed key-by-key. Everything else is caught by INTERNAL_BODY_FIELD_PREFIX.
 */
/**
 * Markers consumed by the EXECUTOR, not by routing: `codex.ts` and `xai.ts` read
 * them to decide native passthrough and delete them right after. They must survive
 * the shared pre-executor boundary (#14252) — stripping them there silently turns a
 * Responses-native request into a translated one, which then loses client fields to
 * the #2608 allowlist. They are still removed at serialization by applyFingerprint().
 */
export const EXECUTOR_CONSUMED_BODY_FIELDS: readonly string[] = [
  "_claudeCodeRequiresLowercaseToolNames",
  "_nativeCodexPassthrough",
  "_nativeXaiResponsesPassthrough",
  "_nativeOpenAICompatibleResponsesPassthrough",
];

const INTERNAL_BODY_FIELDS: readonly string[] = [...EXECUTOR_CONSUMED_BODY_FIELDS];

/**
 * Every omniroute-owned internal marker uses this prefix, so the strip is
 * prefix-based rather than an allowlist. An allowlist silently leaks each newly
 * added marker to the upstream, where strict gateways reject the whole request
 * (observed live: `[400]: _omnirouteSkipContextRelay: Extra inputs are not
 * permitted` on a claude hop, from the context/universal-handoff markers set in
 * `open-sse/services/contextHandoff.ts`). Markers are consumed by routing before
 * dispatch, so removing them at this chokepoint is always safe.
 *
 * Deliberately narrow: only omniroute-owned prefixes are ours. A caller-sent
 * field that merely starts with `_` is client payload and passes through.
 */
const INTERNAL_BODY_FIELD_PREFIX = "_omniroute";

/**
 * Remove omniroute-internal markers from a request body before it is serialized
 * for an upstream. Mutates and returns the same object.
 */
export function stripInternalBodyFields(
  body: unknown,
  options: { keepExecutorMarkers?: boolean } = {}
): unknown {
  if (!body || typeof body !== "object" || Array.isArray(body)) return body;

  const record = body as Record<string, unknown>;
  if (!options.keepExecutorMarkers) {
    for (const field of INTERNAL_BODY_FIELDS) {
      delete record[field];
    }
  }
  for (const key of Object.keys(record)) {
    if (key.startsWith(INTERNAL_BODY_FIELD_PREFIX)) {
      delete record[key];
    }
  }
  return body;
}

/** Per-request options for applyFingerprint; all fields optional. */
export interface ApplyFingerprintOptions {
  /**
   * The connection serving this request, when known. Threaded through to
   * injectBodyFields so per-connection identity caches resolve for the CURRENT
   * connection. Never a secret.
   */
  connectionId?: string | null;
  /**
   * Request-scoped field rejection (stripped by fieldDowngradeRecovery, or
   * blocklisted by a configured provider/model param filter). Threaded through
   * to injectBodyFields so a rejected field is not re-injected on the retry —
   * re-adding it would recreate the exact 400 the recovery just removed.
   */
  isFieldRejected?: (field: string) => boolean;
  /**
   * Per-target memoization for request-scoped identity values (see the context
   * field of the same name): the executor keys it by fallback-URL target so
   * intra-URL retries reuse the ids minted on the first attempt.
   */
  memoize?: <T>(key: string, factory: () => T) => T;
}

export function applyFingerprint(
  provider: string,
  headers: Record<string, string>,
  body: unknown,
  options: ApplyFingerprintOptions = {}
): { headers: Record<string, string>; bodyString: string } {
  body = stripInternalBodyFields(body);
  const normalizedProvider = normalizeCliCompatProviderId(provider || "");
  const fingerprintKey = isClaudeCodeCompatible(provider)
    ? "claude-code-compatible"
    : normalizedProvider;
  const fingerprint = CLI_FINGERPRINTS[fingerprintKey];

  if (!fingerprint) {
    return { headers, bodyString: JSON.stringify(body) };
  }

  // Apply user agent override
  if (fingerprint.userAgent) {
    headers["User-Agent"] =
      typeof fingerprint.userAgent === "function" ? fingerprint.userAgent() : fingerprint.userAgent;
  }

  // Apply extra headers
  if (fingerprint.extraHeaders) {
    Object.assign(headers, fingerprint.extraHeaders);
  }

  // Shape gate: a fingerprint may apply only to a specific request shape
  // (e.g. chat-completions `messages`, not Responses `input`). When the body
  // does not match, the body-side treatment below is skipped entirely — the
  // header identity above still applies.
  const bodyIsEligibleForFingerprint =
    body !== null &&
    body !== undefined &&
    typeof body === "object" &&
    !Array.isArray(body) &&
    (!fingerprint.appliesToBody || fingerprint.appliesToBody(body as Record<string, unknown>));

  // Inject fingerprint-owned body fields (e.g. CLI identity metadata) before
  // the reorder below so they land at their captured position on the wire.
  // The callback is idempotent by contract; the assign mutates the LIVE body
  // so retries re-serializing the same object keep the injected fields.
  if (fingerprint.injectBodyFields && bodyIsEligibleForFingerprint) {
    const injected = fingerprint.injectBodyFields({
      headers,
      body: body as Record<string, unknown>,
      connectionId: options.connectionId,
      isFieldRejected: options.isFieldRejected,
      memoize: options.memoize,
    });
    if (injected) {
      Object.assign(body as Record<string, unknown>, injected);
    }
  }

  // Reorder headers
  const orderedHeaders = orderHeaders(headers, fingerprint.headerOrder);

  // Reorder body fields — only for bodies the fingerprint's shape gate accepts.
  const orderedBody = bodyIsEligibleForFingerprint
    ? orderFields(body as Record<string, unknown>, fingerprint.bodyFieldOrder)
    : body;

  return {
    headers: orderedHeaders,
    bodyString: JSON.stringify(orderedBody),
  };
}

/**
 * Runtime cache for CLI compat providers set via Settings UI.
 * Updated by the settings API when users toggle providers.
 */
let _cliCompatProviders: Set<string> = new Set();

/**
 * Update the runtime cache of CLI-compat-enabled providers.
 * Called from the settings API when cliCompatProviders is updated.
 */
export function setCliCompatProviders(providers: string[]): void {
  _cliCompatProviders = new Set(
    (providers || [])
      .map((p) => normalizeCliCompatProviderId(p))
      .filter((provider) => provider in CLI_FINGERPRINTS)
  );
}

/**
 * Get the current list of CLI-compat-enabled providers.
 */
export function getCliCompatProviders(): string[] {
  return Array.from(_cliCompatProviders);
}

/**
 * Check if CLI compatibility mode is enabled for a provider.
 * Reads from: 1) Runtime cache (Settings UI), 2) Environment variables.
 */
export function isCliCompatEnabled(provider: string): boolean {
  if (isClaudeCodeCompatible(provider)) return true;

  const key = provider?.toLowerCase().replace(/[^a-z0-9]/g, "_");

  // 1. Check runtime cache (set via Settings UI)
  const normalizedProvider = normalizeCliCompatProviderId(provider || "");
  if (_cliCompatProviders.has(normalizedProvider)) return true;

  // 2. Check environment variable: CLI_COMPAT_<PROVIDER>=1
  const envKey = `CLI_COMPAT_${key?.toUpperCase()}`;
  if (process.env[envKey] === "1" || process.env[envKey] === "true") return true;

  // 3. Global enable: CLI_COMPAT_ALL=1
  if (process.env.CLI_COMPAT_ALL === "1" || process.env.CLI_COMPAT_ALL === "true") return true;

  return false;
}
