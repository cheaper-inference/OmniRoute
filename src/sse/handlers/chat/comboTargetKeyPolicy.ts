/**
 * Combo pre-dispatch API-key model policy (#9057 / #12886).
 *
 * Policy already admitted the requested combo. Per-target
 * `isModelAllowedForKey` must not then skip every member just because the
 * allow-list is the combo name. Built-in auto routes and disableNonPublic still check the
 * inner target so #9057 holds. blockedModels applies to every inner target,
 * including targets granted by the default `combo/*`; only a combo named in
 * allowedCombos overrides it.
 *
 * An OIDC-owned key answers to its group instead: every target needs the group's own
 * model permission, unless an active group names the combo with an allow rule
 * `combo/<name>`. That grant holds only inside the combo and never lifts a deny.
 */

import { isReservedComboName } from "@/lib/combos/autoNames";
import { isComboNamedByKeyGroup } from "@/lib/db/apiKeyGroups";
import { isModelBlockedByPatterns, isModelDeniedForKey } from "@/lib/db/apiKeys";
import { getCachedComboByName } from "@/lib/db/readCache";
import { hasOidcGroupBinding, oidcIdentityForApiKeyId } from "@/lib/db/ssoIdentities";
import { ALL_COMBOS_ACCESS_RULE } from "@/shared/constants/comboAccess";
import { isComboNameAllowedForKey } from "@/shared/utils/apiKeyPolicy";
import { hasApiKeyModelRestrictions } from "@/shared/utils/resolvedModelAccess";
import { nodeModelForms } from "./nodeModelForms.ts";

export type ComboTargetKeyPolicyInfo = {
  allowedModels?: string[] | null;
  blockedModels?: string[] | null;
  disableNonPublicModels?: boolean | null;
  modelAccessMode?: string | null;
  allowedCombos?: string[] | null;
  id?: string;
};

export type ComboTargetKeyPolicyOptions = {
  apiKey: string | null | undefined;
  apiKeyInfo: ComboTargetKeyPolicyInfo | null | undefined;
  requestedModelStr: string;
  isVirtualAutoCombo?: boolean;
  targetModelStr: string;
  isModelAllowedForKey: (key: string, model: string) => Promise<boolean>;
};

export type ComboTargetPreflightDecision = "deny" | "check-availability" | "bypass-availability";

function modelMatchesAllowPattern(pattern: string, model: string): boolean {
  if (pattern.endsWith("/*")) return model.startsWith(pattern.slice(0, -1));
  return pattern === model;
}

function allowListCoversRequestedCombo(
  allowedModels: string[] | null | undefined,
  requestedModelStr: string
): boolean {
  if (!allowedModels?.length || !requestedModelStr) return false;
  return allowedModels.some((pattern) => modelMatchesAllowPattern(pattern, requestedModelStr));
}

/**
 * A stored combo admitted by the key's `allowedCombos` grants its own targets
 * past `allowedModels` (#14197). Built-in auto routes keep per-candidate
 * model checks (#9057).
 */
export function isExplicitlyAllowedComboForKey(
  apiKeyInfo: ComboTargetKeyPolicyInfo | null | undefined,
  requestedModelStr: string | null | undefined,
  isVirtualAutoCombo?: boolean
): boolean {
  if (!apiKeyInfo || !requestedModelStr) return false;
  return (
    !(isVirtualAutoCombo ?? isReservedComboName(requestedModelStr)) &&
    Array.isArray(apiKeyInfo.allowedCombos) &&
    isComboNameAllowedForKey(apiKeyInfo.allowedCombos, requestedModelStr)
  );
}

/**
 * A granted combo the key names itself, not only through the default `combo/*`.
 * Naming a combo is the operator's deliberate choice, so its targets also pass
 * `blockedModels`; `combo/*` is on every new key and must not switch that off.
 */
export function isComboNamedForKey(
  apiKeyInfo: ComboTargetKeyPolicyInfo | null | undefined,
  requestedModelStr: string | null | undefined,
  isVirtualAutoCombo?: boolean
): boolean {
  const rules = apiKeyInfo?.allowedCombos;
  if (!rules || !requestedModelStr) return false;
  if (!isExplicitlyAllowedComboForKey(apiKeyInfo, requestedModelStr, isVirtualAutoCombo))
    return false;
  const namedRules = rules.filter((rule) => rule !== ALL_COMBOS_ACCESS_RULE);
  return isComboNameAllowedForKey(namedRules, requestedModelStr);
}

type StoredCombo = { name?: unknown; models?: unknown };

/** The combo a step may point at; a plain model step simply finds no combo by that name. */
function stepReference(step: unknown): string | null {
  if (typeof step === "string") return step.trim();
  const { comboName, model } = (step ?? {}) as { comboName?: unknown; model?: unknown };
  const reference = comboName ?? model;
  return typeof reference === "string" ? reference.trim() : null;
}

/**
 * Whether the combo and every combo nested in it list their targets. An empty list makes
 * an auto combo pick from the whole catalog, which naming the combo must not hand out.
 */
async function listsItsTargets(combo: StoredCombo, visited: Set<string>): Promise<boolean> {
  if (!Array.isArray(combo.models) || combo.models.length === 0) return false;
  for (const step of combo.models) {
    const reference = stepReference(step);
    if (!reference || visited.has(reference)) continue;
    visited.add(reference);
    const nested = await getCachedComboByName(reference);
    if (nested && !(await listsItsTargets(nested, visited))) return false;
  }
  return true;
}

/** Whether the key's group grants the stored combo this request resolves to. */
async function isComboGrantedByKeyGroup(
  keyId: string | undefined,
  requestedModelStr: string,
  isVirtualAutoCombo?: boolean
): Promise<boolean> {
  if (!keyId || isVirtualAutoCombo) return false;
  // The router's own lookup, so ids, case variants and mappings compare by stored name.
  // Lazy: this module is on the embeddings path that the MCP server bundle includes.
  const { getComboForModel } = await import("@/sse/services/comboLookup");
  const combo = (await getComboForModel(requestedModelStr)) as StoredCombo | null;
  if (typeof combo?.name !== "string" || !isComboNamedByKeyGroup(keyId, combo.name)) return false;
  return listsItsTargets(combo, new Set([combo.name]));
}

export async function comboTargetPassesKeyModelPolicy(
  opts: ComboTargetKeyPolicyOptions
): Promise<boolean> {
  const {
    apiKey,
    apiKeyInfo,
    requestedModelStr,
    targetModelStr,
    isModelAllowedForKey,
    isVirtualAutoCombo,
  } = opts;
  if (!apiKey || !apiKeyInfo) return true;

  const oidcIdentity = apiKeyInfo.id ? oidcIdentityForApiKeyId(apiKeyInfo.id) : null;
  if (oidcIdentity) {
    // The key's own allowedCombos never widens an OIDC group's per-model permission;
    // only a group rule naming the combo does. Check the binding on every target so
    // group deletion cannot unlock the key.
    if (!hasOidcGroupBinding(oidcIdentity)) return false;
    const otherForms = await nodeModelForms(targetModelStr);
    if (await isModelDeniedForKey(apiKey, targetModelStr, { otherForms })) return false;
    return (
      (await isComboGrantedByKeyGroup(apiKeyInfo.id, requestedModelStr, isVirtualAutoCombo)) ||
      isModelAllowedForKey(apiKey, targetModelStr)
    );
  }

  if (!hasApiKeyModelRestrictions(apiKeyInfo)) return true;

  if (isComboNamedForKey(apiKeyInfo, requestedModelStr, isVirtualAutoCombo)) return true;

  if (await isModelBlockedByPatterns(apiKeyInfo.blockedModels, targetModelStr)) return false;

  if (isExplicitlyAllowedComboForKey(apiKeyInfo, requestedModelStr, isVirtualAutoCombo))
    return true;

  if (allowListCoversRequestedCombo(apiKeyInfo.allowedModels, requestedModelStr)) {
    return true;
  }

  return isModelAllowedForKey(apiKey, targetModelStr);
}

/**
 * A combo live test may skip availability probes only after target authorization.
 * The client marker can never convert a denied model into an authorized target.
 */
export async function evaluateComboTargetPreflight(
  opts: ComboTargetKeyPolicyOptions & { isComboLiveTest: boolean }
): Promise<ComboTargetPreflightDecision> {
  if (!(await comboTargetPassesKeyModelPolicy(opts))) return "deny";
  return opts.isComboLiveTest ? "bypass-availability" : "check-availability";
}
