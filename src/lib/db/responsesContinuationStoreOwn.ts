/**
 * responsesContinuationStoreOwn.ts -- bounded per-API-key store of what a Responses
 * `previous_response_id` needs to rebuild its chain (the request input and the output items),
 * independent of call logging (RESPONSES_CONTINUATION_STORE_ENABLED, default off).
 *
 * It holds conversation text, so it is opt-in and bounded: 7 days, 200 turns per key, 1 MiB per
 * turn. Every read and write names the API key: a key can only resolve its own responses, and a
 * request with no key stores and resolves nothing. Encrypted reasoning is never stored (it is not
 * kept on disk anywhere else either). A response id served twice with different content is blanked.
 */

import { getDbInstance } from "./core";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";

export const CONTINUATION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const MAX_CONTINUATIONS_PER_KEY = 200;
export const MAX_CONTINUATION_BYTES = 1024 * 1024;
const FLAG = "RESPONSES_CONTINUATION_STORE_ENABLED";

type JsonRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is JsonRecord =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const hasEncryptedReasoning = (item: unknown): boolean =>
  isRecord(item) && typeof item.encrypted_content === "string" && item.encrypted_content !== "";

/** The finished response behind a served reply (a streamed one is nested under `summary`). */
function finishedResponse(served: unknown): { id: string; output: unknown[] } | null {
  if (!isRecord(served)) return null;
  const response = isRecord(served.summary) ? served.summary : served;
  const status = response.status === undefined ? "completed" : String(response.status);
  if (!["completed", "incomplete"].includes(status)) return null;
  if (typeof response.id !== "string" || response.id === "" || !Array.isArray(response.output)) {
    return null;
  }
  return { id: response.id, output: response.output };
}

/**
 * Remember one served response for `apiKeyId`: `input` is the input the request was dispatched
 * with (history already rebuilt), `served` the response as the client got it. Never throws.
 */
export function saveContinuation(
  apiKeyId: string | null | undefined,
  input: unknown,
  served: unknown
): void {
  if (!apiKeyId) return;
  try {
    if (!isFeatureFlagEnabled(FLAG)) return;
    const response = finishedResponse(served);
    if (!response || !Array.isArray(input)) return;
    const output = response.output.filter((item) => !hasEncryptedReasoning(item));
    if (output.length === 0) return;
    const inputJson = JSON.stringify(input.filter((item) => !hasEncryptedReasoning(item)));
    const outputJson = JSON.stringify(output);
    if (Buffer.byteLength(inputJson) + Buffer.byteLength(outputJson) > MAX_CONTINUATION_BYTES)
      return;

    const db = getDbInstance();
    const now = Date.now();
    db.transaction(() => {
      db.prepare(
        `INSERT INTO responses_continuations (api_key_id, response_id, input_json, output_json, created_at)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(api_key_id, response_id) DO UPDATE SET
           input_json = CASE WHEN output_json = excluded.output_json THEN input_json ELSE '' END,
           output_json = CASE WHEN output_json = excluded.output_json THEN output_json ELSE '' END,
           created_at = excluded.created_at`
      ).run(apiKeyId, response.id, inputJson, outputJson, now);
      db.prepare("DELETE FROM responses_continuations WHERE created_at < ?").run(
        now - CONTINUATION_TTL_MS
      );
      db.prepare(
        `DELETE FROM responses_continuations WHERE api_key_id = ? AND rowid NOT IN (
           SELECT rowid FROM responses_continuations WHERE api_key_id = ?
           ORDER BY created_at DESC, rowid DESC LIMIT ?)`
      ).run(apiKeyId, apiKeyId, MAX_CONTINUATIONS_PER_KEY);
    })();
  } catch (error) {
    console.error(
      "[responsesContinuationStore] save failed:",
      error instanceof Error ? error.message : "unknown error"
    );
  }
}

/** Delete expired rows; the retention sweep calls this so rows left by a disabled flag go too. */
export function purgeExpiredContinuations(): number {
  const result = getDbInstance()
    .prepare("DELETE FROM responses_continuations WHERE created_at < ?")
    .run(Date.now() - CONTINUATION_TTL_MS);
  return Number(result.changes);
}

/** The stored input and output of `responseId` for `apiKeyId`, or null (fail closed). */
export function resolveContinuation(
  responseId: string,
  apiKeyId: string | null | undefined
): { input: unknown[]; output: unknown[] } | null {
  if (!responseId || !apiKeyId) return null;
  try {
    if (!isFeatureFlagEnabled(FLAG)) return null;
    const row = getDbInstance()
      .prepare(
        `SELECT input_json, output_json FROM responses_continuations
         WHERE api_key_id = ? AND response_id = ? AND output_json <> '' AND created_at >= ?`
      )
      .get(apiKeyId, responseId, Date.now() - CONTINUATION_TTL_MS) as
      { input_json: string; output_json: string } | undefined;
    if (!row) return null;
    const input = JSON.parse(row.input_json);
    const output = JSON.parse(row.output_json);
    return Array.isArray(input) && Array.isArray(output) ? { input, output } : null;
  } catch {
    return null;
  }
}
