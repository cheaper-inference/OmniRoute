import { getModelInfo } from "../../services/model.ts";
import { getCompatibleVisionCatalog } from "@/lib/db/models/syncedAvailableModelVision";
import { getProviderNodePrefixSync } from "@/lib/db/providers/nodePrefix";
import { matchSyncedEffort } from "@/lib/providerModels/syncedEffort";
import { isOpenAICompatibleProvider } from "@/shared/constants/providers";
import { isMicrosoftDesignerWebProviderRetiredError } from "@/shared/constants/designerWebRetirement";
import { isRuntimeProviderRetirementError } from "@/shared/constants/providerRetirement";
import { isCommonChatGptWebRetirementError } from "@/shared/constants/chatgptWebRetirement";

// A raw vendor/model path is not a provider prefix when the step's node
// owns that exact model or a verified variant. Qualify only for resolution,
// leaving the configured step and its authorization checks unchanged.
export function comboModelAddress(model: string, node?: string | null): string {
  if (!isOpenAICompatibleProvider(node) || !model.includes("/")) return model;
  const head = model.slice(0, model.indexOf("/"));
  if (head === node || head.toLowerCase() === getProviderNodePrefixSync(node)?.toLowerCase()) {
    return model;
  }
  const catalog = getCompatibleVisionCatalog(node);
  return catalog && (catalog.has(model) || matchSyncedEffort(node, model, catalog.values()))
    ? node + "/" + model
    : model;
}

/** A stored target on a retired provider is unavailable, so the combo can continue. */
export async function getComboPreflightModelInfo(model: string) {
  try {
    return await getModelInfo(model);
  } catch (error) {
    if (
      isMicrosoftDesignerWebProviderRetiredError(error) ||
      isRuntimeProviderRetirementError(error) ||
      isCommonChatGptWebRetirementError(error)
    )
      return null;
    throw error;
  }
}
