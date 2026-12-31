/**
 * Claude Code identity helpers used by the native `claude` provider when
 * authenticating with an OAuth token. Anthropic's user:sessions:claude_code
 * scope expects request shape that matches a real claude-cli session;
 * everything in this module exists to produce that shape.
 *
 * Pinned to a captured claude-cli release. Bump in lockstep when a newer
 * release is captured.
 */

import { createHash, randomBytes, randomUUID } from "node:crypto";

import {
  isClaudeOAuthSummarizedThinkingUnredacted,
  shouldSuppressRedactThinking,
} from "./base/redactThinkingBeta.ts";

import {
  CLAUDE_CODE_CLIENT_VERSION,
  CLAUDE_CODE_SDK_PACKAGE_VERSION,
  getClaudeCodeClientVersion,
} from "@/shared/constants/claudeCodeClient";

// ---------- Versions ------------------------------------------------------

export const CLAUDE_CODE_VERSION = CLAUDE_CODE_CLIENT_VERSION;
export function getClaudeCodeVersion(): string {
  return getClaudeCodeClientVersion();
}
/** Bundled @anthropic-ai/sdk version for the pinned CLI release. */
export const CLAUDE_CODE_STAINLESS_VERSION = CLAUDE_CODE_SDK_PACKAGE_VERSION;

// ---------- Stainless OS / Arch / Runtime --------------------------------

export function stainlessOS(): string {
  switch (process.platform) {
    case "win32":
      return "Windows";
    case "darwin":
      return "MacOS";
    case "linux":
      return "Linux";
    case "freebsd":
      return "FreeBSD";
    default:
      return "Unknown";
  }
}

export function stainlessArch(): string {
  switch (process.arch) {
    case "x64":
      return "x64";
    case "arm64":
      return "arm64";
    case "ia32":
      return "x32";
    default:
      return process.arch;
  }
}

export function stainlessRuntimeVersion(): string {
  return process.version;
}

// ---------- Bounded-map helper -------------------------------------------

const IDENTITY_CACHE_LIMIT = 10_000;
const BOOTSTRAP_FETCH_TIMEOUT_MS = 10_000;

/** Insert with FIFO eviction once a Map reaches `max`. JS Maps preserve insertion order. */
function setBounded<K, V>(m: Map<K, V>, key: K, value: V, max: number): void {
  if (!m.has(key) && m.size >= max) {
    const oldest = m.keys().next().value as K | undefined;
    if (oldest !== undefined) m.delete(oldest);
  }
  m.set(key, value);
}

// ---------- Upstream session-id passthrough ------------------------------

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function passthroughUpstreamSessionId(
  clientHeaders: Record<string, string | undefined> | null | undefined
): string | null {
  if (!clientHeaders) return null;
  const raw =
    clientHeaders["x-claude-code-session-id"] ?? clientHeaders["X-Claude-Code-Session-Id"];
  if (typeof raw !== "string") return null;
  const v = raw.trim();
  return UUID_RE.test(v) ? v : null;
}

// ---------- Session ID (per OAuth account, process lifetime) -------------

const sessionCache = new Map<string, string>();

/** Same value MUST be emitted as both X-Claude-Code-Session-Id and metadata.user_id.session_id. */
export function getSessionId(seed: string): string {
  let id = sessionCache.get(seed);
  if (id) return id;
  id = randomUUID();
  setBounded(sessionCache, seed, id, IDENTITY_CACHE_LIMIT);
  return id;
}

// ---------- Device ID (cliUserID) ----------------------------------------

/** Real CLI uses crypto.randomBytes(32).toString("hex"), persisted to ~/.claude.json. */
export function generateCliUserID(): string {
  return randomBytes(32).toString("hex");
}

const lazyCliUserIDCache = new Map<string, string>();

const HEX64_RE = /^[a-f0-9]{64}$/i;

/** True for a value `resolveCliUserID` would accept as a persisted device id. */
export function isValidCliUserID(value: unknown): value is string {
  return typeof value === "string" && HEX64_RE.test(value);
}

/**
 * Resolve the cliUserID for an account, in priority order:
 *   1. providerSpecificData.cliUserID — persisted at OAuth provisioning.
 *   2. providerSpecificData.userID — alt key (matches real CLI's own).
 *   3. lazy-random — fresh randomBytes(32), cached for the process lifetime.
 *
 * Never deterministic from the access token.
 */
export function resolveCliUserID(
  providerSpecificData: Record<string, unknown> | undefined,
  seed: string
): string {
  const cli = providerSpecificData?.cliUserID;
  if (typeof cli === "string" && HEX64_RE.test(cli)) return cli;
  const alt = providerSpecificData?.userID;
  if (typeof alt === "string" && HEX64_RE.test(alt)) return alt;
  let cached = lazyCliUserIDCache.get(seed);
  if (cached) return cached;
  cached = generateCliUserID();
  setBounded(lazyCliUserIDCache, seed, cached, IDENTITY_CACHE_LIMIT);
  return cached;
}

// ---------- Account UUID -------------------------------------------------

const ACCOUNT_FETCH_RETRY_MS = 5 * 60 * 1000;
const accountUuidCache = new Map<string, { uuid: string | null; fetchedAt: number }>();
const inflightFetches = new Set<string>();

export type ClaudeBootstrap = {
  account_uuid: string | null;
  account_email: string | null;
  organization_uuid: string | null;
  organization_name: string | null;
  organization_type: string | null;
  organization_rate_limit_tier: string | null;
  /** The account's own tier inside its org (a Team seat's tier), e.g. `default_claude_max_5x`. */
  user_rate_limit_tier: string | null;
  /**
   * Team seat, e.g. `team_standard` or `team_*_premium`. A member with no seat never
   * sees it here: the bootstrap itself answers 403 oauth_not_allowed_for_organization.
   */
  seat_tier: string | null;
};

/** GET /api/claude_cli/bootstrap with the same headers real CLI uses. */
export async function fetchClaudeBootstrap(accessToken: string): Promise<ClaudeBootstrap | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), BOOTSTRAP_FETCH_TIMEOUT_MS);
  try {
    const res = await fetch("https://api.anthropic.com/api/claude_cli/bootstrap", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
        "User-Agent": `claude-cli/${getClaudeCodeVersion()} (external, cli)`,
        "anthropic-beta": "oauth-2025-04-20",
      },
      signal: ctrl.signal,
    });
    if (!res.ok) return null;
    const data: unknown = await res.json().catch(() => null);
    const acct =
      data && typeof data === "object" ? (data as Record<string, unknown>).oauth_account : null;
    if (!acct || typeof acct !== "object") return null;
    const account = acct as Record<string, unknown>;
    const stringOrNull = (value: unknown) => (typeof value === "string" ? value : null);
    return {
      account_uuid: stringOrNull(account.account_uuid),
      account_email: stringOrNull(account.account_email),
      organization_uuid: stringOrNull(account.organization_uuid),
      organization_name: stringOrNull(account.organization_name),
      organization_type: stringOrNull(account.organization_type),
      organization_rate_limit_tier: stringOrNull(account.organization_rate_limit_tier),
      user_rate_limit_tier: stringOrNull(account.user_rate_limit_tier),
      seat_tier: stringOrNull(account.seat_tier),
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function backgroundFetchAccountUUID(accessToken: string, seed: string): Promise<void> {
  if (inflightFetches.has(seed)) return;
  const cached = accountUuidCache.get(seed);
  if (cached?.uuid) return;
  if (cached && Date.now() - cached.fetchedAt < ACCOUNT_FETCH_RETRY_MS) return;
  inflightFetches.add(seed);
  try {
    const bootstrap = await fetchClaudeBootstrap(accessToken);
    setBounded(
      accountUuidCache,
      seed,
      { uuid: bootstrap?.account_uuid ?? null, fetchedAt: Date.now() },
      IDENTITY_CACHE_LIMIT
    );
  } finally {
    inflightFetches.delete(seed);
  }
}

/** The account UUID stored on the connection (from the bootstrap at login), if any. */
function persistedAccountUUID(
  providerSpecificData: Record<string, unknown> | null | undefined
): string | null {
  const camel = providerSpecificData?.accountUUID;
  if (typeof camel === "string" && camel.length >= 32) return camel;
  const snake = providerSpecificData?.account_uuid;
  if (typeof snake === "string" && snake.length >= 32) return snake;
  return null;
}

/**
 * Seed of the in-memory identity caches (session id, lazy device id, account uuid).
 *
 * The connection id survives a token refresh, but the OAuth management route can also put
 * another account's token on an existing connection, and it keeps the connection's
 * cliUserID (#10143). So the connection seeds the caches only together with the account
 * UUID stored on it: a new account is a new seed and a fresh identity, and a bootstrap
 * still in flight for the old account writes under the old seed. Without a stored account
 * UUID (a setup token, an older connection) the token stays the seed.
 */
export function claudeIdentitySeed(
  credentials:
    | {
        connectionId?: string | null;
        accessToken?: string | null;
        apiKey?: string | null;
        providerSpecificData?: Record<string, unknown> | null;
      }
    | null
    | undefined
): string {
  const accountUUID = persistedAccountUUID(credentials?.providerSpecificData);
  if (credentials?.connectionId && accountUUID) {
    return `connection:${credentials.connectionId}:${accountUUID}`;
  }
  return credentials?.accessToken || credentials?.apiKey || "anon";
}

/** Format-correct UUIDv4 from a 64-hex hash (deterministic fallback shape). */
export function uuidV4FromHash(hex64: string): string {
  return [
    hex64.slice(0, 8),
    hex64.slice(8, 12),
    "4" + hex64.slice(13, 16),
    ((parseInt(hex64.charAt(16), 16) & 0x3) | 0x8).toString(16) + hex64.slice(17, 20),
    hex64.slice(20, 32),
  ].join("-");
}

/**
 * Resolve account_uuid in priority order:
 *   1. providerSpecificData.accountUUID / account_uuid (real, from bootstrap).
 *   2. in-memory cache from a background bootstrap fetch.
 *   3. deterministic UUIDv4 derived from the access token (shape-correct fallback).
 *
 * Triggers a background bootstrap fetch when no real UUID is known yet.
 */
export function resolveAccountUUID(
  providerSpecificData: Record<string, unknown> | undefined,
  seed: string,
  accessToken?: string
): string {
  const persisted = persistedAccountUUID(providerSpecificData);
  if (persisted) return persisted;

  const cached = accountUuidCache.get(seed);
  if (cached?.uuid) return cached.uuid;

  if (accessToken) void backgroundFetchAccountUUID(accessToken, seed);

  // CodeQL: This is intentionally SHA-256 for deterministic UUID generation from
  // a seed string — NOT password hashing. The output is a format-correct UUIDv4
  // used as a fallback account identifier; no secrets are being protected.
  // lgtm[js/insufficient-password-hash]
  return uuidV4FromHash(
    createHash("sha256")
      .update("account:" + seed)
      .digest("hex") // nosemgrep: insufficient-password-hash
  );
}

// ---------- metadata.user_id (the JSON-stringified blob) -----------------

/** Real CLI emits this exact key order: device_id, account_uuid, session_id. */
export function buildUserIdJson(opts: {
  deviceId: string;
  accountUUID: string;
  sessionId: string;
}): string {
  return JSON.stringify({
    device_id: opts.deviceId,
    account_uuid: opts.accountUUID,
    session_id: opts.sessionId,
  });
}

export function parseUpstreamMetadataUserId(
  body: Record<string, unknown> | null | undefined
): { device_id: string; account_uuid: string; session_id: string } | null {
  if (!body) return null;
  const md = body.metadata as Record<string, unknown> | undefined;
  const raw = md?.user_id;
  if (typeof raw !== "string" || raw.length === 0) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object") return null;
  const { device_id, account_uuid, session_id } = parsed as Record<string, unknown>;
  if (
    typeof device_id !== "string" ||
    !HEX64_RE.test(device_id) ||
    typeof account_uuid !== "string" ||
    !UUID_RE.test(account_uuid) ||
    typeof session_id !== "string" ||
    !UUID_RE.test(session_id)
  ) {
    return null;
  }
  return { device_id, account_uuid, session_id };
}

// ---------- anthropic-beta selector --------------------------------------

/**
 * Models that support the heavy-agent beta tier (effort, advanced-tool-use).
 * Only Opus/Sonnet are eligible — Haiku with OAuth authentication rejects
 * heavy agent flags (issue #2454). Matches real Claude Code captures.
 */
const HEAVY_AGENT_BETA_MODEL_PREFIXES = ["claude-opus", "claude-sonnet"];
/**
 * Models that support the context-1m beta tier. Only Opus is eligible;
 * Sonnet trips long-context credit gates under OAuth full-agent traffic.
 * Opus 5 is excluded because its 1M context window is native.
 */
const CONTEXT_1M_BETA_MODEL_PREFIXES = ["claude-opus"];
const CONTEXT_1M_NATIVE_MODEL_PREFIXES = ["claude-opus-5"];
const MID_CONVERSATION_SYSTEM_MODEL_PREFIXES = [
  "claude-opus",
  "claude-fable",
  "claude-sonnet-5-5",
  "claude-sonnet-5-6",
  "claude-haiku-5-5",
];

function matchesModelPrefix(model: unknown, prefixes: string[]): boolean {
  if (typeof model !== "string") return false;
  const normalized = model.toLowerCase();
  return prefixes.some((prefix) => normalized.includes(prefix));
}

function isHeavyAgentModel(model: unknown): boolean {
  return matchesModelPrefix(model, HEAVY_AGENT_BETA_MODEL_PREFIXES);
}

function isContext1mModel(model: unknown): boolean {
  return (
    matchesModelPrefix(model, CONTEXT_1M_BETA_MODEL_PREFIXES) &&
    !matchesModelPrefix(model, CONTEXT_1M_NATIVE_MODEL_PREFIXES)
  );
}

export function shouldUseMidConversationSystem(
  body: Record<string, unknown> | null | undefined,
  model?: string | null
): boolean {
  const payload = body || {};
  const hasSystem =
    !!payload.system &&
    (typeof payload.system === "string" ||
      (Array.isArray(payload.system) && payload.system.length > 0));
  const hasTools = Array.isArray(payload.tools) && payload.tools.length > 0;
  const effectiveModel = model ?? (typeof payload.model === "string" ? payload.model : "");

  return (
    hasSystem &&
    hasTools &&
    matchesModelPrefix(effectiveModel, MID_CONVERSATION_SYSTEM_MODEL_PREFIXES)
  );
}

/**
 * Pick the anthropic-beta flag set that matches the request shape. Real CLI
 * uses three patterns: minimal probe, structured-output, and full agent.
 * Sending the full set on every shape is itself a fingerprint.
 *
 * The heavy-agent flags are gated on the model as well as the shape. In direct
 * Claude Code captures, Sonnet receives effort/advanced-tool-use but not
 * context-1m; sending context-1m to Sonnet trips Anthropic's long-context credit
 * gate for accounts where direct Claude Code works.
 */
export function selectBetaFlags(
  body: Record<string, unknown> | null | undefined,
  model?: string | null,
  // The client's inbound `anthropic-beta` header, when present. Real Claude Code
  // clients negotiate their own beta set; forcing thinking/effort betas they never
  // requested produced malformed opus tool_use streams (#3415). When this is a
  // non-empty string we respect it and do NOT force those betas. For opaque clients
  // (no header — the OAuth identity cloak) the full set is retained unchanged.
  clientBeta?: string | null,
  // A combo step marked `[1m]` asks for the long context on the client's behalf.
  extendedContext = false
): string {
  const b = body || {};
  const clientBetaSet =
    typeof clientBeta === "string" && clientBeta.trim().length > 0
      ? new Set(
          clientBeta
            .split(",")
            .map((f) => f.trim())
            .filter(Boolean)
        )
      : null;
  // When the client negotiated its own anthropic-beta, only emit the thinking / heavy
  // betas it actually asked for. Opaque clients (clientBetaSet === null) keep them all.
  const allowThinking =
    clientBetaSet === null || clientBetaSet.has("interleaved-thinking-2025-05-14");
  // effort-2025-11-24 must NOT imply advanced-tool-use-2025-11-20 (#9505): Claude
  // Code sends effort on every request and never sends ATU, so treating effort as
  // a proxy for ATU force-injects the heavy-agent pair the client never negotiated —
  // the same class of mutation #3415 closed. Opaque clients keep the full set.
  const allowHeavy = clientBetaSet === null || clientBetaSet.has("advanced-tool-use-2025-11-20");
  // context-1m-2025-08-07 trips Anthropic's long-context credit gate on Claude Pro
  // accounts (429 "Usage credits are required for long context requests."). When a
  // real Claude Code client negotiated its own anthropic-beta, only emit context-1m
  // if the client actually requested it. Opaque clients keep the full set.
  const allowContext1m =
    extendedContext || clientBetaSet === null || clientBetaSet.has("context-1m-2025-08-07");
  const hasSystem =
    !!b.system &&
    (typeof b.system === "string" || (Array.isArray(b.system) && b.system.length > 0));
  const tools = b.tools as unknown[] | undefined;
  const hasTools = Array.isArray(tools) && tools.length > 0;
  const outputCfg = b.output_config as Record<string, unknown> | undefined;
  const hasStructuredOutput =
    !!(outputCfg && (outputCfg.format as { type?: string } | undefined)?.type === "json_schema") ||
    !!(b.response_format as { type?: string } | undefined)?.type;
  const isFullAgent = hasTools && hasSystem;
  const effectiveModel = model ?? (typeof b.model === "string" ? b.model : "");
  const isHeavyAgent = isFullAgent && isHeavyAgentModel(effectiveModel);
  const isOpusAgent = shouldUseMidConversationSystem(b, effectiveModel);
  const isContext1m = isFullAgent && isContext1mModel(effectiveModel) && allowContext1m;
  // Message-level output_config (per-message effort directive, #14746): Anthropic
  // rejects it with 400 `messages.N.output_config: Extra inputs are not permitted`
  // unless its gating beta ships on the same request.
  const hasMessageOutputConfig = Array.isArray(b.messages)
    ? (b.messages as unknown[]).some(
        (m) => !!m && typeof m === "object" && "output_config" in (m as Record<string, unknown>)
      )
    : false;
  // Top-level `speed` (Anthropic Fast Mode): Anthropic rejects it with 400 "To use the
  // `speed` parameter with '<model>', send the `anthropic-beta: fast-mode-2026-02-01`
  // header" unless its gating beta ships on the same request.
  const hasSpeed = b.speed !== undefined && b.speed !== null;

  const flags: string[] = [];
  if (isFullAgent) flags.push("claude-code-20250219");
  flags.push("oauth-2025-04-20");
  if (isContext1m) flags.push("context-1m-2025-08-07");
  if (isOpusAgent) flags.push("mid-conversation-system-2026-04-07");
  // Derive the per-message effort beta from the body shape — same rule as
  // mid-conversation-system above — so a directive-carrying body is valid even
  // when the client negotiated no anthropic-beta of its own (#14746). The
  // token is Anthropic's documented beta for the feature ("requires the beta
  // header mid-conversation-output-config-2026-07-01",
  // https://platform.claude.com/docs/en/build-with-claude/effort); a body
  // without the field never gains it (fingerprint: shape-matched sets only).
  if (hasMessageOutputConfig) flags.push("mid-conversation-output-config-2026-07-01");
  // Same rule for the Fast Mode beta: Claude Code sends `speed` on both `/fast on` and
  // `/fast off`, and the field is valid only with its beta. A body without the field
  // never gains it (fingerprint: shape-matched sets only).
  if (hasSpeed) flags.push("fast-mode-2026-02-01");
  // Thinking betas: gated on the client header (#3415). interleaved-thinking forces
  // interleaved-thinking semantics that conflict with a tool_choice-forced turn,
  // producing malformed opus tool_use streams when the client never asked for it.
  if (allowThinking) {
    flags.push("interleaved-thinking-2025-05-14");
    // A client that explicitly asks for summarized (readable) thinking must not
    // have it blanked by a redact beta it never negotiated. This shape-derived set
    // is the Claude Code (OAuth) fingerprint, so the redact beta is only dropped
    // here behind the default-off CLAUDE_OAUTH_SUMMARIZED_THINKING_UNREDACTED flag;
    // non-OAuth requests are cleaned at dispatch (stripRedactThinkingBetaForVisibleThinking).
    if (!(
      isClaudeOAuthSummarizedThinkingUnredacted() && shouldSuppressRedactThinking(b, clientBeta)
    )) {
      flags.push("redact-thinking-2026-02-12");
    }
    flags.push("thinking-token-count-2026-05-13");
  }
  flags.push("context-management-2025-06-27", "prompt-caching-scope-2026-01-05");
  if (hasStructuredOutput || isFullAgent) flags.push("advisor-tool-2026-03-01");
  if (hasStructuredOutput && !isFullAgent) flags.push("structured-outputs-2025-12-15");
  // extended-cache-ttl is sent for all full-agent shapes (incl. Haiku); the
  // heavier afk-mode / advanced-tool-use / effort flags are Opus/Sonnet-only.
  if (isFullAgent) {
    flags.push("extended-cache-ttl-2025-04-11", "cache-diagnosis-2026-04-07");
  }
  if (isHeavyAgent && allowHeavy) {
    flags.push("advanced-tool-use-2025-11-20", "effort-2025-11-24");
  }
  return flags.join(",");
}

// ---------- Tool-name normalisation --------------------------------------

const TOOL_PREFIX = "proxy_";

/** Strip OmniRoute's `proxy_` tool-name prefix; real CLI never sends it. */
export function stripProxyToolPrefix(body: Record<string, unknown>): void {
  const stripName = (n: unknown): string | undefined => {
    if (typeof n !== "string") return undefined;
    return n.startsWith(TOOL_PREFIX) ? n.slice(TOOL_PREFIX.length) : n;
  };

  const tools = body.tools as Array<Record<string, unknown>> | undefined;
  if (Array.isArray(tools)) {
    for (const t of tools) {
      const stripped = stripName(t.name);
      if (stripped !== undefined) t.name = stripped;
    }
  }

  const tc = body.tool_choice as Record<string, unknown> | undefined;
  if (tc && typeof tc.name === "string") {
    const stripped = stripName(tc.name);
    if (stripped !== undefined) tc.name = stripped;
  }

  const messages = body.messages as Array<Record<string, unknown>> | undefined;
  if (Array.isArray(messages)) {
    for (const m of messages) {
      const content = m.content;
      if (!Array.isArray(content)) continue;
      for (const block of content as Array<Record<string, unknown>>) {
        if (block?.type === "tool_use") {
          const stripped = stripName(block.name);
          if (stripped !== undefined) block.name = stripped;
        }
      }
    }
  }
}

/**
 * Drop any previously injected billing header / Claude Code sentinel block from a
 * `system` array, so re-prepending them on a retry stays idempotent instead of stacking
 * (issue #1712 — stacking breaks prompt-cache prefix matching). Mutates `sysBlocks`.
 */
export function stripClaudeSystemPrefixBlocks(
  sysBlocks: Array<Record<string, unknown>>,
  sentinel: string
): void {
  for (let i = sysBlocks.length - 1; i >= 0; i--) {
    const text = sysBlocks[i]?.text;
    if (typeof text !== "string") continue;
    if (text.startsWith("x-anthropic-billing-header:")) {
      sysBlocks.splice(i, 1);
    } else if (text.startsWith(sentinel)) {
      // A client may send the sentinel and its own instructions in one block: keep the rest.
      const rest = text.slice(sentinel.length).trimStart();
      if (rest) sysBlocks[i] = { ...sysBlocks[i], text: rest };
      else sysBlocks.splice(i, 1);
    }
  }
}
