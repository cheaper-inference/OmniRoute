import { generateModels, generateAliasMap, type RegistryModel } from "./providerRegistry.ts";
import { getVertexModelTargetFormat } from "./vertexModels.ts";
import { isCheaperInferenceBatchVariant } from "./providers/registry/cheaperinference/modelPolicy.ts";
import {
  getPublishedModelNpm,
  surfaceTargetFormatForNpm,
} from "../utils/opencodePublishedCatalog.ts";

// Lazy PROVIDER_MODELS: deferred until first property access to speed up startup.
// The Proxy defers `generateModels()` from module-evaluation time to the first read.
let _models: Record<string, RegistryModel[]> | null = null;

// #16814 — memo for the exact-id / scoresAs lookups below. Both used to scan every provider
// array per call, which made auto/* scoring O(candidates x registry). Cleared whenever the
// registry is mutated through the Proxy (set / deleteProperty) and by resetRegistryLookupCache().
const _modelByIdMemo = new Map<string, RegistryModel | undefined>();
const _scoresAsMemo = new Map<string, string | undefined>();
// getGlobalModel memo. Keys are request model ids (client-controlled), so it is capped:
// shortcut: clear-all when full, move to an LRU only if a deployment shows churn above the cap.
const GLOBAL_MODEL_MEMO_MAX = 2048;
const _globalModelMemo = new Map<string, RegistryModel | undefined>();
export function resetRegistryLookupCache(): void {
  _modelByIdMemo.clear();
  _scoresAsMemo.clear();
  _globalModelMemo.clear();
}
function initModels(): Record<string, RegistryModel[]> {
  if (!_models) _models = generateModels();
  return _models;
}

export const PROVIDER_MODELS: Record<string, RegistryModel[]> = new Proxy(
  {} as Record<string, RegistryModel[]>,
  {
    get(_, prop) {
      if (typeof prop === "symbol") return undefined;
      return Reflect.get(initModels(), prop, _models);
    },
    has(_, prop) {
      if (typeof prop === "symbol") return false;
      return Reflect.has(initModels(), prop);
    },
    ownKeys() {
      return Reflect.ownKeys(initModels());
    },
    getOwnPropertyDescriptor(_, prop) {
      if (typeof prop === "symbol") return undefined;
      return Object.getOwnPropertyDescriptor(initModels(), prop);
    },
    set(_, prop, value) {
      if (typeof prop === "symbol") return false;
      (initModels() as Record<string, RegistryModel[]>)[prop] = value;
      resetRegistryLookupCache();
      return true;
    },
    deleteProperty(_, prop) {
      if (typeof prop === "symbol") return false;
      resetRegistryLookupCache();
      return Reflect.deleteProperty(initModels(), prop);
    },
  }
);
export const PROVIDER_ID_TO_ALIAS: Record<string, string> = new Proxy(
  {} as Record<string, string>,
  {
    get(_, prop) {
      if (typeof prop === "symbol") return undefined;
      return Reflect.get(initAliases(), prop, _aliases);
    },
    has(_, prop) {
      if (typeof prop === "symbol") return false;
      return Reflect.has(initAliases(), prop);
    },
    ownKeys() {
      return Reflect.ownKeys(initAliases());
    },
    getOwnPropertyDescriptor(_, prop) {
      if (typeof prop === "symbol") return undefined;
      return Object.getOwnPropertyDescriptor(initAliases(), prop);
    },
    set(_, prop, value) {
      if (typeof prop === "symbol") return false;
      (initAliases() as Record<string, string>)[prop] = value;
      return true;
    },
    deleteProperty(_, prop) {
      if (typeof prop === "symbol") return false;
      return Reflect.deleteProperty(initAliases(), prop);
    },
  }
);

let _aliases: Record<string, string> | null = null;
function initAliases(): Record<string, string> {
  if (!_aliases) _aliases = generateAliasMap();
  return _aliases;
}

// Helper functions
export function getProviderModels(aliasOrId: string): RegistryModel[] {
  if (aliasOrId === "moonshot") aliasOrId = "kimi";
  // Accept either the public alias (the /v1/models prefix, e.g. "gh") or the raw
  // provider id (e.g. "github") and resolve id→alias before reading the namespace
  // map — so callers don't need to know which form they hold. We resolve here rather
  // than mirroring raw-id keys into PROVIDER_MODELS, whose keys ARE the public
  // prefixes (a raw id could collide with another provider's route — see
  // #2798/#3870).
  const alias = PROVIDER_ID_TO_ALIAS[aliasOrId] || aliasOrId;
  return PROVIDER_MODELS[alias] || PROVIDER_MODELS[aliasOrId] || [];
}

export function getDefaultModel(aliasOrId: string): string | null {
  const models = PROVIDER_MODELS[aliasOrId === "moonshot" ? "kimi" : aliasOrId];
  return models?.[0]?.id || null;
}

/** Score a registry entry by how many capability flags it defines. */
function modelRichness(m: RegistryModel): number {
  let score = 0;
  if (m.supportsXHighEffort !== undefined) score += 10; // critical for effort routing
  if (m.supportsReasoning !== undefined) score += 5;
  if (m.contextLength !== undefined) score += 3;
  if (m.maxOutputTokens !== undefined) score += 2;
  if (m.supportsVision !== undefined) score += 2;
  if (m.toolCalling !== undefined) score += 2;
  if (m.interleavedField !== undefined) score += 1;
  if (m.unsupportedParams !== undefined) score += 1;
  return score;
}

function getGlobalModel(modelId: string): RegistryModel | undefined {
  if (_globalModelMemo.has(modelId)) return _globalModelMemo.get(modelId);
  const found = scanGlobalModel(modelId);
  if (_globalModelMemo.size >= GLOBAL_MODEL_MEMO_MAX) _globalModelMemo.clear();
  _globalModelMemo.set(modelId, found);
  return found;
}

function scanGlobalModel(modelId: string): RegistryModel | undefined {
  // 1. Exact match — collect all, pick the richest
  let candidates: RegistryModel[] = [];
  for (const models of Object.values(PROVIDER_MODELS)) {
    const found = models.find((m) => m.id === modelId);
    if (found) candidates.push(found);
  }
  if (candidates.length > 0) {
    return candidates.sort((a, b) => modelRichness(b) - modelRichness(a))[0];
  }

  // 2. Strip provider prefix (e.g. moonshotai/kimi-k3-free -> kimi-k3-free)
  const basename = modelId.split("/").pop() || modelId;
  candidates = [];
  for (const models of Object.values(PROVIDER_MODELS)) {
    const found = models.find((m) => m.id === basename);
    if (found) candidates.push(found);
  }
  if (candidates.length > 0) {
    return candidates.sort((a, b) => modelRichness(b) - modelRichness(a))[0];
  }

  // 3. Substring match for base model name (e.g. kimi-k3-free -> kimi-k3)
  // Finds the longest matching base model ID; on ties, prefers the richer entry.
  let bestMatch: RegistryModel | undefined;
  for (const models of Object.values(PROVIDER_MODELS)) {
    for (const m of models) {
      if (basename.startsWith(m.id)) {
        if (
          !bestMatch ||
          m.id.length > bestMatch.id.length ||
          (m.id.length === bestMatch.id.length && modelRichness(m) > modelRichness(bestMatch))
        ) {
          bestMatch = m;
        }
      }
    }
  }
  return bestMatch;
}

/**
 * Exact-id catalog lookup: the registry entry for `modelId` across every
 * provider, or for its basename once a `vendor/` prefix is stripped.
 *
 * This is `getGlobalModel`'s steps 1–2 only. Step 3 (a `startsWith` substring
 * scan) deliberately guesses at a base model, which is exactly what a
 * catalog-anchor check must not do — `resolveScoresAs` (#11489) uses this to
 * verify that a suffix-stripped base is a REAL routable id before inheriting
 * its quality scores.
 */
export function findRegistryModelById(modelId: string): RegistryModel | undefined {
  if (typeof modelId !== "string" || modelId.length === 0) return undefined;
  if (_modelByIdMemo.has(modelId)) return _modelByIdMemo.get(modelId);
  const found = scanRegistryModelById(modelId);
  _modelByIdMemo.set(modelId, found);
  return found;
}

function scanRegistryModelById(modelId: string): RegistryModel | undefined {
  for (const models of Object.values(PROVIDER_MODELS)) {
    const found = models.find((m) => m.id === modelId);
    if (found) return found;
  }
  const basename = modelId.split("/").pop() || modelId;
  if (basename === modelId) return undefined;
  for (const models of Object.values(PROVIDER_MODELS)) {
    const found = models.find((m) => m.id === basename);
    if (found) return found;
  }
  return undefined;
}

/**
 * The `scoresAs` target declared for `modelId`, if any (#11489). Scans every
 * provider that ships the id rather than stopping at the first hit, so an
 * unannotated duplicate of the same id in another provider's catalog cannot
 * shadow the entry that actually declares the relation.
 */
export function findRegistryScoresAs(modelId: string): string | undefined {
  if (typeof modelId !== "string" || modelId.length === 0) return undefined;
  if (_scoresAsMemo.has(modelId)) return _scoresAsMemo.get(modelId);
  const found = scanRegistryScoresAs(modelId);
  _scoresAsMemo.set(modelId, found);
  return found;
}

function scanRegistryScoresAs(modelId: string): string | undefined {
  const basename = modelId.split("/").pop() || modelId;
  for (const models of Object.values(PROVIDER_MODELS)) {
    for (const m of models) {
      if ((m.id === modelId || m.id === basename) && m.scoresAs) return m.scoresAs;
    }
  }
  return undefined;
}

export function getProviderModel(aliasOrId: string, modelId: string): RegistryModel | undefined {
  const models = PROVIDER_MODELS[aliasOrId === "moonshot" ? "kimi" : aliasOrId];
  if (!models) return getGlobalModel(modelId);
  return models.find((model) => model.id === modelId) || getGlobalModel(modelId);
}

export function isValidModel(
  aliasOrId: string,
  modelId: string,
  passthroughProviders = new Set<string>()
): boolean {
  if (passthroughProviders.has(aliasOrId)) return true;
  const models = PROVIDER_MODELS[aliasOrId === "moonshot" ? "kimi" : aliasOrId];
  if (!models) return !!getGlobalModel(modelId);
  return models.some((m) => m.id === modelId) || !!getGlobalModel(modelId);
}

export function findModelName(aliasOrId: string, modelId: string): string {
  const models = PROVIDER_MODELS[aliasOrId === "moonshot" ? "kimi" : aliasOrId];
  if (!models) return getGlobalModel(modelId)?.name || modelId;
  const found = models.find((m) => m.id === modelId) || getGlobalModel(modelId);
  return found?.name || modelId;
}

// OpenCode's Muse Spark and Muse Ember families are Responses-only. Keep this rule
// provider-scoped and version-agnostic so a newly published model of either family
// is routed correctly before the static catalog is refreshed.
const OPENCODE_MUSE_SPARK_ALIASES = new Set([
  "opencode-zen",
  "opencode-go",
  // Short aliases that do not normalize via PROVIDER_ID_TO_ALIAS (#12687).
  "ocg",
  "ocz",
]);
const MUSE_RESPONSES_MODEL_PATTERN = /^muse-(?:spark|ember)(?:-|$)/i;

const OPENCODE_MODEL_PREFIXES = ["opencode/", "opencode-zen/", "opencode-go/"] as const;

/**
 * OpenCode Zen's Responses endpoint accepts the upstream model id only. The
 * OpenCode executor keeps this guard because `/v1/responses` callers can reach
 * it without the Chat Completions model-normalization path.
 */
export function stripOpencodeModelPrefix(model: unknown): unknown {
  if (typeof model !== "string") return model;
  for (const prefix of OPENCODE_MODEL_PREFIXES) {
    if (model.startsWith(prefix)) return model.slice(prefix.length);
  }
  return model;
}

/**
 * The published catalog declares each model's surface per model id; an explicit
 * registry entry stays an override and wins. Unmeasured SDKs decide nothing.
 * Opt-in (OPENCODE_PUBLISHED_CATALOG_ROUTING_ENABLED): with the flag off the lookup
 * answers nothing and never reads the catalog, so the heuristics below decide as before.
 */
function publishedCatalogFormat(aliasOrId: string, bareModelId: string): string | null {
  return surfaceTargetFormatForNpm(getPublishedModelNpm(aliasOrId, bareModelId), aliasOrId);
}

/**
 * OpenCode's Muse Spark and Muse Ember families are Responses-only. Resolved models
 * can still carry an extra provider segment (for example
 * "opencode/muse-spark-1.3-contributor-free" under opencode-zen): match the family
 * against the final model segment so both forms work.
 */
function museResponsesTargetFormat(alias: string, bareModelId: string): string | null {
  if (!OPENCODE_MUSE_SPARK_ALIASES.has(alias)) return null;
  const modelFamilyId = bareModelId.split("/").pop() || bareModelId;
  if (!MUSE_RESPONSES_MODEL_PATTERN.test(modelFamilyId)) return null;
  return "openai-responses";
}

/**
 * Effort suffixes (gpt-6-astra-high, gpt-5.6-sol-xhigh) are not separate
 * catalog rows on the public OpenAI provider. They must keep the base
 * model's endpoint, or tools+reasoning land on /v1/chat/completions and
 * OpenAI returns a 400 that the Responses API would have accepted.
 */
function effortBaseTargetFormat(alias: string, bareModelId: string): string | null {
  const effortStripped = bareModelId.replace(/-(?:ultra|max|xhigh|high|medium|low|none)$/i, "");
  if (effortStripped === bareModelId) return null;
  return PROVIDER_MODELS[alias]?.find((m) => m.id === effortStripped)?.targetFormat ?? null;
}

/**
 * Providers whose executors only speak the Responses wire, for passthrough ids that
 * post-date the seed catalog.
 * - xai / xao: API key and OAuth both use the native xAI Responses endpoint.
 * - gc: Grok Build — GrokCliExecutor always POSTs to /v1/responses and live discovery
 *   drops non-`responses` backends (grok-4.7 before a sync otherwise ships a
 *   chat-completions body, which Grok Build rejects with 400).
 * - mc / muse-code: Muse Code — the registry base URL is /responses (a new Muse id before
 *   a sync otherwise gets 400 "unknown parameter `messages`").
 */
const RESPONSES_ONLY_PROVIDER_ALIASES = new Set(["gc", "mc", "muse-code", "xai", "xao"]);

// The live /v1/models catalog has no protocol metadata. Use the model IDs whose
// usage notes require Responses for all requests or for function calling.
// https://docs.digitalocean.com/products/inference/details/models/
const DIGITALOCEAN_RESPONSES_MODELS = new Set([
  "openai-gpt-5.5",
  "openai-gpt-5.4",
  "openai-gpt-5.4-mini",
  "openai-gpt-5.4-nano",
  "openai-gpt-5.4-pro",
  "openai-gpt-6-astra",
  "openai-gpt-6-1-sol",
  "openai-gpt-6.1-terra",
  "openai-gpt-6-sol",
]);

/**
 * DigitalOcean picks the wire per model: `anthropic-claude-*` uses the native Messages API
 * (the only one that carries `cache_control`), the Responses-only IDs use /v1/responses and
 * every other ID stays on Chat Completions.
 */
function digitalOceanTargetFormat(alias: string, bareModelId: string): string | null {
  if (alias !== "digitalocean") return null;
  if (bareModelId.startsWith("anthropic-claude-")) return "claude";
  return DIGITALOCEAN_RESPONSES_MODELS.has(bareModelId) ? "openai-responses" : "openai";
}

/**
 * Cheaper Inference serves every non-batch `claude-*` id on the native Messages API, the
 * only surface that carries the client's `cache_control` breakpoints. The seed catalog
 * lags the live one (claude-fable-5.2, claude-opus-5.5, ... are synced or passthrough ids),
 * and without this an unlisted Claude id goes out as Chat Completions with no prompt cache.
 * `-batch` ids are served only by the batch endpoint and keep the default format.
 */
function cheaperInferenceTargetFormat(alias: string, bareModelId: string): string | null {
  if (alias !== "cinf" && alias !== "cheaperinference") return null;
  if (!bareModelId.toLowerCase().startsWith("claude-")) return null;
  return isCheaperInferenceBatchVariant(alias, bareModelId) ? null : "claude";
}

const OPENAI_RESPONSES_FAMILY = /^gpt-(?:[6-9]|5\.[6-9])(?:[.-]|$)/i;
const OPENAI_NON_CHAT_MODEL = /(?:audio|realtime|transcribe|tts|image|search)/i;

function uncataloguedIdTargetFormat(alias: string, bareModelId: string): string | null {
  const baseFormat = effortBaseTargetFormat(alias, bareModelId);
  if (baseFormat) return baseFormat;
  // #22705, #25084: new GPT-6 and GPT-5.6+ chat ids can sync before their catalog rows land,
  // and Azure AI Foundry passthrough deployments carry no static catalog. OpenAI and Azure AI
  // Foundry reject tools with reasoning effort on Chat Completions for these families.
  if (
    (alias === "openai" || alias === "azure-ai") &&
    OPENAI_RESPONSES_FAMILY.test(bareModelId) &&
    !OPENAI_NON_CHAT_MODEL.test(bareModelId)
  ) {
    return "openai-responses";
  }
  return cheaperInferenceTargetFormat(alias, bareModelId);
}

/**
 * Copilot (github / ghe-copilot) ids served only on /responses, whatever the catalog says:
 * the codex ids (9router#102) and the MAI Code family (#18825), which Copilot rejects on
 * /chat/completions with 400 no_available_model_endpoints even when /models lists that endpoint.
 */
export const COPILOT_RESPONSES_ONLY_MODEL_ID = /codex|^mai-code-/i;

const COMMAND_CODE_OWN_PREFIXES = /^(?:(?:command-code|cmd)\/)+/i;

/**
 * Strip the provider prefix: "openai/gpt-5.6-luna" → "gpt-5.6-luna". Command Code ids can
 * arrive with the own prefix repeated or in another case (`cmd/cmd/claude-opus-5`,
 * `CMD/claude-opus-5`). The executor strips all of them (normalizeCommandCodeWireModel) to
 * pick the endpoint, so the body format must too.
 */
function stripTargetFormatPrefix(aliasOrId: string, alias: string, modelId: string): string {
  if (alias === "cmd") return modelId.replace(COMMAND_CODE_OWN_PREFIXES, "");
  const prefix = [`${aliasOrId}/`, `${alias}/`].find((value) => modelId.startsWith(value));
  return prefix ? modelId.slice(prefix.length) : modelId;
}

export function getModelTargetFormat(aliasOrId: string, modelId: string): string | null {
  // Accept either the public alias ("cmd") or the raw provider id ("command-code"),
  // mirroring getProviderModels (same pattern as #2798/#3870).
  const alias = PROVIDER_ID_TO_ALIAS[aliasOrId] || aliasOrId;
  const bareModelId = stripTargetFormatPrefix(aliasOrId, alias, modelId);
  const found = PROVIDER_MODELS[alias]?.find((m) => m.id === bareModelId);
  const curatedFormat = digitalOceanTargetFormat(alias, bareModelId) ?? found?.targetFormat;
  if (curatedFormat) return curatedFormat;
  const catalogFormat = publishedCatalogFormat(aliasOrId, bareModelId);
  if (catalogFormat) return catalogFormat;
  const museFormat = museResponsesTargetFormat(alias, bareModelId);
  if (museFormat) return museFormat;
  const uncataloguedFormat = uncataloguedIdTargetFormat(alias, bareModelId);
  if (uncataloguedFormat) return uncataloguedFormat;
  // #5842: OpenAI "*-pro" reasoning models (o1-pro, gpt-5.x-pro) are only served by
  // the native /v1/responses endpoint — /v1/chat/completions 404s ("only supported
  // in v1/responses"). Curated catalog entries are tagged explicitly; this heuristic
  // covers dynamically-synced ids that post-date the catalog (same spirit as the gh
  // executor's /codex/i routing, 9router#102). Scoped to the openai alias so other
  // providers shipping *-pro ids keep their own endpoint semantics.
  if (alias === "openai" && /-pro$/i.test(bareModelId)) return "openai-responses";
  // Responses-only providers (see RESPONSES_ONLY_PROVIDER_ALIASES): a passthrough id that
  // post-dates the seed would otherwise fall back to the provider's chat format and 400.
  if (RESPONSES_ONLY_PROVIDER_ALIASES.has(alias)) return "openai-responses";
  // Vertex uses three protocol families: Gemini generateContent, Anthropic Messages rawPredict,
  // and OpenAI-shaped Mistral/Open-MaaS requests. Resource names retain enough publisher data to
  // route future dynamically-synced models without adding another pinned prefix here.
  if (alias === "vertex" || alias === "vp") return getVertexModelTargetFormat(bareModelId);
  // #14575: GitHub/GHE Copilot's own executors (github.ts, ghe-copilot.ts) route ANY
  // claude-named model to Copilot's Anthropic-native /v1/messages endpoint via an
  // unconditional /claude/i name match, regardless of curated-catalog coverage. When
  // Copilot ships a new Claude id before the catalog is updated (e.g. claude-opus-5.5),
  // the curated lookup above misses and previously fell through to the provider's base
  // "openai" format, leaving the request body OpenAI-shaped while it is dispatched to the
  // Anthropic-native endpoint — which rejects it (tool_choice/tools shape mismatch).
  // Mirror the routing heuristic here so body translation stays consistent with where the
  // executor actually sends the request (same pattern as the openai "-pro" heuristic above,
  // #5842).
  if ((alias === "gh" || alias === "ghe-copilot") && /claude/i.test(bareModelId)) return "claude";
  // #15499: GheCopilotExecutor.buildUrl sends any unregistered `gpt-6*` / `gpt-5.5+`
  // id to /responses (`/^gpt-(?:[6-9]|5\.[5-9])/i`, same gate as supportsResponsesEndpoint).
  // A missing catalog tag otherwise leaves the body on the provider's chat-completions
  // format (`messages` / `max_tokens`), which /responses rejects. github.com Copilot
  // infers unsynced GPT-6/5.5+ formats in `src/sse/services/githubResponsesFallback.ts`
  // so explicit chat-capable synced/custom rows on `github` can still stay on chat/completions.
  if (
    alias === "ghe-copilot" &&
    /^gpt-(?:[6-9]|5\.[5-9])/i.test(bareModelId) &&
    !/gemini|claude/i.test(bareModelId)
  ) {
    return "openai-responses";
  }
  // The gh executors send any *codex* or mai-code-* id to /responses (9router#102, #18825);
  // keep the body in Responses shape too, or an uncatalogued id of either family goes out
  // as a chat-completions body on the Responses endpoint.
  if (
    (alias === "gh" || alias === "ghe-copilot") &&
    COPILOT_RESPONSES_ONLY_MODEL_ID.test(bareModelId) &&
    !/gemini/i.test(bareModelId)
  ) {
    return "openai-responses";
  }
  // Model-level targetFormat is provider-scoped: a catalog entry declares how THIS
  // provider's endpoint serves the model — do NOT import another provider's tag.
  // #9994 scoped this for providers WITH a catalog; #10072 extends it to catalogless
  // providers (openai-compatible-chat-*), which previously inherited the declaring
  // provider's endpoint semantics via the global fallback.
  return null;
}
export function getModelStripTypes(aliasOrId: string, modelId: string): string[] {
  const models = PROVIDER_MODELS[aliasOrId === "moonshot" ? "kimi" : aliasOrId];
  if (!models)
    return Array.isArray(getGlobalModel(modelId)?.strip)
      ? [...getGlobalModel(modelId)!.strip!]
      : [];
  const found = models.find((m) => m.id === modelId) || getGlobalModel(modelId);
  return Array.isArray(found?.strip) ? [...found.strip] : [];
}

export function getModelsByProviderId(providerId: string): RegistryModel[] {
  if (providerId === "moonshot") providerId = "kimi";
  const alias = PROVIDER_ID_TO_ALIAS[providerId] || providerId;
  return PROVIDER_MODELS[alias] || [];
}

/**
 * Model-level upstream header-response timeout override, when the registry
 * entry for `modelId` sets one (#6354). Returns `undefined` when the model
 * isn't found or has no override, so callers can fall through to the
 * provider-level/global defaults unchanged.
 */
export function getModelTimeoutMs(aliasOrId: string, modelId: string): number | undefined {
  // Callers (e.g. chatCore's timeout resolution) pass the raw provider id
  // ("codex"), not the public alias ("cx") that PROVIDER_MODELS is keyed by
  // — resolve id→alias the same way getProviderModels()/getModelsByProviderId()
  // do, so the override actually resolves (#6354).
  const alias = PROVIDER_ID_TO_ALIAS[aliasOrId] || aliasOrId;
  return getProviderModel(alias, modelId)?.timeoutMs;
}

const CLAUDE_MODEL_PATTERN = /(?:^|[\/._-])claude(?:[._-]|$)/;
// Anthropic effort docs (platform.claude.com/docs/en/build-with-claude/effort), `max`
// row: Fable and Mythos (every version, incl. Mythos Preview), Opus 4.6+, Sonnet 4.6+
// and Haiku 5.5+. Versions are encoded as major * 100 + minor. Families not listed
// here stay allowed so a new Claude family is not blocked before the docs list it.
const CLAUDE_MAX_EFFORT_MIN_VERSION: ReadonlyMap<string, number> = new Map([
  ["fable", 0],
  ["mythos", 0],
  ["opus", 406],
  ["sonnet", 406],
  ["haiku", 505],
]);
// Same page, `xhigh` row: Fable and Mythos, Opus 4.7+, Sonnet 5+ and Haiku 5.5+.
const CLAUDE_XHIGH_EFFORT_MIN_VERSION: ReadonlyMap<string, number> = new Map([
  ["fable", 0],
  ["mythos", 0],
  ["opus", 407],
  ["sonnet", 500],
  ["haiku", 505],
]);
const CLAUDE_FAMILY_VERSION_PATTERN =
  /^claude[._-]([a-z]+)(?:[._-](\d{1,2})(?:[._-](\d{1,2}))?)?(?=[._-]|$)/;
// Pre-4 ids put the version first (claude-3-5-haiku, claude-2.1); none supports effort.
const CLAUDE_LEGACY_ID_PATTERN = /^claude[._-]\d/;
const ANTHROPIC_COMPATIBLE_PREFIX = "anthropic-compatible-";

type ClaudeFamilyVersion = { family?: string; version?: number };

// Undefined for an id that is not a Claude model, "legacy" for a version-first id.
function parseClaudeFamilyVersion(modelId: string): ClaudeFamilyVersion | "legacy" | undefined {
  const normalized = modelId.toLowerCase();
  const claudeMatch = normalized.match(CLAUDE_MODEL_PATTERN);
  if (!claudeMatch) return undefined;
  const claudeScopedId = normalized.slice(claudeMatch.index ?? 0).replace(/^[\/._-]/, "");
  if (CLAUDE_LEGACY_ID_PATTERN.test(claudeScopedId)) return "legacy";
  const familyMatch = claudeScopedId.match(CLAUDE_FAMILY_VERSION_PATTERN);
  if (familyMatch?.[2] === undefined) return { family: familyMatch?.[1] };
  return {
    family: familyMatch[1],
    version: Number(familyMatch[2]) * 100 + Number(familyMatch[3] ?? 0),
  };
}

function meetsClaudeMinVersion(
  parsed: ClaudeFamilyVersion,
  minVersions: ReadonlyMap<string, number>
): boolean {
  const minVersion = parsed.family ? minVersions.get(parsed.family) : undefined;
  return minVersion === undefined || parsed.version === undefined || parsed.version >= minVersion;
}

export function supportsClaudeMaxEffort(modelId: string | null | undefined): boolean {
  if (typeof modelId !== "string" || modelId.length === 0) return false;
  const parsed = parseClaudeFamilyVersion(modelId);
  if (parsed === undefined || parsed === "legacy") return false;
  return meetsClaudeMinVersion(parsed, CLAUDE_MAX_EFFORT_MIN_VERSION);
}

// Reasoning-effort suffixes the Claude/Claude-Code model picker appends to a base
// model id (an "Effort" slider: Low/Medium/High/Extra-High/Max). Longest/most
// specific token first so the `-${level}` match below picks "xhigh" before "high".
export const CLAUDE_EFFORT_SUFFIXES = ["xhigh", "max", "high", "medium", "low"] as const;
export type ClaudeEffortSuffix = (typeof CLAUDE_EFFORT_SUFFIXES)[number];

/**
 * Split a trailing reasoning-effort suffix off a Claude model id, e.g.
 * "claude-opus-4-8-high" -> { baseModel: "claude-opus-4-8", effort: "high" }.
 *
 * VS Code (and other clients) advertise claude-...-{low,medium,high,xhigh,max} via
 * the model catalog; Anthropic has no such model id, so the suffixed string must be
 * stripped before it is sent upstream (otherwise the relay returns HTTP 404) and
 * surfaced as reasoning_effort so the translator / Claude-Code bridge convert it into
 * Claude thinking/effort config. Mirrors codex's splitCodexReasoningSuffix but also
 * covers "max" (codex's EFFORT_ORDER intentionally omits it). The `-${level}` anchor
 * keeps "xhigh" from colliding with "high".
 */
export function splitClaudeEffortSuffix(model: unknown): {
  baseModel: string;
  effort: ClaudeEffortSuffix | null;
} {
  const id = typeof model === "string" ? model : "";
  const lower = id.toLowerCase();
  for (const level of CLAUDE_EFFORT_SUFFIXES) {
    if (lower.endsWith(`-${level}`)) {
      return { baseModel: id.slice(0, -(level.length + 1)), effort: level };
    }
  }
  return { baseModel: id, effort: null };
}

function getDatedClaudeAliasDate(candidate: string, modelId: string): number | null {
  if (!modelId.startsWith(`${candidate}-`)) return null;
  const suffix = modelId.slice(candidate.length + 1);
  if (!/^\d{8}$/.test(suffix)) return null;
  return Number(suffix);
}

function findCanonicalClaudeEffortModel(modelId: string): RegistryModel | undefined {
  const id = splitClaudeEffortSuffix(modelId).baseModel.toLowerCase();
  const claudeMatch = id.match(CLAUDE_MODEL_PATTERN);
  if (!claudeMatch) return undefined;

  const claudeOffset = claudeMatch[0]?.indexOf("claude") ?? 0;
  const claudeStart = (claudeMatch.index ?? 0) + Math.max(claudeOffset, 0);
  const claudeScopedId = id.slice(claudeStart).replace(/\.(?=\d)/g, "-");
  const candidates = [claudeScopedId];
  if (claudeScopedId.endsWith("-thinking")) {
    candidates.push(claudeScopedId.slice(0, -"-thinking".length));
  }

  const claudeModels = getModelsByProviderId("claude");
  for (const candidate of candidates) {
    const exact = claudeModels.find((entry) => entry.id.toLowerCase() === candidate);
    if (exact) return exact;

    if (!/-\d+-\d+$/.test(candidate)) continue;
    const datedAliases = claudeModels
      .map((entry) => ({
        entry,
        date: getDatedClaudeAliasDate(candidate, entry.id.toLowerCase()),
      }))
      .filter(
        (item): item is { entry: RegistryModel; date: number } =>
          item.date !== null && item.entry.supportsXHighEffort !== undefined
      )
      .sort((a, b) => b.date - a.date || a.entry.id.localeCompare(b.entry.id));
    if (datedAliases[0]) return datedAliases[0].entry;
  }

  return undefined;
}

function resolveProviderModelList(aliasOrId: string): {
  alias: string;
  models: RegistryModel[] | null;
} {
  const resolvedId = aliasOrId.startsWith(ANTHROPIC_COMPATIBLE_PREFIX) ? "claude" : aliasOrId;
  const alias = PROVIDER_ID_TO_ALIAS[resolvedId] || resolvedId;
  const models = PROVIDER_MODELS[alias] || PROVIDER_MODELS[resolvedId] || null;
  return { alias, models };
}

// The flag a catalog declares: the provider's entry, a global entry or the claude catalog entry.
function catalogXHighEffort(aliasOrId: string, modelId: string): boolean | undefined {
  const { models: providerModels } = resolveProviderModelList(aliasOrId);
  const model = providerModels?.find((entry) => entry.id === modelId) || getGlobalModel(modelId);
  if (model?.supportsXHighEffort !== undefined) {
    return model.supportsXHighEffort !== false;
  }

  const canonicalClaudeModel = findCanonicalClaudeEffortModel(modelId);
  if (canonicalClaudeModel?.supportsXHighEffort !== undefined) {
    return canonicalClaudeModel.supportsXHighEffort !== false;
  }
  return undefined;
}

export function supportsXHighEffort(aliasOrId: string, modelId: string): boolean {
  const catalogued = catalogXHighEffort(aliasOrId, modelId);
  if (catalogued !== undefined) return catalogued;

  // A claude-<family>-<version> id outside the claude catalog follows the published
  // version rule. Other unlisted models and models without an explicit flag pass through.
  const parsed = parseClaudeFamilyVersion(modelId);
  if (parsed === undefined || parsed === "legacy") return true;
  return meetsClaudeMinVersion(parsed, CLAUDE_XHIGH_EFFORT_MIN_VERSION);
}

// Max normalization lowers max when this is false. A claude-<family>-<version> id outside
// the catalogs keeps max where the effort docs list max, not where they list xhigh.
export function supportsXHighEffortForMaxNormalization(
  aliasOrId: string,
  modelId: string
): boolean {
  const catalogued = catalogXHighEffort(aliasOrId, modelId);
  if (catalogued !== undefined) return catalogued;
  const parsed = parseClaudeFamilyVersion(modelId);
  if (parsed === undefined || parsed === "legacy") return true;
  return meetsClaudeMinVersion(parsed, CLAUDE_MAX_EFFORT_MIN_VERSION);
}
