import { saveContinuation } from "./responsesContinuationStoreOwn";
import { saveServedResponsesOutput } from "./responsesOutputItems";

/**
 * Keep what a later item_reference (RESPONSES_ITEM_REFERENCE_RESOLVE) and a later
 * previous_response_id (RESPONSES_CONTINUATION_STORE_ENABLED) need, for one served reply. Each
 * store checks its own flag. One entry point, so the engine imports one module from `src`.
 */
export function saveServedResponses(
  apiKeyId: string | null | undefined,
  input: unknown,
  clientResponse: unknown
): void {
  saveServedResponsesOutput(apiKeyId, clientResponse);
  saveContinuation(apiKeyId, input, clientResponse);
}
