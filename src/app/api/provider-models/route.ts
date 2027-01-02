import { canonicalMergedProvider } from "@omniroute/open-sse/config/mergedProviders.ts";
import { clearLegacyVisionOverride } from "@/lib/providerModels/visionOverrides";
import {
  listProviderOutputOverrides,
  persistOutputTokenOverride,
} from "@/lib/providerModels/outputTokenOverrides";
import {
  getCustomModels,
  getAllCustomModels,
  addCustomModel,
  removeCustomModel,
  reconcileLegacyCustomModelIds,
  replaceCustomModels,
  deleteSyncedAvailableModelsForProvider,
  removeSyncedAvailableModel,
  updateCustomModel,
  getModelCompatOverrides,
  mergeModelCompatOverride,
  resetModelEndpointOverride,
  getHiddenModelsByProvider,
  getModelIsHidden,
  type ModelCompatPatch,
} from "@/lib/db/models";
import { clearModelCompatOverrides } from "@/lib/db/models/compat";
import {
  getModelContextOverrideRecord,
  setModelContextOverride,
  removeModelContextOverride,
  listModelContextOverrides,
} from "@/lib/db/modelContextOverrides";
import {
  deleteManagedAvailableModelAliases,
  deleteManagedAvailableModelAliasesForProvider,
  syncManagedAvailableModelAliases,
} from "@/lib/providerModels/managedAvailableModels";
import {
  AI_PROVIDERS,
  isOpenAICompatibleProvider,
  isAnthropicCompatibleProvider,
} from "@/shared/constants/providers";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { getRegisteredEndpointAdapterStatuses } from "@/lib/providerModels/endpointAdapterAvailability";
import { isHiddenForModality } from "@/shared/utils/modelVisibility";
import { clearHealthCheckHiddenMarks } from "@/lib/db/modelHealthAutoHidden";
export const dynamic = "force-dynamic";
import { providerModelMutationSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import {
  normalizeNodeModelId,
  resolveNormalizedIdMatcher,
} from "@/lib/providerModels/modelIdNormalization";
import { getCachedProviderNodes } from "@/lib/db/readCache";
import { resolveChatCoreTargetFormat } from "@omniroute/open-sse/handlers/chatCore/targetFormat";
import { describeModelRequestDefaults } from "@omniroute/open-sse/services/modelRequestDefaults";
import { getOpenAICompatibleType } from "@omniroute/open-sse/services/provider";
import { getModelSpec } from "@/shared/constants/modelSpecs";

async function readModelRequestDefaultsProfile(provider: string, modelId: string) {
  const storedId = await normalizeNodeModelId(provider, modelId);
  const [models, nodes] = await Promise.all([getCustomModels(provider), getCachedProviderNodes()]);
  const custom = Array.isArray(models) ? models.find((row) => row.id === storedId) : undefined;
  const override = getModelCompatOverrides(provider).find((row) => row.id === storedId);
  const providerNode = nodes.find((node) => node?.id === provider);
  const apiFormat = custom?.apiFormat ?? override?.apiFormat;
  const nodeApiType = isOpenAICompatibleProvider(provider)
    ? getOpenAICompatibleType(provider, providerNode)
    : null;
  if (
    (apiFormat && !["chat-completions", "responses"].includes(apiFormat)) ||
    (nodeApiType && !["chat", "responses"].includes(nodeApiType))
  ) {
    return describeModelRequestDefaults(
      provider,
      storedId,
      "",
      undefined,
      override?.requestDefaults
    );
  }
  const { targetFormat } = resolveChatCoreTargetFormat({
    provider,
    resolvedModel: storedId,
    apiFormat,
    customModelTargetFormat: custom?.targetFormat ?? override?.targetFormat,
    providerSpecificData: providerNode,
  });
  return describeModelRequestDefaults(
    provider,
    storedId,
    targetFormat,
    getModelSpec(storedId),
    override?.requestDefaults
  );
}

function normalizeRequestedModelIds(
  searchParams: URLSearchParams,
  body: Record<string, unknown>
): string[] {
  const bodyModelIds = Array.isArray(body.modelIds)
    ? body.modelIds
        .filter((value): value is string => typeof value === "string")
        .map((value) => value.trim())
        .filter(Boolean)
    : [];
  const singleModelId = searchParams.get("modelId") || searchParams.get("model");
  const allModelIds = [...bodyModelIds, ...(singleModelId ? [singleModelId.trim()] : [])];
  return Array.from(new Set(allModelIds)).filter(Boolean);
}

/**
 * Run `action` on a model id as submitted, then (when it differs) on its
 * node-normalized form, stopping at the first id the action handles. Legacy
 * rows can still be stored under a prefixed id while writes store the bare
 * upstream id, so id-addressed resets and deletes resolve both forms.
 */
async function tryEachIdForm(
  submittedId: string,
  normalizedId: string,
  action: (id: string) => Promise<boolean>
): Promise<boolean> {
  if (await action(submittedId)) return true;
  return normalizedId !== submittedId && (await action(normalizedId));
}

/**
 * Modalities a write can flip for one stored id. A scoped write touches only
 * that modality; a global write reconciles every per-modality entry, so it can
 * flip any scoped key plus the unscoped fallback ("chat" stands in for the
 * usual default, the sentinel for any other modality not explicitly scoped).
 * A global write only drops keys (reconcileHiddenModalities filters), so the
 * pre-write keys cover every modality the post-write read can see.
 */
function writeModalitiesForRow(
  modality: string | undefined,
  compatRows: Array<{ id: string; hiddenModalities?: Record<string, boolean> }>,
  storedId: string
): string[] {
  if (modality) return [modality];
  const scoped = Object.keys(compatRows.find((row) => row.id === storedId)?.hiddenModalities ?? {});
  let fallback = "__unscoped__";
  while (scoped.includes(fallback)) fallback += "_";
  return Array.from(new Set(["chat", ...scoped, fallback]));
}

/** Snapshot effective visibility for each stored id across its candidate modalities. */
function snapshotHidden(
  provider: string,
  storedIds: string[],
  modalitiesByStoredId: Map<string, string[]>
): Map<string, boolean[]> {
  return new Map(
    storedIds.map((storedId) => [
      storedId,
      (modalitiesByStoredId.get(storedId) ?? []).map((entry) =>
        getModelIsHidden(provider, storedId, entry)
      ),
    ])
  );
}

/** Count stored ids whose visibility changed on any candidate modality. */
function countVisibilityChanges(
  provider: string,
  storedIds: string[],
  modalitiesByStoredId: Map<string, string[]>,
  hiddenBefore: Map<string, boolean[]>
): number {
  return storedIds.filter((storedId) => {
    const before = hiddenBefore.get(storedId) ?? [];
    return (modalitiesByStoredId.get(storedId) ?? []).some(
      (entry, index) => before[index] !== getModelIsHidden(provider, storedId, entry)
    );
  }).length;
}

/**
 * Hide or unhide each requested model under its stored (bare) id so a prefixed
 * paste hits the same row the catalog emits. Returns every id form touched:
 * managed aliases are keyed `<storagePrefix>/<storedId>`, so the alias layer
 * gets both forms and a prefixed paste cannot leave the bare row's alias (or
 * vice versa) pointing at a still-visible model.
 */
async function setHiddenByStoredIds(
  provider: string,
  modelIds: string[],
  isHidden: boolean,
  modality: string | undefined,
  normalizeId: (modelId: string) => string
): Promise<string[]> {
  const normalizedIds: string[] = [];
  const existingCompatIds = new Set(getModelCompatOverrides(provider).map((row) => row.id));
  for (const requestedId of modelIds) {
    const modelId = normalizeId(requestedId);
    normalizedIds.push(modelId);
    const updatedModel = await updateCustomModel(provider, modelId, { isHidden });
    if (!updatedModel) {
      mergeModelCompatOverride(provider, modelId, { isHidden, modality });
      if (requestedId !== modelId && existingCompatIds.has(requestedId)) {
        mergeModelCompatOverride(provider, requestedId, { isHidden, modality });
      }
    }
    // #11777: a manual hide/unhide makes the user the owner of the visibility state,
    // so the scheduled health check must never restore this model on its own. Clear
    // the mark per completed write: if a later model in the batch throws, the ones
    // already written keep their user ownership.
    clearHealthCheckHiddenMarks(provider, [requestedId, modelId]);
  }
  return Array.from(new Set([...modelIds, ...normalizedIds]));
}

async function clearAllProviderModelsResponse(provider: string) {
  await replaceCustomModels(provider, [], { allowEmpty: true });
  clearModelCompatOverrides(provider);
  const syncedAvailableModelListsRemoved = await deleteSyncedAvailableModelsForProvider(provider);
  const removedAliases = await deleteManagedAvailableModelAliasesForProvider(provider);
  return Response.json({
    cleared: true,
    syncedAvailableModelListsRemoved,
    aliasChanges: { removed: removedAliases, assigned: [] },
  });
}

async function reconcileAndNormalizeModelId(
  provider: string,
  modelId: string
): Promise<{ normalizedModelId: string; migratedLegacyIds: string[] }> {
  const normalizeId = await resolveNormalizedIdMatcher(provider);
  const normalizedModelId = normalizeId(modelId);
  const migratedLegacyIds = await reconcileLegacyCustomModelIds(
    provider,
    normalizedModelId,
    (id) => normalizeId(id) === normalizedModelId
  );
  return { normalizedModelId, migratedLegacyIds };
}

/**
 * DELETE ?resetEndpoints=true: restore a model's endpoint override. Overrides
 * follow the same write contract as the rows they annotate (bare upstream id),
 * so the id resolves as submitted, then by its normalized form.
 */
async function resetEndpointOverrideResponse(provider: string, modelId: string) {
  const { normalizedModelId: normalizedId } = await reconcileAndNormalizeModelId(provider, modelId);
  const restored = await tryEachIdForm(modelId, normalizedId, (id) =>
    resetModelEndpointOverride(provider, id)
  );
  if (!restored)
    return Response.json(
      { error: { message: "No endpoint override to reset", type: "not_found" } },
      { status: 404 }
    );
  return Response.json({ restored: true, resetEndpoints: true });
}

/**
 * GET /api/provider-models?provider=<id>
 * List custom models (all providers if no provider param)
 */
export async function GET(request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    const provider = canonicalMergedProvider(searchParams.get("provider") ?? "") || null;
    const requestDefaultsFor = searchParams.get("requestDefaultsFor");
    if (requestDefaultsFor !== null) {
      const query = validateBody(
        providerModelMutationSchema.pick({ provider: true, modelId: true }),
        { provider, modelId: requestDefaultsFor }
      );
      if (isValidationFailure(query)) return Response.json({ error: query.error }, { status: 400 });
      return Response.json(
        await readModelRequestDefaultsProfile(query.data.provider, query.data.modelId)
      );
    }

    const models = provider ? await getCustomModels(provider) : await getAllCustomModels();
    const modelCompatOverrides = provider ? getModelCompatOverrides(provider) : [];
    const modelOutputOverrides = listProviderOutputOverrides(provider);
    const outputOverrides = new Map(
      modelOutputOverrides.map((row) => [row.modelId, row.maxOutputTokenOverride])
    );
    // #4125: surface the manual/auto context-window override (Feature 5004 table) on
    // each custom-model row so the UI can show/edit it without a second round trip.
    const modelsWithContextOverride =
      provider && Array.isArray(models)
        ? models.map((model: Record<string, unknown>) => {
            const modelId = typeof model?.id === "string" ? model.id : null;
            const record = modelId ? getModelContextOverrideRecord(provider, modelId) : null;
            const outputOverride = modelId ? outputOverrides.get(modelId) : undefined;
            const outputFields =
              outputOverride === undefined ? {} : { maxOutputTokenOverride: outputOverride };
            return record
              ? {
                  ...model,
                  ...outputFields,
                  contextWindowOverride: record.realContext,
                  contextWindowOverrideSource: record.source,
                }
              : { ...model, ...outputFields };
          })
        : models;

    // #9203: surface the unified hidden-model map (customModels.isHidden +
    // modelCompatOverrides.isHidden) so the client can filter every model source
    // (system catalog, fallback, aliases, auto-fetched) — not just custom rows.
    const hiddenModelsByProvider: Record<string, string[]> = {};
    for (const [providerId, hiddenModelIds] of getHiddenModelsByProvider()) {
      if (hiddenModelIds.size > 0) {
        hiddenModelsByProvider[providerId] = [...hiddenModelIds];
      }
    }

    // #14337: the block above attaches the override to CUSTOM-model rows only.
    // A synced/imported model has no `customModels` row, so its override — which
    // the PUT compatOnly branch has always accepted — was never readable, and the
    // UI had no value to show or edit. Return the provider's overrides directly
    // so a row without a custom entry can still carry one.
    const modelContextOverrides = provider
      ? listModelContextOverrides()
          .filter((override) => override.provider === provider)
          .map((override) => ({
            modelId: override.modelId,
            contextWindowOverride: override.realContext,
            contextWindowOverrideSource: override.source,
          }))
      : [];

    return Response.json({
      models: modelsWithContextOverride,
      modelCompatOverrides: modelCompatOverrides.map((override) => ({
        ...override,
        isHidden: isHiddenForModality(override, "chat"),
      })),
      modelContextOverrides,
      modelOutputOverrides,
      endpointAdapters: provider ? getRegisteredEndpointAdapterStatuses(provider) : {},
      hiddenModelsByProvider,
    });
  } catch {
    return Response.json(
      { error: { message: "Failed to fetch provider models", type: "server_error" } },
      { status: 500 }
    );
  }
}

/**
 * Stores the manual context-window override sent at ADD time and echoes it on the
 * added model. Without an override the response body is unchanged.
 */
function withAddTimeContextOverride<T extends object>(
  provider: string,
  modelId: string,
  model: T,
  contextWindowOverride: number | null | undefined
) {
  if (contextWindowOverride == null) return { model };
  setModelContextOverride(provider, modelId, contextWindowOverride, "manual");
  return {
    model: { ...model, contextWindowOverride, contextWindowOverrideSource: "manual" as const },
  };
}

/** Opt-in "Thinking capable" mark: only `true` is stored, anything else adds no key. */
const optInThinkingMeta = (supportsThinking: boolean | null | undefined) =>
  supportsThinking === true ? { supportsThinking } : {};

/**
 * POST /api/provider-models
 * Body: { provider, modelId, modelName?, contextWindowOverride? }
 */
export async function POST(request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  let rawBody;
  try {
    rawBody = await request.json();
  } catch {
    return Response.json(
      { error: { message: "Invalid JSON body", type: "validation_error" } },
      { status: 400 }
    );
  }

  try {
    const validation = validateBody(providerModelMutationSchema, rawBody);
    if (isValidationFailure(validation)) {
      return Response.json({ error: validation.error }, { status: 400 });
    }
    const {
      provider,
      modelId,
      modelName,
      source,
      apiFormat,
      supportedEndpoints,
      endpointCapabilitySource,
      targetFormat,
      // #1294: persist the per-model token limits set in the add-model form.
      max_input_tokens: maxInputTokens,
      max_output_tokens: maxOutputTokens,
      // #1904: manual vision-capability override set in the add-model form.
      supportsVision,
      supportsThinking,
      // #9820: optional video-generation job preset (job/poll path).
      generationConfig,
      isFree,
      dimensions,
      supportedInputTypes,
      modelType,
      // Manual context-window override set at ADD time — same Feature-5004 table
      // the PUT path (#4125) writes, so the chatCore guard sees the real window
      // from the first request instead of DEFAULT_LIMITS.default (128k).
      contextWindowOverride,
    } = validation.data;

    // Store the bare upstream id: a pasted/imported id can arrive already
    // carrying a compatible node's prefix or a built-in provider's distinct
    // public alias (copied from a prefixed listing), and storing it verbatim
    // would stack another prefix at catalog emission (`<alias>/<alias>/<model>`).
    // Self-aliased canonical providers' ids (`nvidia/nemotron-*`) and
    // alias-namespaced upstreams (`freetheai`'s `fta/*`) pass through untouched.
    const normalizeId = await resolveNormalizedIdMatcher(provider);
    const storedModelId = normalizeId(modelId);
    await reconcileLegacyCustomModelIds(
      provider,
      storedModelId,
      (id) => normalizeId(id) === storedModelId
    );

    const model = await addCustomModel(
      provider,
      storedModelId,
      modelName,
      source || "manual",
      apiFormat,
      supportedEndpoints,
      targetFormat,
      {
        ...(maxInputTokens != null ? { inputTokenLimit: maxInputTokens } : {}),
        ...(maxOutputTokens != null ? { outputTokenLimit: maxOutputTokens } : {}),
      },
      typeof supportsVision === "boolean" ? supportsVision : undefined,
      generationConfig,
      typeof isFree === "boolean" ? isFree : undefined,
      {
        ...(typeof dimensions === "number" && dimensions > 0 ? { dimensions } : {}),
        ...(Array.isArray(supportedInputTypes) ? { supportedInputTypes } : {}),
        ...(typeof modelType === "string" ? { modelType } : {}),
        ...(endpointCapabilitySource ? { endpointCapabilitySource } : {}),
        ...optInThinkingMeta(supportsThinking),
      }
    );

    return Response.json(
      withAddTimeContextOverride(provider, storedModelId, model, contextWindowOverride)
    );
  } catch (error) {
    console.error("Error adding provider model:", error);
    return Response.json(
      { error: { message: "Failed to add provider model", type: "server_error" } },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/provider-models
 * Body: { provider, modelId, modelName?, apiFormat?, supportedEndpoints? }
 * A body with only `contextWindowOverride` next to provider/modelId never creates a custom-model row.
 */
export async function PUT(request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  let rawBody;
  try {
    rawBody = await request.json();
  } catch {
    return Response.json(
      { error: { message: "Invalid JSON body", type: "validation_error" } },
      { status: 400 }
    );
  }

  try {
    const validation = validateBody(providerModelMutationSchema, rawBody);
    if (isValidationFailure(validation)) {
      return Response.json({ error: validation.error }, { status: 400 });
    }

    const {
      provider,
      modelId,
      modelName,
      apiFormat,
      supportedEndpoints,
      targetFormat,
      normalizeToolCallId,
      preserveOpenAIDeveloperRole,
      preserveVideoUrl,
      upstreamHeaders,
      compatByProtocol,
      noLog,
      contextWindowOverride,
      maxOutputTokenOverride,
      supportsVision,
      supportsThinking,
      thinkingReplay,
      requestDefaults,
      generationConfig,
      isFree,
    } = validation.data;

    // Same write-path contract as POST: address (and, with createIfMissing,
    // create) the row under the bare upstream id so a prefixed paste cannot
    // re-introduce a stacked custom row through the update verb.
    const normalizeId = await resolveNormalizedIdMatcher(provider);
    const storedModelId = normalizeId(modelId);

    const raw = rawBody as Record<string, unknown>;
    const updates: Record<string, unknown> = {};
    if ("modelName" in raw) updates.modelName = modelName;
    if ("apiFormat" in raw) updates.apiFormat = apiFormat;
    if ("supportedEndpoints" in raw) updates.supportedEndpoints = supportedEndpoints;
    if ("targetFormat" in raw) updates.targetFormat = targetFormat ?? null;
    if ("normalizeToolCallId" in raw) updates.normalizeToolCallId = normalizeToolCallId;
    if ("preserveOpenAIDeveloperRole" in raw)
      updates.preserveOpenAIDeveloperRole = preserveOpenAIDeveloperRole;
    if ("preserveVideoUrl" in raw) updates.preserveVideoUrl = preserveVideoUrl;
    if ("upstreamHeaders" in raw) updates.upstreamHeaders = upstreamHeaders;
    if ("noLog" in raw) updates.noLog = noLog;
    if ("supportsVision" in raw) updates.supportsVision = supportsVision;
    if ("supportsThinking" in raw) updates.supportsThinking = supportsThinking;
    if ("isFree" in raw) updates.isFree = isFree;
    // #9820: video-generation job preset — schema is non-nullable optional, so
    // presence implies a well-formed { preset } object; null is rejected by Zod.
    if ("generationConfig" in raw && generationConfig !== undefined) {
      updates.generationConfig = generationConfig;
    }
    if ("compatByProtocol" in raw && compatByProtocol !== undefined) {
      updates.compatByProtocol = compatByProtocol;
    }

    // #4125: manual context-window override — persisted in the Feature-5004
    // `model_context_overrides` table (source="manual"), independent of the
    // customModels JSON row, so it applies whether or not other fields changed.
    let contextWindowOverrideResult: number | null | undefined;
    if ("contextWindowOverride" in raw) {
      if (contextWindowOverride == null) {
        removeModelContextOverride(provider, storedModelId);
        // Legacy overrides may be keyed by the id as it was submitted before
        // normalization; clear that key too so a stale override cannot linger.
        if (storedModelId !== modelId) removeModelContextOverride(provider, modelId);
        contextWindowOverrideResult = null;
      } else {
        setModelContextOverride(provider, storedModelId, contextWindowOverride, "manual");
        if (storedModelId !== modelId) removeModelContextOverride(provider, modelId);
        contextWindowOverrideResult = contextWindowOverride;
      }
    }

    // A body with only context or model request settings edits overlay records
    // alone (`model_context_overrides`,
    // the modelCompatOverrides entry). It must not upsert a customModels row:
    // that would turn a native/synced catalog model into a "custom" one
    // (/v1/models overlay, apiFormat flip, availability under a live catalog).
    const contextOnly =
      ["contextWindowOverride", "thinkingReplay", "requestDefaults", "noLog"].some(
        (key) => key in raw
      ) &&
      Object.keys(raw).every((k) =>
        [
          "provider",
          "modelId",
          "contextWindowOverride",
          "thinkingReplay",
          "requestDefaults",
          "noLog",
        ].includes(k)
      );
    const requestSettings = { thinkingReplay, requestDefaults };
    const hasRequestSettings = Object.values(requestSettings).some((value) => value !== undefined);

    // Reconcile any legacy prefixed custom row onto storedModelId before mutating
    // so clearing/updating fields edits one canonical row and cannot leave a stale
    // legacy row's overrides active. No-op when no legacy custom row exists.
    const migratedLegacyIds = await reconcileLegacyCustomModelIds(
      provider,
      storedModelId,
      (id) => normalizeId(id) === storedModelId
    );

    // A targetFormat-only `null` PUT is the UI's "Default (auto)" reset. When the
    // model has no customModels row yet (the override lives on the compat entry),
    // treat it as an overlay-only edit instead of upserting a synthetic custom row.
    const targetFormatClearOnly =
      "targetFormat" in raw &&
      targetFormat === null &&
      Object.keys(raw).every((k) => ["provider", "modelId", "targetFormat"].includes(k));

    const model = await updateCustomModel(provider, storedModelId, updates, {
      createIfMissing:
        !contextOnly &&
        !targetFormatClearOnly &&
        (maxOutputTokenOverride === undefined || Object.keys(updates).length > 0),
    });
    for (const id of new Set([storedModelId, modelId, ...migratedLegacyIds])) {
      clearLegacyVisionOverride(provider, id, updates);
    }

    if (!model) {
      const rawKeys = Object.keys(raw);
      // isFree is intentionally excluded: it has no compat-override home (customModels row only),
      // so a PUT with isFree against a missing row must 404 rather than enter the compat branch.
      const compatOnly =
        rawKeys.length > 0 &&
        rawKeys.every((k) =>
          [
            "provider",
            "modelId",
            "modelName",
            "source",
            "normalizeToolCallId",
            "preserveOpenAIDeveloperRole",
            "preserveVideoUrl",
            "upstreamHeaders",
            "compatByProtocol",
            "noLog",
            "contextWindowOverride",
            "maxOutputTokenOverride",
            "apiFormat",
            "targetFormat",
            "supportsVision",
            "thinkingReplay",
            "requestDefaults",
          ].includes(k)
        ) &&
        ("normalizeToolCallId" in raw ||
          "preserveOpenAIDeveloperRole" in raw ||
          "preserveVideoUrl" in raw ||
          "upstreamHeaders" in raw ||
          "compatByProtocol" in raw ||
          "noLog" in raw ||
          "contextWindowOverride" in raw ||
          "maxOutputTokenOverride" in raw ||
          "apiFormat" in raw ||
          "targetFormat" in raw ||
          "supportsVision" in raw ||
          hasRequestSettings);
      if (compatOnly) {
        const knownProvider =
          !!provider &&
          (Object.prototype.hasOwnProperty.call(
            AI_PROVIDERS as Record<string, unknown>,
            provider
          ) ||
            isOpenAICompatibleProvider(provider) ||
            isAnthropicCompatibleProvider(provider));
        if (!knownProvider) {
          return Response.json(
            { error: { message: "Unknown provider", type: "validation_error" } },
            { status: 400 }
          );
        }
        const patch: ModelCompatPatch = hasRequestSettings ? requestSettings : {};
        if ("normalizeToolCallId" in raw && typeof normalizeToolCallId === "boolean") {
          patch.normalizeToolCallId = normalizeToolCallId;
        }
        if ("preserveOpenAIDeveloperRole" in raw) {
          patch.preserveOpenAIDeveloperRole =
            preserveOpenAIDeveloperRole === null || typeof preserveOpenAIDeveloperRole === "boolean"
              ? preserveOpenAIDeveloperRole
              : undefined;
        }
        if ("preserveVideoUrl" in raw) {
          patch.preserveVideoUrl =
            preserveVideoUrl === null || typeof preserveVideoUrl === "boolean"
              ? preserveVideoUrl
              : undefined;
        }
        if ("compatByProtocol" in raw && compatByProtocol && typeof compatByProtocol === "object") {
          patch.compatByProtocol = compatByProtocol;
        }
        if ("upstreamHeaders" in raw) {
          patch.upstreamHeaders =
            upstreamHeaders === null || typeof upstreamHeaders === "object"
              ? upstreamHeaders
              : undefined;
        }
        if ("apiFormat" in raw) {
          patch.apiFormat = typeof apiFormat === "string" ? apiFormat : null;
        }
        if ("targetFormat" in raw) {
          patch.targetFormat = typeof targetFormat === "string" ? targetFormat : null;
        }
        if ("supportsVision" in raw) {
          patch.supportsVision =
            supportsVision === null || typeof supportsVision === "boolean"
              ? supportsVision
              : undefined;
        }
        if ("noLog" in raw) {
          patch.noLog = noLog === null || typeof noLog === "boolean" ? noLog : undefined;
        }
        if (Object.keys(patch).length > 0) {
          mergeModelCompatOverride(provider, storedModelId, patch);
        }
        return Response.json({
          ok: true,
          ...persistOutputTokenOverride(provider, storedModelId, maxOutputTokenOverride),
          modelCompatOverrides: getModelCompatOverrides(provider),
          ...(contextWindowOverrideResult !== undefined
            ? { contextWindowOverride: contextWindowOverrideResult }
            : {}),
        });
      }
      return Response.json(
        { error: { message: "Model not found", type: "not_found" } },
        { status: 404 }
      );
    }

    // Model request settings live in the compat overlay for custom rows too.
    if (hasRequestSettings) {
      mergeModelCompatOverride(provider, storedModelId, requestSettings);
    }
    // The resolver falls back to the compat list, so a reset has to clear both stores.
    if (preserveVideoUrl === null) {
      mergeModelCompatOverride(provider, storedModelId, { preserveVideoUrl: null });
    }

    return Response.json({
      model,
      ...persistOutputTokenOverride(provider, storedModelId, maxOutputTokenOverride),
      ...(contextWindowOverrideResult !== undefined
        ? { contextWindowOverride: contextWindowOverrideResult }
        : {}),
    });
  } catch (error) {
    console.error("Error updating provider model:", error);
    return Response.json(
      { error: { message: "Failed to update provider model", type: "server_error" } },
      { status: 500 }
    );
  }
}

type VisibilityPatch =
  | { error: Response }
  | {
      provider: string;
      isHidden: boolean;
      modality: string | undefined;
      modelIds: string[];
    };

/** Parse + validate the PATCH visibility body; returns a 400 response on bad input. */
function parseVisibilityPatch(searchParams: URLSearchParams, rawBody: unknown): VisibilityPatch {
  const provider = canonicalMergedProvider(searchParams.get("provider") ?? "") || null;
  if (!provider) {
    return {
      error: Response.json(
        { error: { message: "provider query param is required", type: "validation_error" } },
        { status: 400 }
      ),
    };
  }

  const body =
    rawBody && typeof rawBody === "object" && !Array.isArray(rawBody)
      ? (rawBody as Record<string, unknown>)
      : {};

  if (typeof body.isHidden !== "boolean") {
    return {
      error: Response.json(
        { error: { message: "isHidden boolean is required", type: "validation_error" } },
        { status: 400 }
      ),
    };
  }

  // #12172: optional modality scope (e.g. "chat", "images") so hiding a model on one
  // registry surface does not also hide an identically-ID'd model on another one.
  // Omitted = legacy "hide everywhere" behavior, unchanged for existing callers.
  if (typeof body.modality !== "undefined" && typeof body.modality !== "string") {
    return {
      error: Response.json(
        { error: { message: "modality must be a string when provided", type: "validation_error" } },
        { status: 400 }
      ),
    };
  }
  const modality = typeof body.modality === "string" && body.modality ? body.modality : undefined;

  const modelIds = normalizeRequestedModelIds(searchParams, body);
  if (modelIds.length === 0) {
    return {
      error: Response.json(
        {
          error: {
            message: "modelId query param or body.modelIds is required",
            type: "validation_error",
          },
        },
        { status: 400 }
      ),
    };
  }
  return { provider, isHidden: body.isHidden, modality, modelIds };
}

/** Managed alias bookkeeping that mirrors the hide/show write. */
async function aliasChangesForHidden(
  provider: string,
  aliasTargetIds: string[],
  isHidden: boolean
) {
  return isHidden
    ? {
        removed: await deleteManagedAvailableModelAliases(provider, aliasTargetIds),
        assigned: [],
      }
    : {
        removed: [],
        assigned: (
          await syncManagedAvailableModelAliases(provider, aliasTargetIds, {
            pruneMissing: false,
          })
        ).assignedAliases,
      };
}

/**
 * PATCH /api/provider-models?provider=<id>&modelId=<modelId>
 * Body: { isHidden: boolean, modelIds?: string[] }
 */
export async function PATCH(request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  let rawBody;
  try {
    rawBody = await request.json();
  } catch {
    return Response.json(
      { error: { message: "Invalid JSON body", type: "validation_error" } },
      { status: 400 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const parsed = parseVisibilityPatch(searchParams, rawBody);
    if ("error" in parsed) return parsed.error;
    const { provider, isHidden, modality, modelIds } = parsed;

    // #22046: the write path stores the node-normalized (bare) id, so the
    // before snapshot and the recount must read under the same stored id or a
    // prefixed paste misses the row it just wrote. Reconcile any legacy prefixed
    // custom rows onto their bare ids first so unhiding/hiding updates the one
    // effective row and counts the real visibility change.
    const normalizeId = await resolveNormalizedIdMatcher(provider);
    const storedIds = modelIds.map((modelId) => normalizeId(modelId));
    const uniqueStoredIds = Array.from(new Set(storedIds));
    const migratedLegacyIds: string[] = [];
    for (const storedId of uniqueStoredIds) {
      migratedLegacyIds.push(
        ...(await reconcileLegacyCustomModelIds(
          provider,
          storedId,
          (id) => normalizeId(id) === storedId
        ))
      );
    }

    // #22042: `updated` used to mirror the request length, so a no-op write
    // (the stale-scoped-entry bug) reported success. Snapshot the effective
    // state (per #22046 over every modality a global write can flip) and count
    // what actually changed.
    const compatRowsBefore = getModelCompatOverrides(provider);
    const modalitiesByStoredId = new Map(
      uniqueStoredIds.map((storedId) => [
        storedId,
        writeModalitiesForRow(modality, compatRowsBefore, storedId),
      ])
    );
    const hiddenBefore = snapshotHidden(provider, uniqueStoredIds, modalitiesByStoredId);
    const aliasTargetIds = Array.from(
      new Set([
        ...(await setHiddenByStoredIds(provider, modelIds, isHidden, modality, normalizeId)),
        ...migratedLegacyIds,
      ])
    );
    const aliasChanges = await aliasChangesForHidden(provider, aliasTargetIds, isHidden);

    return Response.json({
      ok: true,
      updated: countVisibilityChanges(
        provider,
        uniqueStoredIds,
        modalitiesByStoredId,
        hiddenBefore
      ),
      requested: modelIds.length,
      aliasChanges,
      models: await getCustomModels(provider),
      modelCompatOverrides: getModelCompatOverrides(provider),
    });
  } catch (error) {
    console.error("Error patching provider models:", error);
    return Response.json(
      { error: { message: "Failed to update provider models", type: "server_error" } },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/provider-models?provider=<id>&model=<modelId>
 */
export async function DELETE(request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    const provider = canonicalMergedProvider(searchParams.get("provider") ?? "") || null;
    const modelId = searchParams.get("model");
    const resetOverride = searchParams.get("resetOverride") === "true";
    const resetEndpoints = searchParams.get("resetEndpoints") === "true";

    if (!provider) {
      return Response.json(
        {
          error: {
            message: "provider query param is required",
            type: "validation_error",
          },
        },
        { status: 400 }
      );
    }

    // DELETE /api/provider-models?provider=<id>&all=true — clear all models
    if (searchParams.get("all") === "true") {
      return await clearAllProviderModelsResponse(provider);
    }

    if (!modelId) {
      return Response.json(
        {
          error: {
            message: "model query param is required (or use all=true)",
            type: "validation_error",
          },
        },
        { status: 400 }
      );
    }

    if (resetEndpoints) return await resetEndpointOverrideResponse(provider, modelId);

    // Resetting a user-owned overlay must never delete the same-id synced base.
    // The normal delete action retains its existing behavior for a standalone
    // synced row, while the detail-page reset control uses resetOverride=true.
    // Match the row the operator can see: reconcile any legacy prefixed custom
    // row onto the normalized id first (same contract as POST/PUT/PATCH), then
    // try the id as submitted and its normalized form so deleting a bare id
    // removes the legacy custom overlay instead of leaving it behind.
    const { normalizedModelId, migratedLegacyIds } = await reconcileAndNormalizeModelId(
      provider,
      modelId
    );
    const modelIdForms = Array.from(new Set([modelId, normalizedModelId, ...migratedLegacyIds]));
    const removedCustom = await tryEachIdForm(modelId, normalizedModelId, (id) =>
      removeCustomModel(provider, id)
    );
    const removedSynced =
      removedCustom || resetOverride
        ? false
        : await tryEachIdForm(modelId, normalizedModelId, (id) =>
            removeSyncedAvailableModel(provider, id)
          );
    const removed = removedCustom || removedSynced;
    if (resetOverride && removedCustom) {
      modelIdForms.forEach((id) => removeModelContextOverride(provider, id));
      const aliasChanges = await syncManagedAvailableModelAliases(provider, modelIdForms, {
        pruneMissing: false,
      });
      return Response.json({
        removed,
        resetOverride: true,
        aliasChanges,
      });
    }

    const removedAliases = await deleteManagedAvailableModelAliases(provider, modelIdForms);
    return Response.json({ removed, aliasChanges: { removed: removedAliases, assigned: [] } });
  } catch (error) {
    console.error("Error removing provider model:", error);
    return Response.json(
      { error: { message: "Failed to remove provider model", type: "server_error" } },
      { status: 500 }
    );
  }
}
