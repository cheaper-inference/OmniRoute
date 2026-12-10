/**
 * Shared contract for the OAuth callback relay's localStorage fallback.
 *
 * `/callback` writes `{ code, state, error, errorDescription, timestamp }` under this key when
 * postMessage and BroadcastChannel did not deliver. The waiting modal reads it once on mount,
 * and an abandoned entry must not outlive its 30 s freshness window: the code/state are
 * equivalent to a password until exchanged, so `readOAuthCallbackStorage` removes malformed or
 * expired entries instead of leaving them for a later page load.
 */

export const OAUTH_CALLBACK_STORAGE_KEY = "oauth_callback";
export const OAUTH_CALLBACK_MAX_AGE_MS = 30_000;

type StorageLike = Pick<Storage, "getItem" | "removeItem">;

/**
 * Read a relayed callback from storage. Returns `null` (and deletes the entry) when it is
 * missing, malformed, carries no usable timestamp, or is older than the freshness window.
 * A fresh entry is returned unchanged; the caller removes it after handling it.
 */
export function readOAuthCallbackStorage(
  storage: StorageLike,
  now: number = Date.now()
): Record<string, unknown> | null {
  const raw = storage.getItem(OAUTH_CALLBACK_STORAGE_KEY);
  if (!raw) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    storage.removeItem(OAUTH_CALLBACK_STORAGE_KEY);
    return null;
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    storage.removeItem(OAUTH_CALLBACK_STORAGE_KEY);
    return null;
  }

  const data = parsed as Record<string, unknown>;
  const timestamp = typeof data.timestamp === "number" ? data.timestamp : Number.NaN;
  if (!Number.isFinite(timestamp) || now - timestamp >= OAUTH_CALLBACK_MAX_AGE_MS) {
    storage.removeItem(OAUTH_CALLBACK_STORAGE_KEY);
    return null;
  }

  return data;
}
