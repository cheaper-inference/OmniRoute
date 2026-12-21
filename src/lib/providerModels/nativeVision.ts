import {
  getResolvedModelCapabilities,
  isTextOnlyChatTransport,
} from "@omniroute/open-sse/services/modelCapabilities.ts";
import { registerNativeVisionCheck } from "@omniroute/open-sse/utils/registeredNativeVisionCheck.ts";
import { getProviderNodeIdByPrefixSync } from "@/lib/db/providers/nodePrefix";
import { isVisionBridgeForcedModel } from "@/shared/constants/visionBridgeDefaults";
import { isCompatibleProviderConnectionId } from "@/shared/utils/compatibleProviderId";
import { hasOwnedCompatibleNodeVision } from "./visionOverrides";

/** Require a concrete model that can receive images over its own transport. */
export function supportsNativeVision(provider: string | null | undefined, model: string): boolean {
  const caps = getResolvedModelCapabilities(provider ? { provider, model } : model);
  if (
    !caps.provider ||
    !caps.model ||
    isTextOnlyChatTransport(caps.provider) ||
    isVisionBridgeForcedModel(`${caps.provider}/${caps.model}`)
  ) {
    return false;
  }
  const nodeId = isCompatibleProviderConnectionId(caps.provider)
    ? caps.provider
    : getProviderNodeIdByPrefixSync(caps.provider);
  return nodeId && isCompatibleProviderConnectionId(nodeId)
    ? hasOwnedCompatibleNodeVision(nodeId, model, { includeCapabilityOverride: true })
    : caps.supportsVision === true;
}

// The combo engine (open-sse/services/combo/mediaCompatibility.ts) reads this rule through the
// registry; loading this module is what installs it.
registerNativeVisionCheck(supportsNativeVision);
