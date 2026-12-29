import type { getDbInstance } from "../core";

/** Internal key_value row — not exposed as a user-facing settings field. */
export const SETTINGS_REVISION_KEY = "_settingsRevision";

export function readSettingsRevision(db: ReturnType<typeof getDbInstance>): number {
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = 'settings' AND key = ?")
    .get(SETTINGS_REVISION_KEY) as { value?: string } | undefined;
  if (!row?.value) return 0;
  try {
    const parsed = JSON.parse(row.value) as unknown;
    return typeof parsed === "number" && Number.isInteger(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}
