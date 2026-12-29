/** Compatibility entry point; model authority and response identity are engine contracts. */
import { keyHasGroupModelRules } from "@/lib/db/apiKeyGroups";
import {
  hasApiKeyModelRestrictions as hasKeyLevelModelRestrictions,
  type ModelAccessMetadata,
} from "@omniroute/open-sse/services/resolvedModelAccess.ts";

export {
  checkResolvedModelPermission,
  isLocalModelPolicyResponse,
  markLocalModelPolicyResponse,
  type ModelAccessMetadata,
  type ResolvedModelPermission,
} from "@omniroute/open-sse/services/resolvedModelAccess.ts";

/**
 * Whether a key's model access must be checked. Key groups carry model rules
 * outside the key row: a key with `modelAccessMode: "all"` and empty lists is
 * still restricted by the model rules of the groups it belongs to. A group with
 * no model rule, such as one used only for a budget, is not a restriction.
 * Inactive groups count too (their rules still bind), and an unreadable store
 * fails closed.
 */
export function hasApiKeyModelRestrictions(
  metadata: (ModelAccessMetadata & { id?: unknown }) | null | undefined
): boolean {
  if (hasKeyLevelModelRestrictions(metadata)) return true;
  const keyId = metadata?.id;
  if (typeof keyId !== "string" || keyId.length === 0) return false;
  try {
    return keyHasGroupModelRules(keyId);
  } catch {
    return true;
  }
}
