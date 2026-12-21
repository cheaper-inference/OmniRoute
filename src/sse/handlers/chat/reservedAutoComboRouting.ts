import { getImageModelEntry, isImageOnlyModel } from "@omniroute/open-sse/config/imageRegistry.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { isReservedComboName } from "@/lib/combos/autoNames";
import { getComboByName } from "@/lib/db/combos";
import { getCachedComboByName } from "@/lib/db/readCache";
import { getRequestedModelEndpointMismatch } from "@/lib/providerModels/modelEndpointGuard";
import type { ReasoningRuleDecision } from "@/lib/reasoningRouting/policy";
import { validateResolvedAutoComboAccess, type ApiKeyMetadata } from "@/shared/utils/apiKeyPolicy";
import { getComboForModel } from "../../services/model";
import { createVirtualAutoCombo, type AutoRoutingState } from "../autoRouting";

/** Exact stored combos take precedence over colliding image aliases (#6457). */
export async function isChatImageOnlyModel(model: string): Promise<boolean> {
  if (isReservedComboName(model) || !getImageModelEntry(model)) return false;
  if (await getComboByName(model)) return false;
  // Dual chat/image models such as Codex GPT-5.5 are valid on the chat endpoint.
  return isImageOnlyModel(model);
}

export function getChatEndpointMismatch(model: string) {
  return isReservedComboName(model) ? null : getRequestedModelEndpointMismatch(model, "chat");
}

/**
 * A stored combo with no chat models (an embeddings-only combo, #22406) does not serve chat.
 * getComboForModel() skips it as "no combo", which would let a same-named provider model answer
 * instead, so the chat path rejects it like an inactive combo.
 */
async function rejectChatlessStoredCombo(
  storedCombo: unknown,
  modelStr: string,
  autoRouting: AutoRoutingState
) {
  if (storedCombo || autoRouting.isAutoRouting || isReservedComboName(modelStr)) return null;
  const exact = await getCachedComboByName(modelStr);
  const stored =
    exact ?? (modelStr.startsWith("combo/") ? await getCachedComboByName(modelStr.slice(6)) : null);
  if (!stored || (Array.isArray(stored.models) && stored.models.length > 0)) return null;
  return errorResponse(400, "Routing combo has no chat models");
}

export async function resolveChatCombo(
  request: Request,
  apiKeyInfo: ApiKeyMetadata | null,
  autoRouting: AutoRoutingState,
  routing: { modelStr: string; reasoningDecision: ReasoningRuleDecision | null }
) {
  const { modelStr, reasoningDecision } = routing;
  const isVirtualAutoCombo = autoRouting.recognizedBuiltInAuto;
  const routingCombo = autoRouting.isAutoRouting ? null : reasoningDecision?.targetCombo;
  const storedCombo = isVirtualAutoCombo
    ? null
    : (routingCombo ?? (await getComboForModel(modelStr)));
  // A combo switched off in the dashboard must not serve traffic. Reject it
  // explicitly: resolving it as "no combo" would let a same-named provider model
  // answer instead (the model/web endpoint combos already reject it the same way).
  if (storedCombo && (storedCombo as { isActive?: unknown }).isActive === false) {
    return errorResponse(400, "Routing combo is inactive");
  }
  const chatlessRejection = await rejectChatlessStoredCombo(storedCombo, modelStr, autoRouting);
  if (chatlessRejection) return chatlessRejection;

  const combo = await createVirtualAutoCombo(autoRouting, storedCombo, apiKeyInfo?.id);
  if (combo instanceof Response) return combo;
  if (combo) {
    const rejection = validateResolvedAutoComboAccess(request, apiKeyInfo, modelStr, combo.name);
    if (rejection) return rejection;
  }
  // Stored legacy routes use the selected combo name in target authorization.
  const comboPolicyName =
    combo && autoRouting.isAutoRouting && !isVirtualAutoCombo ? combo.name : modelStr;
  return { combo, comboPolicyName, isVirtualAutoCombo };
}

export function getRedirectComboPolicy(
  request: Request,
  apiKeyInfo: ApiKeyMetadata | null,
  model: string,
  resolved: { combo: { name: string }; isVirtualAutoCombo: boolean }
) {
  const { combo, isVirtualAutoCombo } = resolved;
  const isReservedModel = isReservedComboName(model);
  const autoModel = isVirtualAutoCombo && !isReservedModel ? combo.name : model;
  return {
    rejection: validateResolvedAutoComboAccess(request, apiKeyInfo, autoModel, combo.name),
    isStoredAutoCombo: isReservedModel && !isVirtualAutoCombo,
  };
}
