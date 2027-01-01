import { isAstraSlug } from "@omniroute/open-sse/config/gpt62Models.ts";
import { codexAccountEligibility } from "@/shared/services/codexAccountEligibility";
import {
  antigravityClientEffortEnabled,
  withAntigravityClientEffortModels,
} from "@omniroute/open-sse/config/antigravityClientEffort.ts";
import {
  providerUsesAuthoritativeLiveCatalog,
  getRegistryEntry,
} from "@omniroute/open-sse/config/providerRegistry";
import { getSearchProvider } from "@omniroute/open-sse/config/searchRegistry.ts";
import {
  isAntigravityClientOnlyModelId,
  resolveAntigravityModelId,
} from "@omniroute/open-sse/config/antigravityModelAliases.ts";
import { isRetiredGitHubCopilotModelId } from "@omniroute/open-sse/config/providers/registry/github/retiredModels.ts";
import { getAzureDeployments, isAzureOpenAIProvider } from "@/domain/azureDeployments";
import { isModelExcludedByConnection } from "@/domain/connectionModelRules";
import {
  getProviderModels,
  PROVIDER_ID_TO_ALIAS,
} from "@omniroute/open-sse/config/providerModels.ts";
import {
  ensureCursorAutoCatalogEntry,
  ensureCursorGrokEffortAliases,
} from "@/lib/providerModels/cursorAutoCatalog";
import {
  getCustomModels,
  getModelIsHidden,
  getSyncedAvailableModels,
  getSyncedAvailableModelsByConnection,
  type SyncedAvailableModel,
} from "../models";
import { getDbInstance } from "../core";
import { normalizeSyncedAvailableModels } from "./synced";
import { getRawProviderConnections } from "../providers";
import { isSyncedAtFresh } from "./syncedCatalogFreshness";
import {
  admitSyncedModelsByConnection,
  readConnectionAdmissionRef,
  type ConnectionAdmissionRef,
} from "./freeOnlyAdmission";

export type ActiveSyncedCatalog = {
  authoritative: boolean;
  models: SyncedAvailableModel[];
};

/**
 * Fail-open membership check for explicit combo members against a live catalog.
 * `null` means no authoritative catalog is synced yet (unchanged behavior).
 */
export function catalogContainsModel(
  catalog: ActiveSyncedCatalog,
  modelId: string
): boolean | null {
  if (!catalog.authoritative) return null;
  const trimmed = modelId.trim();
  if (!trimmed) return false;
  const ids = new Set(catalog.models.map((model) => model.id));
  if (ids.has(trimmed)) return true;
  const slash = trimmed.indexOf("/");
  if (slash > 0 && ids.has(trimmed.slice(slash + 1))) return true;
  return false;
}

export type ProviderCatalogReconciliation = {
  providers: string[];
  excludedProviders: string[];
};

type ProviderConnectionRef = {
  id: string;
  provider: string;
  syncedModelsAt: string | null;
};

function resolveStoredProviderId(aliasOrId: string): string {
  const normalized = aliasOrId.trim() === "moonshot" ? "kimi" : aliasOrId.trim();
  if (!normalized) return "";

  if (Object.prototype.hasOwnProperty.call(PROVIDER_ID_TO_ALIAS, normalized)) {
    return normalized;
  }

  for (const [providerId, alias] of Object.entries(PROVIDER_ID_TO_ALIAS)) {
    if (alias === normalized) return providerId;
  }

  return normalized;
}

/**
 * Distinct stored provider ids that share an account family.
 * Credential lookup already pairs these in PROVIDER_SEARCH_PAIRS (#8779);
 * live catalogs are keyed `provider:connectionId`, so the same pair must
 * union here. parseModel folds `agy/` → `antigravity`, but CLI-card rows
 * persist catalogs under `agy:` and the IDE card under `antigravity:`.
 */
const CATALOG_SIBLING_IDS: Record<string, string[]> = {
  kimi: ["moonshot"],
  moonshot: ["kimi"],
  antigravity: ["agy"],
  agy: ["antigravity"],
};

function catalogLookupIds(storedProviderId: string): string[] {
  const siblings = CATALOG_SIBLING_IDS[storedProviderId] || [];
  return [storedProviderId, ...siblings.filter((id) => id !== storedProviderId)];
}

function unionModels(groups: SyncedAvailableModel[][]): SyncedAvailableModel[] {
  const models = new Map<string, SyncedAvailableModel>();
  for (const group of groups) {
    for (const model of group) {
      if (!model?.id || models.has(model.id)) continue;
      models.set(model.id, model);
    }
  }
  return Array.from(models.values());
}

function readConnectionRef(connection: unknown): ProviderConnectionRef | null {
  if (!connection || typeof connection !== "object") return null;

  const record = connection as {
    id?: unknown;
    provider?: unknown;
    syncedModelsAt?: unknown;
  };

  if (
    typeof record.id !== "string" ||
    record.id.length === 0 ||
    typeof record.provider !== "string" ||
    record.provider.length === 0
  ) {
    return null;
  }

  return {
    id: record.id,
    provider: record.provider,
    syncedModelsAt: typeof record.syncedModelsAt === "string" ? record.syncedModelsAt : null,
  };
}

export function collectModelsForConnections(
  modelsByConnection: Record<string, SyncedAvailableModel[]>,
  connectionIds: Iterable<string>
): SyncedAvailableModel[] {
  const models = new Map<string, SyncedAvailableModel>();

  for (const connectionId of connectionIds) {
    for (const model of modelsByConnection[connectionId] || []) {
      if (!model?.id || models.has(model.id)) continue;
      models.set(model.id, model);
    }
  }

  return Array.from(models.values());
}

/** Declared deployments define the connection catalog, with discovery enriching matching rows. */
function applyAzureDeploymentPools(
  modelsByConnection: Record<string, SyncedAvailableModel[]>,
  activeConnections: Array<Record<string, unknown>>
): Record<string, SyncedAvailableModel[]> {
  const catalogs = { ...modelsByConnection };
  for (const connection of activeConnections) {
    if (!isAzureOpenAIProvider(connection.provider) || typeof connection.id !== "string") continue;
    const data = connection.providerSpecificData as Record<string, unknown> | undefined;
    const deployments = getAzureDeployments(data);
    if (deployments.length === 0) continue;

    const discovered = new Map(catalogs[connection.id]?.map((model) => [model.id, model]));
    catalogs[connection.id] = deployments
      .filter((id) => !isModelExcludedByConnection(id, data))
      .map((id) => discovered.get(id) ?? { id, name: id, source: "imported" });
  }
  return catalogs;
}

export function enrichCursorCatalog(
  providerId: string,
  models: SyncedAvailableModel[],
  includeEffortAliases = true
): SyncedAvailableModel[] {
  // An empty sync means discovery has not completed (or failed). Do not let the
  // synthetic Cursor auto-router rows turn that empty state into an authoritative
  // catalog, otherwise every built-in model is incorrectly marked unavailable.
  if (models.length === 0) return models;
  if (providerId !== "cursor" && providerId !== "cursor-api") return models;
  const withAuto = ensureCursorAutoCatalogEntry(models);
  return includeEffortAliases ? ensureCursorGrokEffortAliases(withAuto) : withAuto;
}

/**
 * #12597: picker-added `customModels` are already merged on GET /api/providers/{id}/models.
 * Dispatch-time live catalog must union the same rows or combo / bare inference 400.
 * Same-id custom metadata overlays the synced row (name, vision, …).
 */
async function unionCustomModels(
  providerId: string,
  models: SyncedAvailableModel[]
): Promise<SyncedAvailableModel[]> {
  try {
    return overlayCustomModels(providerId, models, await getCustomModels(providerId));
  } catch {
    // Fail open: a customModels read/parse miss must not empty the synced catalog.
    return models;
  }
}

export function overlayCustomModels(
  providerId: string,
  models: SyncedAvailableModel[],
  rawCustom: unknown
): SyncedAvailableModel[] {
  const endpointOnlyIds = new Set<string>();
  for (const row of Array.isArray(rawCustom) ? rawCustom : []) {
    if (row?.source === "endpoint-override" && typeof row.id === "string") {
      endpointOnlyIds.add(row.id);
    }
  }
  const customRows = normalizeSyncedAvailableModels(rawCustom, providerId);
  if (customRows.length === 0) return models;

  const merged = new Map<string, SyncedAvailableModel>();
  for (const model of models) {
    if (model?.id) merged.set(model.id, model);
  }
  for (const model of customRows) {
    if (!model?.id) continue;
    const existing = merged.get(model.id);
    if (endpointOnlyIds.has(model.id)) {
      // A custom row created only to edit endpoint tags must never replace a
      // discovered name, protocol or token limit with synthesized defaults.
      if (existing && Array.isArray(model.supportedEndpoints)) {
        merged.set(model.id, {
          ...existing,
          supportedEndpoints: model.supportedEndpoints,
          endpointCapabilitySource: "operator",
        });
      }
      continue;
    }
    if (!existing) {
      merged.set(model.id, model);
      continue;
    }
    const overlay = Object.fromEntries(
      Object.entries(model).filter(([, value]) => value !== undefined)
    ) as Partial<SyncedAvailableModel>;
    const mergedRow = { ...existing, ...overlay, id: model.id };
    // A custom overlay is operator-owned, not registry-derived: drop the
    // stale union marker unless the overlay itself re-declares the origin.
    if (!overlay.catalogOrigin) delete mergedRow.catalogOrigin;
    merged.set(model.id, mergedRow);
  }
  return Array.from(merged.values());
}

/**
 * Registry rows curated for dispatch, derived once per provider: the inputs
 * (getRegistryEntry result and targetFormat tags) are static in-memory
 * registry data, and getActiveSyncedCatalog runs on every model resolution.
 */
const registryDispatchRowsCache = new Map<string, SyncedAvailableModel[]>();

function getRegistryDispatchRows(storedProviderId: string): SyncedAvailableModel[] {
  let rows = registryDispatchRowsCache.get(storedProviderId);
  if (rows) return rows;
  const entry = getRegistryEntry(storedProviderId);
  // Opt-in per provider: targetFormat tags assert dispatch intent, but only
  // providers whose discovery is known to under-report may union them into
  // authoritative catalogs. Elsewhere, discovery omission usually means
  // per-account entitlement and must keep its gating (#12137).
  if (!entry?.registryDispatchUnion) {
    rows = [];
    registryDispatchRowsCache.set(storedProviderId, rows);
    return rows;
  }
  const tagged = entry.models.filter(
    (model) => typeof model.targetFormat === "string" && model.targetFormat.length > 0
  );
  rows = normalizeSyncedAvailableModels(
    tagged.map((model) => ({
      id: model.id,
      name: model.name,
      targetFormat: model.targetFormat,
      ...(model.supportedThinkingEfforts
        ? { supportedThinkingEfforts: [...model.supportedThinkingEfforts] }
        : {}),
      ...(model.supportsVision ? { supportsVision: true } : {}),
      ...(model.toolCalling ? { supportsTools: true } : {}),
      ...(typeof model.contextLength === "number" ? { contextWindow: model.contextLength } : {}),
      // #6191: maxInputTokens is the preferred input budget when a registry
      // model declares one; contextLength is the fallback.
      ...(typeof model.maxInputTokens === "number"
        ? { inputTokenLimit: model.maxInputTokens }
        : {}),
      ...(typeof model.maxOutputTokens === "number"
        ? { outputTokenLimit: model.maxOutputTokens }
        : {}),
    })),
    storedProviderId
  ).map((row): SyncedAvailableModel => {
    // Freeze the row AND its effort array: both are process-lifetime
    // singletons handed out by reference on every catalog read (model.ts
    // assigns supportedThinkingEfforts into runtime metadata directly).
    // normalizeSyncedAvailableModels rebuilds arrays, so the freeze must land
    // here, after normalize. The cast documents that the runtime contract is
    // frozen even though the field type stays a mutable string[].
    const efforts = row.supportedThinkingEfforts
      ? (Object.freeze([...row.supportedThinkingEfforts]) as string[])
      : undefined;
    return Object.freeze({
      ...row,
      catalogOrigin: "registry" as const,
      ...(efforts ? { supportedThinkingEfforts: efforts } : {}),
    });
  });
  registryDispatchRowsCache.set(storedProviderId, rows);
  return rows;
}

/**
 * Partial discovery surfaces must not veto registry models that carry explicit
 * per-model dispatch intent (`targetFormat`): z.ai's Anthropic-compat /models
 * omits the coding-plan glm-5.3-flash family even though the provider serves
 * it, and an authoritative snapshot built from that surface then rejected the
 * model pre-dispatch ("model_not_in_catalog"). The union is bounded — registry
 * rows join only for ids discovery did not report, so synced metadata keeps
 * winning wherever discovery spoke, and untagged registry models stay
 * discovery-gated. Same union shape as #12866 (siblings) and #12597
 * (customModels).
 */
function unionRegistryDispatchModels(
  storedProviderId: string,
  models: SyncedAvailableModel[]
): SyncedAvailableModel[] {
  // An empty discovery snapshot keeps the non-authoritative fallbacks: return
  // before touching the registry so empty-discovery calls do no registry work
  // and custom rows alone can never establish authority (#12934).
  if (models.length === 0) return models;
  const registryRows = getRegistryDispatchRows(storedProviderId);
  if (registryRows.length === 0) return models;

  const merged = new Map<string, SyncedAvailableModel>();
  for (const model of models) {
    if (model?.id) merged.set(model.id, model);
  }
  // Track admission explicitly instead of comparing Map size: this helper must
  // stay correct even if a future caller passes rows it has not pre-filtered
  // for falsy or duplicate ids.
  let added = false;
  for (const row of registryRows) {
    if (row?.id && !merged.has(row.id)) {
      merged.set(row.id, row);
      added = true;
    }
  }
  return added ? Array.from(merged.values()) : models;
}

/**
 * Return the unioned synced catalog belonging only to active connections.
 *
 * A provider is authoritative only when at least one active connection has a
 * non-empty usable catalog that was synced recently enough (#12849). Missing,
 * empty, malformed, stale, or unavailable state fails open to the static
 * registry instead of gating on a frozen point-in-time snapshot forever.
 */
type ConnectionCatalog = {
  models: SyncedAvailableModel[];
  hasFreshConnection: boolean;
  /** Every active connection is free-only, one is fresh, and none admits a model. */
  freeOnlyExhausted: boolean;
};

async function loadConnectionCatalog(storedProviderId: string): Promise<ConnectionCatalog> {
  const [connections, modelsByConnection] = await Promise.all([
    getRawProviderConnections(
      { provider: storedProviderId, isActive: true },
      undefined,
      undefined,
      ["id", "provider", "synced_models_at", "provider_specific_data"]
    ),
    getSyncedAvailableModelsByConnection(storedProviderId),
  ]);

  const activeConnections = connections
    .map(readConnectionRef)
    .filter((connection): connection is ProviderConnectionRef => connection !== null);
  // A free-only connection serves only the rows the sync's free predicate admits.
  const admitted = admitSyncedModelsByConnection(
    storedProviderId,
    modelsByConnection,
    connections.flatMap((connection) => readConnectionAdmissionRef(connection) ?? [])
  );

  return {
    models: collectModelsForConnections(
      isAzureOpenAIProvider(storedProviderId)
        ? applyAzureDeploymentPools(admitted.byConnection, connections)
        : admitted.byConnection,
      activeConnections.map((connection) => connection.id)
    ),
    hasFreshConnection: activeConnections.some((connection) =>
      isSyncedAtFresh(connection.syncedModelsAt)
    ),
    freeOnlyExhausted: admitted.freeOnlyExhausted,
  };
}

/** Set includeCustomModels=false for consumers that overlay custom rows separately. */
export async function getActiveSyncedCatalog(
  providerId: string,
  includeCustomModels = true
): Promise<ActiveSyncedCatalog> {
  const storedProviderId = resolveStoredProviderId(providerId);
  if (!storedProviderId) {
    return { authoritative: false, models: [] };
  }

  try {
    const lookupIds = catalogLookupIds(storedProviderId);
    const siblingCatalogs = await Promise.all(lookupIds.map(loadConnectionCatalog));
    // #12866 unions the agy/antigravity sibling catalogs; registry models with
    // explicit dispatch intent join before #12934 overlays the picker-added
    // customModels, so dispatch admits the same rows the picker REST shows.
    const discovered = unionModels(siblingCatalogs.map((catalog) => catalog.models));
    const withRegistryDispatch = unionRegistryDispatchModels(storedProviderId, discovered);
    const models = enrichCursorCatalog(
      storedProviderId,
      includeCustomModels
        ? await unionCustomModels(storedProviderId, withRegistryDispatch)
        : withRegistryDispatch,
      includeCustomModels
    );
    if (models.length > 0) {
      // #12849: only gate on this catalog while at least one sibling connection
      // was synced recently — otherwise a one-time historical sync would keep
      // rejecting live models forever with no way to self-recover.
      const hasFreshConnection = siblingCatalogs.some((catalog) => catalog.hasFreshConnection);
      return {
        authoritative: providerUsesAuthoritativeLiveCatalog(providerId) && hasFreshConnection,
        models,
      };
    }

    // Every active connection imports free models only and the provider lists no
    // free model: nothing is callable. This is a synced answer, not a missing
    // catalog, so it must not fail open to the static (paid) one.
    if (siblingCatalogs.some((catalog) => catalog.freeOnlyExhausted)) {
      return { authoritative: providerUsesAuthoritativeLiveCatalog(providerId), models: [] };
    }

    // No ACTIVE CONNECTION carries a catalog for this provider — but a provider
    // NODE can: nodes live in `provider_nodes`, never in `provider_connections`,
    // so filtering by active connection ids drops their synced catalog entirely.
    // Before #9294 this path read the provider-wide key_value set, and losing it
    // took every node's runtime metadata with it (supportedThinkingEfforts, so
    // `-high`/`-low` effort suffixes stopped resolving, plus contextWindow /
    // maxInputTokens used by the combo context-window filter).
    //
    // Fall back to that provider-wide set, and deliberately keep it
    // NON-authoritative: #9294's live-catalog gating is about what an active
    // connection actually serves, so a node-backed catalog must inform metadata
    // without ever being used to reject a model as unavailable.
    return {
      authoritative: false,
      models: enrichCursorCatalog(
        storedProviderId,
        includeCustomModels
          ? await unionCustomModels(
              storedProviderId,
              await getSyncedAvailableModels(storedProviderId)
            )
          : await getSyncedAvailableModels(storedProviderId),
        includeCustomModels
      ),
    };
  } catch {
    return { authoritative: false, models: [] };
  }
}

/**
 * Active connections that feed the /v1/models listing, grouped by provider, with
 * the free-only admission reference of each.
 */
function groupListableConnections(connections: unknown[]) {
  const connectionIdsByProvider = new Map<string, Set<string>>();
  const admissionRefsByProvider = new Map<string, ConnectionAdmissionRef[]>();
  for (const rawConnection of connections) {
    const connection = readConnectionRef(rawConnection);
    // Search providers have no chat models: their synced rows are the
    // static-import UI's searchTypes (web/news/x), not routable catalog
    // entries. Keep them out of the /v1/models live source.
    if (!connection || getSearchProvider(connection.provider)) continue;
    const ids = connectionIdsByProvider.get(connection.provider) ?? new Set<string>();
    ids.add(connection.id);
    connectionIdsByProvider.set(connection.provider, ids);
    const admissionRef = readConnectionAdmissionRef(rawConnection);
    if (!admissionRef) continue;
    const refs = admissionRefsByProvider.get(connection.provider) ?? [];
    refs.push(admissionRef);
    admissionRefsByProvider.set(connection.provider, refs);
  }
  return { connectionIdsByProvider, admissionRefsByProvider };
}

/**
 * Return non-empty synced catalogs grouped by provider, restricted to active
 * connections. This is the authoritative live source for /v1/models.
 */
export interface GetAllActiveSyncedModelsOptions {
  /**
   * `customModels` rows already read by the caller's request-level capability
   * snapshot. When present the listing reuses them instead of reading the
   * namespace a second time (#16929 operator endpoint overlay).
   */
  customModelsByProvider?: Readonly<Record<string, unknown>>;
  includeAntigravityClientEffortModels?: boolean;
}

function freshIdsForEffortProjection(
  options: GetAllActiveSyncedModelsOptions,
  connections: unknown[]
): Set<string> | null {
  if (!options.includeAntigravityClientEffortModels || !antigravityClientEffortEnabled())
    return null;
  return new Set(
    connections
      .map(readConnectionRef)
      .flatMap((connection) =>
        connection && isSyncedAtFresh(connection.syncedModelsAt) ? [connection.id] : []
      )
  );
}

function appendEffortAliases(
  rows: SyncedAvailableModel[],
  {
    providerId,
    connectionIds,
    freshConnectionIds,
    modelsByConnection,
    overrides,
  }: {
    providerId: string;
    connectionIds: Set<string>;
    freshConnectionIds: Set<string> | null;
    modelsByConnection: Record<string, SyncedAvailableModel[]>;
    overrides: Array<{ id?: string }>;
  }
): void {
  if (!freshConnectionIds || (providerId !== "antigravity" && providerId !== "agy")) return;
  // Keep per-account evidence until the alias builder has filtered eligible tiers.
  // The first row for a fixed ID is not necessarily the row that supports API use.
  const fresh = [...connectionIds]
    .filter((id) => freshConnectionIds.has(id))
    .flatMap((id) => modelsByConnection[id] ?? [])
    .filter((row) => !getModelIsHidden(providerId, row.id));
  const existing = new Set([...rows, ...overrides].map((row) => row.id));
  const aliases = withAntigravityClientEffortModels(fresh).filter(
    (row): row is Extract<typeof row, { virtualModel: string }> =>
      "virtualModel" in row && !existing.has(row.id) && !getModelIsHidden(providerId, row.id)
  );
  rows.push(...aliases);
}

// #16929: reuse an existing request-level snapshot, or read custom models once.
async function readListingCustomModels(
  snapshot: Readonly<Record<string, unknown>> | undefined
): Promise<Readonly<Record<string, unknown>>> {
  if (snapshot) return snapshot;
  try {
    const all = await getCustomModels();
    if (all && typeof all === "object" && !Array.isArray(all)) {
      return all as Record<string, unknown>;
    }
  } catch {
    // A missing custom overlay must not empty the live catalog.
  }
  return {};
}

// Filter before the provider union. An account with a stale or hidden
// offer must not mask a current offer from another account.
function filterCodexOffers(
  connections: Array<Record<string, unknown>>,
  connectionIds: ReadonlySet<string>,
  modelsByConnection: Record<string, SyncedAvailableModel[]>
) {
  for (const account of connections) {
    const id = String(account.id);
    if (!connectionIds.has(id) || !modelsByConnection[id]) continue;
    modelsByConnection[id] = modelsByConnection[id].filter(
      (offer) =>
        !isAstraSlug(offer.id) ||
        (offer.visibility !== "hide" &&
          codexAccountEligibility(offer, {
            syncedModelsAt: account.syncedModelsAt,
            providerSpecificData: account.providerSpecificData,
            authType: account.authType,
            testStatus: account.testStatus,
            rateLimitedUntil: account.rateLimitedUntil,
          }) === "available")
    );
  }
}

function activeListingAccounts() {
  return getRawProviderConnections({ isActive: true }, undefined, undefined, [
    "id",
    "provider",
    "synced_models_at",
    "provider_specific_data",
    "test_status",
    "auth_type",
    "rate_limited_until",
  ]);
}

export async function getAllActiveSyncedModels(
  options: GetAllActiveSyncedModelsOptions = {}
): Promise<Record<string, SyncedAvailableModel[]>> {
  try {
    const connections = await activeListingAccounts();

    const { connectionIdsByProvider, admissionRefsByProvider } =
      groupListableConnections(connections);

    const result: Record<string, SyncedAvailableModel[]> = {};
    const freshConnectionIds = freshIdsForEffortProjection(options, connections);

    const customModelsByProvider = await readListingCustomModels(options.customModelsByProvider);

    await Promise.all(
      Array.from(connectionIdsByProvider.entries()).map(async ([providerId, connectionIds]) => {
        const modelsByConnection = admitSyncedModelsByConnection(
          providerId,
          await getSyncedAvailableModelsByConnection(providerId),
          admissionRefsByProvider.get(providerId) ?? []
        ).byConnection;

        if (providerId === "codex")
          filterCodexOffers(connections, connectionIds, modelsByConnection);

        // Dispatch (getActiveSyncedCatalog) unions registry dispatch-tagged
        // rows into discovery; listing must agree, or model pickers fed by
        // enumeration surfaces cannot see a model dispatch will accept.
        const syncedRows = unionRegistryDispatchModels(
          providerId,
          collectModelsForConnections(
            isAzureOpenAIProvider(providerId)
              ? applyAzureDeploymentPools(modelsByConnection, connections)
              : modelsByConnection,
            connectionIds
          )
        );
        // The batched /v1/models listing must read the same operator endpoint
        // overrides as getActiveSyncedCatalog() (dispatch). Otherwise a model
        // edited from chat to embeddings disappears from dispatch but keeps
        // advertising chat in the public catalog. Overlay ONLY same-id rows:
        // entirely new operator models are still handled by the custom loop.
        const candidates = customModelsByProvider[providerId];
        const overrides: Array<{
          id?: string;
          supportedEndpoints?: string[];
          endpointCapabilitySource?: string;
        }> = Array.isArray(candidates) ? candidates : [];
        const endpointsById = new Map(
          overrides
            .filter(
              (row) =>
                row?.endpointCapabilitySource === "operator" &&
                typeof row.id === "string" &&
                Array.isArray(row.supportedEndpoints) &&
                row.supportedEndpoints.length > 0
            )
            .map((row) => [row.id!, row.supportedEndpoints!])
        );
        const models = enrichCursorCatalog(
          providerId,
          syncedRows.map((row) =>
            endpointsById.has(row.id)
              ? {
                  ...row,
                  supportedEndpoints: endpointsById.get(row.id)!,
                  endpointCapabilitySource: "operator" as const,
                }
              : row
          )
        );

        appendEffortAliases(models, {
          providerId,
          connectionIds,
          freshConnectionIds,
          modelsByConnection,
          overrides,
        });
        if (models.length > 0) {
          result[providerId] = models;
        }
      })
    );

    return result;
  } catch {
    return {};
  }
}

/**
 * Remove static provider candidates whose active live catalog exists but does
 * not contain the requested model. Providers without a usable live catalog
 * retain their static fallback behavior.
 */
export async function reconcileProvidersWithActiveSyncedCatalog(
  providerIds: string[],
  modelId: string,
  catalogCache?: Map<string, Promise<ActiveSyncedCatalog>>
): Promise<ProviderCatalogReconciliation> {
  const uniqueProviders = Array.from(
    new Set(
      providerIds.filter(
        (provider): provider is string => typeof provider === "string" && provider.length > 0
      )
    )
  );

  const states = await Promise.all(
    uniqueProviders.map(async (provider) => {
      // Optional caller-owned cache: one catalog read per provider across many calls.
      let catalog = catalogCache?.get(provider);
      if (!catalog) {
        catalog = getActiveSyncedCatalog(provider);
        catalogCache?.set(provider, catalog);
      }
      return { provider, catalog: await catalog };
    })
  );

  const providers: string[] = [];
  const excludedProviders: string[] = [];

  for (const { provider, catalog } of states) {
    // A slash may be part of a literal model ID (e.g. a custom marketplace
    // route), not a provider qualifier. Strip it only when its first segment
    // actually names this provider or a compatible catalog sibling.
    const slash = modelId.indexOf("/");
    const canonicalProvider = resolveStoredProviderId(provider);
    const qualifiedProvider = slash > 0 ? resolveStoredProviderId(modelId.slice(0, slash)) : "";
    const isMatchingProviderPrefix =
      slash > 0 && catalogLookupIds(canonicalProvider).includes(qualifiedProvider);
    const candidateIds = isMatchingProviderPrefix ? [modelId.slice(slash + 1), modelId] : [modelId];
    // Antigravity ids route through a declared wire alias in both shapes: legacy 3.7
    // tiers onto the shared `-tiered` id, and the `-tiered` id that getModelInfo folds
    // a 3.8 tier into back onto a tier id the roster may list instead.
    // Unknown suffixes and unrelated providers stay governed by the live roster.
    const liveModelIds =
      canonicalProvider === "antigravity" || canonicalProvider === "agy"
        ? Array.from(new Set([...candidateIds, ...candidateIds.map(resolveAntigravityModelId)]))
        : candidateIds;
    const registryModel = getProviderModels(provider).find((model) =>
      liveModelIds.includes(model.id)
    );
    const declaredLiveIds = Array.isArray(registryModel?.liveCatalogIds)
      ? registryModel.liveCatalogIds
      : [];
    const modelIsLive = catalog.models.some(
      (model) => liveModelIds.includes(model.id) || declaredLiveIds.includes(model.id)
    );
    // Cursor auto-router: always allow `auto` / router variants even if a stale live
    // catalog omitted them (AvailableModels / agent list often returns wire id
    // `default` only; listing injects `auto` + cost/balance/intelligence).
    const cursorAutoAllow =
      canonicalProvider === "cursor" &&
      ["auto", "default", "auto-cost", "auto-balance", "auto-intelligence"].some((id) =>
        candidateIds.includes(id)
      );

    if (!catalog.authoritative || modelIsLive || cursorAutoAllow) {
      providers.push(provider);
    } else {
      excludedProviders.push(provider);
    }
  }

  return { providers, excludedProviders };
}

/**
 * `getActiveProvidersWithSyncedModel` for a whole list of model IDs, in one read of the stored
 * catalogs. An ID no active provider lists is absent from the result, and the providers of an ID
 * come in no particular order.
 */
export async function getActiveProvidersBySyncedModel(
  modelIds: readonly string[]
): Promise<Map<string, string[]>> {
  const providersByModel = new Map<string, string[]>();
  if (modelIds.length === 0) return providersByModel;

  const wanted = JSON.stringify(modelIds);
  const rows = getDbInstance()
    .prepare(
      `WITH listed AS (
         SELECT pc.provider AS provider, entry.value AS model
         FROM provider_connections pc
         JOIN key_value kv
           ON (kv.namespace = 'syncedAvailableModels'
             AND (kv.key = pc.provider || ':' || pc.id
               OR (pc.provider IN ('kimi','moonshot') AND kv.key IN ('kimi:' || pc.id,'moonshot:' || pc.id))))
           OR (kv.namespace = 'customModels'
             AND (kv.key = pc.provider OR (pc.provider IN ('kimi','moonshot') AND kv.key IN ('kimi','moonshot'))))
         JOIN json_each(CASE WHEN json_valid(kv.value) THEN kv.value ELSE '[]' END) entry
         WHERE pc.is_active = 1
       )
       SELECT DISTINCT provider,
         COALESCE(json_extract(model, '$.id'), json_extract(model, '$.name'), json_extract(model, '$.model')) AS modelId
       FROM listed
       WHERE modelId IN (SELECT value FROM json_each(?))`
    )
    .all(wanted) as Array<{ provider: string; modelId: string }>;

  for (const { provider, modelId } of rows) {
    if (isRetiredGitHubCopilotModelId(provider, modelId)) continue;
    if (isAntigravityClientOnlyModelId(provider, modelId)) continue;
    providersByModel.set(modelId, [...(providersByModel.get(modelId) ?? []), provider]);
  }
  return providersByModel;
}
