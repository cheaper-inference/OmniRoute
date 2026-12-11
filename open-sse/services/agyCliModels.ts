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
import os from "node:os";

import { findAgyBinary, agyHomeOf, inAccount } from "./agyCliPlatform.ts";
import { hasUsableAgyAccountHome } from "./agyTransport.ts";
import { spawnAgyUsage } from "./usage/agyCli.ts";

type JsonRecord = Record<string, unknown>;

const CACHE_TTL_MS = 5 * 60 * 1000;
/** Enough for a cold CLI start that reaches Google; the catalog is small. */
const DEFAULT_TIMEOUT_MS = 30_000;
const MAX_OUTPUT_BYTES = 500_000;

export type AgyModelEntry = { id: string; name: string };
type AgyModelCatalog = { models: AgyModelEntry[]; failure?: string };

const cache = new Map<string, { models: AgyModelEntry[]; readAt: number; home: string | null }>();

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
    if (!id || /\s/.test(id) || seen.has(id)) continue;
    seen.add(id);
    models.push({ id, name: rest.join("\t").trim() || id });
  }
  return models;
}

export type ReadAgyModelsOptions = {
  connectionId: string;
  provider?: string;
  providerSpecificData?: unknown;
  timeoutMs?: number;
  /** Skip the per-connection cache (an explicit refresh). */
  forceRefresh?: boolean;
  now?: () => number;
  /** Test seam: the resolved CLI path, for a host that has no agy installed. */
  binary?: string;
  /** Test seam. */
  run?: typeof spawnAgyUsage;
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
  const home = agyHomeOf(options);
  const now = options.now?.() ?? Date.now();
  const cached = cache.get(options.connectionId);
  if (!options.forceRefresh && cached?.home === home && now - cached.readAt < CACHE_TTL_MS) {
    return { models: cached.models };
  }
  return refreshAgyCliModels(options, home, now);
}

async function refreshAgyCliModels(
  options: ReadAgyModelsOptions,
  home: string | null,
  now: number
): Promise<AgyModelCatalog> {
  const binary = options.binary ?? findAgyBinary(process.env, home ?? os.homedir());
  if (!binary) {
    return {
      models: [],
      failure: `agy: the CLI was not found${home ? ` for the account at ${home}` : ""}`,
    };
  }

  try {
    const runner = options.run ?? spawnAgyUsage;
    const stdout = await inAccount(home, () =>
      runner({
        binary,
        args: ["models"],
        timeoutMs: options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
      })
    );
    if (stdout.length > MAX_OUTPUT_BYTES) throw new Error("agy models output was too large");
    const models = parseAgyModelsOutput(stdout);
    if (models.length === 0) throw new Error("agy models printed no models");
    cache.set(options.connectionId, { models, readAt: now, home });
    return { models };
  } catch (error) {
    return { models: [], failure: error instanceof Error ? error.message : String(error) };
  }
}

/** Forget one connection's catalog. */
export function clearAgyModelCache(connectionId?: string): void {
  if (connectionId) cache.delete(connectionId);
  else cache.clear();
}

/** The shape the models route and the discovery response already speak. */
export function toDiscoveryModels(models: AgyModelEntry[]): JsonRecord[] {
  return models.map((model) => ({ id: model.id, name: model.name }));
}
