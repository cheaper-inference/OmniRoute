/**
 * db/models.ts — Custom models, synced available models, and model-flag queries.
 * Compat overrides, model aliases, and MITM aliases have moved to sub-modules under
 * models/; this file re-exports their public APIs for backward compatibility.
 */

import { canonicalKimiProvider } from "@omniroute/open-sse/config/kimiProvider.ts";
import { isMistralProvider } from "@omniroute/open-sse/config/mistralProvider.ts";
import { isAntigravityClientOnlyModelId } from "@omniroute/open-sse/config/antigravityModelAliases.ts";
import { isRetiredGitHubCopilotModelId } from "@omniroute/open-sse/config/providers/registry/github/retiredModels.ts";
import { resolveProviderModelAlias } from "@omniroute/open-sse/services/modelCanonicalization.ts";
import {
  isCheaperInferenceBatchVariant,
  isUnverifiedCheaperInferenceBatchVariant,
} from "@omniroute/open-sse/config/providers/registry/cheaperinference/modelPolicy.ts";

import { getDbInstance } from "./core";
import { getModelCatalogCacheVersion } from "./cacheInvalidation";
import { getQuotaProviderSync } from "@/lib/quota/quotaComboBridge";
import { withCodexConnectionWrite, StaleCodexOperationError } from "./codexConnectionFences";
import { isSyncedAtFresh } from "./models/syncedCatalogFreshness";
import { getProviderConnectionsCount, touchConnectionSyncedModelsAt } from "./providers";
import { getModelAliases } from "./models/aliases";
import { type JsonRecord, getKeyValue } from "./models/shared";
import { createCatalogRowMemo } from "./models/catalogRowMemo";
import {
  applyOperatorThinkingMark,
  hasOperatorThinkingMark,
  operatorThinkingMark,
} from "./models/customVisionOverride";
import {
  normalizeSyncedAvailableModels,
  type SyncedAvailableModel,
  type SyncedAvailableModelInput,
} from "./models/synced";
import {
  deleteSyncedAvailableModelsForProvider as deleteSyncedAvailableModelsForProviderInternal,
  finishSyncedAvailableModelsWrite,
  persistCanonicalSyncedAvailableModels,
} from "./models/syncedAvailableModelPersistence";
import { finishModelCatalogWriteWithBackup } from "./models/modelCatalogWriteSignals";
import {
  SYNCED_AVAILABLE_MODELS_MALFORMED,
  type SyncedAvailableModelsByConnection,
} from "./models/syncedAvailableModelReads";

import {
  readCompatList,
  writeCompatList,
  deepMergeCompatByProtocol,
  compatByProtocolHasEntries,
  isCompatProtocolKey,
  sanitizeUpstreamHeadersMap,
  removeModelCompatOverride,
  mergeModelCompatOverride,
  isOverrideHiddenForModality,
  reconcileHiddenModalities,
  type CompatByProtocolMap,
  type ModelCompatProtocolKey,
  type ModelCompatOverride,
  type ModelCompatPerProtocol,
} from "./models/compat";

export {
  sanitizeUpstreamHeadersMap,
  getModelCompatOverrides,
  mergeModelCompatOverride,
  removeModelCompatOverride,
  MODEL_COMPAT_PROTOCOL_KEYS,
  type ModelCompatProtocolKey,
  type ModelCompatPerProtocol,
  type ModelCompatOverride,
  type ModelCompatPatch,
} from "./models/compat";
export {
  getModelAliases,
  setModelAlias,
  deleteModelAlias,
  deleteModelAliasesForProvider,
  getManagedModelAliasNames,
  markManagedModelAlias,
  unmarkManagedModelAlias,
} from "./models/aliases";
export {
  getRoutingAliasInventory,
  isAliasTargetOrphaned,
  collectLiveProviderSegments,
  type RoutingAliasRow,
  type RoutingAliasSource,
} from "./models/aliasInventory";
export { getMitmAlias, setMitmAliasAll } from "./models/mitmAlias";
export type { SyncedAvailableModel } from "./models/synced";
export {
  admitConnectionModels,
  admitSyncedModelsByConnection,
  getActiveConnectionAdmissionRefs,
  unionAdmittedModels,
  type AdmittedSyncedModels,
  type ConnectionAdmissionRef,
} from "./models/freeOnlyAdmission";
export {
  getCustomModelThinkingFlag,
  getCustomModelVisionOverride,
  listCustomModelVisionOverrides,
  buildCustomModelVisionOverrides,
  readCustomModelsByProvider,
  type CustomModelsByProvider,
  type CustomModelVisionOverrideMap,
  type CustomModelVisionDatabase,
  type CustomModelVisionOverrideReadOptions,
} from "./models/customVisionOverride";
export {
  getSyncedAvailableModelVision,
  listSyncedAvailableModelVision,
  type SyncedAvailableModelVisionMap,
  type SyncedAvailableModelVisionDatabase,
  type SyncedAvailableModelVisionReadOptions,
} from "./models/syncedAvailableModelVision";

export {
  getRawSyncedAvailableModelsByConnection,
  SYNCED_AVAILABLE_MODELS_MALFORMED,
  type RawSyncedAvailableModelsByConnection,
  type SyncedAvailableModelsByConnection,
} from "./models/syncedAvailableModelReads";
export {
  getKimiAutoComboInputs,
  getKimiAutoComboCandidates,
  getNativeAutoComboCandidates,
} from "./models/kimiAutoComboInputs";

// ──────────────── Custom Models ────────────────

function notifyQuotaCombosForProvider(providerId: string): void {
  void (async () => {
    try {
      let syncQuotaCombosForProvider = getQuotaProviderSync();
      if (!syncQuotaCombosForProvider) {
        const loaded = await import("./quotaPools");
        syncQuotaCombosForProvider = loaded.syncQuotaCombosForProvider;
      }
      await syncQuotaCombosForProvider(providerId);
    } catch {
      // Non-fatal: quota combo sync errors should not break model operations
    }
  })();
}

function parseCustomModels(providerId: string, value: string) {
  const models = JSON.parse(value);
  if ((providerId !== "cheaperinference" && providerId !== "cinf") || !Array.isArray(models)) {
    return models;
  }
  return models.filter(
    (model) =>
      typeof model?.id !== "string" || !isUnverifiedCheaperInferenceBatchVariant(providerId, model)
  );
}

function readCustomModelValue(db: ReturnType<typeof getDbInstance>, providerId: string) {
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = 'customModels' AND key = ?")
    .get(providerId);
  return getKeyValue(row).value;
}

export async function getCustomModels(providerId?: string) {
  if (!providerId) return getAllCustomModels();
  const value = readCustomModelValue(getDbInstance(), providerId);
  return value ? parseCustomModels(providerId, value) : [];
}

export async function getAllCustomModels() {
  const db = getDbInstance();
  const rows = db
    .prepare("SELECT key, value FROM key_value WHERE namespace = 'customModels'")
    .all();
  const result: Record<string, unknown> = {};
  for (const row of rows) {
    const { key, value } = getKeyValue(row);
    if (!key || value === null) continue;
    result[key] = parseCustomModels(key, value);
  }
  return result;
}

/** Aliases offered as model choices must obey the same discovery policy as the catalog. */
export async function getSelectableModelAliases() {
  const aliases = await getModelAliases();
  const batchAliases = new Map<string, string>();
  for (const [alias, value] of Object.entries(aliases)) {
    if (typeof value !== "string") continue;
    const target = value.trim();
    const slash = target.indexOf("/");
    if (slash < 0) continue;
    const modelId = target.slice(slash + 1);
    if (isCheaperInferenceBatchVariant(target.slice(0, slash), modelId)) {
      batchAliases.set(alias, modelId);
    }
  }
  if (batchAliases.size === 0) return aliases;

  const byConnection = await getSyncedAvailableModelsByConnection("cheaperinference");
  const supportedIds = new Set(
    Object.values(byConnection)
      .flat()
      .map((model) => model.id)
  );
  for (const [alias, modelId] of batchAliases) {
    if (!supportedIds.has(modelId)) delete aliases[alias];
  }
  return aliases;
}

export async function addCustomModel(
  providerId: string,
  modelId: string,
  modelName?: string,
  source = "manual",
  apiFormat:
    | "chat-completions"
    | "responses"
    | "embeddings"
    | "rerank"
    | "audio-transcriptions"
    | "audio-speech"
    | "images-generations"
    | "video" = "chat-completions",
  supportedEndpoints: string[] = ["chat"],
  // #2905: optional per-model wire format override (e.g. "claude" for an
  // opencode-go custom model). When unset, routing falls back to the provider
  // default format.
  targetFormat?: string,
  // #1294: optional per-model token limits supplied from the "add custom model"
  // form. Persisted under the same keys the /v1/models catalog reads back.
  tokenLimits: { inputTokenLimit?: number; outputTokenLimit?: number } = {},
  // #1904: optional manual vision-capability override for the "add custom model"
  // form — read back by getCustomVisionCapabilityFields() in the /v1/models catalog.
  supportsVision?: boolean,
  // #9820: optional video-generation job preset (e.g. "agnes-video-job") for
  // custom OpenAI-compatible video models. Persisted on the model row; the
  // /v1/videos/generations handler reads it back to pick the job/poll path.
  generationConfig?: { preset: string },
  isFree?: boolean,
  extraMeta?: {
    dimensions?: number;
    supportedInputTypes?: string[];
    modelType?: "chat" | "embedding" | "image" | "rerank";
    endpointCapabilitySource?: "declared" | "inferred" | "defaulted" | "operator";
    supportsThinking?: boolean;
  }
) {
  const db = getDbInstance();
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = 'customModels' AND key = ?")
    .get(providerId);
  const value = getKeyValue(row).value;
  const models = value ? JSON.parse(value) : [];

  const exists = models.find((m: JsonRecord) => m.id === modelId);
  if (exists) return exists;

  const model = {
    id: modelId,
    name: modelName || modelId,
    source,
    apiFormat,
    supportedEndpoints,
    endpointCapabilitySource:
      extraMeta?.endpointCapabilitySource || (source === "manual" ? "operator" : "defaulted"),
    ...(targetFormat ? { targetFormat } : {}),
    ...(tokenLimits.inputTokenLimit != null
      ? { inputTokenLimit: tokenLimits.inputTokenLimit }
      : {}),
    ...(tokenLimits.outputTokenLimit != null
      ? { outputTokenLimit: tokenLimits.outputTokenLimit }
      : {}),
    ...(typeof supportsVision === "boolean" ? { supportsVision } : {}),
    ...(typeof isFree === "boolean" ? { isFree } : {}),
    ...(generationConfig && generationConfig.preset ? { generationConfig } : {}),
    ...(typeof extraMeta?.dimensions === "number" && extraMeta.dimensions > 0
      ? { dimensions: extraMeta.dimensions }
      : {}),
    ...(Array.isArray(extraMeta?.supportedInputTypes)
      ? { supportedInputTypes: extraMeta.supportedInputTypes }
      : {}),
    ...(typeof extraMeta?.modelType === "string" ? { modelType: extraMeta.modelType } : {}),
    ...operatorThinkingMark(extraMeta?.supportsThinking === true),
  };
  models.push(model);
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('customModels', ?, ?)"
  ).run(providerId, JSON.stringify(models));
  finishModelCatalogWriteWithBackup();
  notifyQuotaCombosForProvider(providerId);
  return model;
}

/**
 * Replace the entire custom models list for a provider.
 * Preserves per-model compatibility overrides for models that still exist.
 */
export async function replaceCustomModels(
  providerId: string,
  models: Array<{
    id: string;
    name?: string;
    source?: string;
    apiFormat?: string;
    supportedEndpoints?: string[];
    inputTokenLimit?: number;
    outputTokenLimit?: number;
    description?: string;
    supportsThinking?: boolean;
    targetFormat?: string;
    generationConfig?: { preset?: string };
    isFree?: boolean;
  }>,
  { allowEmpty = false }: { allowEmpty?: boolean } = {}
) {
  // Guard: skip destructive clear when the caller hasn't explicitly opted in.
  // This prevents callers from wiping manually added models when the
  // upstream /models endpoint fails, times out, or returns an empty list.
  if (models.length === 0 && !allowEmpty) {
    const existing = await getCustomModels(providerId);
    return Array.isArray(existing) ? existing : [];
  }

  const db = getDbInstance();
  const existing = await getCustomModels(providerId);
  const existingMap = new Map<string, JsonRecord>();
  if (Array.isArray(existing)) {
    for (const m of existing) {
      if (m && typeof m === "object" && m.id) existingMap.set(m.id, m);
    }
  }

  // Merge: keep existing per-model compat flags if model still exists
  const merged = models.map((m) => {
    const prev = existingMap.get(m.id);
    // `customModels` is also the user-owned metadata overlay for a same-id
    // synced model. Preserve every defined field instead of maintaining a
    // lossy allowlist here (for example supportsVision and future capabilities).
    const definedModelMetadata = Object.fromEntries(
      Object.entries(m).filter(([, value]) => value !== undefined)
    );
    return {
      ...(prev || {}),
      ...definedModelMetadata,
      id: m.id,
      name: m.name || m.id,
      source: m.source || "auto-sync",
      apiFormat: m.apiFormat || (prev as any)?.apiFormat || "chat-completions",
      supportedEndpoints:
        (prev as any)?.endpointCapabilitySource === "operator"
          ? (prev as any).supportedEndpoints
          : m.supportedEndpoints || (prev as any)?.supportedEndpoints || ["chat"],
      endpointCapabilitySource:
        (prev as any)?.endpointCapabilitySource === "operator"
          ? "operator"
          : (m as any).endpointCapabilitySource ||
            (prev as any)?.endpointCapabilitySource ||
            "defaulted",
      // #2905: preserve a per-model targetFormat override (new value wins, else prev).
      ...(m.targetFormat
        ? { targetFormat: m.targetFormat }
        : (prev as any)?.targetFormat
          ? { targetFormat: (prev as any).targetFormat }
          : {}),
      // #9820: preserve a video job preset across auto-sync (new value wins,
      // else prev — so sync overwrites don't drop a job-config model).
      ...(m.generationConfig?.preset
        ? { generationConfig: { preset: m.generationConfig.preset } }
        : (prev as any)?.generationConfig?.preset
          ? { generationConfig: { preset: (prev as any).generationConfig.preset } }
          : {}),
      // Preserve metadata from provider API (or previous sync)
      ...(m.inputTokenLimit != null
        ? { inputTokenLimit: m.inputTokenLimit }
        : (prev as any)?.inputTokenLimit != null
          ? { inputTokenLimit: (prev as any).inputTokenLimit }
          : {}),
      ...(m.outputTokenLimit != null
        ? { outputTokenLimit: m.outputTokenLimit }
        : (prev as any)?.outputTokenLimit != null
          ? { outputTokenLimit: (prev as any).outputTokenLimit }
          : {}),
      ...(m.description != null
        ? { description: m.description }
        : (prev as any)?.description != null
          ? { description: (prev as any).description }
          : {}),
      ...(m.supportsThinking != null
        ? { supportsThinking: m.supportsThinking }
        : (prev as any)?.supportsThinking != null
          ? { supportsThinking: (prev as any).supportsThinking }
          : {}),
      // The operator's own mark outlives an import that says otherwise.
      ...operatorThinkingMark(hasOperatorThinkingMark(prev)),
      // Preserve existing compat flags
      ...(prev && (prev as any).normalizeToolCallId !== undefined
        ? { normalizeToolCallId: (prev as any).normalizeToolCallId }
        : {}),
      ...(prev && (prev as any).preserveOpenAIDeveloperRole !== undefined
        ? { preserveOpenAIDeveloperRole: (prev as any).preserveOpenAIDeveloperRole }
        : {}),
      ...(prev && (prev as any).preserveVideoUrl !== undefined
        ? { preserveVideoUrl: (prev as any).preserveVideoUrl }
        : {}),
      ...(prev && (prev as any).compatByProtocol
        ? { compatByProtocol: (prev as any).compatByProtocol }
        : {}),
      ...(prev && (prev as any).upstreamHeaders
        ? { upstreamHeaders: (prev as any).upstreamHeaders }
        : {}),
    };
  });

  if (merged.length === 0) {
    db.prepare("DELETE FROM key_value WHERE namespace = 'customModels' AND key = ?").run(
      providerId
    );
  } else {
    db.prepare(
      "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('customModels', ?, ?)"
    ).run(providerId, JSON.stringify(merged));
  }

  finishModelCatalogWriteWithBackup();
  notifyQuotaCombosForProvider(providerId);
  return merged;
}

/**
 * Remove provider-level models created by discovery/import while preserving
 * models the user added manually. Returns the removed model IDs.
 */
export async function deleteImportedCustomModels(providerId: string): Promise<string[]> {
  const db = getDbInstance();
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = 'customModels' AND key = ?")
    .get(providerId);
  const value = getKeyValue(row).value;
  if (!value) return [];

  const parsed = JSON.parse(value);
  if (!Array.isArray(parsed)) return [];

  const removed: JsonRecord[] = [];
  const retained = parsed.filter((model: JsonRecord) => {
    const source = typeof model?.source === "string" ? model.source.trim().toLowerCase() : "manual";
    const imported = source === "imported" || source === "api-sync" || source === "auto-sync";
    if (imported) removed.push(model);
    return !imported;
  });
  if (removed.length === 0) return [];

  if (retained.length === 0) {
    db.prepare("DELETE FROM key_value WHERE namespace = 'customModels' AND key = ?").run(
      providerId
    );
  } else {
    db.prepare("UPDATE key_value SET value = ? WHERE namespace = 'customModels' AND key = ?").run(
      JSON.stringify(retained),
      providerId
    );
  }

  const removedIds = removed.flatMap((model) =>
    typeof model.id === "string" && model.id ? [model.id] : []
  );
  for (const modelId of removedIds) removeModelCompatOverride(providerId, modelId);
  finishModelCatalogWriteWithBackup();
  notifyQuotaCombosForProvider(providerId);
  return removedIds;
}

export async function removeCustomModel(providerId: string, modelId: string) {
  const db = getDbInstance();
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = 'customModels' AND key = ?")
    .get(providerId);
  if (!row) return false;

  const value = getKeyValue(row).value;
  if (!value) return false;
  const models = JSON.parse(value);
  const before = models.length;
  const filtered = models.filter((m: JsonRecord) => m.id !== modelId);

  if (filtered.length === before) return false;

  if (filtered.length === 0) {
    db.prepare("DELETE FROM key_value WHERE namespace = 'customModels' AND key = ?").run(
      providerId
    );
  } else {
    db.prepare("UPDATE key_value SET value = ? WHERE namespace = 'customModels' AND key = ?").run(
      JSON.stringify(filtered),
      providerId
    );
  }

  removeModelCompatOverride(providerId, modelId);
  finishModelCatalogWriteWithBackup();
  notifyQuotaCombosForProvider(providerId);
  return true;
}

// syncedAvailableModels keys are `<providerId>:<connectionId>`.
export async function getSyncedAvailableModelsForConnection(
  providerId: string,
  connectionId: string
): Promise<SyncedAvailableModel[]> {
  return readSyncedAvailableModelsForConnection(providerId, connectionId);
}

function readSyncedAvailableModelsForConnection(
  providerId: string,
  connectionId: string
): SyncedAvailableModel[] {
  const db = getDbInstance();
  const key = `${providerId}:${connectionId}`;
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = 'syncedAvailableModels' AND key = ?")
    .get(key);
  const value = getKeyValue(row).value;
  if (!value) return [];
  try {
    const models = JSON.parse(value);
    return normalizeSyncedAvailableModels(models, providerId);
  } catch {
    return [];
  }
}

/** Read only the active selected Antigravity account's fresh catalog, never its siblings. */
export async function getFreshAntigravityModelsForConnection(
  connectionId: string
): Promise<SyncedAvailableModel[]> {
  const row = getDbInstance()
    .prepare(
      `SELECT provider, synced_models_at AS syncedModelsAt FROM provider_connections
       WHERE id = ? AND is_active = 1 AND provider IN ('antigravity', 'agy')`
    )
    .get(connectionId) as { provider: string; syncedModelsAt: string | null } | undefined;
  if (!row || !isSyncedAtFresh(row.syncedModelsAt)) return [];
  return getSyncedAvailableModelsForConnection(row.provider, connectionId);
}

export async function getSyncedAvailableModels(
  providerId: string
): Promise<SyncedAvailableModel[]> {
  const db = getDbInstance();
  const rows = db
    .prepare(
      "SELECT key, value FROM key_value WHERE namespace = 'syncedAvailableModels' AND key LIKE ?"
    )
    .all(`${providerId}:%`);
  const map = new Map<string, SyncedAvailableModel>();
  for (const row of rows) {
    const { key, value } = getKeyValue(row);
    if (!key || value === null) continue;
    try {
      const models = normalizeSyncedAvailableModels(JSON.parse(value), providerId);
      for (const m of models) {
        if (m.id) map.set(m.id, m);
      }
    } catch (error) {
      // Native namespace merges must not let one account erase healthy metadata.
      if (canonicalKimiProvider(providerId) !== "kimi") throw error;
    }
  }
  return Array.from(map.values());
}

/** OpenCode and OpenCode Zen synced ids. Excludes opencode-go (`opencode%` would match it). */
export function readSyncedOpencodeFamilyModelIds(): Set<string> {
  const ids = new Set<string>();
  const rows = getDbInstance()
    .prepare(
      "SELECT value FROM key_value WHERE namespace = 'syncedAvailableModels' AND (key LIKE ? OR key LIKE ?)"
    )
    .all("opencode:%", "opencode-zen:%");
  for (const row of rows) {
    const { value } = getKeyValue(row);
    if (!value) continue;
    try {
      for (const model of normalizeSyncedAvailableModels(JSON.parse(value))) {
        if (model.id) ids.add(model.id);
      }
    } catch {
      // A malformed blob must not sink the rest of the catalog.
    }
  }
  return ids;
}

export async function getSyncedAvailableModelsByConnection(
  providerId: string
): Promise<SyncedAvailableModelsByConnection> {
  return readSyncedModelsByConnection(getDbInstance(), providerId);
}

const memoSyncedAutoRow = createCatalogRowMemo<SyncedAvailableModel[]>();
const memoCustomAutoRow = createCatalogRowMemo<unknown>();

/** Catalog input for the virtual auto-combo factory. Consumers must not mutate the rows. */
export function readAutoComboModelCatalog(providerId: string) {
  const db = getDbInstance();
  const storedByConnection = readSyncedModelsByConnection(db, providerId, true);
  const customValue = readCustomModelValue(db, providerId);
  const rawCustomModels = customValue
    ? memoCustomAutoRow(db, providerId, customValue, () =>
        parseCustomModels(providerId, customValue)
      )
    : [];
  return { storedByConnection, rawCustomModels };
}

function readSyncedModelsByConnection(
  db: ReturnType<typeof getDbInstance>,
  providerId: string,
  reuseDecodedRows = false
): SyncedAvailableModelsByConnection {
  const prefix = `${providerId}:`;
  // The default BINARY collation orders ':' immediately before ';'. A bound key
  // range uses both columns of the primary key without LIKE's wildcard planning.
  const rows = db
    .prepare(
      "SELECT key, value FROM key_value WHERE namespace = 'syncedAvailableModels' AND key >= ? AND key < ? ORDER BY key"
    )
    .all(prefix, `${providerId};`);
  const result: SyncedAvailableModelsByConnection = {};
  for (const row of rows) {
    const { key, value } = getKeyValue(row);
    if (!key || value === null || !key.startsWith(prefix)) continue;
    try {
      const connectionId = key.slice(prefix.length);
      const decode = () => normalizeSyncedAvailableModels(JSON.parse(value), providerId);
      result[connectionId] = reuseDecodedRows
        ? memoSyncedAutoRow(db, key, value, decode)
        : decode();
    } catch {
      Object.defineProperty(result, SYNCED_AVAILABLE_MODELS_MALFORMED, {
        value: true,
        enumerable: false,
      });
    }
  }
  return result;
}

export async function getAllSyncedAvailableModels(): Promise<
  Record<string, SyncedAvailableModel[]>
> {
  const db = getDbInstance();
  const rows = db
    .prepare("SELECT key, value FROM key_value WHERE namespace = 'syncedAvailableModels'")
    .all();
  // Group by providerId (before the colon)
  const byProvider = new Map<string, Map<string, SyncedAvailableModel>>();
  for (const row of rows) {
    const { key, value } = getKeyValue(row);
    if (!key || value === null) continue;
    const providerId = key.split(":")[0];
    if (!byProvider.has(providerId)) byProvider.set(providerId, new Map());
    const models = normalizeSyncedAvailableModels(JSON.parse(value), providerId);
    const map = byProvider.get(providerId)!;
    for (const m of models) {
      if (m.id) map.set(m.id, m);
    }
  }
  const result: Record<string, SyncedAvailableModel[]> = {};
  for (const [providerId, map] of byProvider) {
    result[providerId] = Array.from(map.values());
  }
  return result;
}

/**
 * Find active providers whose synchronized catalog contains an exact model ID.
 *
 * This keeps request-time inference aligned with the same connection-scoped
 * syncedAvailableModels data used by /v1/models without loading every model list
 * into application memory for each request.
 *
 * Providers come back in the order of their oldest active connection, whether or not that
 * connection lists the model, so the provider the user connected first leads (KEA-6305). The
 * model only decides which providers are eligible. Providers whose first connections were
 * created at the same instant are ordered by provider id, which keeps the order stable.
 */
export async function getActiveProvidersWithSyncedModel(modelId: string): Promise<string[]> {
  if (!modelId) return [];

  const db = getDbInstance();
  const rows = db
    .prepare(
      `SELECT eligible.provider AS provider FROM (
       SELECT pc.provider AS provider
       FROM provider_connections pc
       JOIN key_value kv
         ON kv.namespace = 'syncedAvailableModels'
        AND (kv.key = pc.provider || ':' || pc.id
          OR (pc.provider IN ('kimi','moonshot') AND kv.key IN ('kimi:' || pc.id,'moonshot:' || pc.id)))
       JOIN json_each(CASE WHEN json_valid(kv.value) THEN kv.value ELSE '[]' END) synced_model
       WHERE pc.is_active = 1
         AND COALESCE(
           json_extract(synced_model.value, '$.id'),
           json_extract(synced_model.value, '$.name'),
           json_extract(synced_model.value, '$.model')
         ) = ?
       UNION
       SELECT pc.provider AS provider
       FROM provider_connections pc
       JOIN key_value kv
         ON kv.namespace = 'customModels'
        AND (kv.key = pc.provider OR (pc.provider IN ('kimi','moonshot') AND kv.key IN ('kimi','moonshot')))
       JOIN json_each(CASE WHEN json_valid(kv.value) THEN kv.value ELSE '[]' END) custom_model
       WHERE pc.is_active = 1
         AND COALESCE(
           json_extract(custom_model.value, '$.id'),
           json_extract(custom_model.value, '$.name'),
           json_extract(custom_model.value, '$.model')
         ) = ?
       ) eligible
       ORDER BY (
         SELECT MIN(oldest.created_at)
         FROM provider_connections oldest
         WHERE oldest.provider = eligible.provider AND oldest.is_active = 1
       ), eligible.provider`
    )
    .all(modelId, modelId) as Array<{ provider?: unknown }>;

  return rows
    .map((row) => row.provider)
    .filter((provider): provider is string => typeof provider === "string" && provider.length > 0)
    .filter(
      (provider) =>
        !isRetiredGitHubCopilotModelId(provider, modelId) &&
        !isAntigravityClientOnlyModelId(provider, modelId)
    );
}

/**
 * Replace the model list for a specific connection.
 * Key format: '<providerId>:<connectionId>'
 */
export async function replaceSyncedAvailableModelsForConnection(
  providerId: string,
  connectionId: string,
  models: SyncedAvailableModelInput[]
): Promise<SyncedAvailableModel[]> {
  const key = `${providerId}:${connectionId}`;
  const normalizedModels = normalizeSyncedAvailableModels(models, providerId);
  const applied = withCodexConnectionWrite(connectionId, () => {
    persistCanonicalSyncedAvailableModels(key, normalizedModels, normalizeSyncedAvailableModels);
    // Catalog and sync timestamp belong to one operation/owner and commit together.
    if (connectionId) touchConnectionSyncedModelsAt(connectionId);
    return true;
  });
  if (!applied) throw new StaleCodexOperationError();
  notifyQuotaCombosForProvider(providerId);
  // Return the full unioned list for the provider
  return getSyncedAvailableModels(providerId);
}

/**
 * Remove models from the stored list of one connection and return how many it removed.
 *
 * A cleanup learned nothing from the provider, so it keeps the sync time: a renewed time makes an
 * expired catalog authoritative again. It reads the current rows in the same transaction as the
 * write, so a catalog that another refresh stored in the meantime is not replaced by an old copy.
 */
export async function removeSyncedAvailableModelsForConnection(
  providerId: string,
  connectionId: string,
  modelIds: Iterable<string>
): Promise<number> {
  const remove = new Set(modelIds);
  const key = `${providerId}:${connectionId}`;
  const removed = withCodexConnectionWrite(connectionId, () => {
    const current = readSyncedAvailableModelsForConnection(providerId, connectionId);
    const kept = current.filter((model) => !remove.has(model.id));
    if (kept.length === current.length) return 0;
    persistCanonicalSyncedAvailableModels(key, kept, normalizeSyncedAvailableModels);
    return current.length - kept.length;
  });
  if (removed === null) throw new StaleCodexOperationError();
  if (removed > 0) notifyQuotaCombosForProvider(providerId);
  return removed;
}

/**
 * Remove a single synced available model from all connections of a provider.
 * Returns true if the model was found and removed from at least one connection.
 */
export async function removeSyncedAvailableModel(
  providerId: string,
  modelId: string
): Promise<boolean> {
  const db = getDbInstance();
  const prefix = `${providerId}:`;
  const rows = db
    .prepare(
      "SELECT key, value FROM key_value WHERE namespace = 'syncedAvailableModels' AND key LIKE ?"
    )
    .all(`${prefix}%`);

  let removedAny = false;
  const removeModel = db.transaction(() => {
    for (const row of rows) {
      const { key, value } = getKeyValue(row);
      if (!key || value === null) continue;

      let parsedModels: unknown;
      try {
        parsedModels = JSON.parse(value);
      } catch (error) {
        console.warn(`[DB] Skipping malformed syncedAvailableModels entry for key ${key}:`, error);
        continue;
      }

      const models = normalizeSyncedAvailableModels(parsedModels, providerId);
      const filtered = models.filter((m) => m.id !== modelId);
      if (filtered.length !== models.length) {
        removedAny = true;
        if (filtered.length === 0) {
          db.prepare(
            "DELETE FROM key_value WHERE namespace = 'syncedAvailableModels' AND key = ?"
          ).run(key);
        } else {
          db.prepare(
            "UPDATE key_value SET value = ? WHERE namespace = 'syncedAvailableModels' AND key = ?"
          ).run(JSON.stringify(filtered), key);
        }
      }
    }
  });

  removeModel();
  if (removedAny) {
    finishSyncedAvailableModelsWrite(providerId);
    notifyQuotaCombosForProvider(providerId);
  }
  return removedAny;
}

export async function deleteSyncedAvailableModelsForConnection(
  providerId: string,
  connectionId: string
): Promise<SyncedAvailableModel[]> {
  const db = getDbInstance();
  const key = `${providerId}:${connectionId}`;
  const result = db
    .prepare("DELETE FROM key_value WHERE namespace = 'syncedAvailableModels' AND key = ?")
    .run(key);
  if (result.changes > 0) {
    finishSyncedAvailableModelsWrite(providerId);
    notifyQuotaCombosForProvider(providerId);
  }
  return getSyncedAvailableModels(providerId);
}

/**
 * Clean model state after a provider connection has been deleted. Imported
 * provider-level models are removed only when no sibling connection remains.
 */
export async function cleanupProviderModelsAfterConnectionDelete(
  providerId: string,
  connectionId: string
): Promise<{
  remainingConnections: number;
  removedImportedModelIds: string[];
  remainingSyncedModels: SyncedAvailableModel[];
}> {
  const remainingSyncedModels = await deleteSyncedAvailableModelsForConnection(
    providerId,
    connectionId
  );
  const remainingConnections = getProviderConnectionsCount({ provider: providerId });
  const removedImportedModelIds =
    remainingConnections === 0 ? await deleteImportedCustomModels(providerId) : [];

  return { remainingConnections, removedImportedModelIds, remainingSyncedModels };
}

export async function deleteSyncedAvailableModelsForProvider(providerId: string): Promise<number> {
  const changes = await deleteSyncedAvailableModelsForProviderInternal(providerId);
  if (changes > 0) notifyQuotaCombosForProvider(providerId);
  return changes;
}

/** Prune synced rows whose connection id is not in `allowedConnectionIds`. Returns keys deleted. */
export async function pruneStaleSyncedAvailableModelsForProvider(
  providerId: string,
  allowedConnectionIds: string[]
): Promise<number> {
  const db = getDbInstance();
  if (allowedConnectionIds.length === 0) {
    return deleteSyncedAvailableModelsForProvider(providerId);
  }
  const placeholders = allowedConnectionIds.map(() => "?").join(",");
  const keyPrefix = `${providerId}:`;
  const allowedKeys = allowedConnectionIds.map((id) => `${providerId}:${id}`);
  const result = db
    .prepare(
      `DELETE FROM key_value WHERE namespace = 'syncedAvailableModels' AND key LIKE ? AND key NOT IN (${placeholders})`
    )
    .run(`${keyPrefix}%`, ...allowedKeys);
  const changes = Number(result.changes || 0);
  if (changes > 0) {
    finishSyncedAvailableModelsWrite(providerId);
    notifyQuotaCombosForProvider(providerId);
  }
  return changes;
}

/**
 * Apply a tri-state boolean override from `updates` onto `next`:
 * field absent → keep whatever `next` already carries; explicit `null` → clear
 * the override (callers fall back to their heuristic); anything else → persist
 * the coerced boolean.
 */
function applyTriStateBooleanOverride(
  next: JsonRecord,
  updates: Record<string, unknown>,
  field: string
): void {
  if (!Object.prototype.hasOwnProperty.call(updates, field)) return;
  if (updates[field] === null) {
    delete next[field];
    return;
  }
  next[field] = Boolean(updates[field]);
}

function partitionLegacyCustomModels(
  models: JsonRecord[],
  canonicalModelId: string,
  matchesLegacyId: (id: string) => boolean
) {
  const legacyRows: JsonRecord[] = [];
  const legacyIds: string[] = [];
  const kept: JsonRecord[] = [];
  let canonicalIndex = -1;

  for (const entry of models) {
    const id = typeof entry?.id === "string" ? entry.id : "";
    if (id === canonicalModelId) {
      canonicalIndex = kept.length;
      kept.push(entry);
    } else if (id && matchesLegacyId(id)) {
      legacyRows.push(entry);
      legacyIds.push(id);
    } else {
      kept.push(entry);
    }
  }
  return { legacyRows, legacyIds, kept, canonicalIndex };
}

function mergeLegacyCustomModelRows(
  legacyRows: JsonRecord[],
  canonicalModelId: string,
  existingCanonical?: JsonRecord
): JsonRecord {
  const merged = legacyRows.reduce<JsonRecord>((acc, legacy) => {
    const normalized = legacy.name === legacy.id ? { ...legacy, name: canonicalModelId } : legacy;
    return { ...acc, ...normalized };
  }, {});
  return { ...merged, ...existingCanonical, id: canonicalModelId };
}

/**
 * Migrate any legacy custom-model row(s) whose id matches `matchesLegacyId`
 * (for example an alias- or node-prefixed row written before normalization)
 * onto `canonicalModelId` so subsequent updates or visibility toggles mutate
 * one normalized row instead of leaving a stale prefixed duplicate behind.
 * Existing canonical fields take precedence over legacy fields; a legacy name
 * equal to its old id updates to `canonicalModelId`. Returns the migrated
 * legacy ids (empty when nothing changed).
 */
export async function reconcileLegacyCustomModelIds(
  providerId: string,
  canonicalModelId: string,
  matchesLegacyId: (id: string) => boolean
): Promise<string[]> {
  const db = getDbInstance();
  const value = readCustomModelValue(db, providerId);
  if (!value) return [];

  const models: JsonRecord[] = JSON.parse(value);
  if (!Array.isArray(models)) return [];

  const { legacyRows, legacyIds, kept, canonicalIndex } = partitionLegacyCustomModels(
    models,
    canonicalModelId,
    matchesLegacyId
  );
  if (legacyRows.length === 0) return [];

  const merged = mergeLegacyCustomModelRows(
    legacyRows,
    canonicalModelId,
    canonicalIndex !== -1 ? kept[canonicalIndex] : undefined
  );
  if (canonicalIndex !== -1) kept[canonicalIndex] = merged;
  else kept.push(merged);

  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('customModels', ?, ?)"
  ).run(providerId, JSON.stringify(kept));
  finishModelCatalogWriteWithBackup();
  notifyQuotaCombosForProvider(providerId);
  return legacyIds;
}

export async function updateCustomModel(
  providerId: string,
  modelId: string,
  updates: Record<string, unknown> = {},
  options: { createIfMissing?: boolean } = {}
) {
  const db = getDbInstance();
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = 'customModels' AND key = ?")
    .get(providerId);

  const value = row ? getKeyValue(row).value : null;
  const models: JsonRecord[] = value ? JSON.parse(value) : [];
  let index = models.findIndex((m: JsonRecord) => m.id === modelId);

  if (index === -1) {
    if (!options.createIfMissing) return null;
    // A model discovered via sync/passthrough (syncedAvailableModels) has no
    // customModels row until an operator explicitly overrides one of its
    // fields -- PUT /api/provider-models is exactly that "set an override"
    // action, so upsert here (same default shape as addCustomModel()) instead
    // of 404ing on the very save it exists to serve. Observed live: a
    // llama.cpp connection's auto-discovered embedding model had no way to be
    // marked "supports embeddings" because it had never been explicitly
    // imported as a custom model first.
    // Endpoint-only edits are virtual overlays, not manually declared chat
    // models. Do not persist guessed name/apiFormat fields: doing so would
    // overwrite the real synced metadata when catalog rows are merged.
    const singleField = Object.keys(updates).length === 1;
    if (singleField && "supportedEndpoints" in updates) {
      models.push({ id: modelId, source: "endpoint-override" });
    } else if (singleField && "supportsVision" in updates) {
      // #23363: a "Vision capable" toggle is the same kind of overlay. A guessed
      // apiFormat or ["chat"] endpoint list would replace the discovered protocol
      // and endpoint tags of the model it only marks as vision-capable.
      // Clearing (`null`) with no row has nothing to clear here: return null so
      // the route's compat-only path clears the legacy override instead of
      // leaving an empty manual row behind.
      if (updates.supportsVision === null) return null;
      models.push({ id: modelId, name: modelId, source: "manual" });
    } else {
      models.push({
        id: modelId,
        name: modelId,
        source: "manual",
        apiFormat: "chat-completions",
        supportedEndpoints: ["chat"],
      });
    }
    index = models.length - 1;
  }

  const current = models[index];
  const currentCompat = (current as JsonRecord).compatByProtocol as CompatByProtocolMap | undefined;
  let mergedCompat: CompatByProtocolMap | undefined = currentCompat;
  if (
    updates.compatByProtocol !== undefined &&
    typeof updates.compatByProtocol === "object" &&
    updates.compatByProtocol !== null &&
    !Array.isArray(updates.compatByProtocol)
  ) {
    mergedCompat = deepMergeCompatByProtocol(
      currentCompat,
      updates.compatByProtocol as Partial<
        Record<ModelCompatProtocolKey, Partial<ModelCompatPerProtocol>>
      >
    );
    if (!compatByProtocolHasEntries(mergedCompat)) mergedCompat = undefined;
  }

  const next: JsonRecord = {
    ...current,
    ...(updates.modelName !== undefined ? { name: updates.modelName || current.name } : {}),
    ...(updates.apiFormat !== undefined ? { apiFormat: updates.apiFormat } : {}),
    ...(updates.supportedEndpoints !== undefined
      ? { supportedEndpoints: updates.supportedEndpoints }
      : {}),
    ...(updates.normalizeToolCallId !== undefined
      ? { normalizeToolCallId: Boolean(updates.normalizeToolCallId) }
      : {}),
    ...(updates.isHidden !== undefined ? { isHidden: Boolean(updates.isHidden) } : {}),
  };
  // #2905: `null` clears the per-model targetFormat override back to the provider default.
  if (updates.targetFormat !== undefined) {
    if (updates.targetFormat) next.targetFormat = updates.targetFormat;
    else delete next.targetFormat;
  }
  applyTriStateBooleanOverride(next, updates, "preserveOpenAIDeveloperRole");
  applyTriStateBooleanOverride(next, updates, "preserveVideoUrl");
  // #1904: manual vision-capability override — `null` clears back to the
  // id-based heuristic in getCustomVisionCapabilityFields().
  applyTriStateBooleanOverride(next, updates, "supportsVision");
  // Opt-in mark: only `true` is stored; `false` and `null` both take it back (never an inert false).
  if (Object.prototype.hasOwnProperty.call(updates, "supportsThinking")) {
    applyOperatorThinkingMark(next, updates.supportsThinking === true);
  }
  applyTriStateBooleanOverride(next, updates, "isFree");
  // Per-model call-log payload retention — `null` clears back to logging-ON.
  applyTriStateBooleanOverride(next, updates, "noLog");
  if (updates.supportedEndpoints !== undefined) {
    next.endpointCapabilitySource = "operator";
  }
  if (updates.compatByProtocol !== undefined) {
    if (mergedCompat && compatByProtocolHasEntries(mergedCompat)) {
      next.compatByProtocol = mergedCompat;
    } else {
      delete next.compatByProtocol;
    }
  }

  if (Object.prototype.hasOwnProperty.call(updates, "upstreamHeaders")) {
    const uh = updates.upstreamHeaders;
    if (uh === null || uh === undefined) {
      delete next.upstreamHeaders;
    } else if (typeof uh === "object" && !Array.isArray(uh)) {
      const s = sanitizeUpstreamHeadersMap(uh as Record<string, unknown>);
      if (Object.keys(s).length === 0) delete next.upstreamHeaders;
      else next.upstreamHeaders = s;
    }
  }

  // #9820: optional video-generation job preset. Mirrors the upstreamHeaders
  // pattern: `null`/`undefined` clears a previously set preset; a well-formed
  // object replaces it verbatim.
  if (Object.prototype.hasOwnProperty.call(updates, "generationConfig")) {
    const gc = updates.generationConfig;
    if (gc === null || gc === undefined) {
      delete next.generationConfig;
    } else if (typeof gc === "object" && !Array.isArray(gc)) {
      next.generationConfig = gc;
    }
  }

  models[index] = next;

  // INSERT OR REPLACE (not UPDATE): the createIfMissing path above may be
  // writing this provider's customModels row for the first time, and an
  // UPDATE...WHERE would silently match zero rows in that case.
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('customModels', ?, ?)"
  ).run(providerId, JSON.stringify(models));

  finishModelCatalogWriteWithBackup();
  return next;
}

/**
 * Reset ONLY endpoint tags to the latest discovered catalog. This deliberately
 * preserves visibility, aliases, output limits and other operator settings.
 * The row created solely for endpoint editing is removed entirely.
 */
export async function resetModelEndpointOverride(
  providerId: string,
  modelId: string
): Promise<boolean> {
  const db = getDbInstance();
  const rows = await getCustomModels(providerId);
  if (!Array.isArray(rows)) return false;
  const index = rows.findIndex((row) => row.id === modelId);
  if (index < 0 || rows[index].endpointCapabilitySource !== "operator") return false;
  const discovered = (await getSyncedAvailableModels(providerId)).find((m) => m.id === modelId);
  if (!discovered) return false;

  if (rows[index].source === "endpoint-override") {
    rows.splice(index, 1);
  } else {
    rows[index] = {
      ...rows[index],
      supportedEndpoints: discovered.supportedEndpoints || ["chat"],
      endpointCapabilitySource: discovered.endpointCapabilitySource || "defaulted",
    };
  }
  if (rows.length === 0) {
    db.prepare("DELETE FROM key_value WHERE namespace = 'customModels' AND key = ?").run(
      providerId
    );
  } else {
    db.prepare(
      "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('customModels', ?, ?)"
    ).run(providerId, JSON.stringify(rows));
  }
  finishModelCatalogWriteWithBackup();
  notifyQuotaCombosForProvider(providerId);
  return true;
}

/**
 * A provider's custom rows for a read-only lookup on the request path. The text is decoded again
 * only when it changes, so an imported catalog of hundreds of rows does not cost every request.
 */
function readCustomRowsForLookup(providerId: string): unknown {
  try {
    const db = getDbInstance();
    const value = readCustomModelValue(db, providerId);
    if (!value) return null;
    return memoCustomAutoRow(db, providerId, value, () => parseCustomModels(providerId, value));
  } catch {
    return null;
  }
}

/**
 * Token limits set on a custom model. A row that a model import wrote holds discovery data,
 * not the operator's statement, so it does not count. `bulk` holds already-read rows.
 */
export function getCustomModelTokenLimits(
  providerIds: string[],
  modelId: string | null,
  bulk?: Readonly<Record<string, unknown>>
): { input: number | null; output: number | null } {
  let row: JsonRecord | null = null;
  for (const id of providerIds) {
    if (row || !modelId) break;
    row = findModelRow(bulk ? bulk[id] : readCustomRowsForLookup(id), modelId);
  }
  const imported = ["imported", "api-sync", "auto-sync"].includes(String(row?.source));
  const limit = (value: unknown) =>
    !imported && typeof value === "number" && value > 0 ? value : null;
  return { input: limit(row?.inputTokenLimit), output: limit(row?.outputTokenLimit) };
}

/** Single custom model row from key_value customModels, or null */
export function getCustomModelRow(providerId: string, modelId: string): JsonRecord | null {
  const db = getDbInstance();
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = 'customModels' AND key = ?")
    .get(providerId);
  const value = getKeyValue(row).value;
  if (!value) return null;
  try {
    return findModelRow(JSON.parse(value) as unknown, modelId);
  } catch {
    return null;
  }
}

function findModelRow(models: unknown, modelId: string): JsonRecord | null {
  if (!Array.isArray(models)) return null;
  const isIdMatch = (x: unknown, id: string): boolean => {
    if (!x || typeof x !== "object" || Array.isArray(x)) return false;
    return (x as { id?: string }).id === id;
  };
  // #7364: exact match first; case-insensitive fallback so "glm-4.6V" resolves a
  // custom model saved as "glm-4.6v" (see lookupCustomModelMeta in
  // src/sse/services/model.ts for the sibling lookup this mirrors).
  const m = (models.find((x: unknown) => isIdMatch(x, modelId)) ??
    models.find(
      (x: unknown) =>
        x &&
        typeof x === "object" &&
        !Array.isArray(x) &&
        typeof (x as { id?: string }).id === "string" &&
        ((x as { id: string }).id as string).toLowerCase() === modelId.toLowerCase()
    )) as JsonRecord | undefined;
  return m ?? null;
}

type NormalizeFlagSource = {
  normalizeToolCallId?: unknown;
  compatByProtocol?: CompatByProtocolMap;
};

/**
 * Explicit normalizeToolCallId set on a custom-model row or compat override, if any:
 * the per-protocol slice wins over the top-level flag; `undefined` means "not set".
 */
function readExplicitNormalizeToolCallId(
  row: NormalizeFlagSource | null | undefined,
  protocol: string | null
): boolean | undefined {
  if (!row) return undefined;
  const pc = protocol ? row.compatByProtocol?.[protocol as keyof CompatByProtocolMap] : undefined;
  if (pc && Object.prototype.hasOwnProperty.call(pc, "normalizeToolCallId")) {
    return Boolean(pc.normalizeToolCallId);
  }
  if (Object.prototype.hasOwnProperty.call(row, "normalizeToolCallId")) {
    return Boolean(row.normalizeToolCallId);
  }
  return undefined;
}

/**
 * Whether call-log payloads must be withheld for this provider/model.
 * Custom model row wins; otherwise the compat override. Per-protocol
 * `compatByProtocol[sourceFormat].noLog` wins over the top-level flag.
 * Returns `undefined` when no explicit value is set anywhere — the caller
 * ORs it into the precedence chain, so "unset" must not become `false`.
 */
export function getModelNoLog(
  providerId: string,
  modelId: string,
  sourceFormat?: string | null
): boolean | undefined {
  const protocol = sourceFormat && isCompatProtocolKey(sourceFormat) ? sourceFormat : null;
  const readNoLog = (
    row: { noLog?: unknown; compatByProtocol?: CompatByProtocolMap } | null | undefined
  ) => {
    if (!row) return undefined;
    const pc = protocol ? row.compatByProtocol?.[protocol as keyof CompatByProtocolMap] : undefined;
    if (pc && Object.prototype.hasOwnProperty.call(pc, "noLog")) return Boolean(pc.noLog);
    if (Object.prototype.hasOwnProperty.call(row, "noLog")) return Boolean(row.noLog);
    return undefined;
  };
  const fromCustom = readNoLog(getCustomModelRow(providerId, modelId));
  if (fromCustom !== undefined) return fromCustom;
  const co = readCompatList(providerId).find((e) => e.id === modelId);
  return readNoLog(co);
}

/**
 * Whether the given provider/model has "normalize tool call id" (9-char Mistral-style) enabled.
 * Custom model row wins; otherwise {@link getModelCompatOverrides}.
 * When `sourceFormat` is one of `openai` | `openai-responses` | `claude`, per-protocol
 * `compatByProtocol[sourceFormat].normalizeToolCallId` overrides legacy top-level flag.
 * If neither custom model nor compat override sets an explicit value, defaults to true for
 * provider "mistral" (whose API enforces 9-character alphanumeric IDs) and false for all other providers.
 *
 * @param providerId - Target provider identifier (e.g. "mistral", "openai").
 * @param modelId - Target model identifier.
 * @param sourceFormat - Client source format key (e.g. "openai", "claude").
 * @returns Whether tool call ID normalization to 9-char alphanumeric format is enabled.
 */
export function getModelNormalizeToolCallId(
  providerId: string,
  modelId: string,
  sourceFormat?: string | null
): boolean {
  const protocol = sourceFormat && isCompatProtocolKey(sourceFormat) ? sourceFormat : null;
  const m = getCustomModelRow(providerId, modelId) as NormalizeFlagSource | null;
  const fromCustom = readExplicitNormalizeToolCallId(m, protocol);
  if (fromCustom !== undefined) return fromCustom;

  const co = readCompatList(providerId).find((e) => e.id === modelId) as
    NormalizeFlagSource | undefined;
  const fromOverride = readExplicitNormalizeToolCallId(co, protocol);
  if (fromOverride !== undefined) return fromOverride;

  return isMistralProvider(providerId);
}

/**
 * Explicit preserve-openai-developer preference for this provider/model.
 * `undefined` = unset → routing keeps legacy default (preserve developer for OpenAI format).
 * `false` = map developer → system (e.g. MiniMax). `true` = keep developer.
 * Per-protocol overrides live under `compatByProtocol[sourceFormat]` when `sourceFormat` matches.
 */
export function getModelPreserveOpenAIDeveloperRole(
  providerId: string,
  modelId: string,
  sourceFormat?: string | null
): boolean | undefined {
  const m = getCustomModelRow(providerId, modelId);
  const protocol = sourceFormat && isCompatProtocolKey(sourceFormat) ? sourceFormat : null;

  if (m) {
    if (protocol) {
      const pc = (m.compatByProtocol as CompatByProtocolMap | undefined)?.[protocol];
      if (pc && Object.prototype.hasOwnProperty.call(pc, "preserveOpenAIDeveloperRole")) {
        return Boolean(pc.preserveOpenAIDeveloperRole);
      }
    }
    if (Object.prototype.hasOwnProperty.call(m, "preserveOpenAIDeveloperRole")) {
      return Boolean(m.preserveOpenAIDeveloperRole);
    }
    return undefined;
  }
  const co = readCompatList(providerId).find((e) => e.id === modelId);
  if (protocol && co?.compatByProtocol?.[protocol]) {
    const pc = co.compatByProtocol[protocol]!;
    if (Object.prototype.hasOwnProperty.call(pc, "preserveOpenAIDeveloperRole")) {
      return Boolean(pc.preserveOpenAIDeveloperRole);
    }
  }
  if (co && Object.prototype.hasOwnProperty.call(co, "preserveOpenAIDeveloperRole")) {
    return Boolean(co.preserveOpenAIDeveloperRole);
  }
  return undefined;
}

/**
 * Check if the model is flagged as hidden from the public catalog.
 * `modality` (default "chat") scopes the check to one endpoint/registry — see
 * {@link isOverrideHiddenForModality} — so an identically-ID'd model in a different
 * modality's registry (e.g. Chat vs Image, #12172) is not silently suppressed too.
 */
export function getModelIsHidden(
  providerId: string,
  modelId: string,
  modality: string = "chat"
): boolean {
  const m = getCustomModelRow(providerId, modelId);
  if (m && Object.prototype.hasOwnProperty.call(m, "isHidden")) {
    return Boolean(m.isHidden);
  }
  const co = readCompatList(providerId).find((e) => e.id === modelId);
  return isOverrideHiddenForModality(co, modality);
}

/**
 * Get a map of provider ID → set of hidden model IDs from all modelCompatOverrides
 * and customModels, scoped to one `modality` (default "chat", matching every
 * pre-#12172 caller's original chat-only intent). Used by auto-combo candidate
 * building to skip user-hidden models. Single bulk DB query — not N+1 per model.
 */
export function getHiddenModelsByProvider(modality: string = "chat"): Map<string, Set<string>> {
  // Combo routing reads this on every request. Every hide/show write ends in
  // finishModelCatalogWriteWithBackup(), which bumps the catalog version, so a version
  // change drops the cache at once; the TTL is only a backstop for a write that skips it.
  // Callers mutate what they get, so each call returns a fresh copy.
  const version = getModelCatalogCacheVersion();
  const now = Date.now();
  let hit = hiddenModelsCache.get(modality);
  if (!hit || hit.version !== version || hit.expiresAt <= now) {
    hit = {
      version,
      expiresAt: now + HIDDEN_MODELS_CACHE_TTL_MS,
      value: readHiddenModelsByProvider(modality),
    };
    hiddenModelsCache.set(modality, hit);
  }
  return new Map([...hit.value].map(([providerId, ids]) => [providerId, new Set(ids)]));
}

const HIDDEN_MODELS_CACHE_TTL_MS = 5_000;
const hiddenModelsCache = new Map<
  string,
  { version: number; expiresAt: number; value: Map<string, Set<string>> }
>();

function readHiddenModelsByProvider(modality: string): Map<string, Set<string>> {
  const db = getDbInstance();
  const visibilityByProvider = new Map<string, Map<string, boolean>>();
  const rows = db
    .prepare(
      "SELECT namespace, key, value FROM key_value WHERE namespace IN ('modelCompatOverrides', 'customModels')"
    )
    .all() as Array<{ namespace: string; key: string; value: string | null }>;

  for (const namespace of ["modelCompatOverrides", "customModels"]) {
    for (const row of rows) {
      if (row.namespace !== namespace || !row.value) continue;
      try {
        const parsed = JSON.parse(row.value);
        if (!Array.isArray(parsed)) continue;
        for (const entry of parsed) {
          if (!entry || typeof entry !== "object") continue;
          const modelId = (entry as { id?: unknown }).id;
          if (typeof modelId !== "string" || modelId.length === 0) continue;
          const record = entry as { isHidden?: unknown; hiddenModalities?: unknown };
          const hasHiddenInfo =
            Object.prototype.hasOwnProperty.call(record, "isHidden") ||
            (namespace === "modelCompatOverrides" &&
              record.hiddenModalities &&
              typeof record.hiddenModalities === "object");
          if (!hasHiddenInfo) continue;
          // #12172: customModels rows have no modality scope (single user-managed
          // entry) — legacy global isHidden applies to every modality unchanged.
          const isHidden =
            namespace === "modelCompatOverrides"
              ? isOverrideHiddenForModality(
                  {
                    isHidden: Boolean(record.isHidden),
                    hiddenModalities: record.hiddenModalities as
                      Record<string, boolean> | undefined,
                  },
                  modality
                )
              : Boolean(record.isHidden);
          let visibility = visibilityByProvider.get(row.key);
          if (!visibility) {
            visibility = new Map<string, boolean>();
            visibilityByProvider.set(row.key, visibility);
          }
          visibility.set(modelId, isHidden);
        }
      } catch {
        // Skip malformed entries
      }
    }
  }

  return new Map(
    [...visibilityByProvider].flatMap(([providerId, visibility]) => {
      const hiddenModels = [...visibility].flatMap(([modelId, isHidden]) => {
        if (!isHidden) return [];
        const canonicalId = resolveProviderModelAlias(providerId, modelId);
        return canonicalId && canonicalId !== modelId ? [modelId, canonicalId] : [modelId];
      });
      return hiddenModels.length > 0 ? [[providerId, new Set(hiddenModels)] as const] : [];
    })
  );
}

/**
 * Persist the hidden flag for a model. Stores the override on the custom-model
 * row when one exists, otherwise on the compat-override list. Setting
 * `hidden = false` is a no-op when the model is already visible.
 */
export function setModelIsHidden(
  providerId: string,
  modelId: string,
  hidden: boolean,
  modality?: string
): void {
  const customRow = getCustomModelRow(providerId, modelId);
  if (customRow) {
    if (hidden) {
      updateCustomModel(providerId, modelId, { isHidden: true });
    } else if (Object.prototype.hasOwnProperty.call(customRow, "isHidden")) {
      updateCustomModel(providerId, modelId, { isHidden: false });
    }
    return;
  }

  // #12172: a modality-scoped write never touches the legacy all-modalities
  // `isHidden` flag — it only sets/clears that one modality's override, so an
  // identically-ID'd model in a different modality's registry is unaffected.
  if (modality) {
    mergeModelCompatOverride(providerId, modelId, { isHidden: hidden, modality });
    return;
  }

  const list = readCompatList(providerId);
  const idx = list.findIndex((e) => e.id === modelId);
  if (hidden) {
    const prev = idx >= 0 ? list[idx] : { id: modelId };
    const next: ModelCompatOverride = { ...prev, id: modelId, isHidden: true };
    // #22042: a stale `hiddenModalities[modality] = false` would keep the model
    // visible to every reader, so a global hide drops the contradicting scopes.
    reconcileHiddenModalities(next, true);
    if (idx >= 0) list[idx] = next;
    else list.push(next);
    writeCompatList(providerId, list);
    return;
  }

  if (idx < 0) return;
  const entry = list[idx];
  delete entry.isHidden;
  // #22042 mirror: a scoped `true` left behind would keep a "show everywhere"
  // no-op, so drop the scopes that contradict the global visible state.
  reconcileHiddenModalities(entry, false);
  if (Object.keys(entry).length <= 1) {
    // Only `id` left; drop the entry entirely.
    const filtered = list.filter((_, i) => i !== idx);
    writeCompatList(providerId, filtered);
    return;
  }
  writeCompatList(providerId, list);
}

function readUpstreamFromJsonRecord(
  row: JsonRecord | null | undefined,
  key: "upstreamHeaders"
): Record<string, string> | undefined {
  if (!row) return undefined;
  const raw = row[key];
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const s = sanitizeUpstreamHeadersMap(raw as Record<string, unknown>);
  return Object.keys(s).length > 0 ? s : undefined;
}

/**
 * Extra HTTP headers to send to the upstream provider for this model (after executor auth headers).
 * Order: top-level `upstreamHeaders` on the custom model row (override list merged under custom),
 * then per-protocol `compatByProtocol[sourceFormat].upstreamHeaders` (wins on key conflict).
 * Use for gateways that expect `Authentication`, `X-API-Key`, etc. alongside Bearer.
 *
 * `modelId` should be the **canonical** model id when known. Callers that accept client aliases
 * (e.g. chat proxy) should merge results for both alias and `resolveModelAlias(alias)` so UI
 * config on the resolved id still applies — see `chatCore` merge.
 */
export function getModelUpstreamExtraHeaders(
  providerId: string,
  modelId: string,
  sourceFormat?: string | null
): Record<string, string> {
  const protocol = sourceFormat && isCompatProtocolKey(sourceFormat) ? sourceFormat : null;
  const m = getCustomModelRow(providerId, modelId);

  const base: Record<string, string> = {};
  if (m) {
    const fromModel = readUpstreamFromJsonRecord(m, "upstreamHeaders");
    if (fromModel) Object.assign(base, fromModel);
    if (protocol) {
      const pc = (m.compatByProtocol as CompatByProtocolMap | undefined)?.[protocol];
      const fromProto = pc?.upstreamHeaders;
      if (fromProto && typeof fromProto === "object") {
        Object.assign(base, sanitizeUpstreamHeadersMap(fromProto as Record<string, unknown>));
      }
    }
    return base;
  }

  const co = readCompatList(providerId).find((e) => e.id === modelId);
  if (co?.upstreamHeaders) {
    Object.assign(base, sanitizeUpstreamHeadersMap(co.upstreamHeaders as Record<string, unknown>));
  }
  if (protocol && co?.compatByProtocol?.[protocol]?.upstreamHeaders) {
    Object.assign(
      base,
      sanitizeUpstreamHeadersMap(
        co.compatByProtocol[protocol]!.upstreamHeaders as Record<string, unknown>
      )
    );
  }
  return base;
}
