import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import {
  CHATGPT_WEB_RETIRED_ERROR_CODE,
  isCommonChatGptWebRetirementError,
} from "@/shared/constants/chatgptWebRetirement";
import {
  assertRuntimeModelProviderAvailable,
  isRuntimeProviderRetirementError,
} from "@/shared/constants/providerRetirement";

/** The 410 answer for a retired provider, or null for any other error. */
export function retiredProviderResponse(error: unknown): Response | null {
  if (isRuntimeProviderRetirementError(error)) {
    return errorResponse(error.status, error.message, { type: "provider_error", code: error.code });
  }
  if (isCommonChatGptWebRetirementError(error)) {
    return errorResponse(error.status, error.message, {
      type: "provider_error",
      code: CHATGPT_WEB_RETIRED_ERROR_CODE,
    });
  }
  return null;
}

/**
 * Refuses a `provider/model` whose provider is retired. Media routes call it on the model the
 * caller sent, before custom provider nodes are looked up: a node may carry the retired
 * provider's prefix and would otherwise take the request.
 */
export function rejectRetiredModelProvider(model: unknown): Response | null {
  try {
    assertRuntimeModelProviderAvailable(model);
    return null;
  } catch (error) {
    const response = retiredProviderResponse(error);
    if (response) return response;
    throw error;
  }
}
