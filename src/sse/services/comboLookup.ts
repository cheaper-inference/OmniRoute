import { isReservedComboName } from "@/lib/combos/autoNames";
import { getStoredAutoComboByName, resolveStoredAutoCombo } from "@/lib/combos/storedAutoCombo";
import { getComboById, getComboByNameInsensitive } from "@/lib/db/combos";
import { getCachedComboByName, getCachedProviderNodes } from "@/lib/db/readCache";
import { getProviderByAlias } from "@/shared/constants/providers";
import { getReservedProviderPrefixes } from "@/shared/constants/reservedProviderPrefixes";
import { isBuiltInAutoRoute } from "@omniroute/open-sse/services/autoCombo/builtinCatalog";
import {
  isKnownCatalogModelId,
  resolveProviderAlias,
  stripContextWindowSuffix,
} from "@omniroute/open-sse/services/model.ts";

function hasComboModels(models: unknown): boolean {
  return Array.isArray(models) && models.length > 0;
}

/**
 * Check if model is a combo and return the full combo object
 * @returns {Promise<Object|null>} Full combo object or null if not a combo
 */
export async function getCombo(modelStr: unknown) {
  if (typeof modelStr !== "string" || isBuiltInAutoRoute(modelStr)) return null;
  if (isReservedComboName(modelStr)) return getStoredAutoComboByName(modelStr);
  // Try exact match first (supports combos actually named "combo/ANY")
  let combo = await getCachedComboByName(modelStr);
  if (hasComboModels(combo?.models)) {
    return combo;
  }

  // Fallback: Strip combo/ prefix if present
  if (modelStr.startsWith("combo/")) {
    const nameToSearch = modelStr.substring(6);
    combo = await getCachedComboByName(nameToSearch);
    if (hasComboModels(combo?.models)) {
      return combo;
    }
  }

  // #4446: the opencode-plugin publishes combos as ModelV2 `id: combo.id`, and
  // the OpenCode `--model` dispatch path forwards a lowercased bare slug. The
  // exact, case-sensitive name match above misses both a combo addressed by its
  // stored id (UUID/slug) and a lowercased display name (e.g. "master-light" for
  // a combo named "MASTER-LIGHT"). These two fallbacks only run after the exact
  // match fails, so they never re-route a combo that already resolves today.
  combo = await getComboById(modelStr);
  if (hasComboModels(combo?.models)) {
    return combo;
  }

  combo = await getComboByNameInsensitive(modelStr);
  if (hasComboModels(combo?.models)) {
    return combo;
  }

  return await getComboByClientNamespacedName(modelStr);
}

/**
 * True when `segment` names a provider the router would dispatch to: a built-in
 * registry id/alias (incl. retired tombstones), a provider-catalog id/alias, a manual
 * alias (`xiaomi`, `llamacpp`, …) or a custom compatible-node prefix/internal id.
 * Compared as typed and lowercased, so `OpenAI/…` is still treated as a provider pin.
 */
async function isKnownProviderSegment(segment: string): Promise<boolean> {
  const candidates = Array.from(new Set([segment, segment.toLowerCase()]));
  const reserved = getReservedProviderPrefixes();
  for (const candidate of candidates) {
    if (reserved.has(candidate)) return true;
    if (getProviderByAlias(candidate)) return true;
    if (resolveProviderAlias(candidate) !== candidate) return true;
  }
  const nodes = await getCachedProviderNodes();
  return nodes.some(
    (node) =>
      !!node && candidates.some((candidate) => node.prefix === candidate || node.id === candidate)
  );
}

/**
 * Last-resort combo lookup for client-namespaced names (`<namespace>/<comboName>`):
 * clients such as OpenCode register an OmniRoute combo under their own provider key
 * and send `<thatKey>/<comboName>`. The bare name (after the last `/`) is tried only
 * when NO namespace segment is a known provider and the full string is not a
 * catalogued model id — an explicit `provider/model` pin always reaches the provider,
 * even when a combo shares the model's bare name (#6940 per-model fallback combos).
 * `combo/<name>` or a model-combo mapping remain the way to target a combo under a
 * provider-named namespace.
 */
async function getComboByClientNamespacedName(modelStr: unknown) {
  if (typeof modelStr !== "string") return null;
  const lastSlash = modelStr.lastIndexOf("/");
  if (lastSlash <= 0) return null;
  const baseName = modelStr.slice(lastSlash + 1).trim();
  if (!baseName) return null;
  if (isKnownCatalogModelId(modelStr)) return null;

  const namespaceSegments = modelStr
    .slice(0, lastSlash)
    .split("/")
    .map((segment) => segment.trim())
    .filter(Boolean);
  if (namespaceSegments.length === 0) return null;
  for (const segment of namespaceSegments) {
    if (await isKnownProviderSegment(segment)) return null;
  }

  let combo = await getCachedComboByName(baseName);
  if (!combo || !Array.isArray(combo.models) || combo.models.length === 0) {
    combo = await getComboByNameInsensitive(baseName);
  }
  if (combo && Array.isArray(combo.models) && combo.models.length > 0) {
    console.info(`[MODEL] "${modelStr}" → combo "${combo.name}" (client namespace stripped)`);
    return combo;
  }
  return null;
}

/**
 * Check if model matches a combo by name OR by model-combo mapping pattern.
 * This augments getCombo() with glob-based model-to-combo resolution (#563).
 *
 * Resolution order:
 * 1. Exact combo name match (existing behavior)
 * 2. Model-combo mapping pattern match (new — glob patterns by priority)
 * 3. null (no combo — single-model request)
 */
export async function getComboForModel(modelStr: unknown) {
  if (typeof modelStr !== "string") return null;
  if (isReservedComboName(modelStr)) return resolveStoredAutoCombo(modelStr);
  // 1. Existing behavior — exact combo name match
  let combo = await getCombo(modelStr);
  if (combo) return combo;

  // Client context tags are ignored only after exact lookup, preserving literal
  // combo names such as "Claude [1m]" while allowing "Claude[500k]" to use "Claude".
  const baseModelStr = stripContextWindowSuffix(modelStr);
  if (baseModelStr && baseModelStr !== modelStr) {
    if (isReservedComboName(baseModelStr)) return null;
    combo = await getCombo(baseModelStr);
    if (combo) return combo;
  }

  // 2. NEW — check model-combo mappings table (pattern match)
  try {
    const { resolveComboForModel } = await import("@/lib/db/modelComboMappings");
    const mapped = await resolveComboForModel(baseModelStr || modelStr);
    if (mapped && (mapped as any).models?.length > 0) {
      return mapped;
    }
  } catch {
    // If the mappings table doesn't exist yet (pre-migration), continue gracefully
  }

  return null;
}
