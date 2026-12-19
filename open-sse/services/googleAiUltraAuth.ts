/**
 * googleAiUltraAuth.ts — the DPoP half of the Google AI Ultra provider.
 *
 * Google AI Ultra sign-in follows the Hermes desktop client: the OAuth client
 * pair is Nous Research's registered Desktop client (fetched from its Portal
 * desktop-config route), and every token request carries an ES256 DPoP proof
 * bound to a per-account P-256 key. Inference itself is a plain Bearer call to
 * `generativelanguage.googleapis.com`.
 *
 * Google rotates the refresh token on every refresh and hands back a
 * `DPoP-Nonce`; both have to travel with the account or the next refresh is
 * rejected. Nothing here touches the database — callers persist what this
 * returns.
 */
import { createHash, createPrivateKey, generateKeyPairSync, randomBytes, sign } from "node:crypto";
import { resolvePublicCred } from "../utils/publicCreds.ts";

export const GOOGLE_AI_ULTRA_TOKEN_URL = "https://oauth2.googleapis.com/token";
export const GOOGLE_AI_ULTRA_CONFIG_URL =
  "https://portal.nousresearch.com/api/oauth/gemini-auth/desktop-config";
export const GOOGLE_AI_ULTRA_DEFAULT_CLIENT_ID = resolvePublicCred("google_ai_ultra_id");

const CONFIG_CACHE_TTL_MS = 300_000;
const CONFIG_MIN_TTL_MS = 30_000;
const CONFIG_MAX_TTL_MS = 3_600_000;
const DISABLED = new Set(["off", "none", "false", "0", "disabled"]);

export type DpopPrivateJwk = {
  kty: "EC";
  crv: "P-256";
  x: string;
  y: string;
  d: string;
};

/** A fresh P-256 keypair as a private JWK (public members included). */
export function generateDpopJwk(): DpopPrivateJwk {
  return generateKeyPairSync("ec", { namedCurve: "P-256" }).privateKey.export({
    format: "jwk",
  }) as DpopPrivateJwk;
}

function publicJwk(jwk: DpopPrivateJwk) {
  return { kty: jwk.kty, crv: jwk.crv, x: jwk.x, y: jwk.y };
}

function b64url(data: Buffer): string {
  return data.toString("base64url");
}

/**
 * One RFC 9449 proof for a token request. `jti` is random; for an
 * authorization-code exchange Google wants it to be the code hash instead, so
 * the caller can pass it in.
 */
export function buildDpopProof(
  jwk: DpopPrivateJwk,
  options: { nonce?: string | null; jti?: string } = {}
): string {
  const header = { typ: "dpop+jwt", alg: "ES256", jwk: publicJwk(jwk) };
  const claims = {
    jti: options.jti || b64url(randomBytes(24)),
    htm: "POST",
    htu: GOOGLE_AI_ULTRA_TOKEN_URL,
    iat: Math.floor(Date.now() / 1000),
    ...(options.nonce ? { nonce: options.nonce } : {}),
  };
  const input = `${b64url(Buffer.from(JSON.stringify(header)))}.${b64url(
    Buffer.from(JSON.stringify(claims))
  )}`;
  const key = createPrivateKey({ key: jwk, format: "jwk" });
  const signature = sign("sha256", Buffer.from(input), { key, dsaEncoding: "ieee-p1363" });
  return `${input}.${b64url(signature)}`;
}

/** Google's code-exchange `jti`: base64url(SHA256(authorization code)). */
export function codeExchangeJti(code: string): string {
  return b64url(createHash("sha256").update(code, "utf8").digest());
}

type FetchLike = typeof fetch;

type ClientCache = { at: number; ttl: number; clientId: string; clientSecret: string };
let clientCache: ClientCache | null = null;

function configUrl(env: NodeJS.ProcessEnv): string {
  const raw = String(env.GOOGLE_AI_ULTRA_DESKTOP_CONFIG_URL || "").trim();
  if (!raw) return GOOGLE_AI_ULTRA_CONFIG_URL;
  return DISABLED.has(raw.toLowerCase()) ? "" : raw;
}

function parseMaxAge(header: string | null): number {
  const match = /(?:^|,)\s*max-age\s*=\s*(\d+)\b/i.exec(header || "");
  const seconds = match ? Number(match[1]) : 0;
  if (!Number.isFinite(seconds) || seconds <= 0) return CONFIG_CACHE_TTL_MS;
  return Math.min(CONFIG_MAX_TTL_MS, Math.max(CONFIG_MIN_TTL_MS, seconds * 1000));
}

async function fetchPortalClient(
  url: string,
  now: number,
  fetchImpl: FetchLike
): Promise<{ clientId: string; clientSecret: string } | null> {
  try {
    const response = await fetchImpl(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return null;
    const body = (await response.json()) as Record<string, unknown>;
    const clientId = String(body.client_id || "").trim();
    const clientSecret = String(body.client_secret || "").trim();
    if (!clientId || !clientSecret) return null;
    const ttl = parseMaxAge(response.headers.get("cache-control"));
    clientCache = { at: now, ttl, clientId, clientSecret };
    return { clientId, clientSecret };
  } catch {
    return null;
  }
}

/**
 * The Desktop client pair. An explicit env override wins; otherwise the Portal
 * route is read (cached, honouring its max-age). A stale cache survives a
 * failed fetch so a transient Portal outage does not break a sign-in.
 */
export async function resolveGoogleAiUltraClient(
  env: NodeJS.ProcessEnv = process.env,
  fetchImpl: FetchLike = fetch
): Promise<{ clientId: string; clientSecret: string }> {
  const overrideId = String(env.GOOGLE_AI_ULTRA_CLIENT_ID || "").trim();
  if (overrideId) {
    return {
      clientId: overrideId,
      clientSecret: String(env.GOOGLE_AI_ULTRA_CLIENT_SECRET || "").trim(),
    };
  }
  const now = Date.now();
  if (clientCache && clientCache.at + clientCache.ttl > now) {
    return { clientId: clientCache.clientId, clientSecret: clientCache.clientSecret };
  }
  const url = configUrl(env);
  if (url) {
    const fresh = await fetchPortalClient(url, now, fetchImpl);
    if (fresh) return fresh;
    if (clientCache) {
      return { clientId: clientCache.clientId, clientSecret: clientCache.clientSecret };
    }
  }
  return { clientId: GOOGLE_AI_ULTRA_DEFAULT_CLIENT_ID, clientSecret: "" };
}

/** Test seam: drop the cached client pair. */
export function clearGoogleAiUltraClientCache(): void {
  clientCache = null;
}

export type GoogleAiUltraRefreshResult = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  providerSpecificData: Record<string, unknown>;
};

const UNRECOVERABLE_REFRESH_ERRORS = new Set([
  "invalid_grant",
  "unauthorized_client",
  "invalid_client",
]);

function isDpopNonceRetry(
  attempt: number,
  response: Response,
  body: Record<string, unknown>
): boolean {
  if (attempt !== 0 || !response.headers.get("dpop-nonce")) return false;
  if (response.status !== 400 && response.status !== 401) return false;
  return String(body.error || "") === "use_dpop_nonce";
}

async function postRefreshAttempt(
  client: { clientId: string; clientSecret: string },
  refreshToken: string,
  nonce: string,
  jwk: DpopPrivateJwk,
  proxyFetch: FetchLike
): Promise<Response | null> {
  const form = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: refreshToken,
    client_id: client.clientId,
  });
  if (client.clientSecret) form.set("client_secret", client.clientSecret);
  return proxyFetch(GOOGLE_AI_ULTRA_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
      DPoP: buildDpopProof(jwk, { nonce: nonce || undefined }),
    },
    body: form,
    signal: AbortSignal.timeout(30_000),
  }).catch(() => null);
}

function isValidDpopPrivateJwk(value: unknown): value is DpopPrivateJwk {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  return (
    record.kty === "EC" &&
    record.crv === "P-256" &&
    typeof record.x === "string" &&
    typeof record.y === "string" &&
    typeof record.d === "string" &&
    record.d.length > 0
  );
}

/** Parse a stored DPoP private JWK (JSON string at rest, or legacy object). */
export function parseDpopPrivateJwk(raw: unknown): DpopPrivateJwk | null {
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    try {
      const parsed: unknown = JSON.parse(trimmed);
      return isValidDpopPrivateJwk(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }
  return isValidDpopPrivateJwk(raw) ? raw : null;
}

function buildRefreshSuccess(
  response: Response,
  body: Record<string, unknown>,
  settings: Record<string, unknown>,
  refreshToken: string,
  responseNonce: string,
  jwk: DpopPrivateJwk
): GoogleAiUltraRefreshResult | null {
  const accessToken = String(body.access_token || "");
  if (!accessToken) return null;
  const serializedJwk =
    typeof settings.dpopPrivateJwk === "string" ? settings.dpopPrivateJwk : JSON.stringify(jwk);
  return {
    accessToken,
    refreshToken: String(body.refresh_token || refreshToken),
    expiresIn: Number(body.expires_in) || 3599,
    providerSpecificData: {
      ...settings,
      dpopPrivateJwk: serializedJwk,
      ...(response.headers.get("dpop-nonce") ? { dpopNonce: responseNonce } : {}),
    },
  };
}

type AttemptOutcome =
  | { kind: "retry"; nonce: string }
  | {
      kind: "done";
      result:
        GoogleAiUltraRefreshResult | null | { error: "unrecoverable_refresh_error"; code: string };
    };

async function runRefreshAttempt(
  client: { clientId: string; clientSecret: string },
  refreshToken: string,
  nonce: string,
  jwk: DpopPrivateJwk,
  settings: Record<string, unknown>,
  attempt: number,
  proxyFetch: FetchLike
): Promise<AttemptOutcome> {
  const response = await postRefreshAttempt(client, refreshToken, nonce, jwk, proxyFetch);
  if (!response) return { kind: "done", result: null };

  const body = (await response.json().catch(() => ({}))) as Record<string, unknown>;
  const responseNonce = response.headers.get("dpop-nonce") || nonce;
  if (isDpopNonceRetry(attempt, response, body)) {
    return { kind: "retry", nonce: responseNonce };
  }
  if (!response.ok) {
    const code = String(body.error || "");
    const result = UNRECOVERABLE_REFRESH_ERRORS.has(code)
      ? ({ error: "unrecoverable_refresh_error", code } as const)
      : null;
    return { kind: "done", result };
  }
  return {
    kind: "done",
    result: buildRefreshSuccess(response, body, settings, refreshToken, responseNonce, jwk),
  };
}

/**
 * Refresh one account. Returns null for a transient failure and an
 * `unrecoverable_refresh_error` sentinel when Google says the grant is dead.
 */
export async function refreshGoogleAiUltraToken(
  credentials: {
    refreshToken?: string | null;
    providerSpecificData?: Record<string, unknown> | null;
  },
  log?: { warn?: (tag: string, message: string, meta?: unknown) => void },
  proxyFetch: FetchLike = fetch
): Promise<
  GoogleAiUltraRefreshResult | null | { error: "unrecoverable_refresh_error"; code: string }
> {
  const refreshToken = credentials.refreshToken || "";
  const settings = credentials.providerSpecificData || {};
  const jwk = parseDpopPrivateJwk(settings.dpopPrivateJwk);
  if (!refreshToken || !jwk) {
    log?.warn?.("TOKEN_REFRESH", "google-ai-ultra-hermes: missing refresh token or DPoP key");
    return null;
  }
  const client = await resolveGoogleAiUltraClient(process.env, proxyFetch);
  let nonce = typeof settings.dpopNonce === "string" ? settings.dpopNonce : "";

  for (let attempt = 0; attempt < 2; attempt++) {
    const outcome = await runRefreshAttempt(
      client,
      refreshToken,
      nonce,
      jwk,
      settings,
      attempt,
      proxyFetch
    );
    if (outcome.kind === "done") return outcome.result;
    nonce = outcome.nonce;
  }
  return null;
}
