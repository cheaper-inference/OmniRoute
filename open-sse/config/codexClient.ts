import { z } from "zod";
import type { SafeOutboundFetchOptions } from "@/shared/network/safeOutboundFetch";
import {
  canStartBackgroundRefresh,
  canStartClientVersionLookup,
} from "@/shared/utils/backgroundRefresh";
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
let codexVersionTransportPending = false;
let codexVersionLookupFailed = false;
let codexVersionGeneration = 0;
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
  if (error instanceof SyntaxError) return "invalid registry JSON";
  return "registry transport or body failure";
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
  if (codexVersionTransportPending && !codexVersionRefresh) return "fallback";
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

export function compareDottedTriple(left: string, right: string): number {
  const leftParts = left.split(".").map((part) => Number.parseInt(part, 10));
  const rightParts = right.split(".").map((part) => Number.parseInt(part, 10));
  for (let i = 0; i < 3; i += 1) {
    if (leftParts[i] !== rightParts[i]) return leftParts[i] - rightParts[i];
  }
  return 0;
}

function pickCodexVersionAtLeastPin(...candidates: Array<string | null | undefined>): string {
  return candidates.reduce<string>(
    (newest, candidate) =>
      candidate && compareDottedTriple(candidate, newest) > 0 ? candidate : newest,
    DEFAULT_CODEX_CLIENT_VERSION
  );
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
 * malformed tag, or an older release keeps the last known version (or pin). Cached for six hours.
 */
export function resolveCodexClientVersion(fetchImpl: FetchLike = fetch): Promise<string> {
  const now = Date.now();
  if (versionCache && now - versionCache.fetchedAt < CODEX_VERSION_CACHE_TTL_MS) {
    return Promise.resolve(pickCodexVersionAtLeastPin(versionCache.version));
  }
  if (versionInFlight) return versionInFlight;

  versionInFlight = (async () => {
    const fetched = await fetchCodexReleaseTag(fetchImpl);
    const version = pickCodexVersionAtLeastPin(fetched, versionCache?.version);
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
  return currentCodexClientVersion(true);
}

/** Read the version used by the HTTP connector without starting a registry lookup. */
export function peekCodexClientVersion(): string {
  return currentCodexClientVersion(false);
}

function currentCodexClientVersion(allowRefresh: boolean): string {
  const override =
    getCliVersionOverride("codex") ||
    getSafeEnvValue(CODEX_VERSION_OVERRIDE_ENV, SAFE_HEADER_TOKEN_PATTERN);
  if (override) return override;
  const now = Date.now();
  // Refresh expired caches too: long-lived inference traffic may never invoke
  // model discovery again. Return the last known version while refreshing.
  if (
    allowRefresh &&
    canStartBackgroundRefresh() &&
    !process.env.NODE_TEST_CONTEXT &&
    (!versionCache || now - versionCache.fetchedAt >= CODEX_VERSION_CACHE_TTL_MS) &&
    !versionInFlight &&
    !codexVersionRefresh &&
    now - versionLookupFailedAt >= CODEX_VERSION_RETRY_AFTER_FAILURE_MS &&
    canStartClientVersionLookup("codex-cli")
  ) {
    void resolveCodexClientVersion();
  }
  return pickCodexVersionAtLeastPin(cachedCodexVersion, versionCache?.version);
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

async function fetchCodexRegistryVersion(
  fetchImpl: CodexClientVersionFetch,
  signal: AbortSignal,
  generation: number
): Promise<number> {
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
  signal.throwIfAborted();
  if (generation !== codexVersionGeneration) return CODEX_VERSION_RETRY_MS;
  if (!response.ok) {
    void response.body?.cancel().catch(() => {});
    reportCodexVersionFallback(`registry responded with HTTP ${response.status}`);
    return CODEX_VERSION_RETRY_MS;
  }
  const parsed = codexVersionMetadataSchema.safeParse(
    await readCodexVersionMetadata(response, signal)
  );
  signal.throwIfAborted();
  if (generation !== codexVersionGeneration) return CODEX_VERSION_RETRY_MS;
  if (!parsed.success) {
    reportCodexVersionFallback("registry metadata did not match the expected shape");
    return CODEX_VERSION_RETRY_MS;
  }
  const current = cachedCodexVersion || DEFAULT_CODEX_CLIENT_VERSION;
  if (compareDottedTriple(parsed.data.version, current) >= 0) {
    cachedCodexVersion = parsed.data.version;
    codexVersionSource = "registry";
  } else if (!cachedCodexVersion) codexVersionSource = "pinned";
  return CODEX_VERSION_CACHE_TTL_MS;
}

/**
 * Refresh the registry version, sharing one bounded request. Model discovery and
 * prepareCodexInferenceVersion() wait for it. Every other reader uses the cached
 * versions synchronously through getCodexClientVersion(), which also starts a
 * background refresh of the release version once that cache is missing or expired.
 */
export function refreshCodexClientVersion(fetchImpl: CodexClientVersionFetch): Promise<string> {
  const override =
    getCliVersionOverride("codex") ||
    getSafeEnvValue(CODEX_VERSION_OVERRIDE_ENV, SAFE_HEADER_TOKEN_PATTERN);
  if (override || Date.now() < codexVersionRefreshAt) {
    return Promise.resolve(getCodexClientVersion());
  }
  if (codexVersionRefresh) return codexVersionRefresh;
  // Quarantine an uncooperative transport rather than launching another one.
  if (codexVersionTransportPending) return Promise.resolve(getCodexClientVersion());
  codexVersionTransportPending = true;
  const generation = ++codexVersionGeneration;
  const controller = new AbortController();
  codexVersionRefresh = (async () => {
    let refreshAfter = CODEX_VERSION_RETRY_MS;
    let deadline: ReturnType<typeof setTimeout> | undefined;
    try {
      const work = fetchCodexRegistryVersion(fetchImpl, controller.signal, generation);
      void work.then(
        () => {
          if (generation === codexVersionGeneration) codexVersionTransportPending = false;
        },
        () => {
          if (generation === codexVersionGeneration) codexVersionTransportPending = false;
        }
      );
      refreshAfter = await Promise.race([
        work,
        new Promise<never>((_, reject) => {
          deadline = setTimeout(() => {
            controller.abort();
            reject(new Error("Codex registry deadline exceeded"));
          }, 5_000);
        }),
      ]);
    } catch (error) {
      if (generation === codexVersionGeneration)
        reportCodexVersionFallback(`registry request failed: ${describeError(error)}`);
    } finally {
      if (deadline) clearTimeout(deadline);
    }
    if (generation === codexVersionGeneration) {
      codexVersionRefreshAt = Date.now() + refreshAfter;
      codexVersionLookupFailed = refreshAfter < CODEX_VERSION_CACHE_TTL_MS;
    }
    return getCodexClientVersion();
  })();
  const current = codexVersionRefresh;
  void current.finally(() => {
    if (codexVersionRefresh === current) codexVersionRefresh = null;
  });
  return current;
}

// Prepare only inference that would otherwise use the discovered/default identity.
// The registry lookup is shared; cancellation of one request must not cancel peers.
// The caller passes the fetch: the dashboard bundles this file too, so it must not import
// server-only network code, not even through import().
export async function prepareCodexInferenceVersion(
  fetchImpl: CodexClientVersionFetch,
  clientHeaders?: Record<string, string> | null,
  signal?: AbortSignal | null
): Promise<void> {
  signal?.throwIfAborted();
  if (
    getCliVersionOverride("codex") ||
    getCodexClientVersionFromHeaders(clientHeaders) ||
    getSafeEnvValue(CODEX_VERSION_OVERRIDE_ENV, SAFE_HEADER_TOKEN_PATTERN)
  )
    return;
  // This lookup is automatic too, so it keeps the limits of the background one: server only,
  // never under a test runner, and in the Store edition only with an active Codex connection.
  if (
    Date.now() < codexVersionRefreshAt ||
    !canStartBackgroundRefresh() ||
    process.env.NODE_TEST_CONTEXT ||
    !canStartClientVersionLookup("codex-cli")
  )
    return;

  const refresh = refreshCodexClientVersion(fetchImpl);
  // Where the registry is unreachable, only the first request pays the wait: once a lookup has
  // failed, the next ones run in the background until one answers.
  if (codexVersionLookupFailed) return;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let onAbort: (() => void) | undefined;
  try {
    await Promise.race([
      refresh,
      new Promise<void>((resolve, reject) => {
        timer = setTimeout(resolve, 5_000);
        onAbort = () => reject(signal?.reason);
        if (signal?.aborted) onAbort();
        else signal?.addEventListener("abort", onAbort, { once: true });
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
    if (onAbort) signal?.removeEventListener("abort", onAbort);
  }
  signal?.throwIfAborted();
}

export function resetCodexClientVersionCacheForTests(): void {
  codexVersionGeneration++;
  codexVersionTransportPending = false;
  codexVersionLookupFailed = false;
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
  const discovered = pickCodexVersionAtLeastPin(cachedCodexVersion, versionCache?.version);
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
 */
export function resolveCodexAdvertisedVersion(
  clientHeaders?: Record<string, string> | null
): string {
  return (
    getCliVersionOverride("codex") ||
    getCodexClientVersionFromHeaders(clientHeaders) ||
    getCodexClientVersion()
  );
}

/**
 * The x.y.z part of a Codex version, for comparing it with a model's minimum version. The Codex
 * desktop app ships prerelease builds such as 0.180.0-alpha.5.1. Returns null when the value is
 * not a version. The caller's full version still goes upstream.
 */
export function getCodexVersionTriple(version: string): string | null {
  const pattern = /^(\d{1,9}\.\d{1,9}\.\d{1,9})(?:-[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*)?$/;
  return pattern.exec(version)?.[1] ?? null;
}

const CODEX_STRICT_TRIPLE_PATTERN = /^\d+\.\d+\.\d+$/;

/**
 * True when a model refusal to this request must not teach the exact-model lock because of the
 * client version it advertised upstream (see resolveCodexAdvertisedVersion): the caller sent its
 * own version, and that version is not a plain x.y.z at least as new as the one OmniRoute sends
 * by itself. The ChatGPT backend can refuse a model to an older or unrecognized client while it
 * serves the model to current ones. With no caller version, OmniRoute's own version went
 * upstream; a dashboard override replaces the caller's version. Both keep the lock.
 */
export function isCodexCallerVersionUntrustedForLock(
  clientHeaders?: Record<string, string> | null
): boolean {
  if (getCliVersionOverride("codex")) return false;
  const callerVersion = getCodexClientVersionFromHeaders(clientHeaders);
  if (!callerVersion) return false;
  const ownVersion = getCodexClientVersion();
  if (
    !CODEX_STRICT_TRIPLE_PATTERN.test(callerVersion) ||
    !CODEX_STRICT_TRIPLE_PATTERN.test(ownVersion)
  ) {
    return true;
  }
  return compareDottedTriple(callerVersion, ownVersion) < 0;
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
