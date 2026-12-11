import { z } from "zod";

// The IDE's requests are sent by its backend, the "hub" (the same Go binary as the CLI), and
// carry the hub's version line, not the IDE application's. This is the hub release feed.
const ANTIGRAVITY_IDE_RELEASE_FEED_URL =
  "https://antigravity-hub-auto-updater-974169037036.us-central1.run.app/releases";
const ANTIGRAVITY_CLI_RELEASE_URL =
  "https://antigravity-cli-auto-updater-974169037036.us-central1.run.app/releases";

export const ANTIGRAVITY_VERSION_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
export const ANTIGRAVITY_VERSION_FETCH_TIMEOUT_MS = 5_000;
// A failed lookup (e.g. a rate-limited or unreachable feed) is not retried before this, so the
// version probe cannot add a refused round trip to every chat request.
export const ANTIGRAVITY_VERSION_FAILURE_BACKOFF_MS = 15 * 60 * 1000;
// Version floor for the IDE fingerprint: the hub version shipped with the CLI floor below
// (captured live from the IDE, 2026-12-05). Cloud Code's fetchAvailableModels only returns
// quota buckets for newer models to clients >= 2.5.5, so the resolver never reports less.
export const ANTIGRAVITY_IDE_FALLBACK_VERSION = "2.38.0";
// CLI floor: the newest CLI updater-feed release at the time it was pinned. The live release
// still wins whenever the lookup succeeds; this is only what a failed lookup reports.
export const ANTIGRAVITY_CLI_FALLBACK_VERSION = "1.5.25";
// Upper bound on a version response body; the feeds answer with a few KiB.
export const ANTIGRAVITY_VERSION_MAX_RESPONSE_BYTES = 512 * 1024;

type VersionCache = {
  fetchedAt: number;
  version: string;
};

type ProductVersionState = {
  cache: VersionCache | null;
  inFlight: Promise<string> | null;
  failedAt?: number;
  /** When the current outage was reported; cleared by the next success (#20151). */
  warnedAt?: number;
  /** Bumped by a cache clear; a lookup started before it must not write its result back. */
  generation: number;
};

type FetchLike = typeof fetch;
type VersionParser = (payload: unknown) => string | null;

// Operator override for the advertised client version (#19742). Google raises the minimum
// Antigravity client version its backend accepts, and the public release feeds can lag behind
// the new minimum; these variables let an operator advertise an accepted version without a new
// build (mirrors CODEX_CLIENT_VERSION). The whole value must be a plain x.y.z: anything else,
// including "v1.5.4" or "1.5.4-beta", is ignored with one warning, so only a well-formed version
// reaches the wire. A valid override wins over the feed and the floor.
//
// The IDE profile has two versions. Its content requests are sent by the hub and carry the
// hub version, which ANTIGRAVITY_HUB_CLIENT_VERSION overrides. ANTIGRAVITY_IDE_CLIENT_VERSION
// keeps naming the IDE application, as it did before the hub User-Agent: it is reported by the
// login and onboarding User-Agent only, so an existing pin such as 2.5.5 is never sent as a
// hub version.
export const ANTIGRAVITY_HUB_VERSION_OVERRIDE_ENV = "ANTIGRAVITY_HUB_CLIENT_VERSION";
export const ANTIGRAVITY_IDE_VERSION_OVERRIDE_ENV = "ANTIGRAVITY_IDE_CLIENT_VERSION";
export const ANTIGRAVITY_CLI_VERSION_OVERRIDE_ENV = "ANTIGRAVITY_CLI_CLIENT_VERSION";
const versionOverrideSchema = z.string().regex(/^\d{1,4}\.\d{1,4}\.\d{1,4}$/);
const rejectedOverrides = new Set<string>();

function readVersionOverride(envName: string): string | null {
  const raw = process.env[envName];
  if (raw === undefined || raw === "") return null;
  const parsed = versionOverrideSchema.safeParse(raw);
  if (parsed.success) return parsed.data;
  if (!rejectedOverrides.has(envName)) {
    rejectedOverrides.add(envName);
    console.warn(`${LOG_TAG} Ignoring a malformed Antigravity version override`, {
      env: envName,
      expected: "x.y.z",
    });
  }
  return null;
}

const ideState: ProductVersionState = { cache: null, inFlight: null, generation: 0 };
const cliState: ProductVersionState = { cache: null, inFlight: null, generation: 0 };
// This module reaches browser bundles (dashboard → provider registry → antigravityHeaders), so
// it logs through console rather than the server logger, which pulls in fs.
const LOG_TAG = "[ANTIGRAVITY_VERSION]";

/**
 * A short, bounded reason for the outage log. The raw error message is never logged: it can
 * carry upstream text (#20151).
 */
function describeLookupFailure(error: unknown): string {
  if (error instanceof Error && (error.name === "AbortError" || error.name === "TimeoutError")) {
    return "timeout";
  }
  if (error instanceof SyntaxError) return "invalid_json";
  if (error instanceof Error && /returned \d{3}$/.test(error.message)) {
    return `http_${error.message.slice(-3)}`;
  }
  if (error instanceof Error && error.message === "Version response too large") return "too_large";
  return error === null ? "unparseable" : "network";
}

/** Record one lookup's outcome, unless a cache clear made it stale (#20151). */
function settleLookup(
  state: ProductVersionState,
  product: "ide" | "cli",
  resolved: string | null,
  version: string,
  failure: unknown
): void {
  if (resolved) {
    state.cache = { fetchedAt: Date.now(), version };
    state.failedAt = undefined;
    state.warnedAt = undefined;
    return;
  }
  state.failedAt = Date.now();
  if (state.warnedAt !== undefined) return;
  state.warnedAt = state.failedAt;
  console.warn(
    `${LOG_TAG} Antigravity release lookup failed; reporting the fallback until it recovers`,
    {
      product,
      version,
      reason: describeLookupFailure(failure),
    }
  );
}

function normalizeVersion(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().replace(/^v/i, "");
  // Same bound as the env override: one feed entry with an oversized component must not win
  // "newest" until the cache expires.
  const match = trimmed.match(/^(\d{1,4}\.\d{1,4}\.\d{1,4})\b/);
  return match ? match[1] : null;
}

function compareSemver(a: string, b: string): number {
  const aParts = a.split(".").map((part) => Number.parseInt(part, 10) || 0);
  const bParts = b.split(".").map((part) => Number.parseInt(part, 10) || 0);
  for (let i = 0; i < 3; i += 1) {
    if (aParts[i] !== bParts[i]) return aParts[i] - bParts[i];
  }
  return 0;
}

function pickNewestVersion(...versions: unknown[]): string | null {
  return versions
    .map((version) => normalizeVersion(version))
    .filter((version): version is string => !!version)
    .reduce<string | null>(
      (best, version) => (!best || compareSemver(version, best) > 0 ? version : best),
      null
    );
}

async function fetchJsonWithTimeout(fetchImpl: FetchLike, url: string): Promise<unknown> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), ANTIGRAVITY_VERSION_FETCH_TIMEOUT_MS);

  try {
    const response = await fetchImpl(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "OmniRoute-AntigravityVersion/1.0",
      },
      // Both feeds answer directly; a redirect would take the lookup off the pinned hosts.
      redirect: "error",
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Version source ${url} returned ${response.status}`);
    }

    return JSON.parse(await readBoundedBody(response, controller.signal));
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Read the body while the fetch deadline is still armed and stop at
 * ANTIGRAVITY_VERSION_MAX_RESPONSE_BYTES, so a slow or oversized source cannot hold the
 * lookup past its timeout or buffer an unbounded payload (#20306).
 */
async function readBoundedBody(response: Response, signal: AbortSignal): Promise<string> {
  const reader = response.body?.getReader();
  if (!reader) throw new Error("Empty version response");
  const cancel = () => {
    void reader.cancel().catch(() => {});
  };
  signal.addEventListener("abort", cancel, { once: true });
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";
  try {
    signal.throwIfAborted();
    for (;;) {
      const part = await reader.read();
      signal.throwIfAborted();
      if (part.done) break;
      bytes += part.value.byteLength;
      if (bytes > ANTIGRAVITY_VERSION_MAX_RESPONSE_BYTES) {
        cancel();
        throw new Error("Version response too large");
      }
      text += decoder.decode(part.value, { stream: true });
    }
    return text + decoder.decode();
  } finally {
    signal.removeEventListener("abort", cancel);
    reader.releaseLock();
  }
}

/** Both updater feeds answer with `[{ version, execution_id }]`; the newest version wins. */
function parseReleaseFeed(payload: unknown): string | null {
  if (!Array.isArray(payload)) return null;
  return pickNewestVersion(...payload.map((entry) => (entry as { version?: unknown })?.version));
}

/**
 * Resolve one product's advertised client version: a fresh cached success (6 h TTL) wins;
 * concurrent callers share one in-flight lookup; after a failed lookup the last known or
 * fallback version is returned without refetching for ANTIGRAVITY_VERSION_FAILURE_BACKOFF_MS,
 * so a refused source (e.g. a rate-limited feed) is not hit on every request.
 */
async function resolveProductVersion(
  state: ProductVersionState,
  product: "ide" | "cli",
  fallbackVersion: string,
  sourceUrl: string,
  parsePayload: VersionParser,
  fetchImpl: FetchLike
): Promise<string> {
  const now = Date.now();
  if (state.cache && now - state.cache.fetchedAt < ANTIGRAVITY_VERSION_CACHE_TTL_MS) {
    return pickNewestVersion(state.cache.version, fallbackVersion) ?? fallbackVersion;
  }

  if (state.inFlight) {
    return state.inFlight;
  }

  if (
    state.failedAt !== undefined &&
    now - state.failedAt < ANTIGRAVITY_VERSION_FAILURE_BACKOFF_MS
  ) {
    return pickNewestVersion(state.cache?.version, fallbackVersion) ?? fallbackVersion;
  }

  // A clear during the lookup must not be undone by it finishing: the writes below only
  // apply while the generation it started in is still current (#20151).
  const generation = state.generation;
  state.inFlight = (async () => {
    let resolved: string | null = null;
    let failure: unknown = null;
    try {
      resolved = parsePayload(await fetchJsonWithTimeout(fetchImpl, sourceUrl));
    } catch (error) {
      failure = error;
      resolved = null;
    }

    const version =
      pickNewestVersion(resolved, state.cache?.version, fallbackVersion) ?? fallbackVersion;
    if (state.generation === generation) settleLookup(state, product, resolved, version, failure);
    return version;
  })();

  try {
    return await state.inFlight;
  } finally {
    // Only the lookup that owns the slot may free it: a clear + new lookup already replaced it.
    if (state.generation === generation) state.inFlight = null;
  }
}

function seedVersionCache(state: ProductVersionState, version: string, fetchedAt: number): void {
  const normalized = normalizeVersion(version);
  if (!normalized) {
    throw new TypeError(`Invalid Antigravity version: ${version}`);
  }
  state.cache = { fetchedAt, version: normalized };
}

/** The hub version the IDE profile advertises on content requests. */
export function resolveAntigravityIdeVersion(fetchImpl: FetchLike = fetch): Promise<string> {
  const override = readVersionOverride(ANTIGRAVITY_HUB_VERSION_OVERRIDE_ENV);
  if (override) return Promise.resolve(override);
  return resolveProductVersion(
    ideState,
    "ide",
    ANTIGRAVITY_IDE_FALLBACK_VERSION,
    ANTIGRAVITY_IDE_RELEASE_FEED_URL,
    parseReleaseFeed,
    fetchImpl
  );
}

export function resolveAntigravityCliVersion(fetchImpl: FetchLike = fetch): Promise<string> {
  const override = readVersionOverride(ANTIGRAVITY_CLI_VERSION_OVERRIDE_ENV);
  if (override) return Promise.resolve(override);
  return resolveProductVersion(
    cliState,
    "cli",
    ANTIGRAVITY_CLI_FALLBACK_VERSION,
    ANTIGRAVITY_CLI_RELEASE_URL,
    parseReleaseFeed,
    fetchImpl
  );
}

/** The IDE application version an operator pinned, or null. It never reaches the hub line. */
export function getAntigravityIdeAppVersionOverride(): string | null {
  return readVersionOverride(ANTIGRAVITY_IDE_VERSION_OVERRIDE_ENV);
}

export function getCachedAntigravityIdeVersion(): string {
  return (
    readVersionOverride(ANTIGRAVITY_HUB_VERSION_OVERRIDE_ENV) ??
    ideState.cache?.version ??
    ANTIGRAVITY_IDE_FALLBACK_VERSION
  );
}

export function getCachedAntigravityCliVersion(): string {
  return (
    readVersionOverride(ANTIGRAVITY_CLI_VERSION_OVERRIDE_ENV) ??
    cliState.cache?.version ??
    ANTIGRAVITY_CLI_FALLBACK_VERSION
  );
}

export function seedAntigravityIdeVersionCache(version: string, fetchedAt = Date.now()): void {
  seedVersionCache(ideState, version, fetchedAt);
}

export function seedAntigravityCliVersionCache(version: string, fetchedAt = Date.now()): void {
  seedVersionCache(cliState, version, fetchedAt);
}

/** Reset both products' cache, in-flight lookup and failure backoff (tests and operator reloads). */
export function clearAntigravityVersionCaches(): void {
  for (const state of [ideState, cliState]) {
    state.generation += 1;
    state.cache = null;
    state.inFlight = null;
    state.failedAt = undefined;
    state.warnedAt = undefined;
  }
  rejectedOverrides.clear();
}
