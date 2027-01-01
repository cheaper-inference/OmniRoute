import type { ModelCapabilityResolutionSnapshot } from "@/lib/modelCapabilities";

import type { AutoVariant } from "./autoPrefix";
import { VALID_VARIANTS } from "./autoPrefix";
import type { AutoComboSpec, PreparedVirtualAutoComboInputs } from "./virtualFactory";
import { AUTO_TIERS, parseAutoSuffix, type AutoCategory, type AutoTier } from "./suffixComposition";
import { isValidModelFamily, AUTO_FAMILY_IDS, type ModelFamily } from "./modelFamily";

export { AUTO_FAMILY_IDS };

/**
 * Built-in `auto/*` catalog → AutoVariant resolution.
 *
 * The dashboard advertises a zero-setup `auto/*` catalog (e.g. `auto/best-coding`).
 * Each catalog id maps to a router variant and is materialized into a virtual
 * auto-combo on demand via `createVirtualAutoCombo`, without requiring persisted DB
 * combo rows. Extracted from `chatHelpers.ts` so that handler stays under the
 * file-size cap and the catalog lives alongside the rest of the autoCombo service.
 */

export const VALID_AUTO_VARIANTS = new Set<AutoVariant>(VALID_VARIANTS);

export const AUTO_TEMPLATE_VARIANTS: Record<string, AutoVariant | undefined> = {
  "auto/best-coding": "coding",
  "auto/best-reasoning": "smart",
  "auto/best-fast": "fast",
  "auto/best-vision": "smart",
  "auto/best-chat": undefined,
  "auto/best-coding-fast": "fast",
  "auto/pro-coding": "coding",
  "auto/pro-reasoning": "smart",
  "auto/pro-vision": "smart",
  "auto/pro-chat": undefined,
  "auto/pro-fast": "fast",
  "auto/coding": "coding",
  "auto/fast": "fast",
  "auto/chat": undefined,
  // #4235 Phase A: these are valid variants (parseAutoPrefix accepts them) and
  // the README advertises them, but they were missing from this catalog so
  // `/v1/models` + the dashboard never listed them. Surface them explicitly.
  "auto/cheap": "cheap",
  "auto/offline": "offline",
  "auto/smart": "smart",
  // auto/claude-{opus,sonnet,haiku} are model-FAMILY ids (#15675), resolved by
  // `isValidModelFamily` — not weight-pack variants (those left the pool unfiltered).
  "auto/best-free": "cheap",
  // Subscription-first routing (see `subscriptionLadder.ts`). `auto/subscription`
  // maps to no weight variant on purpose: its pool is already restricted to
  // plan-included connections, so the scorer should rank them on merit rather
  // than bias toward cheap/fast within an allowance the operator already paid for.
  "auto/subscription": undefined,
  "auto/thrifty": "cheap",
  // Chaos mode — parallel dispatch to top-N stable models
  "auto/best-chaos": "chaos",
  "auto/chaos": "chaos",
};

/**
 * #4235 Phase B — curated `auto/<category>[:<tier>]` combos advertised in `/v1/models`
 * and the dashboard. ANY valid `auto/<category>:<tier>` resolves on demand (so clients
 * can ask for combinations not listed here); this curated set keeps the advertised
 * catalog from exploding into the full category × tier matrix.
 */
export const AUTO_SUFFIX_VARIANTS: string[] = [
  "auto/coding:fast",
  "auto/coding:cheap",
  "auto/coding:free",
  "auto/coding:pro",
  "auto/coding:reliable",
  "auto/reasoning",
  "auto/reasoning:pro",
  "auto/vision",
  "auto/multimodal",
];

/**
 * Flat `auto/*` ids that carry a tier overlay even though they are not written
 * in `<category>:<tier>` form. `auto/best-free` established the pattern; the
 * two subscription-first ids reuse it so a caller can ask for the behavior
 * without also having to pick a category.
 */
export const FLAT_TIER_OVERLAY_IDS: Record<string, AutoTier> = {
  "auto/best-free": "free",
  "auto/subscription": "subscription",
  "auto/thrifty": "thrifty",
};

type ResolvedAutoVariant =
  { recognized: true; variant: AutoVariant | undefined } | { recognized: false };

export function resolveAutoVariant(modelStr: string, suffix: string): ResolvedAutoVariant {
  if (Object.prototype.hasOwnProperty.call(AUTO_TEMPLATE_VARIANTS, modelStr)) {
    return { recognized: true, variant: AUTO_TEMPLATE_VARIANTS[modelStr] };
  }
  if (VALID_AUTO_VARIANTS.has(suffix as AutoVariant)) {
    return { recognized: true, variant: suffix as AutoVariant };
  }
  return { recognized: false };
}

const TIER_NAMES: ReadonlySet<string> = new Set(AUTO_TIERS);

/**
 * Parse `<family>[:<tier>]` (`gpt-sol`, `gpt-sol:subscription`). Returns null when either part is
 * unknown. As with the categories, any valid pair resolves, but only the bare families are listed.
 */
export function parseFamilySuffix(suffix: string): { family: ModelFamily; tier?: AutoTier } | null {
  const [family, tier, ...rest] = suffix.split(":");
  if (!isValidModelFamily(family) || rest.length > 0) return null;
  if (tier === undefined) return { family };
  return TIER_NAMES.has(tier) ? { family, tier: tier as AutoTier } : null;
}

/**
 * Recognize any built-in `auto/*` id: a flat-variant template (legacy), a
 * `auto/<category>[:<tier>]` suffix (#4235 Phase B) OR a `auto/<family>[:<tier>]`
 * suffix. Used by the chat handler to decide whether an `auto/` model is a valid
 * built-in before materializing it.
 */
export function isRecognizedBuiltinAuto(modelStr: string, suffix: string): boolean {
  return (
    resolveAutoVariant(modelStr, suffix).recognized ||
    parseAutoSuffix(suffix).valid ||
    parseFamilySuffix(suffix) !== null
  );
}

/**
 * #6328 (follow-up to #6495 / #6512): recognize built-in `auto/*` ids whose
 * intent is paid-tier only, so callers can REMOVE — not just hide — them from
 * advertised catalogs when the operator opts into `hidePaidModels`.
 *
 * Two shapes qualify as paid-tier:
 *   - flat variants prefixed `auto/pro-*` (e.g. `auto/pro-coding`)
 *   - suffix variants with the `:pro` tier (e.g. `auto/coding:pro`, `auto/gpt:pro`)
 *
 * Non-`pro` `auto/*` ids (auto/coding, auto/best-*, auto/coding:free, …) keep
 * their advertised status; the candidate-pool filter in `virtualFactory` (#6512)
 * already excludes paid backends from them at request time. Bare `auto/<family>` ids
 * are unaffected — the family is a backend selector, not a tier.
 */
export function isPaidTierAutoId(autoId: string): boolean {
  if (typeof autoId !== "string" || !autoId.startsWith("auto/")) return false;
  const suffix = autoId.slice("auto/".length);
  if (suffix.startsWith("pro-")) return true;
  const parsed = parseAutoSuffix(suffix);
  return (parsed.valid ? parsed.tier : parseFamilySuffix(suffix)?.tier) === "pro";
}

/**
 * Resolved spec for a built-in `auto/*` id: either a flat variant (legacy) or
 * a category/tier overlay (#4235 Phase B). Category `vision`/`multimodal` adds
 * a candidate filter so the virtual combo only scores vision-capable models. A
 * family takes the same tiers as a category.
 */
export type BuiltinAutoSpec =
  | { variant: AutoVariant | undefined }
  | { category: AutoCategory; tier?: AutoTier }
  | { family: ModelFamily; tier?: AutoTier };

/**
 * Vision-flavored flat ids that MUST resolve to the `vision` category (candidate
 * filter by capability), not to a flat variant: the vision-bridge guardrail and
 * its self-loop depend on `auto/best-vision` picking a model that can actually
 * see images. Mapping it to `smart` scored ALL candidates and resolved to
 * text-only models (e.g. deepseek-v4-flash-free), breaking every describe call.
 */
const VISION_CATEGORY_AUTO_IDS: Record<string, { category: "vision"; tier?: AutoTier }> = {
  "auto/best-vision": { category: "vision" },
  "auto/pro-vision": { category: "vision", tier: "pro" },
};

/**
 * Pure resolver for a built-in `auto/*` id. Extracted from
 * `createBuiltinAutoCombo` so the catalog mapping is unit-testable without
 * materializing a virtual combo (which requires the DB).
 */
export function resolveBuiltinAutoSpec(modelStr: string, suffix: string): BuiltinAutoSpec {
  const visionSpec = VISION_CATEGORY_AUTO_IDS[modelStr];
  if (visionSpec) return visionSpec;

  const resolved = resolveAutoVariant(modelStr, suffix);
  if (resolved.recognized) {
    return { variant: resolved.variant };
  }

  const familySpec = parseFamilySuffix(suffix);
  if (familySpec) return familySpec;

  const parsed = parseAutoSuffix(suffix);
  if (parsed.valid) {
    return {
      category: parsed.category as AutoCategory,
      ...(parsed.tier ? { tier: parsed.tier } : {}),
    };
  }

  return { variant: undefined };
}

/**
 * KEA-10934: a built-in auto route whose pool keeps only vision-capable models
 * (`auto/vision[:tier]`, `auto/best-vision`, `auto/pro-vision`). Its targets read the
 * original image natively, so the vision bridge must not replace it with a caption.
 */
export function isVisionCategoryAutoRoute(modelStr: string | null | undefined): boolean {
  if (typeof modelStr !== "string") return false;
  const id = modelStr.trim().toLowerCase();
  if (!id.startsWith("auto/")) return false;
  const spec = resolveBuiltinAutoSpec(id, id.slice("auto/".length));
  return "category" in spec && spec.category === "vision";
}

/**
 * Catalog-side check: true iff `modelStr` is exactly `auto/<suffix>` for a
 * non-empty suffix that `createBuiltinAutoCombo(modelStr, suffix)` materializes
 * instead of throwing "Unknown built-in auto combo".
 *
 * The exact-suffix guard lives HERE only. The request path
 * (`chatHelpers.ts` → `createBuiltinAutoCombo(modelStr, suffix)` with the raw
 * model and the parsed suffix) keeps the historical, more lenient
 * `isRecognizedBuiltinAuto(modelStr, suffix)` contract unchanged.
 */
export function isResolvableBuiltinAutoId(modelStr: string): boolean {
  if (typeof modelStr !== "string" || !modelStr.startsWith("auto/")) return false;
  const suffix = modelStr.slice("auto/".length);
  if (!suffix) return false;
  return isRecognizedBuiltinAuto(modelStr, suffix);
}

/** Whether the request ID belongs to the built-in router, regardless of case. */
export function isBuiltInAutoRoute(model: string): boolean {
  const id = model.toLowerCase();
  return id === "auto" || isResolvableBuiltinAutoId(id);
}

/** Families added after saved combos could already hold their name. */
const LATER_FAMILIES: ReadonlySet<ModelFamily> = new Set<ModelFamily>([
  "claude-fable",
  "gemini-carbon",
  "gemini-neon",
  "gemini-hydrogen",
  "gpt-astra",
  "gpt-sol",
]);

/** A built-in route that gives way to a saved combo of its name: a later family, or any tier. */
export function yieldsToSavedCombo(model: string): boolean {
  const id = model.toLowerCase();
  const spec = id.startsWith("auto/") ? parseFamilySuffix(id.slice("auto/".length)) : null;
  return spec !== null && (spec.tier !== undefined || LATER_FAMILIES.has(spec.family));
}

/** The `(variant, spec)` pair `createBuiltinAutoCombo` hands to the virtual factory. */
export type BuiltinAutoMaterialization = {
  variant: AutoVariant | undefined;
  spec: AutoComboSpec | undefined;
};

/**
 * Pure: the `(variant, spec)` arguments `createBuiltinAutoCombo` materializes a
 * built-in `auto/*` id with, or `null` when it is not a recognized built-in
 * (the caller throws "Unknown built-in auto combo").
 *
 * Collapses the historical four-branch chain (category → defined variant →
 * template-without-variant → category parse → family) into one decision while
 * keeping its exact outputs, including the category-before-family precedence
 * for a suffix that would parse both ways. Equivalence is pinned by
 * tests/unit/autoCombo/builtin-materialize-equivalence.test.ts.
 */
export function resolveBuiltinAutoMaterialization(
  modelStr: string,
  suffix: string
): BuiltinAutoMaterialization | null {
  if (!isRecognizedBuiltinAuto(modelStr, suffix)) return null;
  const spec = resolveBuiltinAutoSpec(modelStr, suffix);
  if ("variant" in spec) {
    const overlayTier = FLAT_TIER_OVERLAY_IDS[modelStr];
    return {
      variant: spec.variant,
      spec: overlayTier ? { tier: overlayTier } : spec.variant !== undefined ? {} : undefined,
    };
  }
  if ("category" in spec) {
    return {
      variant: undefined,
      spec: { category: spec.category, ...(spec.tier ? { tier: spec.tier } : {}) },
    };
  }
  const parsed = parseAutoSuffix(suffix);
  if (parsed.valid) {
    return { variant: undefined, spec: { category: parsed.category, tier: parsed.tier } };
  }
  return { variant: undefined, spec };
}

/**
 * Pure: the route an alias of `auto/<suffix>` stands for, and the arguments it is built with, or
 * null when the suffix names no built-in. A suffix that is enough by itself keeps the alias as the
 * name; otherwise the name is the catalog id, `auto/best-<suffix>` before `auto/<suffix>`.
 */
export function resolveBuiltinAutoAlias(alias: string, suffix: string) {
  const direct = resolveBuiltinAutoMaterialization(alias, suffix);
  if (direct) return { name: alias, route: `auto/${suffix}`, materialization: direct };
  for (const route of [`auto/best-${suffix}`, `auto/${suffix}`]) {
    const materialization = resolveBuiltinAutoMaterialization(route, route.slice("auto/".length));
    if (materialization) return { name: route, route, materialization };
  }
  return null;
}

/**
 * `includeResolvedCapabilities` defaults to true (the /v1/models catalog caller).
 * The request path (chatHelpers.ts) passes false unless the operator opts in:
 * resolved capabilities feed the snapshot weights, so they change scoring.
 */
export async function prepareBuiltinAutoComboInputs(
  resolutionSnapshot?: ModelCapabilityResolutionSnapshot,
  options: { includeResolvedCapabilities?: boolean } = {}
): Promise<PreparedVirtualAutoComboInputs> {
  const { prepareVirtualAutoComboInputs } = await import("./virtualFactory.ts");
  return prepareVirtualAutoComboInputs({
    includeResolvedCapabilities: options.includeResolvedCapabilities ?? true,
    resolutionSnapshot,
  });
}

/** Prepared inputs, or a loader that is only called when a combo is materialized. */
export type BuiltinAutoComboPreparedSource =
  PreparedVirtualAutoComboInputs | (() => Promise<PreparedVirtualAutoComboInputs>);

/** `asked` is the route the request stands for: the accounts its key excluded there stay out. */
export async function createBuiltinAutoCombo(
  modelStr: string,
  suffix: string,
  prepared?: BuiltinAutoComboPreparedSource,
  asked?: { route: string; apiKeyId?: string }
) {
  const materialization = resolveBuiltinAutoMaterialization(modelStr, suffix);
  if (!materialization) {
    throw new Error(`Unknown built-in auto combo: ${modelStr}`);
  }
  const { createVirtualAutoCombo, createVirtualAutoComboFromPrepared } =
    await import("./virtualFactory.ts");
  const { variant, spec } = materialization;
  // #16419: `prepared` may be a lazy loader shared across the auto request path.
  const inputs = !prepared
    ? undefined
    : typeof prepared === "function"
      ? await prepared()
      : prepared;
  const forKey = asked ? [asked.apiKeyId, asked.route] : [];
  const virtualCombo = inputs
    ? await createVirtualAutoComboFromPrepared(inputs, variant, spec, ...forKey)
    : await createVirtualAutoCombo(variant, spec, ...forKey);
  virtualCombo.name = modelStr;
  virtualCombo.id = modelStr;
  return virtualCombo;
}

export async function projectBuiltinAutoCandidates(
  modelStr: string,
  suffix: string,
  prepared: PreparedVirtualAutoComboInputs
) {
  const request = resolveBuiltinAutoMaterialization(modelStr, suffix);
  if (!request) throw new Error(`Unknown built-in auto combo: ${modelStr}`);
  const { projectVirtualAutoCandidatesFromPrepared } = await import("./candidateProjection.ts");
  return projectVirtualAutoCandidatesFromPrepared(prepared, request.variant, request.spec);
}
