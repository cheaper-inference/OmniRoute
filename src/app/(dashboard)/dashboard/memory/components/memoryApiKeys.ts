import { SYNTHETIC_ENV_API_KEY_ID, isSyntheticApiKeyId } from "@/shared/constants/apiKeyIdentities";

/**
 * Memories are injected per API key: retrieval only reads the rows whose `api_key_id` matches
 * the key that sent the request. These helpers keep the Memory page from creating memories that
 * no key owns (#23114).
 */

export interface MemoryApiKeyOption {
  id: string;
  name: string;
}

/** The `{ id, name }` pairs of a `GET /api/keys` response, skipping malformed entries. */
export function parseMemoryApiKeyOptions(data: unknown): MemoryApiKeyOption[] {
  const keys = (data as { keys?: unknown } | null)?.keys;
  if (!Array.isArray(keys)) return [];
  const options: MemoryApiKeyOption[] = [];
  for (const k of keys) {
    const id = (k as { id?: unknown } | null)?.id;
    if (typeof id !== "string" || !id) continue;
    const name = (k as { name?: unknown }).name;
    options.push({ id, name: typeof name === "string" && name.trim() ? name : id });
  }
  return options;
}

/**
 * The key an imported entry is stored under: its own `apiKeyId` when that names an existing key or
 * the environment key, which `GET /api/keys` never lists. Otherwise the key chosen for the import.
 */
export function resolveImportApiKeyId(
  entry: { apiKeyId?: unknown },
  knownKeyIds: ReadonlySet<string>,
  selectedKeyId: string
): string {
  const own = entry.apiKeyId;
  if (typeof own !== "string") return selectedKeyId;
  return knownKeyIds.has(own) || own === SYNTHETIC_ENV_API_KEY_ID ? own : selectedKeyId;
}

/**
 * Whether a memory can be injected: it needs an owning key, and once the key list is loaded,
 * that key must still exist or be the environment key. Before the list loads, a non-empty key is
 * given the benefit of the doubt rather than flagging every row.
 */
export function isMemoryInjectable(
  apiKeyId: string | null | undefined,
  knownKeyIds: ReadonlySet<string> | null
): boolean {
  if (!apiKeyId) return false;
  return knownKeyIds === null || knownKeyIds.has(apiKeyId) || isSyntheticApiKeyId(apiKeyId);
}
