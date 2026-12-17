// Antigravity CLI (`agy`) model catalog.
//
// Models are derived from the shared Antigravity catalog (antigravitySharedModels.ts)
// which is the single source of truth for both agy and antigravity surfaces.
// The `agy` provider reuses the `antigravity` executor/translator (identical backend).
//
// To add a model to both surfaces: edit antigravitySharedModels.ts.
// To add a model to CLI only: add an entry to `add` below.
// To hide a model from CLI only: add its id to `remove` below.

import {
  ANTIGRAVITY_CLIENT_ONLY_MODEL_IDS,
  ANTIGRAVITY_QUOTA_VISIBLE_NON_CHAT_MODEL_IDS,
  ANTIGRAVITY_RETIRED_MODEL_IDS,
} from "./antigravityModelAliases.ts";
import { ANTIGRAVITY_SHARED_MODELS, buildSurfaceCatalog } from "./antigravitySharedModels.ts";

// Bare ids: the CLI lists only per-effort variants, but `session/set_model`
// takes the base id and `--effort`/`thought_level` carries the level, so a
// harness that sends `reasoning_effort` decides it instead of a pinned suffix.
const AGY_BARE_MODELS: (typeof ANTIGRAVITY_SHARED_MODELS)[number][] = [
  "gemini-4-hydrogen",
  "gemini-4-carbon",
  "gemini-4-neon",
  "claude-opus-5-5",
  "claude-sonnet-5-5",
].flatMap((id) => {
  const tier = ANTIGRAVITY_SHARED_MODELS.find((model) => model.id.startsWith(`${id}-`));
  return tier ? [{ ...tier, id, name: tier.name.replace(/ \(.*\)$/, "") }] : [];
});

// Discovery lists the published tiers. Bare IDs remain available to callers
// as local effort selectors without advertising extra upstream models.
export const AGY_PUBLIC_MODELS = buildSurfaceCatalog(ANTIGRAVITY_SHARED_MODELS);
export const AGY_REQUEST_MODELS = buildSurfaceCatalog(AGY_PUBLIC_MODELS, { add: AGY_BARE_MODELS });
const AGY_CALLABLE_MODEL_IDS = new Set(AGY_REQUEST_MODELS.map((model) => model.id));

export function getAgyEffortSelector(provider: string, id: string) {
  if (provider !== "agy" && provider !== "agy-acp") return undefined;
  return AGY_BARE_MODELS.find((model) => model.id === id);
}

export function agyEffortBase(provider: string, id: string): string | undefined {
  if (!AGY_CALLABLE_MODEL_IDS.has(id)) return undefined;
  const base = id.replace(/-(?:low|medium|high|xhigh)$/, "");
  return base === id ? undefined : getAgyEffortSelector(provider, base)?.id;
}

const AGY_NON_CHAT_MODEL_IDS = new Set(["tab_flash_lite_preview", "tab_jump_flash_lite_preview"]);
const AGY_NON_CHAT_MODEL_PATTERN =
  /(?:^|[-_])(image|imagen|audio|tts|embedding|embed|video|veo)(?:[-_]|$)/i;

const AGY_CLIENT_VISIBLE_MODEL_NAMES = Object.freeze(
  AGY_REQUEST_MODELS.reduce<Record<string, string>>((acc, model) => {
    acc[model.id] = model.name;
    return acc;
  }, {})
);

export function getClientVisibleAgyModelName(modelId: string, fallbackName?: string): string {
  return AGY_CLIENT_VISIBLE_MODEL_NAMES[modelId] || fallbackName || modelId;
}

export function isUserCallableAgyModelId(modelId: string): boolean {
  return !!modelId && AGY_CALLABLE_MODEL_IDS.has(modelId);
}

/** `offeredByAccount`: see `isDiscoverableAntigravityModelId`. */
export function isDiscoverableAgyModelId(modelId: string, offeredByAccount = false): boolean {
  const id = modelId ? modelId.trim() : "";
  return (
    !!id &&
    !id.startsWith("chat_") &&
    !id.startsWith("tab_") &&
    !id.endsWith("_weekly") &&
    !id.endsWith("-disabled") &&
    !AGY_NON_CHAT_MODEL_IDS.has(id) &&
    !ANTIGRAVITY_CLIENT_ONLY_MODEL_IDS.has(id) &&
    (offeredByAccount || !ANTIGRAVITY_RETIRED_MODEL_IDS.has(id)) &&
    !AGY_NON_CHAT_MODEL_PATTERN.test(id)
  );
}

/**
 * Quota visibility is broader than chat discovery (same rule as Antigravity): image-only models
 * keep their live quota buckets in Provider Limits even though they are not chat models, so
 * `AGY_NON_CHAT_MODEL_PATTERN` must not hide them.
 */
export function isUserVisibleAgyQuotaModelId(modelId: string): boolean {
  const id = modelId.trim();
  if (!id) return false;
  return isDiscoverableAgyModelId(id) || ANTIGRAVITY_QUOTA_VISIBLE_NON_CHAT_MODEL_IDS.has(id);
}
