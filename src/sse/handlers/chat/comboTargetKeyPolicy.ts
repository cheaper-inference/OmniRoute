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

import type { ComboEndpoint } from "@omniroute/open-sse/config/comboEndpoints.ts";
import { comboForEndpoint } from "@omniroute/open-sse/services/combo/endpointCapabilities.ts";
import type { ComboLike } from "@omniroute/open-sse/services/combo/types.ts";
import type { ExecutedCombo } from "@omniroute/open-sse/services/comboKeyScope.ts";
import { getProviderSearchPool } from "@omniroute/open-sse/services/providerConnectionPool.ts";
import { isReservedComboName } from "@/lib/combos/autoNames";
import { normalizeComboStep } from "@/lib/combos/steps";
import { isComboNamedByKeyGroup } from "@/lib/db/apiKeyGroups";
import {
  isModelAllowedByKeyGroups,
  isModelBlockedByPatterns,
  isModelDeniedForKey,
} from "@/lib/db/apiKeys";
import { getProviderNodePrefixSync } from "@/lib/db/providers/nodePrefix";
import { getCachedComboByName, getCachedProviderNodes } from "@/lib/db/readCache";
import { hasOidcGroupBinding, oidcIdentityForApiKeyId } from "@/lib/db/ssoIdentities";
import { ALL_COMBOS_ACCESS_RULE } from "@/shared/constants/comboAccess";
import { getProviderById, resolveProviderId } from "@/shared/constants/providers";
import { isReservedProviderPrefix } from "@/shared/constants/reservedProviderPrefixes";
import { isComboNameAllowedForKey } from "@/shared/utils/apiKeyPolicy";
import { hasApiKeyModelRestrictions } from "@/shared/utils/resolvedModelAccess";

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
  /** The combo record that runs; a group's combo grant needs it (absent = no grant). */
  executedCombo?: ExecutedCombo | null;
  targetModelStr: string;
  isModelAllowedForKey: (
    key: string,
    model: string,
    resolvedModel?: string | null
  ) => Promise<boolean>;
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

/** Both forms of a provider-node model: node prefix (`mock/x`) and node id (`<node-id>/x`). */
export async function nodeModelForms(resolvedModel: string): Promise<string[]> {
  const forms = new Set([resolvedModel]);
  const slash = resolvedModel.indexOf("/");
  if (slash <= 0 || slash === resolvedModel.length - 1) return [...forms];
  const provider = resolvedModel.slice(0, slash);
  const model = resolvedModel.slice(slash + 1);
  for (const id of await getProviderSearchPool(provider)) {
    if (id) forms.add(`${id}/${model}`);
  }
  for (const node of await getCachedProviderNodes()) {
    const prefix = typeof node?.prefix === "string" ? node.prefix.trim() : "";
    if (node?.id === provider && prefix && !getProviderById(resolveProviderId(prefix))) {
      forms.add(`${prefix}/${model}`);
    }
  }
  return [...forms];
}

/** The stored combo a step references (ignoring model steps that merely share a combo name). */
async function nestedCombo(step: unknown): Promise<Record<string, unknown> | null> {
  const { comboName, model } = (typeof step === "string" ? { model: step } : (step ?? {})) as {
    comboName?: unknown;
    model?: unknown;
  };
  const reference = comboName ?? model;
  if (typeof reference !== "string" || !reference.trim()) return null;
  const stored = await getCachedComboByName(reference.trim());
  if (!stored) return null;
  const comboNames = new Set([String(stored.name)]);
  return normalizeComboStep(step, { comboNames })?.kind === "combo-ref" ? stored : null;
}

/** True when this combo and all nested combos list explicit targets (empty auto opens the catalog). */
async function listsItsTargets(
  combo: ComboLike,
  endpoint: ComboEndpoint,
  visited: Set<unknown>
): Promise<boolean> {
  visited.add(combo.name);
  const { models } = comboForEndpoint(combo, endpoint);
  if (!Array.isArray(models) || models.length === 0) return false;
  for (const step of models) {
    const nested = await nestedCombo(step);
    if (!nested || visited.has(nested.name)) continue;
    if (!(await listsItsTargets(nested as ComboLike, endpoint, visited))) return false;
  }
  return true;
}

/** True when an active key group grants the exact combo record being executed. */
async function isComboGrantedByKeyGroup(
  keyId: string | undefined,
  executed: ExecutedCombo | null | undefined
): Promise<boolean> {
  const combo = executed?.combo as ComboLike | null | undefined;
  if (!keyId || typeof combo?.name !== "string") return false;
  if (!isComboNamedByKeyGroup(keyId, combo.name)) return false;
  return listsItsTargets(combo, executed?.endpoint ?? "chat", new Set());
}

/** A custom provider's target under its public prefix, or null for any other target. */
function publicNodeTarget(targetModelStr: string): string | null {
  const slash = targetModelStr.indexOf("/");
  const prefix = slash > 0 ? getProviderNodePrefixSync(targetModelStr.slice(0, slash)) : null;
  if (!prefix || isReservedProviderPrefix(prefix)) return null;
  return `${prefix}${targetModelStr.slice(slash)}`;
}

/**
 * The key group's answer for a combo target of an OIDC user, or null for any other key.
 * The key's own allowedCombos never widens an OIDC group's per-model permission; only a group
 * rule naming the combo does, and denies always win. Check the binding on every target so
 * group deletion cannot unlock the key.
 */
export async function oidcGroupAllowsComboTarget(
  opts: Pick<
    ComboTargetKeyPolicyOptions,
    | "apiKey"
    | "apiKeyInfo"
    | "targetModelStr"
    | "isModelAllowedForKey"
    | "isVirtualAutoCombo"
    | "executedCombo"
  > & { scopedKeyId?: string }
): Promise<boolean | null> {
  const oidcIdentity = opts.apiKeyInfo?.id ? oidcIdentityForApiKeyId(opts.apiKeyInfo.id) : null;
  if (!oidcIdentity) return null;
  if (!opts.apiKey || !hasOidcGroupBinding(oidcIdentity)) return false;
  const otherForms = await nodeModelForms(opts.targetModelStr);
  if (
    await isModelDeniedForKey(opts.apiKey, opts.targetModelStr, {
      otherForms,
      scopedKeyId: opts.scopedKeyId,
    })
  ) {
    return false;
  }
  if (
    !opts.isVirtualAutoCombo &&
    (await isComboGrantedByKeyGroup(opts.apiKeyInfo?.id, opts.executedCombo))
  ) {
    return true;
  }
  if (await opts.isModelAllowedForKey(opts.apiKey, opts.targetModelStr)) return true;
  // The combo builder saves a custom provider's target under its node id, while group rules
  // use the public prefix. Ask for that pair, as a direct request does.
  const publicTarget = publicNodeTarget(opts.targetModelStr);
  if (!publicTarget) return false;
  return opts.isModelAllowedForKey(opts.apiKey, publicTarget, opts.targetModelStr);
}

/**
 * The key groups' answer for a combo target of any other key. A combo the key admits grants its
 * targets past `allowedModels` (#14197), never past the key's groups. The target is asked for
 * under its public prefix too, as above.
 */
export async function keyGroupsAllowComboTarget(
  apiKeyInfo: ComboTargetKeyPolicyInfo | null | undefined,
  targetModelStr: string
): Promise<boolean> {
  if (await isModelAllowedByKeyGroups(apiKeyInfo?.id, targetModelStr)) return true;
  const publicTarget = publicNodeTarget(targetModelStr);
  if (!publicTarget) return false;
  return isModelAllowedByKeyGroups(apiKeyInfo?.id, publicTarget, targetModelStr);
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

  const groupAnswer = await oidcGroupAllowsComboTarget(opts);
  if (groupAnswer !== null) return groupAnswer;

  if (!hasApiKeyModelRestrictions(apiKeyInfo)) return true;

  if (!(await keyGroupsAllowComboTarget(apiKeyInfo, targetModelStr))) return false;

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
