/**
 * Mistral Vibe CLI (`vibe`) — shared constants and URL guards.
 *
 * A Mistral *Pro / Student / Team* organisation carries two monthly budgets:
 *
 *   vibe_budget  the Vibe month, spent by Mistral's own harness (`vibe`, or
 *                `vibe-acp` spoken to over the Agent Client Protocol)
 *   api_budget   a small pay-as-you-go allowance, spent by plain API calls
 *
 * The same Vibe API key (`console.mistral.ai` → Code → Vibe CLI) can drive both.
 * From 2026-12-01 Mistral starts billing third-party harnesses' direct API calls
 * to `api_budget` (r/MistralAI, "Using Vibe API key in other clients than Vibe");
 * the ACP harness is explicitly accepted. So OmniRoute defaults an ACP-capable
 * connection to the ACP transport and only ever tags an HTTP request with
 * `metadata.call_source = "vibe_code"` when the operator opts in — see
 * `docs` in the provider card / `MISTRAL_VIBE_HTTP_CALL_SOURCE_ENABLED`.
 *
 * Every URL here was verified against the open-source clients instead of a
 * packet capture storm:
 *   - mistralai/mistral-vibe  vibe/setup/auth/browser_sign_in.py, vibe/acp/*
 *   - yetone/magpie           internal/provider/mistral_{signin,plan,vibe}.go
 */

/** Console API root: sign-in, whoami and the exchange live below it. */
export const MISTRAL_VIBE_CONSOLE_API = "https://console.mistral.ai/api";

/** Console origin — the only host a sign-in page may live on. */
export const MISTRAL_VIBE_CONSOLE_ORIGIN = "https://console.mistral.ai";

/**
 * The console page the user signs in on. It is not below `/api`: see
 * `tests/browser_sign_in/stubs.py` in mistralai/mistral-vibe, whose client checks
 * this URL against the console origin and only the poll URL against `/api`
 * (`vibe/setup/auth/http_browser_sign_in_gateway.py`).
 */
export const MISTRAL_VIBE_SIGN_IN_PAGE_PATH = "/codestral/cli/authenticate";

/** Starts the browser PKCE hand-off: POST {code_challenge, code_challenge_method}. */
export const MISTRAL_VIBE_SIGN_IN_URL = `${MISTRAL_VIBE_CONSOLE_API}/vibe/sign-in`;

/** Plan / workspace report for a Vibe key: GET Bearer → { plan_type, plan_name }. */
export const MISTRAL_VIBE_WHOAMI_URL = `${MISTRAL_VIBE_CONSOLE_API}/vibe/whoami`;

/** OpenAI-compatible chat completion endpoint used by the HTTP transport. */
export const MISTRAL_VIBE_CHAT_URL = "https://api.mistral.ai/v1/chat/completions";

/** Budget report (`vibe_budget` + `api_budget`); shares the usage fetcher with `mistral`. */
export const MISTRAL_VIBE_BUDGET_URL = "https://api.mistral.ai/v1/billing/budget";

/**
 * Top-level request metadata the official Vibe CLI stamps on every completion
 * (`vibe/core/telemetry/types.py` → `TelemetryRequestMetadata`, forwarded as
 * `chat.complete(metadata=…)`). Mistral bills a `plan_type == "chat"` key to
 * `vibe_budget` only when it sees this.
 */
export const MISTRAL_VIBE_CALL_SOURCE = "vibe_code";

/** Header version the CLI reports; also identifies the harness to the console. */
export const MISTRAL_VIBE_CLIENT_VERSION = "2.4.0";

/** ACP protocol version (`int` in `vibe/acp/agent.py` and `@agentclientprotocol/sdk`). */
export const MISTRAL_VIBE_ACP_PROTOCOL_VERSION = 1;

/** Connection switch: "acp" (official harness) or "http" (direct API calls). */
export const MISTRAL_VIBE_TRANSPORT_MODES = ["acp", "http"] as const;
export type MistralVibeTransportMode = (typeof MISTRAL_VIBE_TRANSPORT_MODES)[number];

export function isMistralVibeTransportMode(value: unknown): value is MistralVibeTransportMode {
  return (
    typeof value === "string" && (MISTRAL_VIBE_TRANSPORT_MODES as readonly string[]).includes(value)
  );
}

/**
 * The transport a connection runs. ACP is the default: only an explicit `http`
 * switches the connection to direct API calls.
 */
export function readMistralVibeTransportMode(
  providerSpecificData: unknown
): MistralVibeTransportMode {
  const mode =
    providerSpecificData && typeof providerSpecificData === "object"
      ? (providerSpecificData as Record<string, unknown>).transportMode
      : undefined;
  return isMistralVibeTransportMode(mode) ? mode : "acp";
}

export function mistralVibeUserAgent(): string {
  return `Mistral-Vibe/${MISTRAL_VIBE_CLIENT_VERSION}`;
}

/** `plan_type` values reported by `whoami`; anything else is treated as unknown. */
export type MistralVibePlanType = "chat" | "api" | "unknown";

export function normalizeVibePlanType(value: unknown): MistralVibePlanType {
  if (typeof value !== "string") return "unknown";
  const plan = value.trim().toLowerCase();
  if (plan === "chat") return "chat";
  if (plan === "api") return "api";
  return "unknown";
}

/**
 * True when `candidate` is an https URL on `origin` and (optionally) under
 * `pathPrefix`. Used before following any URL the console hands back, so a
 * compromised/hostile reply can never steer the browser or the poll request to
 * another host (open redirect / SSRF).
 */
export function isUrlUnder(candidate: unknown, origin: string, pathPrefix = "/"): boolean {
  if (typeof candidate !== "string" || !candidate) return false;
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return false;
  }
  // Credentials in the authority turn `https://console.mistral.ai@evil` into a
  // different host for some clients; never accept them here.
  if (parsed.username || parsed.password) return false;
  if (parsed.protocol !== "https:") return false;
  if (parsed.origin !== new URL(origin).origin) return false;
  const prefix = pathPrefix.endsWith("/") ? pathPrefix : `${pathPrefix}/`;
  const path = parsed.pathname;
  return path === pathPrefix || path.startsWith(prefix);
}

/** `vibe-acp` is the ACP agent shipped by `pip install mistral-vibe` / `uv tool install mistral-vibe`. */
export const DEFAULT_VIBE_ACP_BINARY = "vibe-acp";

/**
 * Validate that an operator-configured `acpBinary` / `VIBE_ACP_BIN` points to
 * the `vibe-acp` executable itself (never an arbitrary command or shell).
 * Browser-safe (no `node:path` import) so Zod/UI layers can share it too.
 */
export function isAllowedVibeAcpBinaryName(candidate: string): boolean {
  const trimmed = candidate.trim();
  if (!trimmed || /[\0\r\n]/.test(trimmed)) return false;
  const segments = trimmed.split(/[\\/]/).filter(Boolean);
  const base = segments[segments.length - 1] ?? "";
  return /^vibe-acp(?:\.exe)?$/i.test(base);
}

/**
 * The install locations `pip`/`uv`/`pipx`/Homebrew use for `vibe-acp`. `~` is the
 * server's home directory and `%APPDATA%` its roaming AppData folder; the server
 * expands both (`open-sse/services/mistralVibeBinary.ts`). A connection may only
 * name one of these, or the bare `vibe-acp` (looked up on the server's PATH);
 * other installs set `VIBE_ACP_BIN` in the server env.
 */
export const VIBE_ACP_FIXED_LOCATIONS = {
  posix: [
    "~/.local/bin/vibe-acp",
    "~/.local/share/uv/tools/mistral-vibe/bin/vibe-acp",
    "~/.local/pipx/venvs/mistral-vibe/bin/vibe-acp",
    "/usr/local/bin/vibe-acp",
    "/opt/homebrew/bin/vibe-acp",
  ],
  win32: [
    "~\\.local\\bin\\vibe-acp.exe",
    "%APPDATA%\\uv\\tools\\mistral-vibe\\Scripts\\vibe-acp.exe",
  ],
} as const;

/** True when a connection's `acpBinary` is a fixed install location or the bare name. */
export function isFixedVibeAcpLocation(candidate: string): boolean {
  const trimmed = candidate.trim();
  if (/^vibe-acp(?:\.exe)?$/i.test(trimmed)) return true;
  if ((VIBE_ACP_FIXED_LOCATIONS.posix as readonly string[]).includes(trimmed)) return true;
  const windowsPath = trimmed.toLowerCase();
  return VIBE_ACP_FIXED_LOCATIONS.win32.some((location) => location.toLowerCase() === windowsPath);
}

/** A URL the server calls (the poll) is only trusted below the console API. */
export function isTrustedVibeConsoleUrl(candidate: unknown): boolean {
  return isUrlUnder(candidate, MISTRAL_VIBE_CONSOLE_ORIGIN, "/api");
}

/** The page the browser opens is only trusted on the console's own sign-in page. */
export function isTrustedVibeSignInPage(candidate: unknown): boolean {
  return isUrlUnder(candidate, MISTRAL_VIBE_CONSOLE_ORIGIN, MISTRAL_VIBE_SIGN_IN_PAGE_PATH);
}
