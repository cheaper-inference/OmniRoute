/**
 * Wire-version data captured from the signed Claude Code binary.
 *
 * Keep this module free of server-only dependencies so server executors,
 * compatibility bridges, and client-facing identity presets can share one
 * source of truth.
 *
 * `CLAUDE_CODE_CLIENT_VERSION` is the captured pin. Runtime callers that
 * advertise the version on the wire must go through getClaudeCodeClientVersion()
 * so operators can bump past Anthropic's model gate without a rebuild (#12417).
 * The getter also reads a 6h cache of `@anthropic-ai/claude-code` on npm and
 * uses that version when it is newer than the pin. The dashboard override
 * (`cliVersions.ts`) wins over everything, then the env override. The lookup is fire-and-forget; a cold or failed fetch stays on the pin.
 */
import {
  getCliVersionOverride,
  type CliVersionSource,
} from "@omniroute/open-sse/config/cliVersions.ts";
import {
  BACKGROUND_REFRESH_RETRY_AFTER_FAILURE_MS,
  canStartBackgroundRefresh,
  canStartClientVersionLookup,
} from "../utils/backgroundRefresh";

export const CLAUDE_CODE_CLIENT_VERSION = "2.1.280";
export const CLAUDE_CODE_CLIENT_BUILD_REVISION = "1e2";
export const CLAUDE_CODE_CLIENT_BILLING_VERSION = `${CLAUDE_CODE_CLIENT_VERSION}.${CLAUDE_CODE_CLIENT_BUILD_REVISION}`;
export const CLAUDE_CODE_SDK_PACKAGE_VERSION = "0.112.1";
export const CLAUDE_CODE_RUNTIME_VERSION = "v26.3.0";

export type ClaudeCodeEntrypoint = "cli" | "sdk-cli";

const CLAUDE_VERSION_OVERRIDE_ENV = "CLAUDE_CODE_CLIENT_VERSION";
const CLAUDE_BUILD_REVISION_OVERRIDE_ENV = "CLAUDE_CODE_CLIENT_BUILD_REVISION";
const SAFE_HEADER_TOKEN_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/;
const DOTTED_TRIPLE_PATTERN = /^\d+\.\d+\.\d+$/;

const NPM_CLAUDE_CODE_LATEST_URL = "https://registry.npmjs.org/@anthropic-ai/claude-code/latest";
export const CLAUDE_CODE_VERSION_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
export const CLAUDE_CODE_VERSION_FETCH_TIMEOUT_MS = 20_000;

type FetchLike = typeof fetch;

let cachedVersion: string | null = null;
let cachedAt = 0;
let inFlight: Promise<string> | null = null;
// Earliest time the getter may start another background lookup: one TTL after any answer
// (the cache below only keeps versions newer than the pin), the retry window after a failure.
let nextBackgroundRefreshAt = 0;

function getSafeEnvValue(name: string, pattern: RegExp): string | null {
  const raw = typeof process === "undefined" ? undefined : process.env?.[name];
  if (typeof raw !== "string") return null;
  const normalized = raw.trim();
  if (!normalized || !pattern.test(normalized)) {
    return null;
  }
  return normalized;
}

function parseDottedTriple(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return DOTTED_TRIPLE_PATTERN.test(trimmed) ? trimmed : null;
}

function compareDottedTriple(a: string, b: string): number {
  const aParts = a.split(".").map((part) => Number.parseInt(part, 10) || 0);
  const bParts = b.split(".").map((part) => Number.parseInt(part, 10) || 0);
  for (let i = 0; i < 3; i += 1) {
    if (aParts[i] !== bParts[i]) return aParts[i] - bParts[i];
  }
  return 0;
}

function pickAtLeastPin(version: string | null): string {
  if (!version || compareDottedTriple(version, CLAUDE_CODE_CLIENT_VERSION) <= 0) {
    return CLAUDE_CODE_CLIENT_VERSION;
  }
  return version;
}

function isCacheFresh(): boolean {
  if (!cachedVersion) return false;
  return Date.now() - cachedAt < CLAUDE_CODE_VERSION_CACHE_TTL_MS;
}

function readCachedVersion(): string | null {
  return cachedVersion;
}

function shouldAutoRefreshClaudeCodeVersion(): boolean {
  if (!canStartBackgroundRefresh()) return false;
  return !process.env.NODE_TEST_CONTEXT && !process.env.VITEST && process.env.NODE_ENV !== "test";
}

/**
 * Sync hot path. Env override wins. Otherwise the latest cached registry version
 * newer than the pin (served stale-while-revalidate after the 6h TTL expires so
 * callers never drop back to an outdated pin while a refresh is in flight or
 * transiently failing), else the pin. Outside tests, a stale cache starts one
 * background refresh; this call itself never waits on the network.
 */
export function getClaudeCodeClientVersion(): string {
  const override =
    getCliVersionOverride("claude") ||
    getSafeEnvValue(CLAUDE_VERSION_OVERRIDE_ENV, SAFE_HEADER_TOKEN_PATTERN);
  if (override) return override;
  if (
    shouldAutoRefreshClaudeCodeVersion() &&
    !isCacheFresh() &&
    !inFlight &&
    Date.now() >= nextBackgroundRefreshAt &&
    canStartClientVersionLookup("claude-code")
  ) {
    void refreshClaudeCodeClientVersion();
  }
  return pickAtLeastPin(readCachedVersion());
}

/**
 * Which layer produced `getClaudeCodeClientVersion()` right now. Resolution is
 * dashboard override -> `CLAUDE_CODE_CLIENT_VERSION` env -> a cached npm-registry
 * version newer than the pin ("discovered") -> the captured pin.
 */
export function getClaudeCodeClientVersionSource(): CliVersionSource {
  if (getCliVersionOverride("claude")) return "settings";
  if (getSafeEnvValue(CLAUDE_VERSION_OVERRIDE_ENV, SAFE_HEADER_TOKEN_PATTERN)) return "env";
  if (pickAtLeastPin(readCachedVersion()) !== CLAUDE_CODE_CLIENT_VERSION) return "discovered";
  return "default";
}

/**
 * Warm the npm cache (20s timeout, 6h TTL, coalesced, never rejects).
 * Any failure — network, non-2xx, or a payload that is not a dotted triple —
 * leaves the previously discovered cache (or the pin when cold) in place.
 */
export function refreshClaudeCodeClientVersion(fetchImpl: FetchLike = fetch): Promise<string> {
  const override =
    getCliVersionOverride("claude") ||
    getSafeEnvValue(CLAUDE_VERSION_OVERRIDE_ENV, SAFE_HEADER_TOKEN_PATTERN);
  if (override) return Promise.resolve(override);

  if (isCacheFresh()) return Promise.resolve(pickAtLeastPin(readCachedVersion()));

  if (inFlight) return inFlight;

  inFlight = (async () => {
    let resolved: string | null = null;
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), CLAUDE_CODE_VERSION_FETCH_TIMEOUT_MS);
      try {
        const response = await fetchImpl(NPM_CLAUDE_CODE_LATEST_URL, {
          headers: {
            Accept: "application/json",
            "User-Agent": "OmniRoute-ClaudeCodeVersion/1.0",
          },
          signal: controller.signal,
        });
        if (response.ok) {
          const payload = (await response.json()) as { version?: unknown };
          resolved = parseDottedTriple(payload?.version);
        }
      } finally {
        clearTimeout(timeoutId);
      }
    } catch {
      resolved = null;
    }

    if (resolved && compareDottedTriple(resolved, CLAUDE_CODE_CLIENT_VERSION) > 0) {
      cachedVersion = resolved;
      cachedAt = Date.now();
    }
    nextBackgroundRefreshAt =
      Date.now() +
      (resolved ? CLAUDE_CODE_VERSION_CACHE_TTL_MS : BACKGROUND_REFRESH_RETRY_AFTER_FAILURE_MS);
    return pickAtLeastPin(resolved ?? readCachedVersion());
  })();

  const current = inFlight;
  void current.finally(() => {
    if (inFlight === current) inFlight = null;
  });
  return current;
}

/** Test seam: drop the registry cache so the next refresh hits the network. */
export function resetClaudeCodeClientVersionCache(): void {
  nextBackgroundRefreshAt = 0;
  cachedVersion = null;
  cachedAt = 0;
  inFlight = null;
}

/**
 * The 3-character suffix on `cc_version=`. Overridable for the same reason as
 * the version above: it is captured alongside the version, so bumping only the
 * version advertises a `version.revision` pair no real binary emits.
 */
export function getClaudeCodeClientBuildRevision(): string {
  return (
    getSafeEnvValue(CLAUDE_BUILD_REVISION_OVERRIDE_ENV, SAFE_HEADER_TOKEN_PATTERN) ||
    CLAUDE_CODE_CLIENT_BUILD_REVISION
  );
}

export function getClaudeCodeClientBillingVersion(): string {
  return `${getClaudeCodeClientVersion()}.${getClaudeCodeClientBuildRevision()}`;
}

export function getClaudeCodeUserAgent(entrypoint: ClaudeCodeEntrypoint): string {
  return `claude-cli/${getClaudeCodeClientVersion()} (external, ${entrypoint})`;
}
