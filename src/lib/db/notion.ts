import { getDbInstance } from "./core";
import { decryptSecretColumn, encryptSecretColumn } from "./secretColumns";

const NOTION_NAMESPACE = "notion";
const NOTION_TOKEN_KEY = "integration_token";

type KeyValueRow = {
  value?: string;
};

export function getNotionToken(): string | null {
  try {
    const db = getDbInstance();
    const row = db
      .prepare("SELECT value FROM key_value WHERE namespace = ? AND key = ?")
      .get(NOTION_NAMESPACE, NOTION_TOKEN_KEY) as KeyValueRow | undefined;
    return typeof row?.value === "string" ? decryptSecretColumn(JSON.parse(row.value)) : null;
  } catch {
    return null;
  }
}

/** Replaces the stored token. Throws when the write fails, so nobody reports it as saved. */
export function setNotionToken(token: string): void {
  getDbInstance()
    .prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)")
    .run(NOTION_NAMESPACE, NOTION_TOKEN_KEY, JSON.stringify(encryptSecretColumn(token)));
}

/** Throws when the delete fails, so nobody reports it as removed. */
export function clearNotionToken(): void {
  getDbInstance()
    .prepare("DELETE FROM key_value WHERE namespace = ? AND key = ?")
    .run(NOTION_NAMESPACE, NOTION_TOKEN_KEY);
}

export function getNotionConfig(): { token: string | null; connected: boolean } {
  const token = getNotionToken();
  return { token, connected: token !== null && token.length > 0 };
}
