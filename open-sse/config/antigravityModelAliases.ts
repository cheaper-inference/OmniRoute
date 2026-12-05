import { ANTIGRAVITY_SHARED_MODELS, buildSurfaceCatalog } from "./antigravitySharedModels.ts";

export const ANTIGRAVITY_PUBLIC_MODELS = buildSurfaceCatalog(ANTIGRAVITY_SHARED_MODELS, {
  add: [], // IDE-only models (currently none)
  remove: [], // Models hidden from IDE (currently none)
});

export const ANTIGRAVITY_MODEL_ALIASES = Object.freeze({
  // Gemini 4 Carbon is served only at its tier ids; the bare id defaults to medium.
  "gemini-4-carbon": "gemini-4-carbon-medium",
  // Gemini 4 Hydrogen is served only at its tier ids; the bare id defaults to high.
  "gemini-4-hydrogen": "gemini-4-hydrogen-high",
  // Gemini 4 Neon follows the same tier-only serving; the bare id resolves to
  // Google's documented default thinking level, high.
  "gemini-4-neon": "gemini-4-neon-high",
  "gemini-3-pro-image-preview": "gemini-3-pro-image",
});

type AntigravityModelAliasMap = Record<string, string>;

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

export const ANTIGRAVITY_RETIRED_MODEL_IDS: ReadonlySet<string> = new Set([
  "gemini-3-pro-preview",
  "gemini-3.1-pro",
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
  // Removed from the Antigravity roster by Google; absent from `agy models` on CLI 1.5.25.
  "gemini-3.8-flash",
  "gemini-3.8-flash-tiered",
  "gemini-3.8-flash-high",
  "gemini-3.8-flash-medium",
  "gemini-3.8-flash-low",
  "gemini-3.7-flash-tiered",
  "gemini-pro-agent",
  "gemini-3.1-pro-high",
  "gemini-3.1-pro-low",
  "gemini-3.1-flash-lite",
  "claude-opus-4-6-thinking",
  "claude-sonnet-4-6",
  "gpt-oss-120b",
  "gpt-oss-120b-medium",
  "gemini-4-argon",
  "gemini-4-argon-high",
  "gemini-4-argon-medium",
  "gemini-4-argon-low",
  "gemini-4-hydrogen-tiered-xhigh",
  "gemini-4-hydrogen-tiered-high",
  "gemini-4-hydrogen-sonar",
  // Still returned by `:fetchAvailableModels` with a quota bucket, but not selectable in the
  // consumer clients: the response leaves them out of `agentModelSorts`. They back internal
  // tasks (web search, commit messages) or belong to the Enterprise roster.
  "gemini-3-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.6-flash-tiered",
  // Orchestrator pairs a planner model with an executor model inside the native clients. It
  // is a client-side mode, not a model these providers route to.
  "gemini-pro-orchestrator",
  "gemini-pro-orchestrator-neon",
  "gemini-pro-orchestrator-argon",
  // The executor half of Orchestrator ("Gemini 4 Hydrogen (Orchestrator)").
  "gemini-flash-worker-agy",
]);

/** Whether `modelId` is a retired id of an Antigravity provider (`antigravity` or `agy`). */
export function isRetiredAntigravityModelId(providerId: unknown, modelId: unknown): boolean {
  return (
    (providerId === "antigravity" || providerId === "agy") &&
    typeof modelId === "string" &&
    ANTIGRAVITY_RETIRED_MODEL_IDS.has(modelId)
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
// pick the -high/-medium/-low sibling when the resolved upstream id is in a
// tiered family. Default off: the id the dispatcher resolved is used unchanged.
const ANTIGRAVITY_EFFORT_TIER_ENV = "ANTIGRAVITY_EFFORT_TIER_SELECTION";
const ANTIGRAVITY_EFFORT_TIER_PATTERN = /^(.+)-(high|medium|low)$/;
const SHARED_MODEL_IDS: ReadonlySet<string> = new Set(
  ANTIGRAVITY_SHARED_MODELS.map((model) => model.id)
);

export function isAntigravityEffortTierSelectionEnabled(): boolean {
  const raw = process.env[ANTIGRAVITY_EFFORT_TIER_ENV];
  return raw === "true" || raw === "1";
}

/**
 * Honour the client's reasoning_effort when the opt-in flag is set. `upstreamId`
 * is an ALREADY-RESOLVED upstream id (the output of cleanModelName: MITM alias
 * or static alias) and is never resolved again here: a second pass would
 * rewrite an id that is also an alias key, such as gemini-4-hydrogen, to its
 * default tier. If the id ends in
 * -high/-medium/-low and the shared catalog lists the effort's sibling, that
 * sibling wins. Anything else, and every call with the flag unset, returns
 * `upstreamId` unchanged.
 */
export function selectAntigravityEffortTier(upstreamId: string, reasoningEffort: unknown): string {
  if (!isAntigravityEffortTierSelectionEnabled()) return upstreamId;
  const tier =
    reasoningEffort === "high" || reasoningEffort === "medium" || reasoningEffort === "low"
      ? reasoningEffort
      : null;
  if (!tier) return upstreamId;
  const match = ANTIGRAVITY_EFFORT_TIER_PATTERN.exec(upstreamId);
  if (!match) return upstreamId;
  const sibling = `${match[1]}-${tier}`;
  return SHARED_MODEL_IDS.has(sibling) ? sibling : upstreamId;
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
 */
export function isDiscoverableAntigravityModelId(modelId: string): boolean {
  const id = modelId.trim();
  if (
    !id ||
    id.startsWith("chat_") ||
    id.startsWith("tab_") ||
    id.endsWith("_weekly") ||
    id.endsWith("-disabled") ||
    ANTIGRAVITY_NON_CHAT_MODEL_IDS.has(id) ||
    ANTIGRAVITY_RETIRED_MODEL_IDS.has(id)
  ) {
    return false;
  }
  return !ANTIGRAVITY_NON_CHAT_MODEL_PATTERN.test(id);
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
