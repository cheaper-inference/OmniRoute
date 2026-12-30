import { getDbInstance } from "./core";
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

/** Forget everything both stores keep for one API key, whatever the flags say. */
export function deleteServedResponsesForKey(apiKeyId: string): void {
  const db = getDbInstance();
  db.prepare("DELETE FROM responses_output_items WHERE api_key_id = ?").run(apiKeyId);
  db.prepare("DELETE FROM responses_continuations WHERE api_key_id = ?").run(apiKeyId);
}
