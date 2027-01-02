import { isWordPressLoggedInKey } from "@omniroute/open-sse/utils/wordpressSessionKey.ts";

/**
 * Declared providerSpecificData fields that contain credentials and must use the
 * same at-rest encryption as top-level connection tokens (#16836).
 *
 * Do not blanket-encrypt the JSON object: workspace/identity fields are queried
 * by SQLite and must remain readable. Unknown fields remain unchanged.
 *
 * This is the ONE list for every consumer: encryptConnectionFields /
 * decryptConnectionFields (src/lib/db/encryption.ts), the lazy connection views,
 * the first-use sweep of legacy plaintext rows (./migrations.ts), the provider API
 * response sanitizer (src/lib/providers/requestDefaults.ts — strips these fields,
 * masks `extraApiKeys` like `apiKey`) and the compliance audit summary
 * (src/lib/compliance/providerAudit.ts). A field added here is covered on every side;
 * tests/unit/provider-specific-data-secrets-drift.test.ts iterates the list.
 */
export const PROVIDER_SPECIFIC_SECRET_FIELDS = [
  "consoleApiKey",
  "alibabaConsoleCookie",
  "alibabaConsoleSecToken",
  "xiaomiMimoConsoleCookie",
  // Muse Code console session cookie (dev.meta.ai `llama_dev_sess`) for the
  // live 5h/weekly quota fetch — same credential class as the cookies above.
  "museConsoleSession",
  // Console-only quota cookies/tokens live alongside the inference API key;
  // none are SQLite identity fields. Keeping them plaintext on disk exposes
  // the cloud-console account to anyone who can read the database.
  "qwenCloudCookie",
  "qwenCloudSecToken",
  // Console login of the Token Plan (open-sse/services/qwenTokenPlanLogin.ts).
  "qwenConsoleRefreshToken",
  "qwenConsoleAccessToken",
  "qwenConsoleToken",
  "volcConsoleCookie",
  "volcCsrfToken",
  // Ollama Cloud's optional quota-scraping session credentials are the same
  // class of browser cookie as the Qwen/Volcengine console credentials above.
  // Only encrypt credential fields; workspace/identity JSON stays queryable.
  "ollamaUsageCookie",
  "ollamaCloudUsageCookie",
  "ollamaCloudCookie",
  "usageCookie",
  // SenseNova's quota endpoint only accepts a console session, so the rotating
  // refresh token and its short-lived access token ride on the connection. They
  // are account credentials exactly like the console cookies above.
  "sensenovaRefreshToken",
  "sensenovaAccessToken",
  // Some connectors store a second credential or session token inside the
  // metadata object. These fields are already redacted from dashboard/audit
  // responses, but without declaring them here their SQLite values leak in
  // plaintext. Keep non-secret IDs (workspaceId/chatgptUserId) queryable.
  "accessToken",
  "refreshToken",
  "idToken",
  "apiKey",
  "secretAccessKey",
  "awsSecretAccessKey",
  "sessionToken",
  "awsSessionToken",
  "openCodeGoAuthCookie",
  "opencodeGoAuthCookie",
  "authCookie",
  // The key-rotation pool: a LIST of full upstream API keys. Every entry is
  // enveloped (see mapProviderSpecificDataSecrets); the dashboard shows and
  // edits the list, so the API returns it masked exactly like `apiKey`.
  "extraApiKeys",
  // The Zed Hosted billing portal link embeds its Orb portal token, so the whole
  // value is a credential even though it looks like a URL.
  "billingPortalUrl",
  // Short-lived provider sub-tokens that refresh / mint flows write back into
  // the metadata object (open-sse/executors/ghe-copilot.ts,
  // open-sse/services/tokenRefresh/providers/museCode.ts + kiro.ts,
  // open-sse/executors/lmarena.ts).
  "copilotToken",
  "dcaToken",
  "clientSecret",
  "recaptchaV3Token",
  // Serialized ES256 DPoP private JWK string bound to Google AI Ultra (Hermes) OAuth grants.
  "dpopPrivateJwk",
  // Web-session providers keep the browser session under these keys
  // (src/shared/providers/webSessionCredentials.ts → storageKeys). Identity and
  // display fields of those providers (uuid, uid, sid, deviceId, userId, email,
  // projectId, space ids, …) are not credentials and stay queryable.
  "cookie",
  "cookies",
  "storageState",
  "origins",
  "token",
  "token_v2",
  "userToken",
  "access_token",
  "refresh_token",
  "jwt",
  "sso",
  "sso-rw",
  "session",
  "session-token",
  "sessionCookie",
  "sessionKey",
  "sessionid",
  "__Secure-next-auth.session-token",
  "__Secure-authjs.session-token",
  "__Secure-better-auth.session_token",
  "__Secure-1PSID",
  "__Secure-1PSIDTS",
  "__client",
  "__session",
  "__vercel_session",
  "app-config-uuid",
  "hy_token",
  "hf-chat",
  "p-b",
  "kimi-auth",
  "duckai",
  "chatglm_session",
  "manus_session",
  "ecto_1_sess",
  "abra_sess",
  "convex-session-id",
  "convexSessionId",
  "nt_session",
  "si_ses_id",
  "ttwid",
  "arena-auth-prod-v1",
  "arena-auth-prod-v1.0",
  "arena-auth-prod-v1.1",
  "maxaiAccessToken",
  "ucCookies",
  "ucClientCookie",
  "clientCookie",
  "wordpress_logged_in",
] as const;

/**
 * Not credentials at rest, but never echoed to a client or written to an audit record:
 * the transient ChatGPT Web (Codex) handles, the system-managed Codex fingerprint seed
 * (mirrors sub2api stripping `codex_fingerprint_seed`) and the runtime-only Codex
 * identity carriers (in-memory per request, never persisted), connection-level
 * custom header origins, and `rawAuthJson`, the whole Grok Build auth.json that imports
 * before this change kept (no longer written; a migration removes it), and the id, region and
 * end of a console login, which a form must not write back with older values. The server-side
 * partial-update merge keeps them alive without the client round-tripping them.
 */
export const PROVIDER_SPECIFIC_RESPONSE_ONLY_FIELDS = [
  "rawAuthJson",
  "runtimeKey",
  "validationId",
  "codexFingerprintSeed",
  "codexClientIdentity",
  "codexOriginalIdentityHeaders",
  "codexTurnStateEcho",
  "customHeaderOverrideNames",
  "qwenConsoleAccessTokenExpiresAt",
  "qwenConsoleRegion",
  "qwenConsoleLoginId",
] as const;

export type ProviderSpecificSecretField = (typeof PROVIDER_SPECIFIC_SECRET_FIELDS)[number];

/** Declared secret fields plus any dynamically-named secret key present in `data`. */
export function providerSpecificSecretKeysIn(data: Record<string, unknown>): string[] {
  const keys: string[] = [...PROVIDER_SPECIFIC_SECRET_FIELDS];
  for (const key of Object.keys(data)) {
    if (!keys.includes(key) && isWordPressLoggedInKey(key)) keys.push(key);
  }
  return keys;
}

/** The proxies typed by hand for one account each: the password is the only secret inside. */
const ACCOUNT_PROXIES_FIELD = "accountProxies";

/** A typed password that starts like a stored envelope and is not one. It stays as typed. */
const ONLY_STARTS_LIKE_ENVELOPE_RE = /^enc:v1:(?![0-9a-f]+:[0-9a-f]+:[0-9a-f]+$)/;

type SecretTransform = (
  secret: string,
  field: ProviderSpecificSecretField | typeof ACCOUNT_PROXIES_FIELD
) => string | null | undefined;

/**
 * Apply `transform` to one declared value: a string, or each string entry of a list
 * (the `extraApiKeys` pool). Returns the input itself when nothing changed, so callers
 * can skip the copy. A list entry that transforms to null/undefined is DROPPED — an
 * undecryptable token must never be forwarded upstream as if it were a key — while
 * non-string / empty entries and non-string, non-list values pass through untouched.
 */
function mapSecretValue(
  value: unknown,
  field: ProviderSpecificSecretField,
  transform: SecretTransform
): unknown {
  if (typeof value === "string") return value ? transform(value, field) : value;
  if (!Array.isArray(value)) return value;
  let changed = false;
  const next: unknown[] = [];
  for (const entry of value) {
    if (typeof entry !== "string" || !entry) {
      next.push(entry);
      continue;
    }
    const mapped = transform(entry, field);
    if (mapped !== entry) changed = true;
    if (mapped === null || mapped === undefined) continue;
    next.push(mapped);
  }
  return changed ? next : value;
}

/**
 * Apply `transform` to the password of each inline account proxy, as proxy_registry does for its
 * own. An entry whose password cannot be read keeps its proxy, with an empty password: the account
 * must not go out without the proxy.
 */
function mapAccountProxyPasswords(entries: unknown, transform: SecretTransform): unknown {
  if (!Array.isArray(entries)) return entries;
  let changed = false;
  const next = entries.map((entry) => {
    const password: unknown = entry?.proxy?.password;
    if (typeof password !== "string" || !password) return entry;
    if (ONLY_STARTS_LIKE_ENVELOPE_RE.test(password)) return entry;
    const mapped = transform(password, ACCOUNT_PROXIES_FIELD);
    if (mapped === password) return entry;
    changed = true;
    return { ...entry, proxy: { ...entry.proxy, password: mapped ?? "" } };
  });
  return changed ? next : entries;
}

type AccountProxyEntry = {
  fingerprint?: unknown;
  proxy?: { type?: unknown; host?: unknown; port?: unknown; password?: unknown };
} | null;

function accountProxiesOf(data: unknown): AccountProxyEntry[] {
  const entries = (data as Record<string, unknown> | null | undefined)?.[ACCOUNT_PROXIES_FIELD];
  return Array.isArray(entries) ? entries : [];
}

/** The account and the proxy address of an entry. */
function accountProxyKey(entry: AccountProxyEntry): string {
  const proxy = entry?.proxy;
  return JSON.stringify([entry?.fingerprint, proxy?.type, proxy?.host, proxy?.port]);
}

/**
 * The stored password of the account and address in `entries[index]`. An account listed twice with
 * one address: the entries keep their order, counted from the last.
 */
function storedPasswordOf(entries: AccountProxyEntry[], index: number, stored: unknown): unknown {
  const key = accountProxyKey(entries[index]);
  const isSame = (item: AccountProxyEntry) => accountProxyKey(item) === key;
  const later = entries.slice(index + 1).filter(isSame).length;
  return accountProxiesOf(stored)
    .filter(isSame)
    .at(-1 - later)?.proxy?.password;
}

/**
 * A password that cannot be read comes back empty. When a save repeats that empty value for the
 * same account and proxy address, the stored password stays: the right key reads it again later.
 */
export function keepUnreadableAccountProxyPasswords(
  data: unknown,
  stored: unknown,
  isUnreadable: (secret: string) => boolean
): unknown {
  let changed = false;
  const next = accountProxiesOf(data).map((entry, index, entries) => {
    if (entry?.proxy?.password !== "") return entry;
    const password = storedPasswordOf(entries, index, stored);
    if (typeof password !== "string" || ONLY_STARTS_LIKE_ENVELOPE_RE.test(password)) return entry;
    if (!isUnreadable(password)) return entry;
    changed = true;
    return { ...entry, proxy: { ...entry.proxy, password } };
  });
  return changed ? { ...(data as object), [ACCOUNT_PROXIES_FIELD]: next } : data;
}

/** Return a fresh object only if a recognized secret field actually changes. */
export function mapProviderSpecificDataSecrets(data: unknown, transform: SecretTransform): unknown {
  if (!data || typeof data !== "object" || Array.isArray(data)) return data;
  const original = data as Record<string, unknown>;
  let updated: Record<string, unknown> | null = null;
  for (const field of providerSpecificSecretKeysIn(original)) {
    const secret = original[field];
    const value = mapSecretValue(secret, field as ProviderSpecificSecretField, transform);
    if (value !== secret) {
      updated ??= { ...original };
      updated[field] = value;
    }
  }
  const accountProxies = mapAccountProxyPasswords(original[ACCOUNT_PROXIES_FIELD], transform);
  if (accountProxies !== original[ACCOUNT_PROXIES_FIELD]) {
    updated = { ...(updated ?? original), [ACCOUNT_PROXIES_FIELD]: accountProxies };
  }
  return updated ?? data;
}
