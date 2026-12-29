/**
 * Combo pre-dispatch API-key model policy (#9057 / #12886).
 *
 * Policy already admitted the requested combo. Per-target
 * `isModelAllowedForKey` must not then skip every member just because the
 * allow-list is the combo name. Built-in auto routes and disableNonPublic still check the
 * inner target so #9057 holds. blockedModels applies to every inner target,
 * including targets granted by the default `combo/*`; only a combo named in
 * allowedCombos overrides it.
 */

import { isReservedComboName } from "@/lib/combos/autoNames";
import { isModelAllowedByKeyGroups, isModelBlockedByPatterns } from "@/lib/db/apiKeys";
import { getProviderNodePrefixSync } from "@/lib/db/providers/nodePrefix";
import { hasOidcGroupBinding, oidcIdentityForApiKeyId } from "@/lib/db/ssoIdentities";
import { ALL_COMBOS_ACCESS_RULE } from "@/shared/constants/comboAccess";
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

/** A custom provider's target under its public prefix, or null for any other target. */
function publicNodeTarget(targetModelStr: string): string | null {
  const slash = targetModelStr.indexOf("/");
  const prefix = slash > 0 ? getProviderNodePrefixSync(targetModelStr.slice(0, slash)) : null;
  if (!prefix || isReservedProviderPrefix(prefix)) return null;
  return `${prefix}${targetModelStr.slice(slash)}`;
}

/**
 * The key group's answer for a combo target of an OIDC user, or null for any other key.
 * A combo grant never widens an OIDC group's per-model permission. Check the binding on
 * every target so group deletion cannot unlock the key.
 */
export async function oidcGroupAllowsComboTarget(
  opts: Pick<
    ComboTargetKeyPolicyOptions,
    "apiKey" | "apiKeyInfo" | "targetModelStr" | "isModelAllowedForKey"
  >
): Promise<boolean | null> {
  const oidcIdentity = opts.apiKeyInfo?.id ? oidcIdentityForApiKeyId(opts.apiKeyInfo.id) : null;
  if (!oidcIdentity) return null;
  if (!opts.apiKey || !hasOidcGroupBinding(oidcIdentity)) return false;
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
