/**
 * agyCliModels.ts — the model catalog the `agy` CLI reports.
 *
 * On the ACP transport OmniRoute does not hold a token for the account, so
 * `fetchAvailableModels` (the HTTP catalog) is not available: calling it would
 * spend exactly the credential the transport exists to avoid. `agy models`
 * prints the same catalog the CLI itself will offer — one `id<TAB>name` pair per
 * line on stdout, with its progress line on stderr.
 *
 * The result is cached per connection. The catalog is not global state: a
 * connection on ACP must never write the provider-wide live-model cache, or
 * users on HTTP would start seeing a catalog that was read under someone
 * else's sign-in.
 */
import { sanitizeErrorMessage } from "../utils/error.ts";
import {
  AGY_SIGN_IN_REQUIRED,
  agyHomeOf,
  agyRuntimeIdentity,
  ensureAgyBinary,
  getOfficialAgyInstallCommand,
  inAccount,
  requiresAgySignIn,
} from "./agyCliPlatform.ts";
import { inspectAgyAcpModels } from "./agyCliAcp.ts";
import type { AgyOfferedModel } from "./agyCliProtocol.ts";
import { agyNativeOrchestrator } from "./agyNativeOrchestrator.ts";
import { agyProxyFingerprint, connectionProxyEnv } from "./agyCliProxy.ts";
import { hasUsableAgyAccountHome } from "./agyTransport.ts";
import { spawnAgyUsage } from "./usage/agyCli.ts";

type JsonRecord = Record<string, unknown>;

const CACHE_TTL_MS = 5 * 60 * 1000;
/** Enough for a cold CLI start that reaches Google; the catalog is small. */
const DEFAULT_TIMEOUT_MS = 30_000;
const MAX_OUTPUT_BYTES = 500_000;

export type AgyModelEntry = {
  id: string;
  name: string;
  nativeOrchestrator?: "enterprise-fixed" | "provider-defaults";
};
type AgyModelCatalog = { models: AgyModelEntry[]; failure?: string; nativeUnavailable?: true };
type CachedCatalog = AgyModelCatalog & {
  identity: string;
  readAt: number;
  knownNativeIds: Set<string>;
};

const cache = new Map<string, CachedCatalog>();
const refreshing = new Map<string, { identity: string; pending: Promise<AgyModelCatalog> }>();

export function agyAccountContext(provider?: string | null, authType?: string): string {
  return JSON.stringify([provider ?? "", authType ?? (provider === "agy-acp" ? "none" : "oauth")]);
}

export function isCachedAgyNativeModel(
  connectionId: string,
  model: string,
  binary: string | null,
  home: string | null,
  authContext: string,
  extraEnv?: Record<string, string>
): boolean {
  const saved = cache.get(connectionId);
  return Boolean(
    binary &&
    saved?.identity ===
      agyRuntimeIdentity(binary, home, authContext + agyProxyFingerprint(extraEnv)) &&
    saved.knownNativeIds.has(model)
  );
}

/**
 * Parse `agy models` stdout.
 *
 * Progress text is on stderr, but a stray informational line on stdout is
 * skipped rather than turned into a model: a line only counts when it has the
 * tab-separated `id<TAB>name` shape.
 */
export function parseAgyModelsOutput(stdout: string): AgyModelEntry[] {
  const models: AgyModelEntry[] = [];
  const seen = new Set<string>();
  for (const rawLine of stdout.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.includes("Fetching")) continue;
    const [rawId, ...rest] = line.split("\t");
    const id = rawId.trim();
    if (!rest.length || !id || /\s/.test(id) || seen.has(id)) continue;
    seen.add(id);
    models.push({ id, name: rest.join("\t").trim() || id });
  }
  return models;
}

export type ReadAgyModelsOptions = {
  connectionId: string;
  provider?: string;
  authType?: string;
  providerSpecificData?: unknown;
  timeoutMs?: number;
  /** Skip the per-connection cache (an explicit refresh). */
  forceRefresh?: boolean;
  now?: () => number;
  /** Test seam: the resolved CLI path, for a host that has no agy installed. */
  binary?: string;
  /** Test seam. */
  run?: typeof spawnAgyUsage;
  /** Test seam for the live ACP model selector. */
  inspect?: typeof inspectAgyAcpModels;
};

/**
 * Read the catalog for one connection, or an empty list with a reason.
 *
 * An empty list is not a failure to swallow: the route turns it into the
 * cached catalog plus `AGY_ACP_CLI_UNAVAILABLE`, never into an HTTP fetch.
 */
export async function readAgyCliModels(options: ReadAgyModelsOptions): Promise<AgyModelCatalog> {
  if (!hasUsableAgyAccountHome(options)) {
    return { models: [], failure: "agy: this connection has no valid account home." };
  }
  if (options.provider?.toLowerCase() === "agy-acp" && requiresAgySignIn(options)) {
    return { models: [], failure: AGY_SIGN_IN_REQUIRED };
  }
  const home = agyHomeOf(options);
  let binary: string | null;
  let extraEnv: Record<string, string>;
  try {
    extraEnv = await connectionProxyEnv(options.connectionId, undefined, "account");
    binary = options.binary ?? (await ensureAgyBinary());
  } catch (error) {
    return { models: [], failure: sanitizeErrorMessage(error) };
  }
  if (!binary)
    return {
      models: [],
      failure: `agy: the CLI was not found on the host. Install it manually: ${getOfficialAgyInstallCommand()}`,
    };

  const identity = agyRuntimeIdentity(
    binary,
    home,
    agyAccountContext(options.provider, options.authType) + agyProxyFingerprint(extraEnv)
  );
  const now = options.now?.() ?? Date.now();
  const cached = cache.get(options.connectionId);
  const fresh = freshCatalog(options, cached, identity, now);
  if (fresh) return fresh;
  const inFlight = refreshing.get(options.connectionId);
  if (inFlight?.identity === identity) return inFlight.pending;

  const pending = inAccount(home, () => refreshAgyCliModels(options, binary, extraEnv));
  const owner = { identity, pending };
  refreshing.set(options.connectionId, owner);
  try {
    const next = await pending;
    if (refreshing.get(options.connectionId) === owner) {
      cache.set(options.connectionId, {
        ...next,
        identity,
        readAt: now,
        knownNativeIds: knownNativeIds(cached, identity, next),
      });
    }
    return next;
  } finally {
    if (refreshing.get(options.connectionId) === owner) refreshing.delete(options.connectionId);
  }
}

function freshCatalog(
  options: ReadAgyModelsOptions,
  cached: CachedCatalog | undefined,
  identity: string,
  now: number
): AgyModelCatalog | undefined {
  if (
    !options.forceRefresh &&
    cached?.identity === identity &&
    cached.models.length &&
    now - cached.readAt < CACHE_TTL_MS
  ) {
    return { models: cached.models, nativeUnavailable: cached.nativeUnavailable };
  }
  return undefined;
}

function knownNativeIds(
  cached: CachedCatalog | undefined,
  identity: string,
  next: AgyModelCatalog
): Set<string> {
  return new Set([
    ...(cached?.identity === identity ? cached.knownNativeIds : []),
    ...next.models.filter((model) => model.nativeOrchestrator).map((model) => model.id),
  ]);
}

async function readCliList(
  options: ReadAgyModelsOptions,
  binary: string,
  extraEnv: Record<string, string>
): Promise<AgyModelEntry[]> {
  const runner = options.run ?? spawnAgyUsage;
  const stdout = await runner({
    binary,
    args: ["models"],
    env: { ...process.env, ...extraEnv },
    timeoutMs: options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
  });
  if (stdout.length > MAX_OUTPUT_BYTES) throw new Error("agy models output was too large");
  const models = parseAgyModelsOutput(stdout);
  if (!models.length) throw new Error("agy models printed no models");
  return models.filter((model) => !agyNativeOrchestrator(model.id, model.name));
}

function catalogEntry(option: AgyOfferedModel): AgyModelEntry {
  const capability = agyNativeOrchestrator(option.value, option.name);
  return {
    id: option.value,
    name: option.name || option.value,
    ...(capability && { nativeOrchestrator: capability }),
  };
}

async function refreshAgyCliModels(
  options: ReadAgyModelsOptions,
  binary: string,
  extraEnv: Record<string, string>
): Promise<AgyModelCatalog> {
  const inspect = options.inspect ?? (options.run ? undefined : inspectAgyAcpModels);
  const session = inspect
    ? await inspect(options.connectionId, binary, process.cwd(), extraEnv).catch(() => [])
    : [];
  if (session.length) {
    // The session selector is authoritative, including its labels and opaque ids.
    const distinct = new Map(
      session.map((option) => [option.value, catalogEntry(option)] as const)
    );
    return { models: [...distinct.values()] };
  }
  try {
    const models = await readCliList(options, binary, extraEnv);
    if (models.length) return { models, nativeUnavailable: true };
  } catch (error) {
    if (error instanceof Error && /\bnot signed in\b/i.test(error.message)) {
      return {
        models: [],
        failure: "agy: this account is not signed in.",
        nativeUnavailable: true,
      };
    }
  }
  return {
    models: [],
    failure: "agy: model discovery returned no available models.",
    nativeUnavailable: true,
  };
}

/** Forget one connection's catalog. */
export function clearAgyModelCache(connectionId?: string): void {
  if (connectionId) {
    cache.delete(connectionId);
    refreshing.delete(connectionId);
  } else {
    cache.clear();
    refreshing.clear();
  }
}

/** The registry supplements discovery, but never changes the account's cached CLI list. */
export function toDiscoveryModels(
  models: readonly AgyModelEntry[],
  catalog: ReadonlyArray<{ id: string; name?: string }> = []
): JsonRecord[] {
  const entries = new Map<string, JsonRecord>();
  for (const model of models) {
    entries.set(model.id, {
      id: model.id,
      name: model.name,
      offeredByAccount: true,
      ...(model.nativeOrchestrator && {
        nativeOrchestrator: {
          composition: model.nativeOrchestrator,
          roleCustomization: false,
          ...(model.nativeOrchestrator === "enterprise-fixed" && {
            planner: "Gemini 4 Carbon (High)",
            executor: "Gemini 4 Hydrogen (High)",
          }),
        },
      }),
    });
  }
  for (const { id, name } of catalog) {
    if (!entries.has(id)) entries.set(id, { id, name: name || id });
  }
  return [...entries.values()];
}
