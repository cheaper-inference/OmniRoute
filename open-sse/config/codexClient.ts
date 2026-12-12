import { z } from "zod";
import type { SafeOutboundFetchOptions } from "@/shared/network/safeOutboundFetch";
import { canStartBackgroundRefresh } from "@/shared/utils/backgroundRefresh";
import {
  CODEX_CLI_RS_ORIGINATOR,
  DEFAULT_CODEX_CLIENT_VERSION,
  getCodexCliRsHeaders as buildCodexCliRsHeaders,
} from "@/shared/constants/codexClient";
import { getCliVersionOverride, type CliVersionSource } from "./cliVersions.ts";

export {
  DEFAULT_CODEX_CLIENT_VERSION,
  CODEX_CLI_RS_ORIGINATOR,
} from "@/shared/constants/codexClient";
const CODEX_VERSION_METADATA_URL = "https://registry.npmjs.org/@openai%2Fcodex/latest";
const CODEX_VERSION_RETRY_MS = 5 * 60 * 1000;
const CODEX_VERSION_METADATA_MAX_BYTES = 64 * 1024;
const codexVersionMetadataSchema = z.object({
  name: z.literal("@openai/codex"),
  version: z
    .string()
    .trim()
    .regex(/^(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/),
});

export type CodexClientVersionFetch = (
  input: string,
  init: SafeOutboundFetchOptions & { method: "GET"; headers: Record<string, string> }
) => Promise<Response>;

type CodexClientVersionSource = "override" | "registry" | "pinned" | "fallback";

let cachedCodexVersion: string | null = null;
let codexVersionRefreshAt = 0;
let codexVersionRefresh: Promise<string> | null = null;
let codexVersionSource: CodexClientVersionSource = "fallback";
const DEFAULT_CODEX_USER_AGENT_PLATFORM = "Windows 10.0.26200";
const DEFAULT_CODEX_USER_AGENT_ARCH = "x64";
const CODEX_VERSION_OVERRIDE_ENV = "CODEX_CLIENT_VERSION";
const CODEX_USER_AGENT_OVERRIDE_ENV = "CODEX_USER_AGENT";
const CODEX_RELEASE_URL = "https://api.github.com/repos/openai/codex/releases/latest";
export const CODEX_VERSION_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
export const CODEX_VERSION_FETCH_TIMEOUT_MS = 20_000;
const SAFE_HEADER_TOKEN_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/;
const SAFE_HEADER_VALUE_PATTERN = /^[\x20-\x7E]{1,200}$/;
const SAFE_CODEX_SESSION_ID_PATTERN = /^[A-Za-z0-9._:-]{1,200}$/;
const CODEX_DOTTED_TRIPLE_PATTERN = /^(\d+)\.(\d+)\.(\d+)$/;

type CodexVersionCache = {
  fetchedAt: number;
  version: string;
};

type FetchLike = typeof fetch;

let versionCache: CodexVersionCache | null = null;
let versionInFlight: Promise<string> | null = null;
// A failed lookup caches nothing, so without this every hot-path call would retry it —
// against an anonymous GitHub API budget of 60 requests/hour per IP.
let versionLookupFailedAt = 0;
export const CODEX_VERSION_RETRY_AFTER_FAILURE_MS = 15 * 60 * 1000;

function describeError(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
}

/**
 * A silent fallback to the pinned version is indistinguishable from a healthy
 * install: the live catalog just comes back short and #16714 has no trace to
 * follow. Warn once per failed refresh so the operator can see why discovery
 * stopped seeing new models.
 */
function reportCodexVersionFallback(reason: string): void {
  codexVersionSource = "fallback";
  console.warn(
    `[codex] client version refresh failed (${reason}); discovery stays on ` +
      `${getCodexClientVersion()} and may omit models the backend gates behind a newer client`
  );
}

/**
 * Which version the next upstream call will advertise. `fallback` means the
 * last refresh failed and the catalog may be short (#16714); `registry` means
 * the npm metadata was applied; `pinned` means the registry answered but is not
 * newer than the built-in floor (healthy, nothing to fix); `override` means
 * the dashboard override or CODEX_CLIENT_VERSION won (no refresh runs then).
 * For the operator-facing layer name (settings/env/discovered/default) see
 * getCodexAdvertisedVersionSource().
 */
export function getCodexClientVersionSource(): CodexClientVersionSource {
  if (getCliVersionOverride("codex")) return "override";
  if (getSafeEnvValue(CODEX_VERSION_OVERRIDE_ENV, SAFE_HEADER_TOKEN_PATTERN)) return "override";
  return codexVersionSource;
}

function getSafeEnvValue(name: string, pattern: RegExp): string | null {
  const raw = process.env[name];
  if (typeof raw !== "string") return null;
  const normalized = raw.trim();
  if (!normalized || !pattern.test(normalized)) {
    return null;
  }
  return normalized;
}

function parseCodexReleaseTag(tagName: unknown): string | null {
  if (typeof tagName !== "string") return null;
  const stripped = tagName.trim().replace(/^rust-v/, "");
  const match = CODEX_DOTTED_TRIPLE_PATTERN.exec(stripped);
  return match ? match[0] : null;
}

function compareDottedTriple(left: string, right: string): number {
  const leftParts = left.split(".").map((part) => Number.parseInt(part, 10));
  const rightParts = right.split(".").map((part) => Number.parseInt(part, 10));
  for (let i = 0; i < 3; i += 1) {
    if (leftParts[i] !== rightParts[i]) return leftParts[i] - rightParts[i];
  }
  return 0;
}

function pickCodexVersionAtLeastPin(candidate: string | null): string {
  if (candidate && compareDottedTriple(candidate, DEFAULT_CODEX_CLIENT_VERSION) > 0) {
    return candidate;
  }
  return DEFAULT_CODEX_CLIENT_VERSION;
}

async function fetchCodexReleaseTag(fetchImpl: FetchLike): Promise<string | null> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), CODEX_VERSION_FETCH_TIMEOUT_MS);
  try {
    const response = await fetchImpl(CODEX_RELEASE_URL, {
      headers: {
        Accept: "application/json",
        "User-Agent": "OmniRoute-CodexVersion/1.0",
      },
      signal: controller.signal,
    });
    if (!response.ok) return null;
    const payload = (await response.json()) as { tag_name?: unknown };
    return parseCodexReleaseTag(payload?.tag_name);
  } catch {
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Refresh the advertised Codex CLI version from the latest GitHub release.
 * A fetched dotted triple newer than the pin replaces it; any failure, a
 * malformed tag, or an older release keeps the pin. Cached for six hours.
 */
export function resolveCodexClientVersion(fetchImpl: FetchLike = fetch): Promise<string> {
  const now = Date.now();
  if (versionCache && now - versionCache.fetchedAt < CODEX_VERSION_CACHE_TTL_MS) {
    return Promise.resolve(pickCodexVersionAtLeastPin(versionCache.version));
  }
  if (versionInFlight) return versionInFlight;

  versionInFlight = (async () => {
    const fetched = await fetchCodexReleaseTag(fetchImpl);
    const version = pickCodexVersionAtLeastPin(fetched ?? versionCache?.version ?? null);
    if (fetched) {
      versionCache = { fetchedAt: Date.now(), version };
      versionLookupFailedAt = 0;
    } else {
      versionLookupFailedAt = Date.now();
    }
    return version;
  })();

  return versionInFlight.finally(() => {
    versionInFlight = null;
  });
}

export function getCachedCodexClientVersion(): string {
  return pickCodexVersionAtLeastPin(versionCache?.version ?? null);
}

export function seedCodexClientVersionCache(version: string, fetchedAt = Date.now()): void {
  if (!CODEX_DOTTED_TRIPLE_PATTERN.test(version)) {
    throw new TypeError(`Invalid Codex client version: ${version}`);
  }
  versionCache = { fetchedAt, version };
}

export function clearCodexClientVersionCache(): void {
  versionCache = null;
  versionInFlight = null;
  versionLookupFailedAt = 0;
}

export function getCodexClientVersion(): string {
  const override =
    getCliVersionOverride("codex") ||
    getSafeEnvValue(CODEX_VERSION_OVERRIDE_ENV, SAFE_HEADER_TOKEN_PATTERN);
  if (override) return override;
  // Discovery may cache a registry version, but never below the release pin.
  if (
    cachedCodexVersion &&
    compareDottedTriple(cachedCodexVersion, DEFAULT_CODEX_CLIENT_VERSION) >= 0
  ) {
    return cachedCodexVersion;
  }
  if (
    canStartBackgroundRefresh() &&
    !process.env.NODE_TEST_CONTEXT &&
    !versionCache &&
    !versionInFlight &&
    Date.now() - versionLookupFailedAt >= CODEX_VERSION_RETRY_AFTER_FAILURE_MS
  ) {
    void resolveCodexClientVersion();
  }
  return getCachedCodexClientVersion();
}

/** Bound registry body reads as well as the connection; a stalled body must not block discovery. */
async function readCodexVersionMetadata(response: Response, signal: AbortSignal): Promise<unknown> {
  if (!response.body) throw new Error("Empty Codex version metadata");
  const reader = response.body.getReader();
  const cancel = () => {
    void reader.cancel().catch(() => {});
  };
  signal.addEventListener("abort", cancel, { once: true });
  const decoder = new TextDecoder();
  let text = "";
  let bytes = 0;
  try {
    signal.throwIfAborted();
    while (true) {
      const { done, value } = await reader.read();
      signal.throwIfAborted();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > CODEX_VERSION_METADATA_MAX_BYTES) {
        cancel();
        throw new Error("Codex version metadata is too large");
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    signal.removeEventListener("abort", cancel);
    reader.releaseLock();
  }
}

/** Refresh only during model discovery. Inference reads the validated cache synchronously. */
export function refreshCodexClientVersion(fetchImpl: CodexClientVersionFetch): Promise<string> {
  const override =
    getCliVersionOverride("codex") ||
    getSafeEnvValue(CODEX_VERSION_OVERRIDE_ENV, SAFE_HEADER_TOKEN_PATTERN);
  if (override || Date.now() < codexVersionRefreshAt) {
    return Promise.resolve(getCodexClientVersion());
  }
  if (codexVersionRefresh) return codexVersionRefresh;
  codexVersionRefresh = (async () => {
    let refreshAfter = CODEX_VERSION_RETRY_MS;
    try {
      const signal = AbortSignal.timeout(5_000);
      const response = await fetchImpl(CODEX_VERSION_METADATA_URL, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal,
        redirect: "error",
        allowRedirect: false,
        guard: "public-only",
        pinDns: true,
        retry: false,
      });
      if (response.ok) {
        const parsed = codexVersionMetadataSchema.safeParse(
          await readCodexVersionMetadata(response, signal)
        );
        if (parsed.success) {
          const current = (cachedCodexVersion || DEFAULT_CODEX_CLIENT_VERSION)
            .split(".")
            .map(Number);
          const difference =
            parsed.data.version
              .split(".")
              .map((part, index) => Number(part) - current[index])
              .find((part) => part !== 0) ?? 0;
          if (difference >= 0) {
            cachedCodexVersion = parsed.data.version;
            codexVersionSource = "registry";
            refreshAfter = CODEX_VERSION_CACHE_TTL_MS;
          } else {
            // The pin is a floor, so a registry that lags behind it is healthy:
            // nothing failed, there is nothing to warn about and no reason to
            // retry sooner than a successful refresh would.
            if (!cachedCodexVersion) codexVersionSource = "pinned";
            refreshAfter = CODEX_VERSION_CACHE_TTL_MS;
          }
        } else {
          reportCodexVersionFallback("registry metadata did not match the expected shape");
        }
      } else {
        await response.body?.cancel();
        reportCodexVersionFallback(`registry responded with HTTP ${response.status}`);
      }
    } catch (error) {
      reportCodexVersionFallback(`registry request failed: ${describeError(error)}`);
    }
    codexVersionRefreshAt = Date.now() + refreshAfter;
    return getCodexClientVersion();
  })();
  const current = codexVersionRefresh;
  void current.finally(() => {
    if (codexVersionRefresh === current) codexVersionRefresh = null;
  });
  return current;
}

export function resetCodexClientVersionCacheForTests(): void {
  cachedCodexVersion = null;
  codexVersionRefreshAt = 0;
  codexVersionRefresh = null;
  codexVersionSource = "fallback";
}

/**
 * Which layer produced `getCodexClientVersion()` right now. Resolution is
 * dashboard override -> `CODEX_CLIENT_VERSION` env -> a discovered registry /
 * release version newer than the pin ("discovered") -> the captured default.
 * Side-effect free: unlike getCodexClientVersion() it never starts a refresh.
 * Note this is the NON-caller-aware chain; see resolveCodexAdvertisedVersion for
 * the inference path, which additionally forwards the caller's own version.
 */
export function getCodexAdvertisedVersionSource(): CliVersionSource {
  if (getCliVersionOverride("codex")) return "settings";
  if (getSafeEnvValue(CODEX_VERSION_OVERRIDE_ENV, SAFE_HEADER_TOKEN_PATTERN)) return "env";
  const discovered =
    cachedCodexVersion && compareDottedTriple(cachedCodexVersion, DEFAULT_CODEX_CLIENT_VERSION) >= 0
      ? cachedCodexVersion
      : getCachedCodexClientVersion();
  return discovered !== DEFAULT_CODEX_CLIENT_VERSION ? "discovered" : "default";
}

/**
 * Extract the Codex client version the CALLER actually reported, so OmniRoute
 * forwards it upstream instead of substituting a pinned default. The official
 * CLI sends it in User-Agent, e.g.
 *   codex_cli_rs/0.154.0 (Mac OS 26.6.2; arm64) ...
 *   codex_exec/0.154.0 (Mac OS 26.6.2; arm64) xterm-256color (codex_exec; 0.154.0)
 * Some clients also send a `version` header.
 *
 * Why this matters: the ChatGPT backend gates newer models on the client
 * version ("The 'gpt-6-astra' model requires a newer version of Codex").
 * A pinned default silently rots every time the user upgrades their CLI.
 *
 * Returns null when the caller sent nothing usable, so callers can fall back
 * to getCodexClientVersion().
 */
const CODEX_CLIENT_VERSION_IN_UA_PATTERN = /(?:codex[-_][A-Za-z0-9_]*|codex-cli)\/(\d+\.\d+\.\d+)/i;

export function getCodexClientVersionFromHeaders(
  clientHeaders?: Record<string, string> | null
): string | null {
  if (!clientHeaders) return null;

  const pick = (name: string): string | null => {
    const direct = clientHeaders[name];
    if (typeof direct === "string" && direct.trim()) return direct.trim();
    const lower = name.toLowerCase();
    for (const [k, v] of Object.entries(clientHeaders)) {
      if (k.toLowerCase() === lower && typeof v === "string" && v.trim()) {
        return v.trim();
      }
    }
    return null;
  };

  const fromVersionHeader = pick("version");
  if (fromVersionHeader && SAFE_HEADER_TOKEN_PATTERN.test(fromVersionHeader)) {
    return fromVersionHeader;
  }

  const userAgent = pick("user-agent");
  if (!userAgent) return null;

  const match = CODEX_CLIENT_VERSION_IN_UA_PATTERN.exec(userAgent);
  if (!match) return null;

  const version = match[1];
  return SAFE_HEADER_TOKEN_PATTERN.test(version) ? version : null;
}

/**
 * `minimal_client_version` per Codex model, from openai/codex
 * codex-rs/models-manager/models.json. The backend answers a request whose
 * `Version` header is below the requested model's floor with
 * `400 model_not_in_accessible_catalog` — the same body it returns when the
 * account cannot use the model — so announcing too low reads as an entitlement
 * problem (#22287).
 *
 * Entries below the current pin are inert (the floor never lowers a version), so
 * this list only needs the models the shipped pin does not already clear; it is
 * a lower bound, never a replacement for keeping the pin current.
 */
export const CODEX_MODEL_MIN_CLIENT_VERSIONS: Readonly<Record<string, string>> = {
  "gpt-6.2-sol": "0.166.0",
  "gpt-6.2-astra": "0.166.0",
};

/** The floor a Codex model declares, or null when nothing is known about it. */
export function getCodexModelMinClientVersion(model?: string | null): string | null {
  if (typeof model !== "string") return null;
  return CODEX_MODEL_MIN_CLIENT_VERSIONS[model.trim().toLowerCase()] ?? null;
}

/** Raise a version OmniRoute chose for itself to the model floor, never lower it. */
function raiseToModelFloor(version: string, model?: string | null): string {
  const floor = getCodexModelMinClientVersion(model);
  if (!floor || !CODEX_DOTTED_TRIPLE_PATTERN.test(version)) return version;
  return compareDottedTriple(version, floor) < 0 ? floor : version;
}

/**
 * The version to advertise on the chatgpt.com/backend-api inference face.
 *
 * Precedence, highest first:
 *   1. the dashboard override (`settings.cliVersionOverrides.codex`), which is an
 *      explicit operator choice and therefore outranks the caller;
 *   2. the version the CALLER reported (see getCodexClientVersionFromHeaders);
 *   3. `CODEX_CLIENT_VERSION` env;
 *   4. a discovered registry/release version newer than the pin;
 *   5. the captured default.
 *
 * Layer 2 exists because the ChatGPT backend gates newer models on the client
 * version, so forwarding what the caller actually runs keeps a stale pin from
 * locking operators out of a model their own CLI supports. Step 1 was added
 * later so an operator can force one advertised version regardless of what the
 * caller sends.
 *
 * Layers 1 and 3-5 are versions OmniRoute picks on its own, so each is floored
 * by the requested model's `minimal_client_version`: advertising a lower one is
 * a guaranteed 400. A caller-supplied version is evidence of the client actually
 * running and is forwarded verbatim.
 */
export function resolveCodexAdvertisedVersion(
  clientHeaders?: Record<string, string> | null,
  model?: string | null
): string {
  const settingsVersion = getCliVersionOverride("codex");
  if (settingsVersion) return raiseToModelFloor(settingsVersion, model);
  const callerVersion = getCodexClientVersionFromHeaders(clientHeaders);
  if (callerVersion) return callerVersion;
  return raiseToModelFloor(getCodexClientVersion(), model);
}

export function getCodexUserAgent(versionOverride?: string | null): string {
  const override = getSafeEnvValue(CODEX_USER_AGENT_OVERRIDE_ENV, SAFE_HEADER_VALUE_PATTERN);
  if (override) {
    return override;
  }

  const version =
    versionOverride && SAFE_HEADER_TOKEN_PATTERN.test(versionOverride)
      ? versionOverride
      : getCodexClientVersion();

  return `codex-cli/${version} (${DEFAULT_CODEX_USER_AGENT_PLATFORM}; ${DEFAULT_CODEX_USER_AGENT_ARCH})`;
}

export function getCodexDefaultHeaders(): Record<string, string> {
  return {
    Version: getCodexClientVersion(),
    "Openai-Beta": "responses_websockets=2026-02-06",
    "User-Agent": getCodexUserAgent(),
  };
}

export function getCodexCliRsHeaders(): Record<string, string> {
  return buildCodexCliRsHeaders(getCodexClientVersion());
}

/**
 * Identity for the credential face (auth.openai.com: token exchange / refresh).
 * The real Codex client sends only `originator` + `User-Agent` on that face
 * (codex-rs login/default_client.rs default_headers()); the `Version` header
 * gate exists only on the chatgpt.com/backend-api inference face, so it is
 * deliberately omitted here. Mirrors sub2api v0.1.178
 * ApplyCodexCanonicalAuthIdentity.
 */
export function getCodexAuthIdentityHeaders(): Record<string, string> {
  return {
    "User-Agent": getCodexUserAgent(),
    originator: CODEX_CLI_RS_ORIGINATOR,
  };
}

/**
 * Canonical Codex CLI identity for server-initiated calls against the
 * chatgpt.com/backend-api face that are not tied to one end-client request
 * (usage / quota / models manifest / reset-credits). Same UA/version chain as
 * inference so these calls do not show up upstream as anonymous half-identities.
 */
export function getCodexBackendIdentityHeaders(): Record<string, string> {
  return {
    "User-Agent": getCodexUserAgent(),
    originator: CODEX_CLI_RS_ORIGINATOR,
    Version: getCodexClientVersion(),
  };
}

export function normalizeCodexSessionId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return SAFE_CODEX_SESSION_ID_PATTERN.test(normalized) ? normalized : null;
}
