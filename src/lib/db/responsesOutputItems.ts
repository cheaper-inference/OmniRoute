/**
 * responsesOutputItems.ts -- bounded per-API-key store of the Responses output items OmniRoute
 * served, so a later `{ type: "item_reference", id }` input item can be expanded to the item
 * itself (RESPONSES_ITEM_REFERENCE_RESOLVE, default off).
 *
 * Every read and write names the API key: a key can only expand items it received. No key
 * (unauthenticated request) means nothing is stored and nothing is expanded. Bounds: 7 days,
 * 1000 items per key, 64 KiB per item. An id served with two different contents is kept empty
 * and never expanded (some translated ids are not unique). Items that carry encrypted reasoning
 * are not stored: that ciphertext is not kept on disk anywhere else either (see logPayloads.ts).
 */

import { getDbInstance } from "./core";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";

export const ITEM_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const MAX_ITEMS_PER_KEY = 1000;
export const MAX_ITEM_BYTES = 64 * 1024;

type JsonRecord = Record<string, unknown>;
type StoredRow = [itemId: string, itemJson: string];

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasEncryptedReasoning(item: JsonRecord): boolean {
  return typeof item.encrypted_content === "string" && item.encrypted_content.length > 0;
}

/** The storable items of a served response: finished, plain, with an id, small enough. */
function storableItems(clientResponse: unknown): { responseId: string | null; rows: StoredRow[] } {
  const none = { responseId: null, rows: [] };
  if (!isRecord(clientResponse)) return none;
  // A streamed body is nested under `summary`.
  const response = isRecord(clientResponse.summary) ? clientResponse.summary : clientResponse;
  // A failed or unfinished response may hold half-written items: keep only finished turns.
  const status = response.status === undefined ? "completed" : String(response.status);
  if (!["completed", "incomplete"].includes(status) || !Array.isArray(response.output)) return none;

  const rows: StoredRow[] = [];
  for (const item of response.output) {
    if (!isRecord(item) || typeof item.id !== "string" || item.id === "") continue;
    if (hasEncryptedReasoning(item)) continue;
    const json = JSON.stringify(item);
    if (Buffer.byteLength(json) <= MAX_ITEM_BYTES) rows.push([item.id, json]);
  }
  return { responseId: typeof response.id === "string" ? response.id : null, rows };
}

/**
 * Remember the output items of one response served to `apiKeyId`. `clientResponse` is the
 * response as the client got it. Never throws: the response is already sent.
 */
export function saveServedResponsesOutput(
  apiKeyId: string | null | undefined,
  clientResponse: unknown
): void {
  if (!apiKeyId) return;
  try {
    if (!isFeatureFlagEnabled("RESPONSES_ITEM_REFERENCE_RESOLVE")) return;
    const { responseId, rows } = storableItems(clientResponse);
    if (rows.length === 0) return;

    const db = getDbInstance();
    const now = Date.now();
    db.transaction(() => {
      const upsert = db.prepare(
        `INSERT INTO responses_output_items (api_key_id, item_id, response_id, item_json, created_at)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(api_key_id, item_id) DO UPDATE SET
           response_id = excluded.response_id,
           item_json = CASE WHEN item_json = excluded.item_json THEN item_json ELSE '' END,
           created_at = excluded.created_at`
      );
      for (const [itemId, json] of rows) upsert.run(apiKeyId, itemId, responseId, json, now);
      db.prepare("DELETE FROM responses_output_items WHERE created_at < ?").run(now - ITEM_TTL_MS);
      db.prepare(
        `DELETE FROM responses_output_items WHERE api_key_id = ? AND rowid NOT IN (
           SELECT rowid FROM responses_output_items WHERE api_key_id = ?
           ORDER BY created_at DESC, rowid DESC LIMIT ?)`
      ).run(apiKeyId, apiKeyId, MAX_ITEMS_PER_KEY);
    })();
  } catch (error) {
    console.error(
      "[responsesOutputItems] save failed:",
      error instanceof Error ? error.message : "unknown error"
    );
  }
}

/** Delete expired rows; the retention sweep calls this so rows left by a disabled flag go too. */
export function purgeExpiredResponsesOutputItems(): number {
  const result = getDbInstance()
    .prepare("DELETE FROM responses_output_items WHERE created_at < ?")
    .run(Date.now() - ITEM_TTL_MS);
  return Number(result.changes);
}

export type ItemReferenceResolution = {
  input: unknown[];
  resolved: number;
  unresolved: number;
};

/**
 * Replace each `item_reference` in `input` whose id this key was served with the stored item.
 * Any other reference stays in place (later stages drop it, as before) and is counted.
 * Returns the same array when the flag is off, nothing is referenced or there is no API key.
 */
export function resolveItemReferences(
  input: unknown[],
  apiKeyId: string | null | undefined
): ItemReferenceResolution {
  const none = { input, resolved: 0, unresolved: 0 };
  if (!isFeatureFlagEnabled("RESPONSES_ITEM_REFERENCE_RESOLVE")) return none;
  const isReference = (item: unknown) => isRecord(item) && item.type === "item_reference";
  const references = input.filter(isReference).length;
  if (references === 0) return none;
  if (!apiKeyId) return { input, resolved: 0, unresolved: references };

  const select = getDbInstance().prepare(
    `SELECT item_json FROM responses_output_items
     WHERE api_key_id = ? AND item_id = ? AND item_json <> '' AND created_at >= ?`
  );
  const oldest = Date.now() - ITEM_TTL_MS;
  let resolved = 0;
  const expanded = input.map((item) => {
    if (!isReference(item)) return item;
    const id = (item as JsonRecord).id;
    const row =
      typeof id === "string"
        ? (select.get(apiKeyId, id, oldest) as { item_json: string } | undefined)
        : undefined;
    if (!row) return item;
    try {
      const stored = JSON.parse(row.item_json);
      resolved++;
      return stored;
    } catch {
      return item; // an unreadable row counts as unknown
    }
  });
  return { input: expanded, resolved, unresolved: references - resolved };
}
