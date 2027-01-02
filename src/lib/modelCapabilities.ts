import {
  PROVIDER_ID_TO_ALIAS,
  PROVIDER_MODELS,
} from "@omniroute/open-sse/config/providerModels.ts";
import {
  GPT_6_3_ASTRA,
  splitGpt62ReasoningSelector,
  splitCodexGptReasoningSelector,
} from "@omniroute/open-sse/config/gpt62Models.ts";
import {
  hasKnownProviderModel,
  parseModel,
  resolveCanonicalProviderModel,
  resolveProviderAlias,
} from "@omniroute/open-sse/services/model.ts";
import { resolveRetiredModel } from "@omniroute/open-sse/services/modelDeprecation.ts";
import {
  findModelSpecIdByExactOrAlias,
  getAuthoritativeContextWindow,
  getAuthoritativeProviderContextWindow,
  getModelSpec,
  type GeminiThinkingLevel,
  type ModelSpec,
} from "@/shared/constants/modelSpecs";
import { getSyncedCapability } from "@/lib/modelsDevSync";
import { ciTransportSupportsInput } from "@omniroute/open-sse/utils/ciTransportInput.ts";
import { knownReasoningEffortTiers, MODELS_DEV_PROVIDER_MAP } from "@/lib/modelsDevSync/transform";
import { isModelsDevEffortTiersEnabled } from "@/shared/utils/featureFlags";
import {
  getModelContextOverride,
  getModelContextOverrideRecord,
  type ModelContextOverrideSource,
} from "@/lib/db/modelContextOverrides";
import {
  getModelCapabilityOverride,
  getReasoningEffortsOverride,
  getBooleanModelCapabilityOverride,
  type BooleanModelCapabilityOverrideKey,
} from "@/lib/db/modelCapabilityOverrides";
import { getModelCompatVisionOverride } from "@/lib/db/models/compat";
import {
  getProviderNodeIdByPrefixSync,
  getProviderNodePrefixSync,
} from "@/lib/db/providers/nodePrefix";
import {
  getCustomModelThinkingFlag,
  getCustomModelTokenLimits,
  getCustomModelVisionOverride,
  getSyncedAvailableModelVision,
} from "@/lib/db/models";
import { getCompatibleVisionCatalog } from "@/lib/db/models/syncedAvailableModelVision";
import type { ModelCapabilityResolutionSnapshot } from "@/lib/modelCapabilityResolutionSnapshot";
import { resolveAudioCapability, resolveVideoCapability } from "@/lib/modelCapabilityModalities";
import { resolveAdvertisedModalities } from "@/lib/claudeDocumentPdf";
import {
  describeLimitSources,
  pickContextWindow,
  pickMaxInputTokens,
  pickMaxOutputTokens,
  type ModelLimitSources,
} from "@/lib/modelCapabilityLimits";
import { getNoAuthHydrationProviderIds } from "@/sse/services/noAuthProviderSiblings";
import { getObservedOutputCeiling } from "@omniroute/open-sse/config/observedOutputCeilings.ts";

export type { GeminiThinkingLevel } from "@/shared/constants/modelSpecs";

const GEMINI_4_THINKING_LEVELS = ["low", "medium", "high"] as const;
const GEMINI_4_XHIGH_THINKING_LEVELS = [...GEMINI_4_THINKING_LEVELS, "xhigh"] as const;

// Keep native protocol capabilities separate from provider catalog/availability data.
const GEMINI_4_NATIVE_THINKING = {
  // Preserve Argon's existing bare default's output-cap-aware legacy fallback.
  argon: { levels: GEMINI_4_THINKING_LEVELS, defaultLevel: undefined },
  carbon: { levels: GEMINI_4_THINKING_LEVELS, defaultLevel: "medium" },
  hydrogen: { levels: GEMINI_4_XHIGH_THINKING_LEVELS, defaultLevel: "high" },
  neon: { levels: GEMINI_4_XHIGH_THINKING_LEVELS, defaultLevel: "high" },
} as const;

/** Native Gemini thinking levels and fixed-tier defaults, independent of admission. */
export function getNativeGeminiThinkingSpec(model: string): {
  levels: readonly GeminiThinkingLevel[];
  defaultLevel: GeminiThinkingLevel | undefined;
  fixedTier?: GeminiThinkingLevel;
} {
  const id = model.slice(model.lastIndexOf("/") + 1).toLowerCase();
  const match =
    /^gemini-4-(argon|carbon|hydrogen|neon)(?:-(?:tiered-)?(low|medium|high|xhigh))?$/.exec(
      id === "gemini-4" ? "gemini-4-argon" : id
    );
  if (match) {
    const family = GEMINI_4_NATIVE_THINKING[match[1] as keyof typeof GEMINI_4_NATIVE_THINKING];
    const levels: readonly GeminiThinkingLevel[] = family.levels;
    const requestedTier = match[2] as GeminiThinkingLevel | undefined;
    const fixedTier = requestedTier && levels.includes(requestedTier) ? requestedTier : undefined;
    return { levels, fixedTier, defaultLevel: fixedTier ?? family.defaultLevel };
  }
  const spec = getModelSpec(model);
  return {
    levels: spec?.geminiThinkingLevels ?? [],
    defaultLevel: spec?.defaultGeminiThinkingLevel,
  };
}

export type { ModelCapabilityResolutionSnapshot } from "@/lib/modelCapabilityResolutionSnapshot";
export { createModelCapabilityResolutionSnapshot } from "@/lib/modelCapabilityResolutionSnapshot";
export { resolveAudioCapability } from "@/lib/modelCapabilityModalities";
export type { ModelLimitSources } from "@/lib/modelCapabilityLimits";
import { isTextOnlyChatTransport, isVisionModelId } from "@/shared/constants/visionModels";
import { getProviderAlias, isOpenAICompatibleProvider } from "@/shared/constants/providers";
import { getCompatibleVisionEvidence, scopeNodeModel } from "@/lib/compatibleModelVision";
import { getInputModalities, hasCodexInlineAudio } from "@/lib/db/models/inputModalities";

export { getInputModalities, isTextOnlyChatTransport, isVisionModelId };
import { getUnsupportedParams } from "@omniroute/open-sse/config/providerRegistry.ts";
import {
  getLearnedThinkingCap,
  GEMINI_FALLBACK_THINKING_CAP,
} from "@omniroute/open-sse/services/learnedThinkingCaps.ts";

const TOOL_CALLING_UNSUPPORTED_PATTERNS: string[] = [
  // Specialty / non-chat surfaces must never inherit optimistic tool defaults (#8016)
  "whisper",
  "tts-1",
  "gpt-4o-mini-tts",
  "omni-moderation",
  "moderation",
  "eleven_multilingual",
  "eleven_turbo",
  "seedance",
  "/veo",
  "veo-",
  "rerank",
  "embedding",
  "dall-e",
  "flux-",
  "stable-diffusion",
];
const REASONING_UNSUPPORTED_PATTERNS = [
  "antigravity/tab_",
  // Specialty / non-chat surfaces (#8016)
  "whisper",
  "tts-1",
  "gpt-4o-mini-tts",
  "omni-moderation",
  "moderation",
  "eleven_multilingual",
  "eleven_turbo",
  "seedance",
  "/veo",
  "veo-",
  "rerank",
  "embedding",
  "dall-e",
  "flux-",
  "stable-diffusion",
  // Non-reasoning Llama chat ids (#3258) dropped from the Groq static catalog when Groq retired
  // them for free/developer tiers — enterprise keys and live discovery can still reach them, and
  // Groq returns HTTP 400 if reasoning_effort is forwarded.
  "llama-3.3-70b-versatile",
  "llama-4-scout-17b-16e-instruct",
  // Groq Compound and Compound Mini (#12134), dropped from the catalog when Groq retired them
  // on 2026-09-21 (#21020); matches both ids.
  "groq/compound",
];

/** Catalog/API surface types that are not chat completions. */
const NON_CHAT_SURFACE_TYPES = new Set([
  "audio",
  "video",
  "image",
  "moderation",
  "rerank",
  "embedding",
  "music",
]);

export function isNonChatCatalogSurface(type: unknown): boolean {
  return typeof type === "string" && NON_CHAT_SURFACE_TYPES.has(type);
}

const MAX_TOKENS_UNSUPPORTED_PATTERNS = [
  "o1-preview",
  "o1-mini",
  "o1",
  "o3-mini",
  "o3",
  "gpt-5.4",
  "gpt-5.5",
  "gpt-5.6",
  "gpt-6",
];

type CapabilityInput =
  | string
  | {
      provider?: string | null;
      model?: string | null;
    };

type SyncedCapabilities = ReturnType<typeof getSyncedCapability>;

/**
 * Controls whether persisted operator/discovery overrides participate in resolution.
 * Omit it (the public default) to resolve effective runtime capabilities. Catalog
 * reconciliation alone uses `persistedOverrides: false` to compare discovery with
 * static/synced catalog data without feeding an existing override back into itself.
 */
export interface ResolveModelCapabilitiesOptions {
  persistedOverrides?: boolean;
  /** Restrict live Codex audio evidence to a pinned combo connection. */
  connectionId?: string | null;
  /** Diagnostic collector: when passed, filled with each limit's provenance. */
  limitSources?: Partial<ModelLimitSources>;
}

export interface ResolvedModelCapabilities {
  provider: string | null;
  model: string | null;
  rawModel: string | null;
  toolCalling: boolean;
  reasoning: boolean;
  supportsThinking: boolean | null;
  supportedThinkingEfforts: readonly string[] | null;
  reasoningEffortsOverride: boolean;
  supportsTools: boolean | null;
  supportsVision: boolean | null;
  supportsAudio: boolean | null;
  supportsVideo: boolean | null;
  supportsPdf?: boolean | null;
  supportsFiles?: boolean | null;
  supportsMaxTokens: boolean;
  attachment: boolean | null;
  structuredOutput: boolean | null;
  temperature: boolean | null;
  contextWindow: number | null;
  maxInputTokens: number | null;
  maxOutputTokens: number | null;
  defaultThinkingBudget: number;
  thinkingBudgetCap: number | null;
  thinkingOverhead: number | null;
  adaptiveMaxTokens: number | null;
  family: string | null;
  status: string | null;
  openWeights: boolean | null;
  knowledgeCutoff: string | null;
  releaseDate: string | null;
  lastUpdated: string | null;
  modalitiesInput: string[];
  modalitiesOutput: string[];
  interleavedField: string | null;
}

function toNonEmptyString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function parseModalities(value: string | null | undefined): string[] {
  if (typeof value !== "string" || value.trim().length === 0) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed.filter((entry): entry is string => typeof entry === "string" && entry.length > 0)
      : [];
  } catch {
    return [];
  }
}

type RegistryModelEntry = (typeof PROVIDER_MODELS)[string][number];

function findRegistryModelEntry(
  models: readonly RegistryModelEntry[],
  targetId: string
): RegistryModelEntry | undefined {
  return models.find((model) => model?.id === targetId || model?.aliases?.includes(targetId));
}

function getRegistryModel(providerIdOrAlias: string | null, modelId: string | null) {
  if (!providerIdOrAlias || !modelId) return null;
  const providerAlias = PROVIDER_ID_TO_ALIAS[providerIdOrAlias] || providerIdOrAlias;
  const models = PROVIDER_MODELS[providerAlias];
  if (!Array.isArray(models)) return null;
  const normalizedModelId =
    providerAlias === "cnl" ? modelId.replace(/-(?:xhigh|high|medium|low)$/i, "") : modelId;
  const exact = findRegistryModelEntry(models, normalizedModelId);
  if (exact) return exact;
  // Command Code's live catalog publishes `:free` variants (e.g.
  // `subquadratic/subq-savant-1.4:free`) for models registered without the
  // tier suffix; fall back to the base Command Code registry row (#22620).
  if (providerAlias === "cmd" && /:free$/i.test(normalizedModelId)) {
    return findRegistryModelEntry(models, normalizedModelId.slice(0, -5)) ?? null;
  }
  const selector =
    providerAlias === "cx"
      ? splitCodexGptReasoningSelector(normalizedModelId)
      : splitGpt62ReasoningSelector(normalizedModelId);
  return selector ? (models.find((model) => model.id === selector.baseModel) ?? null) : null;
}

/**
 * Combo steps carry the provider's own routing prefix in the model
 * (`{ providerId: "codex", model: "cx/gpt-6-sol" }`). Strip that prefix so the
 * object form keys every capability source by the provider-scoped id, like
 * parseModel does for the string form. Keep the slash when the first segment
 * names another provider (`openrouter` + `meta-llama/…`) or when the full id is
 * the provider's own registry id (`nvidia` + `nvidia/nemotron-…`, #12112).
 */
function isCustomNodePrefix(provider: string, prefix: string): boolean {
  const nodePrefix = getProviderNodePrefixSync(provider);
  return !!nodePrefix && nodePrefix.toLowerCase() === prefix.trim().toLowerCase();
}

function stripOwnProviderPrefix(provider: string, model: string | null): string | null {
  let current = model;
  while (current) {
    const slash = current.indexOf("/");
    if (slash <= 0) break;
    const prefix = current.slice(0, slash).trim();
    const scopedModel = current.slice(slash + 1).trim();
    // `oc` stops at the registered `opencode` id (#2901) while `opencode` itself
    // resolves further, so compare against both forms of the step provider.
    const prefixProvider = resolveProviderAlias(prefix);
    const ownPrefix =
      prefixProvider === provider ||
      prefixProvider === resolveProviderAlias(provider) ||
      isCustomNodePrefix(provider, prefix);
    if (!scopedModel || !ownPrefix || hasKnownProviderModel(provider, current)) break;
    current = scopedModel;
  }
  return current;
}

/** Output ceiling measured on the live upstream for the resolved model (variant id first). */
function observedOutputCeilingFor(resolved: {
  provider: string | null;
  model: string | null;
  rawModel: string | null;
}): number | null {
  return getObservedOutputCeiling(resolved.provider, resolved.model ?? resolved.rawModel);
}

function resolveCapabilityInput(input: CapabilityInput) {
  if (typeof input === "string") {
    const parsed = parseModel(input);
    const rawModel = toNonEmptyString(parsed.model);
    const rawProvider = toNonEmptyString(parsed.providerAlias || parsed.provider);
    if (parsed.provider) {
      // Command Code receives repeated `cmd/`/`command-code/` prefixes on its
      // wire ids (#22620); other providers' string ids already had their own
      // prefix stripped by parseModel and must keep their remaining path.
      const canonical = resolveCanonicalProviderModel(
        parsed.provider,
        resolveProviderAlias(parsed.provider) === "command-code"
          ? stripOwnProviderPrefix(parsed.provider, rawModel)
          : rawModel
      );
      return {
        provider: canonical.provider,
        model: toNonEmptyString(canonical.model),
        rawProvider,
        rawModel,
        lookupKey: input,
      };
    }

    return {
      provider: null,
      model: rawModel,
      rawProvider,
      rawModel,
      lookupKey: input,
    };
  }

  const rawProvider = toNonEmptyString(input.provider);
  const rawModel = toNonEmptyString(input.model);
  if (rawProvider) {
    const canonical = resolveCanonicalProviderModel(
      rawProvider,
      stripOwnProviderPrefix(rawProvider, rawModel)
    );
    return {
      provider: canonical.provider,
      model: toNonEmptyString(canonical.model),
      rawProvider,
      rawModel,
      lookupKey: rawModel ? `${canonical.provider}/${rawModel}` : canonical.provider,
    };
  }

  return {
    provider: null,
    model: rawModel,
    rawProvider,
    rawModel,
    lookupKey: rawModel || "",
  };
}

function heuristicToolCalling(modelStr: string): boolean {
  const normalized = String(modelStr || "").toLowerCase();
  if (!normalized) return false;
  const blocked = TOOL_CALLING_UNSUPPORTED_PATTERNS.some((pattern) => {
    if (normalized === pattern) return true;
    if (normalized.endsWith(`/${pattern}`)) return true;
    return normalized.includes(pattern);
  });
  return !blocked;
}

function heuristicReasoning(modelStr: string): boolean {
  const normalized = String(modelStr || "").toLowerCase();
  if (!normalized) return true;
  const blocked = REASONING_UNSUPPORTED_PATTERNS.some(
    (pattern) =>
      normalized === pattern || normalized.endsWith(`/${pattern}`) || normalized.includes(pattern)
  );
  return !blocked;
}

function heuristicMaxTokens(modelStr: string): boolean {
  const normalized = String(modelStr || "").toLowerCase();
  if (!normalized) return true;
  const blocked = MAX_TOKENS_UNSUPPORTED_PATTERNS.some(
    (pattern) =>
      normalized === pattern || normalized.endsWith(`/${pattern}`) || normalized.includes(pattern)
  );
  return !blocked;
}

/** Last path segment of a path-shaped model id (`cline-pass/kimi-k3` → `kimi-k3`). */
function leafModelId(modelId: string | null | undefined): string | null {
  if (!modelId || !modelId.includes("/")) return null;
  const leaf = modelId.split("/").filter(Boolean).pop() ?? null;
  return leaf && leaf !== modelId ? leaf : null;
}

/**
 * Effort suffixes the catalog synthesizes as `<base>-<tier>` variant ids from a
 * base model's `supportedThinkingEfforts` (mirrors REGISTERED_EFFORT_SUFFIXES
 * in open-sse/utils/registeredEffortVariants.ts, plus `minimal` for muse).
 */
const EFFORT_VARIANT_SUFFIXES = [
  "none",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh",
  "max",
] as const;

/**
 * Strip a trailing effort-tier suffix off a model id (e.g.
 * `deepseek-v4-flash-max` → `deepseek-v4-flash`). Longest token first so
 * `xhigh` is matched before `high`. Returns null when no known suffix matches
 * or the id would be left empty.
 */
function stripKnownEffortSuffix(modelId: string): string | null {
  const normalized = String(modelId || "").trim();
  if (!normalized) return null;
  for (const suffix of EFFORT_VARIANT_SUFFIXES) {
    const token = `-${suffix}`;
    if (normalized.length > token.length && normalized.endsWith(token)) {
      return normalized.slice(0, -token.length);
    }
  }
  return null;
}

function getStaticSpec(
  modelId: string | null,
  rawModel: string | null,
  provider?: string | null
): ModelSpec | undefined {
  if (provider === "openai" && modelId === GPT_6_3_ASTRA)
    return getModelSpec("openai/" + modelId, { stripNamespace: false });
  // The routing provider is already resolved. Remaining path segments belong to
  // the upstream model and must not import another provider's leaf capabilities.
  if (modelId) {
    const byCanonical = getModelSpec(modelId, { stripNamespace: false });
    if (byCanonical) return byCanonical;
  }
  if (rawModel && rawModel !== modelId) {
    return getModelSpec(rawModel, { stripNamespace: false });
  }
  return undefined;
}

/**
 * #8032: vision-only leaf fallback for path-shaped routed ids.
 *
 * Must NOT live in getStaticSpec() — that helper also feeds supportsTools /
 * supportsThinking / contextWindow / maxOutputTokens. A shared leaf lookup
 * incorrectly promotes e.g. aihorde/deepseek/deepseek-v4-flash to the real
 * DeepSeek V4 Flash tool-calling spec (#8212 regression).
 */
function getVisionStaticSpec(
  modelId: string | null,
  rawModel: string | null
): ModelSpec | undefined {
  const direct = getStaticSpec(modelId, rawModel);
  if (direct) return direct;
  for (const candidate of [modelId, rawModel]) {
    const leaf = leafModelId(candidate);
    if (!leaf) continue;
    const byLeaf = getModelSpec(leaf);
    if (byLeaf) return byLeaf;
  }
  return undefined;
}

function getAuthoritativeStaticContextWindow(
  provider: string | null,
  modelId: string | null,
  rawModel: string | null
): number | null {
  for (const candidate of [modelId, rawModel]) {
    const providerContextWindow = getAuthoritativeProviderContextWindow(provider, candidate);
    if (typeof providerContextWindow === "number") return providerContextWindow;
  }
  for (const candidate of [modelId, rawModel]) {
    const contextWindow = getAuthoritativeContextWindow(candidate);
    if (typeof contextWindow === "number") return contextWindow;
  }
  return null;
}

// #8697-adjacent: this used to rescan Object.entries(MODEL_SPECS) per candidate per
// call — the top hotspot in a full catalog-rebuild profile once the pricing-path and
// getCanonicalModelSpecId() bottlenecks were fixed. Reuses the lazy index already built
// for getCanonicalModelSpecId() (@/shared/constants/modelSpecs) instead of duplicating a
// second cache over the same static table.
function getStaticSpecCanonicalModelId(modelId: string | null, rawModel: string | null) {
  const candidates = [modelId, rawModel].filter(
    (candidate): candidate is string => typeof candidate === "string" && candidate.length > 0
  );
  for (const candidate of candidates) {
    const hit = findModelSpecIdByExactOrAlias(candidate, { stripNamespace: false });
    if (hit) return hit;
  }
  return null;
}

/**
 * Strip a trailing `-latest` alias suffix from a model id (#4073). Returns the
 * short id (`pixtral-12b-latest` → `pixtral-12b`) or `null` when there is no
 * `-latest` suffix to drop. Used only as a last-resort synced-lookup fallback.
 */
function stripLatestAlias(modelId: string | null): string | null {
  if (!modelId) return null;
  const stripped = modelId.replace(/-latest$/i, "");
  return stripped && stripped !== modelId ? stripped : null;
}

// #8697-adjacent: MODELS_DEV_PROVIDER_MAP is a static module constant, so the result
// of reverseModelsDevProviders() never changes for a given provider — memoized by
// provider key instead of rescanning Object.entries(MODELS_DEV_PROVIDER_MAP) on every
// call (called once per model in a catalog rebuild). Never evicted — bounded by the
// number of distinct providers ever queried (~50-100 in practice), negligible memory.
const reverseModelsDevProvidersCache = new Map<string, readonly string[]>();

function reverseModelsDevProviders(provider: string): readonly string[] {
  // models.dev may store capabilities under a different OmniRoute provider id
  // that also maps from the same upstream models.dev provider. Build reverse
  // candidates from MODELS_DEV_PROVIDER_MAP (e.g. openai ↔ cx).
  //
  // MODELS_DEV_PROVIDER_MAP's RHS is inconsistent: most providers list their
  // canonical id directly, but the OAuth CLI providers (codex/claude) only
  // list their alias (cx/cc), never the canonical id. Also probe the
  // provider's alias so a canonical id like "codex"/"claude" still matches
  // the map entries keyed only by "cx"/"cc" (#8429).
  const cached = reverseModelsDevProvidersCache.get(provider);
  if (cached) return cached;

  const out = new Set<string>();
  const providerAlias = PROVIDER_ID_TO_ALIAS[provider] || provider;
  for (const [modelsDevId, omniIds] of Object.entries(MODELS_DEV_PROVIDER_MAP)) {
    if (
      omniIds.includes(provider) ||
      omniIds.includes(providerAlias) ||
      modelsDevId === provider ||
      modelsDevId === providerAlias
    ) {
      out.add(modelsDevId);
      for (const id of omniIds) out.add(id);
    }
  }
  // Frozen: the result is now shared across every future call for this provider (via
  // the cache above) instead of a fresh array per call — freeze prevents an accidental
  // caller mutation (e.g. .push()) from corrupting the cache for everyone else.
  const result = Object.freeze([...out]);
  reverseModelsDevProvidersCache.set(provider, result);
  return result;
}

function getSyncedCapabilityForResolved(
  provider: string | null,
  model: string | null,
  rawModel: string | null,
  snapshot?: ModelCapabilityResolutionSnapshot | null
): SyncedCapabilities {
  if (!provider || !model) return null;

  const modelCandidates = Array.from(
    new Set(
      [model, rawModel, getStaticSpecCanonicalModelId(model, rawModel)]
        .filter((value): value is string => typeof value === "string" && value.length > 0)
        .flatMap((candidate) => {
          const values = [candidate];
          const stripped = stripLatestAlias(candidate);
          if (stripped) values.push(stripped);
          const leaf = leafModelId(candidate);
          if (leaf) values.push(leaf);
          // models.dev often stores OpenAI-family specialty models as qualified
          // ids under another mapped provider, e.g. vercel + "openai/whisper-1".
          if (!candidate.includes("/")) {
            values.push(`${provider}/${candidate}`);
          }
          return values;
        })
    )
  );

  // Include common host providers that re-publish OpenAI specialty models under
  // qualified ids (observed: vercel/openai/whisper-1, vercel/openai/tts-1).
  const providerCandidates = Array.from(
    new Set([provider, ...reverseModelsDevProviders(provider), "vercel"])
  );

  const bulk = snapshot?.synced ?? null;
  for (const prov of providerCandidates) {
    for (const mid of modelCandidates) {
      const found = getSyncedCapability(prov, mid, bulk);
      if (found) return found;
    }
  }
  return null;
}

/**
 * Last-resort vision fallback in resolveVisionCapability when there is no
 * synced/registry/spec capability data (e.g. Mistral Pixtral, which ships no
 * models.dev `attachment` flag and no registry `supportsVision`). Delegates to
 * the single shared source (`@/shared/constants/visionModels`, #4072) so routing,
 * the `/v1/models` listing and lite compression can never disagree on whether a
 * model is vision-capable. The list is intentionally conservative — a false
 * positive would let an image request route to a text-only model.
 */
export function modelIdLikelyVision(modelId: string | null | undefined): boolean {
  return isVisionModelId(modelId);
}

/**
 * Models that upstream catalogs (notably models.dev) mislabel as vision-capable but
 * are TEXT-ONLY per the vendor's own docs. Listed here so a wrong synced
 * `attachment:true` cannot route an image request to a blind model (the #4071 failure
 * mode). Keep this list tiny and doc-backed.
 *
 * Xiaomi MiMo: only `mimo-v2.5` and `mimo-v2-omni` accept images; the `*-pro` chat
 * models are text-only (mimo.mi.com .../image-understanding; hermes-agent#18884).
 * Anchored to the full id (`$`) and tolerant of a `provider/` prefix so `mimo-v2.5-pro`
 * never matches the multimodal `mimo-v2.5`, and `mimo-v2-pro` never matches `mimo-v2-omni`.
 *
 * Command Code `cmd/gpt-5.3-codex*` (#10703): the Command Code registry marks
 * `gpt-5.3-codex` as `supportsVision: true`, but the gateway actually exposes
 * it as a text-only code model — selecting it as a Vision Bridge candidate
 * failed every image describe call (#10703, CONTRIBUTOR-reported). Scoped to
 * the command-code alias/id so only the Command-Code-gateway Codex variants
 * are overridden; genuine multimodal `gpt-5.x` chat models (e.g. `gpt-5.5`,
 * `gpt-5.4-mini`, real OpenAI `openai/gpt-5.3-codex`) keep their vision verdict.
 */
const KNOWN_TEXT_ONLY_DESPITE_SYNC: readonly RegExp[] = [
  /(?:^|\/)mimo-v2\.5-pro$/i,
  /(?:^|\/)mimo-v2-pro$/i,
  /^(?:cmd|command-code)\/gpt-5\.3-codex(?:-|$)/i,
];

function isKnownTextOnlyDespiteSync(modelId: string | null | undefined): boolean {
  if (!modelId) return false;
  const id = String(modelId);
  return KNOWN_TEXT_ONLY_DESPITE_SYNC.some((pattern) => pattern.test(id));
}

/** Output formats describe what the model generates, not what it accepts. */
function modalitiesDeclareVision(modalities: readonly string[]): boolean {
  return modalities.some((entry) => {
    const lower = String(entry).toLowerCase();
    return lower.includes("image") || lower.includes("video");
  });
}

function resolveVisionCapability(
  spec: ModelSpec | undefined,
  registryModel: { supportsVision?: boolean } | null,
  synced: SyncedCapabilities,
  modalitiesInput: string[],
  modalitiesOutput: string[],
  modelId?: string,
  customVisionOverride?: boolean | null,
  compatVisionOverride?: boolean | null,
  syncedAvailableModelVision?: boolean | null,
  capabilityVisionOverride?: boolean | null
): boolean | null {
  // #9195: explicit custom model supportsVision override (from the dashboard
  // "Vision capable" toggle) is the operator's authoritative choice for a
  // self-hosted model. Check before the synced/registry/heuristic cascade so
  // an operator-flagged vision model is never rejected by the Combo vision filter.
  if (typeof customVisionOverride === "boolean") {
    return customVisionOverride;
  }

  // #14587: the compat-only edit path is the same explicit operator control
  // runtime routing already consumes. Custom Models stays first; compat then
  // wins over synced/catalog/heuristic sources, including with explicit false.
  if (typeof compatVisionOverride === "boolean") {
    return compatVisionOverride;
  }

  // Operator-persisted boolean capability override for vision (#20127)
  if (typeof capabilityVisionOverride === "boolean") {
    return capabilityVisionOverride;
  }

  // Hard override FIRST: a wrong synced `attachment:true` (or image modality) must not
  // win for models the vendor documents as text-only. Beats every branch below so an
  // image request can never be routed to a blind model (#4071).
  if (isKnownTextOnlyDespiteSync(modelId)) return false;

  // The synced connection catalog declares what this deployment accepts.
  if (typeof syncedAvailableModelVision === "boolean") return syncedAvailableModelVision;

  if (typeof synced?.attachment === "boolean") {
    // #8250: models.dev sometimes ships attachment=false alongside image/video
    // modalities (observed for Kimi K3). Prefer the richer modality signal over
    // the contradictory false flag so supportsVision / attachment / modalities
    // can be reconciled to a single vision-capable verdict.
    if (synced.attachment === false && modalitiesDeclareVision(modalitiesInput)) {
      return true;
    }
    // #8032: attachment=false without modalities must not beat authoritative
    // registry/spec vision for path-shaped custom/routed ids (e.g. Cline Pass
    // `cp/cline-pass/kimi-k3` → MODEL_SPECS["kimi-k3"].supportsVision).
    if (synced.attachment === false) {
      if (registryModel?.supportsVision === true) return true;
      if (spec?.supportsVision === true) return true;
      return false;
    }
    return synced.attachment;
  }

  // Combo can retry unknown targets with the original image. A declared
  // output keeps the row out of that fallback, but only input can opt it in.
  if (modalitiesInput.length > 0 || modalitiesOutput.length > 0) {
    return modalitiesInput.some((entry) => entry.toLowerCase().includes("image"));
  }

  if (typeof registryModel?.supportsVision === "boolean") return registryModel.supportsVision;
  if (typeof spec?.supportsVision === "boolean") return spec.supportsVision;

  // Last resort: no capability data at all. Positively confirm known multimodal
  // families by model id so image requests can be routed to them; everything
  // else stays `null` (unknown).
  if (modelIdLikelyVision(modelId)) return true;

  return null;
}

/**
 * Issue #6524: an operator-set `max_output_tokens` capability override (see
 * `src/lib/db/modelCapabilityOverrides.ts`) is the manual escape hatch for a
 * wrong/stale synced `limit_output` value (e.g. a provider's models.dev catalog
 * row reporting `limit_output` equal to `limit_context`). It already won over the
 * synced value in `getResolvedModelCapabilities().maxOutputTokens` — this helper
 * makes `getExplicitModelOutputCap()` (used by the reasoning-token-buffer clamp)
 * consult the same override so both read paths agree.
 */
/**
 * Exact-match capability override lookup with intentional raw-alias fallback.
 *
 * An override may be stored under either the canonical model id or the exact
 * provider-scoped raw alias the operator used (e.g. `github/claude-opus-4.5`
 * resolving to canonical `claude-opus-4-5-20251101`). We consult the canonical
 * id first, then the raw alias — both are exact provider/model matches. There is
 * deliberately NO suffix/effort/family inheritance: an override for
 * `codex/gpt-5.6` never applies to `codex/gpt-5.6-high`.
 */
function getCapabilityOverride(
  resolved: { provider: string | null; model: string | null; rawModel: string | null },
  key: "max_input_tokens" | "max_output_tokens"
): number | null {
  const canonical = getModelCapabilityOverride(resolved.provider, resolved.model, key);
  if (canonical !== null) return canonical;
  return resolved.rawModel && resolved.rawModel !== resolved.model
    ? getModelCapabilityOverride(resolved.provider, resolved.rawModel, key)
    : null;
}

function getBooleanCapabilityOverride(
  resolved: { provider: string | null; model: string | null; rawModel: string | null },
  key: BooleanModelCapabilityOverrideKey,
  snapshot?: ModelCapabilityResolutionSnapshot | null
): boolean | null {
  const bulk = snapshot?.booleanCapabilityOverrides ?? null;
  const canonical = getBooleanModelCapabilityOverride(resolved.provider, resolved.model, key, bulk);
  if (canonical !== null) return canonical;
  // PATCH stores a custom node's `<prefix>/<model>` target under the node id, while a
  // prefix-addressed lookup (the catalog alias) arrives with the prefix: map it back,
  // after the direct match, as getCompatVisionOverride() does.
  const nodeId = resolved.provider ? getProviderNodeIdByPrefixSync(resolved.provider) : null;
  if (nodeId && nodeId !== resolved.provider) {
    const mapped = getBooleanModelCapabilityOverride(nodeId, resolved.model, key, bulk);
    if (mapped !== null) return mapped;
  }
  return resolved.rawModel && resolved.rawModel !== resolved.model
    ? getBooleanModelCapabilityOverride(resolved.provider, resolved.rawModel, key, bulk)
    : null;
}

function getContextOverride(
  resolved: {
    provider: string | null;
    model: string | null;
    rawModel: string | null;
  },
  snapshot?: ModelCapabilityResolutionSnapshot | null
): number | null {
  const bulk = snapshot?.contextOverrides ?? null;
  const canonical = getModelContextOverride(resolved.provider, resolved.model, bulk);
  if (canonical !== null) return canonical;
  return resolved.rawModel && resolved.rawModel !== resolved.model
    ? getModelContextOverride(resolved.provider, resolved.rawModel, bulk)
    : null;
}

/**
 * Resolve a persisted context override by canonical id, then by the exact raw
 * alias supplied by the caller. Neither lookup inherits to related models.
 *
 * `snapshot` is the #9147 build-local bulk load; when supplied the on-demand
 * SQLite read is skipped and the preloaded nested map is used instead.
 */
export function getResolvedModelContextOverride(
  input: CapabilityInput,
  snapshot?: ModelCapabilityResolutionSnapshot | null
): number | null {
  return getContextOverride(resolveCapabilityInput(input), snapshot);
}

/**
 * Where the override `getResolvedModelContextOverride` resolves for `input` came from:
 * `manual` (operator-declared) or `auto:discovery` (written by the context-window
 * reconciler), or null when none is set. Same lookup order: canonical id, then the exact
 * raw alias.
 */
export function getResolvedModelContextOverrideSource(
  input: CapabilityInput
): ModelContextOverrideSource | null {
  const resolved = resolveCapabilityInput(input);
  const canonical = getModelContextOverrideRecord(resolved.provider, resolved.model);
  if (canonical) return canonical.source;
  return resolved.rawModel && resolved.rawModel !== resolved.model
    ? (getModelContextOverrideRecord(resolved.provider, resolved.rawModel)?.source ?? null)
    : null;
}

function getInputTokenCapabilityOverride(resolved: {
  provider: string | null;
  model: string | null;
  rawModel: string | null;
}): number | null {
  return getCapabilityOverride(resolved, "max_input_tokens");
}

function getOutputTokenCapabilityOverride(resolved: {
  provider: string | null;
  model: string | null;
  rawModel: string | null;
}): number | null {
  return getCapabilityOverride(resolved, "max_output_tokens");
}

/**
 * Bulk-load friendly max_token override lookup (#9199). When a snapshot is
 * supplied its preloaded map is used; otherwise falls back to the on-demand
 * read (same precedence as getOutputTokenCapabilityOverride).
 */
function getMaxTokenCapabilityOverride(
  resolved: {
    provider: string | null;
    model: string | null;
    rawModel: string | null;
  },
  snapshot?: ModelCapabilityResolutionSnapshot | null
): number | null {
  const bulk = snapshot?.maxTokenOverrides ?? null;
  return (
    getModelCapabilityOverride(resolved.provider, resolved.model, "max_output_tokens", bulk) ??
    (resolved.rawModel && resolved.rawModel !== resolved.model
      ? getModelCapabilityOverride(resolved.provider, resolved.rawModel, "max_output_tokens", bulk)
      : null)
  );
}

/**
 * Bulk-load friendly max_input_tokens override lookup (#9199): resolves from the
 * snapshot's preloaded map instead of a per-model SQLite read.
 */
function getMaxInputTokenCapabilityOverride(
  resolved: {
    provider: string | null;
    model: string | null;
    rawModel: string | null;
  },
  snapshot: ModelCapabilityResolutionSnapshot
): number | null {
  const bulk = snapshot.maxInputTokenOverrides;
  return (
    getModelCapabilityOverride(resolved.provider, resolved.model, "max_input_tokens", bulk) ??
    (resolved.rawModel && resolved.rawModel !== resolved.model
      ? getModelCapabilityOverride(resolved.provider, resolved.rawModel, "max_input_tokens", bulk)
      : null)
  );
}

/** Resolve an exact reasoning-effort vocabulary from the build-local snapshot
 * when present, otherwise from the on-demand persisted override lookup. */
function getReasoningEffortsCapabilityOverride(
  resolved: {
    provider: string | null;
    model: string | null;
    rawModel: string | null;
  },
  snapshot?: ModelCapabilityResolutionSnapshot | null
): readonly string[] | null {
  const bulk = snapshot?.reasoningEffortsOverrides ?? null;
  return (
    getReasoningEffortsOverride(resolved.provider, resolved.model, bulk) ??
    (resolved.rawModel && resolved.rawModel !== resolved.model
      ? getReasoningEffortsOverride(resolved.provider, resolved.rawModel, bulk)
      : null)
  );
}

/** Resolve the runtime-compatible provider/model keys for a compat vision override. */
function getCompatVisionOverride(
  resolved: {
    provider: string | null;
    model: string | null;
    rawProvider: string | null;
    rawModel: string | null;
  },
  snapshot?: ModelCapabilityResolutionSnapshot | null
): boolean | null {
  if (!resolved.provider || !resolved.model) return null;
  const directCandidates = [
    ...getNoAuthHydrationProviderIds(resolved.provider),
    resolved.rawProvider,
    resolved.rawProvider ? resolveProviderAlias(resolved.rawProvider) : null,
  ].filter((value): value is string => Boolean(value));
  // A custom node is addressable both by its internal id (combo steps store it,
  // #2778) and by its user-defined prefix (the catalog id and prefix-addressed
  // requests use it, see catalog.ts's `alias = prefix || ...`). The override is
  // keyed by whichever form PUT /api/provider-models was given — normally the
  // node id — so map every candidate prefix back to its node id. Mapped ids go
  // LAST: a direct key match always wins, so this can only ADD a resolution that
  // the direct candidates missed.
  const mappedNodeIds = directCandidates
    .map((candidate) => getProviderNodeIdByPrefixSync(candidate))
    .filter((value): value is string => Boolean(value));
  const providerCandidates = Array.from(new Set([...directCandidates, ...mappedNodeIds]));
  const modelCandidates = Array.from(
    new Set([resolved.model, resolved.rawModel].filter((value): value is string => Boolean(value)))
  );
  for (const providerId of providerCandidates) {
    const value = getModelCompatVisionOverride(
      providerId,
      modelCandidates,
      snapshot?.compatVisionOverrides
    );
    if (value !== null) return value;
  }
  return null;
}

/** Node-scoped proof, without the generic cross-provider or name-based fallbacks. */
export function getCompatibleModelVision(
  node: string,
  model: string,
  snapshot?: ModelCapabilityResolutionSnapshot | null,
  persisted = true
): boolean | null {
  const evidence = getCompatibleVisionEvidence(node, model, snapshot, persisted);
  if (typeof evidence?.override === "boolean") return evidence.override;
  if (isKnownTextOnlyDespiteSync(evidence?.model ?? model)) return false;
  return evidence?.synced ?? null;
}

/** #22750: true only when this node's own catalog lists the model's effort-free base. */
function nodeCatalogHasEffortBase(
  node: string,
  model: string,
  snapshot?: ModelCapabilityResolutionSnapshot | null
): boolean {
  const base = stripKnownEffortSuffix(scopeNodeModel(node, model).scoped);
  if (!base) return false;
  const catalog = getCompatibleVisionCatalog(node, snapshot?.syncedAvailableModelVision);
  for (const id of catalog?.keys() ?? []) {
    if (scopeNodeModel(node, id).scoped === base) return true;
  }
  return false;
}

function resolveVisionSources(
  resolved: ReturnType<typeof resolveCapabilityInput>,
  lookupKey: string,
  persisted: boolean,
  snapshot?: ModelCapabilityResolutionSnapshot | null
): Partial<Record<"owned" | "custom" | "compat" | "synced" | "capability", boolean | null>> {
  const { provider, model, rawModel } = resolved;
  const node = isOpenAICompatibleProvider(provider)
    ? provider
    : provider && getProviderNodeIdByPrefixSync(provider);
  if (isOpenAICompatibleProvider(node) && model) {
    const owned = getCompatibleModelVision(node, rawModel ?? model, snapshot, persisted);
    // Keep ordinary catalog inference, but never let a generic effort stem
    // or a foreign custom row turn an unverified variant into a vision model.
    // A suffix marks a variant only when this node's catalog lists its base (#22750).
    const known = owned !== null || nodeCatalogHasEffortBase(node, rawModel ?? model, snapshot);
    return { owned: known ? owned : undefined };
  }
  return standardVisionSources(resolved, lookupKey, persisted, snapshot);
}

// Other providers retain the advertised path-shaped custom model aliases.
function standardVisionSources(
  resolved: ReturnType<typeof resolveCapabilityInput>,
  lookupKey: string,
  persisted: boolean,
  snapshot?: ModelCapabilityResolutionSnapshot | null
) {
  const { provider, model, rawModel } = resolved;
  return {
    custom:
      provider && model
        ? getCustomModelVisionOverride(provider, model, snapshot?.customVisionOverrides, {
            lookupKey: resolved.lookupKey ?? rawModel ?? lookupKey,
          })
        : null,
    compat: persisted ? getCompatVisionOverride(resolved, snapshot) : null,
    synced:
      provider && model
        ? getSyncedAvailableModelVision(provider, model, snapshot?.syncedAvailableModelVision)
        : null,
    capability: persisted ? getBooleanCapabilityOverride(resolved, "vision", snapshot) : null,
  };
}

function customTokenLimits(
  resolved: ReturnType<typeof resolveCapabilityInput>,
  snapshot?: ModelCapabilityResolutionSnapshot | null
) {
  // The dashboard saves a built-in provider's custom rows under its alias.
  const { provider, model } = resolved;
  const ids = provider ? [...new Set([provider, getProviderAlias(provider)])] : [];
  return getCustomModelTokenLimits(ids, model, snapshot?.customModelsByProvider);
}

/** The input limit set on a custom model, or null. */
export function getCustomModelInputLimit(
  input: CapabilityInput,
  snapshot?: ModelCapabilityResolutionSnapshot | null
): number | null {
  return customTokenLimits(resolveCapabilityInput(input), snapshot).input;
}

export function getExplicitModelOutputCap(
  input: CapabilityInput,
  snapshot?: ModelCapabilityResolutionSnapshot | null
): number | null {
  const resolved = resolveCapabilityInput(input);
  const maxTokenOverride = snapshot
    ? getMaxTokenCapabilityOverride(resolved, snapshot)
    : getOutputTokenCapabilityOverride(resolved);
  if (maxTokenOverride !== null) return maxTokenOverride;

  // The measured upstream ceiling comes right after the operator override, as in
  // pickMaxOutputTokens, so the dispatch cap and the combo's automatic Anthropic
  // max_tokens fallback use the limit that made the compatibility filter reject.
  const observed = observedOutputCeilingFor(resolved);
  if (observed !== null) return observed;

  const custom = customTokenLimits(resolved, snapshot).output;
  if (custom !== null) return custom;

  const synced = getSyncedCapabilityForResolved(
    resolved.provider,
    resolved.model,
    resolved.rawModel,
    snapshot
  );
  if (synced && typeof synced.limit_output === "number") return synced.limit_output;

  const registryModel = getRegistryModel(resolved.provider, resolved.model);
  if (typeof registryModel?.maxOutputTokens === "number") return registryModel.maxOutputTokens;

  const spec = getStaticSpec(resolved.model, resolved.rawModel, resolved.provider);
  return spec?.maxOutputTokens ?? null;
}

/**
 * models.dev tiers stored on the synced capability row, used only when neither an operator
 * override nor the registry names any (MODELS_DEV_EFFORT_TIERS_ENABLED, default off — #15944).
 * Narrowed to the known effort vocabulary. The flag is read only when synced tiers exist.
 */
function resolveSyncedEffortTierFallback(
  syncedEfforts: readonly string[] | null | undefined
): string[] | null {
  if (!syncedEfforts || syncedEfforts.length === 0) return null;
  return isModelsDevEffortTiersEnabled() ? knownReasoningEffortTiers(syncedEfforts) : null;
}

/**
 * The operator's "Thinking capable" mark on a custom model. Rows are stored under the node id, while
 * a prefix-addressed lookup arrives with the node's prefix: map it back after the direct match, as
 * getBooleanCapabilityOverride() does.
 */
function hasCustomThinkingMark(
  resolved: { provider: string | null; model: string | null },
  snapshot?: ModelCapabilityResolutionSnapshot | null
): boolean {
  const { provider, model } = resolved;
  if (!provider || !model) return false;
  const rows = snapshot?.customModelsByProvider;
  if (getCustomModelThinkingFlag(provider, model, rows)) return true;
  const nodeId = getProviderNodeIdByPrefixSync(provider);
  return !!nodeId && nodeId !== provider && getCustomModelThinkingFlag(nodeId, model, rows);
}

/** Resolve model capabilities with executor transport limits ahead of advertised catalog claims. */
export function getResolvedModelCapabilities(
  input: CapabilityInput,
  options?: ResolveModelCapabilitiesOptions,
  snapshot?: ModelCapabilityResolutionSnapshot | null
): ResolvedModelCapabilities {
  // Reconciliation / auto-discovery needs the override-free catalog view so a
  // persisted override never feeds back into the comparison that (re)writes it.
  const usePersistedOverrides = options?.persistedOverrides !== false;
  const resolved = resolveCapabilityInput(input);
  let spec = getStaticSpec(resolved.model, resolved.rawModel, resolved.provider);
  let registryModel = getRegistryModel(resolved.provider, resolved.model);
  let synced = getSyncedCapabilityForResolved(
    resolved.provider,
    resolved.model,
    resolved.rawModel,
    snapshot
  );

  // Effort-suffixed variants (e.g. command-code `deepseek-v4-flash-max`,
  // `meta/muse-spark-1.2-contributor-xhigh`) are synthesized in the catalog
  // from the base model's `supportedThinkingEfforts`; they have no registry
  // row, synced row, or static spec of their own. Without a base-model
  // fallback the variant resolves with NULL tool/vision/context capabilities,
  // so a tool-bearing combo request treats the target as incompatible and
  // silently reorders it behind models with confirmed capabilities. Resolve
  // the variant's capabilities from its base model when every direct source
  // misses. A retired name that no source describes is read from the model that
  // answers for it; one with data of its own (MiMo V2.5 Pro) keeps that.
  let effortBaseModelId: string | null = null;
  if (!spec && !registryModel && !synced && resolved.provider && resolved.model) {
    const baseModelId =
      stripKnownEffortSuffix(resolved.model) ??
      resolveRetiredModel(resolved.model, resolved.provider);
    if (baseModelId !== resolved.model) {
      effortBaseModelId = baseModelId;
      spec = getStaticSpec(baseModelId, resolved.rawModel, resolved.provider);
      registryModel = getRegistryModel(resolved.provider, baseModelId);
      synced = getSyncedCapabilityForResolved(
        resolved.provider,
        baseModelId,
        resolved.rawModel,
        snapshot
      );
    }
  }

  const modalitiesInput = parseModalities(synced?.modalities_input);
  const modalitiesOutput = parseModalities(synced?.modalities_output);
  const lookupKey =
    toNonEmptyString(
      resolved.provider && resolved.model
        ? `${resolved.provider}/${resolved.model}`
        : resolved.model || resolved.rawModel || resolved.lookupKey
    ) || "";
  const reasoningDenied = !heuristicReasoning(lookupKey);

  // Provider-level fallback: a live-discovered model (passthroughModels
  // providers like AI Horde) has no per-model registry entry, synced
  // capability, or static spec — every source above resolves to null, so
  // toolCalling would otherwise fall through to heuristicToolCalling's
  // optimistic default (true). Reuse the same unsupportedParams signal the
  // request-time strip already relies on: if the provider declares "tools"
  // unsupported for every model it serves, that's authoritative here too.
  const providerDeniesTools =
    resolved.provider && resolved.model
      ? getUnsupportedParams(resolved.provider, resolved.model).includes("tools")
      : false;

  const toolCallingOverride = usePersistedOverrides
    ? getBooleanCapabilityOverride(resolved, "tool_calling", snapshot)
    : null;
  const supportsTools =
    toolCallingOverride ??
    synced?.tool_call ??
    (typeof registryModel?.toolCalling === "boolean" ? registryModel.toolCalling : null) ??
    (typeof spec?.supportsTools === "boolean" ? spec.supportsTools : null) ??
    (providerDeniesTools ? false : null);

  const reasoningEffortsOverride = usePersistedOverrides
    ? getReasoningEffortsCapabilityOverride(resolved, snapshot)
    : null;
  const catalogThinking = reasoningDenied
    ? false
    : (synced?.reasoning ??
      (typeof registryModel?.supportsReasoning === "boolean"
        ? registryModel.supportsReasoning
        : null) ??
      (typeof spec?.supportsThinking === "boolean" ? spec.supportsThinking : null));
  // The operator's "Thinking capable" mark on a custom model (opt-in) outranks the catalog and
  // the name heuristic; the override-free view (reconciliation) never sees it.
  const supportsThinking =
    reasoningEffortsOverride ||
    (usePersistedOverrides && catalogThinking !== true && hasCustomThinkingMark(resolved, snapshot))
      ? true
      : catalogThinking;

  const authoritativeContextWindow = getAuthoritativeStaticContextWindow(
    resolved.provider,
    resolved.model,
    resolved.rawModel
  );
  // A persisted context-window override (operator-set or auto-discovered)
  // reflects the real *total* window and wins over every static/synced source.
  // It also replaces stale catalog/synced input hints. A separately configured
  // max_input_tokens override remains the operator's input-only ceiling.
  const persistedContextWindow = usePersistedOverrides
    ? getContextOverride(resolved, snapshot)
    : null;
  // #20437: models.dev maps `openai` to both `openai` and `cx` (Codex), so a synced
  // public-API context window (e.g. 1,050,000 for gpt-6.1-sol) can exceed Codex's
  // actual OAuth window (872,000) in the provider registry. Do not let a larger
  // synced limit override Codex's narrower registry window.
  const effectiveSynced =
    resolved.provider === "codex" &&
    synced &&
    typeof registryModel?.contextLength === "number" &&
    typeof synced.limit_context === "number" &&
    synced.limit_context > registryModel.contextLength
      ? { ...synced, limit_context: null }
      : synced;
  const limitRows = {
    synced: effectiveSynced,
    registryModel,
    spec,
    authoritativeContextWindow,
    observedMaxOutputTokens: observedOutputCeilingFor(resolved),
    custom: usePersistedOverrides ? customTokenLimits(resolved, snapshot) : undefined,
  };
  const contextLimit = pickContextWindow(limitRows, persistedContextWindow);
  const contextWindow = contextLimit.value;

  const maxInputOverride = !usePersistedOverrides
    ? null
    : snapshot
      ? getMaxInputTokenCapabilityOverride(resolved, snapshot)
      : getInputTokenCapabilityOverride(resolved);
  const maxTokenOverride = snapshot
    ? getMaxTokenCapabilityOverride(resolved, snapshot)
    : usePersistedOverrides
      ? getOutputTokenCapabilityOverride(resolved)
      : null;

  const inputLimit = pickMaxInputTokens(
    limitRows,
    maxInputOverride,
    contextLimit,
    persistedContextWindow
  );
  const outputLimit = pickMaxOutputTokens(limitRows, maxTokenOverride);
  if (options?.limitSources) {
    Object.assign(
      options.limitSources,
      describeLimitSources(
        { contextWindow: contextLimit, maxInputTokens: inputLimit, maxOutputTokens: outputLimit },
        { ...resolved, effortBaseModelId }
      )
    );
  }

  // Vision consults leaf static metadata for path-shaped ids; other capability
  // fields keep using the non-leaf `spec` from getStaticSpec() above.
  const visionSpec = getVisionStaticSpec(resolved.model, resolved.rawModel);

  const vision = resolveVisionSources(resolved, lookupKey, usePersistedOverrides, snapshot);

  // Executor transport limits outrank model-family, synced and operator metadata:
  // enabling a model's vision flag cannot teach a text-only wire format images.
  const textOnlyTransport = isTextOnlyChatTransport(resolved.provider);
  const inputIndex = snapshot ? (snapshot.inputModalities ?? new Map()) : undefined;
  const inputDeclarations = getInputModalities(resolved.provider, resolved.model, inputIndex);
  const supportsVision = textOnlyTransport
    ? false
    : vision.owned !== undefined
      ? vision.owned
      : resolveVisionCapability(
          visionSpec,
          registryModel,
          synced,
          modalitiesInput,
          modalitiesOutput,
          lookupKey,
          vision.custom,
          vision.compat,
          vision.synced,
          vision.capability
        );
  // #17289 / #25171: provider-scoped DeepSeek V4.1 Flash vision evidence for
  // gateways verified to accept image_url without globalizing a DeepSeek name
  // heuristic to unverified gateways. Only applied while the verdict is still
  // unknown: an explicit operator override, synced denial or registry value wins.
  const hasProviderScopedDeepseekFlashVision =
    (resolved.provider === "workbuddy" &&
      /^(?:global:|cn:)?deepseek-v4\.1-flash$/i.test(resolved.model ?? "")) ||
    (resolved.provider === "vercel-ai-gateway" &&
      /^deepseek\/deepseek-v4\.1-flash(?:-(?:1017|1214))?(?:-(?:fast|ultrafast))?$/i.test(
        resolved.model ?? ""
      ));
  const effectiveSupportsVision =
    supportsVision === null && hasProviderScopedDeepseekFlashVision ? true : supportsVision;
  const supportsAudio =
    textOnlyTransport ||
    !ciTransportSupportsInput(resolved.provider ?? "", resolved.model ?? "", "audio")
      ? false
      : inputDeclarations
        ? inputDeclarations.includes("audio")
        : resolved.provider === "codex" &&
            hasCodexInlineAudio(resolved.model, options?.connectionId, inputIndex)
          ? true
          : resolveAudioCapability(spec, registryModel, modalitiesInput);
  const supportsVideo =
    textOnlyTransport ||
    !ciTransportSupportsInput(resolved.provider ?? "", resolved.model ?? "", "video")
      ? false
      : inputDeclarations
        ? inputDeclarations.includes("video")
        : resolveVideoCapability(spec, registryModel, modalitiesInput);
  const supportsFiles = textOnlyTransport
    ? false
    : inputDeclarations
      ? inputDeclarations.includes("file")
      : modalitiesInput.includes("file")
        ? true
        : null;
  const advertisedModalities = resolveAdvertisedModalities({
    textOnlyTransport,
    provider: resolved.provider,
    model: resolved.model,
    inputDeclarations,
    modalitiesInput,
    modalitiesOutput,
    supportsVision: effectiveSupportsVision,
  });

  // #8250: when resolve promoted vision over a contradictory attachment=false,
  // expose attachment=true so catalog / Vision Bridge / clients see one verdict.
  const attachmentOverride = usePersistedOverrides
    ? getBooleanCapabilityOverride(resolved, "attachment", snapshot)
    : null;
  let attachment = textOnlyTransport ? false : (attachmentOverride ?? synced?.attachment ?? null);
  if (effectiveSupportsVision === true && attachment === false && attachmentOverride === null) {
    attachment = true;
  }

  const structuredOutputOverride = usePersistedOverrides
    ? getBooleanCapabilityOverride(resolved, "structured_output", snapshot)
    : null;
  const temperatureOverride = usePersistedOverrides
    ? getBooleanCapabilityOverride(resolved, "temperature", snapshot)
    : null;

  return {
    provider: resolved.provider,
    model: resolved.model,
    rawModel: resolved.rawModel,
    toolCalling: supportsTools ?? heuristicToolCalling(lookupKey),
    reasoning: supportsThinking ?? heuristicReasoning(lookupKey),
    supportsThinking,
    supportedThinkingEfforts:
      reasoningEffortsOverride ??
      registryModel?.supportedThinkingEfforts ??
      resolveSyncedEffortTierFallback(synced?.reasoning_efforts),
    reasoningEffortsOverride: reasoningEffortsOverride !== null,
    supportsTools,
    supportsVision: effectiveSupportsVision,
    supportsAudio,
    supportsVideo,
    supportsPdf: advertisedModalities.supportsPdf,
    supportsFiles,
    supportsMaxTokens: heuristicMaxTokens(lookupKey),
    attachment,
    structuredOutput: structuredOutputOverride ?? synced?.structured_output ?? null,
    temperature: temperatureOverride ?? synced?.temperature ?? null,
    contextWindow,
    // Input-only cap, clamped to the total window — never double-counts a requested
    // output against it (see pickMaxInputTokens).
    maxInputTokens: inputLimit.value,
    maxOutputTokens: outputLimit.value,
    defaultThinkingBudget: spec?.defaultThinkingBudget ?? 0,
    thinkingBudgetCap: spec?.thinkingBudgetCap ?? null,
    thinkingOverhead: spec?.thinkingOverhead ?? null,
    adaptiveMaxTokens: spec?.adaptiveMaxTokens ?? null,
    family: synced?.family ?? null,
    status: synced?.status ?? null,
    openWeights: synced?.open_weights ?? null,
    knowledgeCutoff: synced?.knowledge_cutoff ?? null,
    releaseDate: synced?.release_date ?? null,
    lastUpdated: synced?.last_updated ?? null,
    modalitiesInput: advertisedModalities.input,
    modalitiesOutput: advertisedModalities.output,
    interleavedField:
      synced?.interleaved_field ??
      (typeof registryModel?.interleavedField === "string" ? registryModel.interleavedField : null),
  };
}

/**
 * Same resolution as `getResolvedModelCapabilities`, plus which source supplied each
 * token limit (diagnostics only — the resolved capabilities are identical).
 */
export function getResolvedModelCapabilitiesWithLimitSources(
  input: CapabilityInput,
  snapshot?: ModelCapabilityResolutionSnapshot | null
): { capabilities: ResolvedModelCapabilities; limitSources: ModelLimitSources } {
  const limitSources: Partial<ModelLimitSources> = {};
  const capabilities = getResolvedModelCapabilities(input, { limitSources }, snapshot);
  return { capabilities, limitSources: limitSources as ModelLimitSources };
}

/**
 * Input cap enforced at the request-time hard gate, with explicit combo semantics.
 *
 * Feature 5004 lets a raw, exact `model_context_overrides` entry supersede a
 * deliberately smaller catalog/client input hint for COMBO routing: the combo
 * compatibility filter (`open-sse/services/combo/contextOverrideGate.ts`) already
 * rescues such targets, so the final hard gate in handleChatCore must not turn
 * around and reject the rescued target on the very hint the filter bypassed.
 *
 * Semantics (deliberately narrow — NO suffix/effort/family inheritance):
 * - An explicit `max_input_tokens` capability override is ALWAYS enforced, for
 *   direct and combo requests alike. It is the operator's input-only ceiling and
 *   must never be bypassed by a context-window override.
 * - Otherwise, for a COMBO request with an exact persisted context override, that
 *   context override is the input cap (it reflects the real window; the smaller
 *   catalog hint does not apply). Direct requests use the same override through
 *   the canonical maxInputTokens resolver below.
 * - Otherwise the canonical `maxInputTokens` chain applies (context override → registry input hint →
 *   authoritative window → synced limit_input → total window), clamped to the
 *   total window.
 *
 * `isCombo` selects the combo-rescue branch; pass `false`/omit for direct calls.
 * The returned cap is still only an *input* bound — the total-window/output
 * reserve check is enforced separately by `enforceOutputTokenBudget`.
 */
export function resolveInputTokenCapForGate(
  input: CapabilityInput,
  { isCombo = false }: { isCombo?: boolean } = {}
): number | null {
  const resolved = resolveCapabilityInput(input);

  // 1. An explicit `max_input_tokens` override always wins and is never bypassed.
  const explicitInputOverride = getInputTokenCapabilityOverride(resolved);
  if (explicitInputOverride !== null) return explicitInputOverride;

  // 2. Combo rescue: an exact persisted context override supersedes the smaller
  //    catalog/client input hint (mirrors contextOverrideGate.evaluateContextLimit).
  if (isCombo) {
    const contextOverride = getContextOverride(resolved);
    if (contextOverride !== null) return contextOverride;
  }

  // 3. Canonical chain (already clamped to the total window by the resolver).
  return getResolvedModelCapabilities(input).maxInputTokens;
}

export function supportsToolCalling(input: CapabilityInput): boolean {
  if (typeof input === "string" && !String(input || "").trim()) return false;
  return getResolvedModelCapabilities(input).toolCalling;
}

export function supportsReasoning(input: CapabilityInput): boolean {
  if (typeof input === "string" && !String(input || "").trim()) return true;
  return getResolvedModelCapabilities(input).reasoning;
}

export function supportsMaxTokens(input: CapabilityInput): boolean {
  if (typeof input === "string" && !String(input || "").trim()) return true;
  return getResolvedModelCapabilities(input).supportsMaxTokens;
}

export function capMaxOutputTokens(input: CapabilityInput, requested?: number): number | null {
  const cap = getResolvedModelCapabilities(input).maxOutputTokens;
  const hasRequested = typeof requested === "number" && Number.isFinite(requested);
  if (cap === null) return hasRequested ? requested : null;
  return hasRequested ? Math.min(requested, cap) : cap;
}

export function getDefaultThinkingBudget(input: CapabilityInput): number {
  return getResolvedModelCapabilities(input).defaultThinkingBudget;
}

/**
 * Clamp a requested thinking budget to the model's real ceiling.
 *
 * Resolution order (lowest wins):
 *  1. Registry cap (MODEL_SPECS.thinkingBudgetCap) — authoritative when present.
 *  2. Learned cap — a lower ceiling previously discovered via an upstream 400
 *     ("thinking_budget must be in the range ...") recorded by the executor
 *     (open-sse/services/learnedThinkingCaps.ts). In-memory, per provider+model.
 *  3. Gemini-family fallback — when the registry has no cap but the model id
 *     contains "gemini" (any provider: many providers host Gemini models), clamp
 *     to GEMINI_FALLBACK_THINKING_CAP (32768, the known pro-tier cap) instead of
 *     letting an xhigh budget (131072) sail through to a 400. Registered flash
 *     models already carry their explicit 24576 cap via rule 1, so this only
 *     fires for unregistered Gemini ids.
 */
export function capThinkingBudget(input: CapabilityInput, budget: number): number {
  const resolved = getResolvedModelCapabilities(input);
  let cap = resolved.thinkingBudgetCap;

  const modelId = resolved.model ?? resolved.rawModel ?? "";
  const modelLower = modelId.toLowerCase();
  // Learned-cap lookup needs a concrete provider key (the executor records under
  // `this.provider`). When the input is a bare Gemini id, `resolved.provider` is
  // null — but bare Gemini ids always route to the native Gemini provider, so
  // default to "gemini". Without this a cap learned via the executor would be
  // invisible to bare-model callers. Provider-qualified inputs keep their own
  // provider, preserving per-provider independence.
  const providerForLearned = resolved.provider ?? (modelLower.includes("gemini") ? "gemini" : null);

  const learned = getLearnedThinkingCap(providerForLearned, modelId);
  if (learned !== null) {
    cap = cap === null ? learned : Math.min(cap, learned);
  }

  if (cap === null && modelLower.includes("gemini")) {
    cap = GEMINI_FALLBACK_THINKING_CAP;
  }

  return Math.min(budget, cap ?? budget);
}

export function getModelContextLimit(
  providerOrInput: CapabilityInput,
  modelId?: string,
  snapshot?: ModelCapabilityResolutionSnapshot | null
): number | null {
  const resolved =
    typeof providerOrInput === "string" && modelId !== undefined
      ? getResolvedModelCapabilities(
          { provider: providerOrInput, model: modelId },
          undefined,
          snapshot
        )
      : getResolvedModelCapabilities(providerOrInput, undefined, snapshot);
  // Feature 5004: a persisted override (operator-set or auto-discovered) wins over the
  // static catalog / models.dev sync. `getResolvedModelCapabilities` stays override-free
  // so the reconciler can compare the catalog value against provider-declared windows.
  const override = getModelContextOverride(
    resolved.provider,
    resolved.model,
    snapshot?.contextOverrides ?? null
  );
  return override ?? resolved.contextWindow;
}
