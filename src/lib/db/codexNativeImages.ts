/**
 * Opt-in switch for bare GPT Image ids (`gpt-image-2`) on the image routes.
 * Default off: those ids stay on the first registered provider (OpenAI).
 * Stored in the existing settings key/value table — no new column.
 */
import { getDbInstance } from "./core";

const KEY = "codexNativeImages";

type ValueRow = { value?: string };

function readRow(db: ReturnType<typeof getDbInstance>): ValueRow | undefined {
  return db
    .prepare("SELECT value FROM key_value WHERE namespace = 'settings' AND key = ?")
    .get(KEY) as ValueRow | undefined;
}

export function isCodexNativeImagesEnabled(db = getDbInstance()): boolean {
  const row = readRow(db);
  if (!row?.value) return false;
  try {
    return JSON.parse(row.value) === true;
  } catch {
    return false;
  }
}

export function setCodexNativeImagesEnabled(enabled: boolean, db = getDbInstance()): void {
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', ?, ?)"
  ).run(KEY, JSON.stringify(enabled === true));
}
