/**
 * Synthetic credentials of the providers that work without a key (moved out of
 * src/sse/services/auth.ts so the selector stays under its file-size ceiling).
 */

type JsonRecord = Record<string, unknown>;

/**
 * Sentinel connection id used for the synthetic credentials of no-auth /
 * keyless providers. It is NOT a real DB row, so it
 * cannot carry cooldown state — the account-fallback loop must be able to
 * exclude it (#3061), otherwise it gets re-selected forever.
 */
export const SYNTHETIC_NOAUTH_CONNECTION_ID = "noauth";

export function buildSyntheticNoAuthCredentials(providerSpecificData: JsonRecord = {}): {
  authType: "none";
  apiKey: null;
  accessToken: null;
  refreshToken: null;
  expiresAt: null;
  projectId: null;
  defaultModel: null;
  copilotToken: null;
  providerSpecificData: JsonRecord;
  connectionId: typeof SYNTHETIC_NOAUTH_CONNECTION_ID;
  testStatus: "active";
  lastError: null;
  lastErrorType: null;
  lastErrorSource: null;
  errorCode: null;
  rateLimitedUntil: null;
  maxConcurrent: null;
  rateLimitMaxConcurrent: null;
  allRateLimited?: never;
  allExpired?: never;
  retryAfter?: never;
  retryAfterHuman?: never;
} {
  return {
    authType: "none",
    apiKey: null,
    accessToken: null,
    refreshToken: null,
    expiresAt: null,
    projectId: null,
    defaultModel: null,
    copilotToken: null,
    providerSpecificData,
    connectionId: SYNTHETIC_NOAUTH_CONNECTION_ID,
    testStatus: "active",
    lastError: null,
    lastErrorType: null,
    lastErrorSource: null,
    errorCode: null,
    rateLimitedUntil: null,
    maxConcurrent: null,
    rateLimitMaxConcurrent: null,
  };
}
/** Merge one connection's fingerprints/accountProxies into `hydrated`, first-wins. */
export function mergeNoAuthProviderSpecificData(
  hydrated: JsonRecord,
  conn: { providerSpecificData?: unknown }
): void {
  const psd = conn.providerSpecificData;
  if (!psd || typeof psd !== "object") return;
  const record = psd as JsonRecord;
  if (Array.isArray(record.fingerprints) && !Array.isArray(hydrated.fingerprints)) {
    hydrated.fingerprints = record.fingerprints;
  }
  if (Array.isArray(record.accountProxies) && !Array.isArray(hydrated.accountProxies)) {
    hydrated.accountProxies = record.accountProxies;
  }
}
