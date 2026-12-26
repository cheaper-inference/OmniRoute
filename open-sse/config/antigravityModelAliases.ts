import { ANTIGRAVITY_SHARED_MODELS, buildSurfaceCatalog } from "./antigravitySharedModels.ts";

export const ANTIGRAVITY_PUBLIC_MODELS = buildSurfaceCatalog(ANTIGRAVITY_SHARED_MODELS, {
  add: [], // IDE-only models (currently none)
  remove: [], // Models hidden from IDE (currently none)
});

export const ANTIGRAVITY_MODEL_ALIASES = Object.freeze({
  // Gemini 3.7 Flash tiers map to the upstream tiered endpoint model; the thinking
  // budget is steered via generationConfig.thinkingConfig.thinkingBudget.
  "gemini-3.7-flash": "gemini-3.7-flash-tiered",
  "gemini-3.7-flash-high": "gemini-3.7-flash-tiered",
  "gemini-3.7-flash-medium": "gemini-3.7-flash-tiered",
  "gemini-3.7-flash-low": "gemini-3.7-flash-tiered",
  // Gemini 3.8 Flash is served at the tier ids on some accounts and only at the shared
  // "gemini-3.8-flash-tiered" id on others (#21958). These are defaults: when the selected
  // account's fresh live catalog lists another 3.8 Flash id, the executor sends that one.
  "gemini-3.8-flash": "gemini-3.8-flash-high",
  "gemini-3.8-flash-tiered": "gemini-3.8-flash-high",
  // Gemini 4 Argon is served only at its tier ids; the bare id defaults to medium.
  "gemini-4-argon": "gemini-4-argon-medium",
  // Gemini 4 Carbon follows the same tier-only serving; the bare id defaults to medium.
  "gemini-4-carbon": "gemini-4-carbon-medium",
  // Gemini 4 Hydrogen is served only at its tier ids; the bare id defaults to high.
  "gemini-4-hydrogen": "gemini-4-hydrogen-high",
  // Gemini 4 Neon follows the same tier-only serving; the bare id resolves to
  // Google's documented default thinking level, high.
  "gemini-4-neon": "gemini-4-neon-high",
  "gpt-oss-120b": "gpt-oss-120b-medium",
  // gemini-3.1-pro-low is not aliased: the upstream accepts it verbatim.
  // gemini-3.1-pro-high: the discovery slot returns HTTP 400 on v1internal;
  // the live upstream id is gemini-pro-agent (see ANTIGRAVITY_PUBLIC_MODELS).
  "gemini-3.1-pro-high": "gemini-pro-agent",
  "gemini-3-pro-image-preview": "gemini-3-pro-image",
  // Legacy Claude display ids → current upstream ids. NOTE: an earlier comment here
  // assumed Claude was removed from Antigravity 2.0 and would 404; discussion #3184
  // disproved that — the Antigravity OAuth backend still serves claude-opus-4-6-thinking
  // and claude-sonnet-4-6 (now listed in ANTIGRAVITY_PUBLIC_MODELS above). These aliases
  // remap the old gemini-claude-* ids to the live upstream ids.
  "gemini-claude-sonnet-4-5": "claude-sonnet-4-6",
  "gemini-claude-sonnet-4-5-thinking": "claude-sonnet-4-6",
  "gemini-claude-opus-4-5-thinking": "claude-opus-4-6-thinking",
});

type AntigravityModelAliasMap = Record<string, string>;

/**
 * Per-request upstream-id fallback chains for callable Gemini 3.1 Pro tiers.
 * Each chain starts with its own key and every candidate is listed at most once.
 */
export const ANTIGRAVITY_PRO_FALLBACK_CHAINS: Readonly<Record<string, readonly string[]>> =
  Object.freeze({
    "gemini-3.1-pro-low": Object.freeze(["gemini-3.1-pro-low", "gemini-3-pro-low"]),
  });

/**
 * Return the ordered upstream-id fallback chain for `modelId` (the requested id first), or
 * `[]` when the model has no chain (flash, claude, plain pro, etc.). Pure — safe to unit test
 * and to call on every request (returns `[]` cheaply off the happy path's hot models).
 */
export function getAntigravityModelFallbacks(modelId: string): readonly string[] {
  if (!modelId) return [];
  return (
    ownAlias(ANTIGRAVITY_PRO_FALLBACK_CHAINS as Record<string, readonly string[]>, modelId) ?? []
  );
}

const CATALOG_ORDER = new Map(ANTIGRAVITY_SHARED_MODELS.map((model, index) => [model.id, index]));

/**
 * Order discovered models like the shared catalog: grouped by family, highest tier first.
 * The upstream returns them as an unordered map. Ids outside the catalog keep their upstream
 * order and follow the catalogued ones.
 */
export function sortByAntigravityCatalogOrder<T extends { id: string }>(models: readonly T[]): T[] {
  const rank = (model: T) => CATALOG_ORDER.get(model.id) ?? Number.MAX_SAFE_INTEGER;
  return models
    .map((model, index) => ({ model, index }))
    .sort((a, b) => rank(a.model) - rank(b.model) || a.index - b.index)
    .map(({ model }) => model);
}

export const ANTIGRAVITY_REVERSE_MODEL_ALIASES: AntigravityModelAliasMap = Object.freeze({
  "gemini-3-pro-image": "gemini-3-pro-image-preview",
});

const CLIENT_VISIBLE_MODEL_NAMES = Object.freeze(
  ANTIGRAVITY_PUBLIC_MODELS.reduce<Record<string, string>>((acc, model) => {
    acc[model.id] = model.name;
    return acc;
  }, {})
);

const PUBLIC_MODEL_IDS = new Set(ANTIGRAVITY_PUBLIC_MODELS.map((model) => model.id));
const UPSTREAM_PUBLIC_MODEL_IDS = new Set(
  ANTIGRAVITY_PUBLIC_MODELS.map((model) => resolveAntigravityModelId(model.id))
);

// The authenticated Antigravity `:fetchAvailableModels` response is the source of truth for
// the models enabled for the current account and client version. Keep only known non-chat
// surfaces out of that live catalog; do not require every newly launched chat model to be
// added to this static fallback catalog first.
const ANTIGRAVITY_NON_CHAT_MODEL_IDS = new Set([
  "gemini-3-pro-image-preview",
  "gemini-3.1-flash-image",
  "gemini-3.1-flash-tts-preview",
  "gemini-2.5-flash-preview-tts",
  "tab_flash_lite_preview",
  "tab_jump_flash_lite_preview",
]);

// Non-chat models that still expose user-facing quota buckets. Keep these out of
// chat discovery while allowing Provider Limits to surface their live quota.
export const ANTIGRAVITY_QUOTA_VISIBLE_NON_CHAT_MODEL_IDS: ReadonlySet<string> = new Set([
  "gemini-3-pro-image-preview",
  "gemini-3.1-flash-image",
]);

// Client-side Orchestrator modes and their executor worker: listed inside `:fetchAvailableModels`
// (and `agentModelSorts` for the planner modes) with `thinkingLevel: 100`, but they are native
// client workflows rather than single chat models OmniRoute can route to.
export const ANTIGRAVITY_CLIENT_ONLY_MODEL_IDS: ReadonlySet<string> = new Set([
  "gemini-pro-orchestrator",
  "gemini-pro-orchestrator-neon",
  "gemini-pro-orchestrator-argon",
  "gemini-flash-worker-agy",
]);

export const ANTIGRAVITY_RETIRED_MODEL_IDS: ReadonlySet<string> = new Set([
  "gemini-3-pro-preview",
  "gemini-3.1-pro",
  // Per-tier 3.7 ids are absent from the live roster (discussion #15568) and alias onto the
  // shared "-tiered" id. Models that Enterprise accounts may still receive from discovery
  // (e.g. `gemini-3.8-flash-*`, `gemini-3.7-flash-tiered`, `gemini-3.6-flash-tiered`,
  // `gemini-3-flash`) are deliberately NOT retired here — consumer accounts filter them via
  // `agentModelSorts` in discovery normalization instead.
  "gemini-3.7-flash",
  "gemini-3.7-flash-high",
  "gemini-3.7-flash-medium",
  "gemini-3.7-flash-low",
  "gemini-3.6-flash-high",
  "gemini-3.6-flash-medium",
  "gemini-3.6-flash-low",
  "gemini-3-flash-agent",
  "gemini-3.5-flash",
  "gemini-3.5-flash-extra-low",
  "gemini-3.5-flash-low",
  "gemini-3.5-flash-high",
  "gemini-3.5-flash-medium",
  "gemini-3.5-flash-preview",
  // Gemini API shut down this preview on 2026-05-25; keep the stable 3.1 Flash Lite.
  "gemini-3.1-flash-lite-preview",
  "gemini-2.5-pro",
  "gemini-2.5-flash-thinking",
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.5-computer-use-preview-10-2025",
]);

/**
 * Whether `modelId` is a client-only Antigravity workflow id (`antigravity` or `agy`)
 * that is never a routable chat model and must be excluded even from stored catalogs.
 */
export function isAntigravityClientOnlyModelId(providerId: unknown, modelId: unknown): boolean {
  return (
    (providerId === "antigravity" || providerId === "agy") &&
    typeof modelId === "string" &&
    ANTIGRAVITY_CLIENT_ONLY_MODEL_IDS.has(modelId)
  );
}

const ANTIGRAVITY_NON_CHAT_MODEL_PATTERN =
  /(?:^|[-_])(image|imagen|audio|tts|embedding|embed|video|veo)(?:[-_]|$)/i;

/**
 * Read an alias-table entry without walking the prototype chain (#21855). The tables are plain
 * frozen objects, so `table["constructor"]` would answer with `Object` and every caller that
 * treats the id as a string would crash on the next string operation.
 */
function ownAlias<T>(table: Record<string, T>, key: string): T | undefined {
  return Object.hasOwn(table, key) ? table[key] : undefined;
}

export function resolveAntigravityModelId(modelId: string): string {
  if (!modelId) return modelId;
  return ownAlias(ANTIGRAVITY_MODEL_ALIASES as AntigravityModelAliasMap, modelId) || modelId;
}

// Opt-in (ANTIGRAVITY_EFFORT_TIER_SELECTION): let the client's reasoning_effort
// pick the -xhigh/-high/-medium/-low sibling when the resolved upstream id is in a
// tiered family. Default off: the id the dispatcher resolved is used unchanged.
const ANTIGRAVITY_EFFORT_TIER_ENV = "ANTIGRAVITY_EFFORT_TIER_SELECTION";
const ANTIGRAVITY_EFFORT_TIER_PATTERN = /^(.+)-(xhigh|high|medium|low)$/;
const ANTIGRAVITY_EFFORT_TIERS: ReadonlySet<string> = new Set(["xhigh", "high", "medium", "low"]);
const SHARED_MODEL_IDS: ReadonlySet<string> = new Set(
  ANTIGRAVITY_SHARED_MODELS.map((model) => model.id)
);

export function isAntigravityEffortTierSelectionEnabled(): boolean {
  const raw = process.env[ANTIGRAVITY_EFFORT_TIER_ENV];
  return raw === "true" || raw === "1";
}

export function isAntigravityEffortTier(reasoningEffort: unknown): boolean {
  return typeof reasoningEffort === "string" && ANTIGRAVITY_EFFORT_TIERS.has(reasoningEffort);
}

/**
 * Honour the client's reasoning_effort when the opt-in flag is set. `upstreamId`
 * is an ALREADY-RESOLVED upstream id (the output of cleanModelName: account
 * catalog, MITM alias or static alias) and is never resolved again here: a
 * second pass would rewrite an account-catalog literal such as
 * gemini-3.7-flash-high to the shared -tiered id. If the id ends in
 * -xhigh/-high/-medium/-low and the selected account's fresh catalog (or the
 * shared catalog when no account catalog is available) lists the effort's
 * sibling, that sibling wins. Anything else, and every call with the flag
 * unset, returns `upstreamId` unchanged.
 */
export function selectAntigravityEffortTier(
  upstreamId: string,
  reasoningEffort: unknown,
  availableModelIds?: ReadonlySet<string>
): string {
  if (!isAntigravityEffortTierSelectionEnabled()) return upstreamId;
  if (!isAntigravityEffortTier(reasoningEffort)) return upstreamId;
  const match = ANTIGRAVITY_EFFORT_TIER_PATTERN.exec(upstreamId);
  if (!match) return upstreamId;
  const sibling = `${match[1]}-${reasoningEffort}`;
  const target = sibling === "gemini-3.1-pro-high" ? resolveAntigravityModelId(sibling) : sibling;
  const catalog =
    availableModelIds && availableModelIds.size > 0 ? availableModelIds : SHARED_MODEL_IDS;
  return catalog.has(target) ? target : upstreamId;
}

export function toClientAntigravityModelId(modelId: string): string {
  if (!modelId) return modelId;
  return ownAlias(ANTIGRAVITY_REVERSE_MODEL_ALIASES, modelId) || modelId;
}

// Retired/hidden upstream preview buckets that must be dropped from client-facing usage.
const ANTIGRAVITY_DROPPED_QUOTA_BUCKETS = new Set<string>([
  "gemini-3.5-flash-preview",
  "gemini-3-flash-preview",
]);

/**
 * Keep Antigravity quota buckets in the upstream model-id namespace used by the public
 * catalog, or return `null` when a retired preview bucket should be hidden from clients.
 */
export function toClientAntigravityQuotaModelId(modelId: string): string | null {
  if (!modelId) return null;
  if (
    ANTIGRAVITY_DROPPED_QUOTA_BUCKETS.has(modelId) ||
    ANTIGRAVITY_RETIRED_MODEL_IDS.has(modelId)
  ) {
    return null;
  }
  return toClientAntigravityModelId(modelId);
}

export function getClientVisibleAntigravityModelName(
  modelId: string,
  fallbackName?: string
): string {
  return ownAlias(CLIENT_VISIBLE_MODEL_NAMES, modelId) || fallbackName || modelId;
}

export function isUserCallableAntigravityModelId(modelId: string): boolean {
  if (!modelId) return false;
  const clientId = toClientAntigravityModelId(modelId);
  const upstreamId = resolveAntigravityModelId(modelId);
  return PUBLIC_MODEL_IDS.has(clientId) || UPSTREAM_PUBLIC_MODEL_IDS.has(upstreamId);
}

/**
 * Return whether a model reported by Antigravity's authenticated live catalog is eligible for
 * chat discovery. The upstream response already applies account/subscription gating and marks
 * internal entries with `isInternal`; this predicate only excludes known non-chat surfaces.
 *
 * `offeredByAccount` is true for a model the account's own selector lists. Account-level
 * discovery wins for chat models, so the retired set does not hide such a model. The non-chat
 * and client-only exclusions still apply.
 */
export function isDiscoverableAntigravityModelId(
  modelId: string,
  offeredByAccount = false
): boolean {
  const id = modelId.trim();
  if (
    !id ||
    id.startsWith("chat_") ||
    id.startsWith("tab_") ||
    id.endsWith("_weekly") ||
    id.endsWith("-disabled") ||
    ANTIGRAVITY_NON_CHAT_MODEL_IDS.has(id) ||
    ANTIGRAVITY_CLIENT_ONLY_MODEL_IDS.has(id) ||
    (!offeredByAccount && ANTIGRAVITY_RETIRED_MODEL_IDS.has(id))
  ) {
    return false;
  }
  return !ANTIGRAVITY_NON_CHAT_MODEL_PATTERN.test(id);
}

/**
 * Live ids an account may list in place of a tier id that is not in the static catalog
 * (#15659). A tiered-only account lists `gemini-3.8-flash-tiered` and none of the tier ids, so
 * without this the live-catalog check refuses every Gemini 3.8 Flash tier id. The catalog
 * entries used to carry this as `liveCatalogIds`; the models left the catalog, the rule stays.
 */
const ANTIGRAVITY_OFF_CATALOG_LIVE_IDS: Readonly<Record<string, readonly string[]>> = Object.freeze(
  {
    "gemini-3.8-flash-high": ["gemini-3.8-flash-tiered"],
    "gemini-3.8-flash-medium": ["gemini-3.8-flash-tiered"],
    "gemini-3.8-flash-low": ["gemini-3.8-flash-tiered"],
  }
);

export function getAntigravityOffCatalogLiveIds(modelId: string): readonly string[] | undefined {
  return Object.hasOwn(ANTIGRAVITY_OFF_CATALOG_LIVE_IDS, modelId)
    ? ANTIGRAVITY_OFF_CATALOG_LIVE_IDS[modelId]
    : undefined;
}

/**
 * Return whether an Antigravity model quota should be visible to users. Quota
 * visibility is intentionally broader than chat discovery: image-only models
 * are callable through /v1/images/generations and have their own live quota
 * buckets, but must remain excluded from the chat model catalog.
 */
export function isUserVisibleAntigravityQuotaModelId(modelId: string): boolean {
  const id = modelId.trim();
  if (!id) return false;
  return (
    isDiscoverableAntigravityModelId(id) || ANTIGRAVITY_QUOTA_VISIBLE_NON_CHAT_MODEL_IDS.has(id)
  );
}
