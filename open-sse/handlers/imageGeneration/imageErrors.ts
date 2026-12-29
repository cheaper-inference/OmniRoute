/**
 * Image-provider error classification shared by the dispatcher
 * (imageGeneration.ts) and its extracted providers.
 */
import { sanitizeErrorMessage, sanitizeUpstreamDetails } from "../../utils/error.ts";
import { rememberImageFallbackClassification } from "./fallbackClassification.ts";

function parseJsonOrNull(value: string): unknown | null {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

export function sanitizeImageProviderError(errorText: string): unknown {
  const parsed = parseJsonOrNull(errorText);
  if (parsed !== null) {
    const sanitized = sanitizeUpstreamDetails(parsed) || sanitizeErrorMessage(errorText);
    return rememberImageFallbackClassification(parsed, sanitized);
  }
  return rememberImageFallbackClassification(errorText, sanitizeErrorMessage(errorText));
}

// #8307 — some ChatGPT accounts can run Codex but lack entitlement for the specific
// requested image model. Upstream signals this as a 400 with an exact, stable message
// (not a generic "invalid request"). Classify it so the caller can mark the failure
// `retryable: true`, which routes it through the same sibling-account fallback that
// already handles 401s (executeImageWithCredentialFallback, src/sse/services/imageCredentialRetry.ts).
export function isCodexChatGptModelAccessError(
  status: number,
  errorText: string,
  model: string
): boolean {
  if (status !== 400) return false;
  const parsed = parseJsonOrNull(errorText);
  let detail: string | null = null;
  if (typeof parsed === "string") {
    detail = parsed;
  } else if (parsed && typeof parsed === "object") {
    const obj = parsed as Record<string, unknown>;
    if (typeof obj.detail === "string") detail = obj.detail;
    else if (typeof obj.message === "string") detail = obj.message;
    else if (obj.error && typeof obj.error === "object") {
      const nested = (obj.error as Record<string, unknown>).message;
      if (typeof nested === "string") detail = nested;
    }
  }
  return (
    detail === `The '${model}' model is not supported when using Codex with a ChatGPT account.`
  );
}
