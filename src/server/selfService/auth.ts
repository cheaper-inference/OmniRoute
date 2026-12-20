/**
 * Authentication gate of the self-service routes (`/v1/me/quota/{provider}` and `/v1/me/usage`).
 * Checks run in a fixed order: feature flag, header credentials, key validation, key metadata,
 * scope. Callers can replace only the key store the gate reads; the checks themselves are not
 * injectable.
 *
 * An Entra SSO user presents a token, not a key. The authz pipeline verifies it and stamps the
 * request as `sso_user` with the user's object id (src/server/authz/policies/clientApi.ts); the
 * pipeline first deletes any client-supplied copy of those headers, so they can be trusted here.
 * Such a request is mapped onto the user's shadow API key, which is then the only candidate.
 *
 * There is no per-address attempt limit here: behind a reverse proxy callers can share one
 * address (it depends on whether forwarded client addresses are trusted), so a lockout could let
 * any client deny the API to every key holder.
 */
import { buildErrorBody } from "@omniroute/open-sse/utils/error";

import { AUTHZ_HEADER_AUTH_ID, AUTHZ_HEADER_AUTH_KIND } from "@/server/authz/headers";
import { hasSelfUsageScope } from "@/shared/constants/selfServiceScopes";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { createLogger } from "@/shared/utils/logger";

const log = createLogger("self-service:auth");

const SELF_SERVICE_FLAG = "QUOTA_SELF_PANEL";
const INVALID_KEY_MESSAGE = "Valid API key required";

export interface SelfServiceKey {
  id: string;
  name: string;
  scopes: string[];
  allowedQuotas: string[];
  /** As stored on the key: an empty list means no restriction. */
  allowedConnections: string[];
  expiresAt: string | null;
}

// The optional `undefined` members let `if (!auth.ok) return auth.response;` narrow under the
// repository's `strict: false` compiler settings.
export type SelfServiceAuth =
  | { ok: true; key: SelfServiceKey; response?: undefined }
  | { ok: false; response: Response; key?: undefined };

type KeyMetadata = {
  id: string;
  name: string;
  scopes?: string[] | null;
  allowedQuotas?: string[] | null;
  allowedConnections?: string[] | null;
  expiresAt?: string | null;
};

export type SelfServiceKeyStore = Pick<
  typeof import("@/lib/db/apiKeys"),
  "validateApiKey" | "getApiKeyMetadata"
>;

/**
 * The credential of an `sso_user` request: the shadow key secret of the stamped object id, or
 * null when that key is gone or deactivated (the caller then refuses; it never falls back to the
 * bearer, which is the Entra token). `undefined` when the request is not an SSO request.
 * The secret is internal: callers use it to look the key up and never return or log it.
 */
export async function resolveSsoSelfServiceSecret(
  request: Request
): Promise<string | null | undefined> {
  if (request.headers.get(AUTHZ_HEADER_AUTH_KIND) !== "sso_user") return undefined;
  const oid = request.headers.get(AUTHZ_HEADER_AUTH_ID)?.trim();
  if (!oid) return null;
  const { getSsoShadowSecret } = await import("@/lib/db/ssoIdentities");
  const { decryptApiKeySecret } = await import("@/lib/db/apiKeys/secretAtRest");
  const stored = getSsoShadowSecret(oid);
  // With STORAGE_ENCRYPTION_KEY the stored value is `enc:v1:…`; the lookup needs the plaintext.
  return stored === null ? null : String(decryptApiKeySecret(stored));
}

export function selfServiceJson(
  body: unknown,
  status = 200,
  headers: Record<string, string> = {}
): Response {
  return Response.json(body, { status, headers: { ...headers, "Cache-Control": "no-store" } });
}

export function selfServiceError(
  status: number,
  message: string,
  headers: Record<string, string> = {}
): Response {
  return selfServiceJson(buildErrorBody(status, message), status, headers);
}

function refuse(status: number, message: string): SelfServiceAuth {
  return { ok: false, response: selfServiceError(status, message) };
}

const BEARER_SCHEME = "bearer";

/**
 * The token of a Bearer `Authorization` value: the scheme in any case, then whitespace, then the
 * token. Read by slicing, so the cost is linear in the header's length.
 */
function readBearerToken(authorization: string): string | undefined {
  const scheme = authorization.slice(0, BEARER_SCHEME.length);
  const rest = authorization.slice(BEARER_SCHEME.length);
  if (scheme.toLowerCase() !== BEARER_SCHEME || rest.trimStart() === rest) return undefined;
  return rest.trim() || undefined;
}

/** Header credentials in the order they are tried: Bearer token, then `x-api-key`. */
function readCredentialCandidates(request: Request): string[] {
  const bearer = readBearerToken(request.headers.get("Authorization") ?? "");
  const xApiKey = request.headers.get("x-api-key")?.trim();
  return [...new Set([bearer, xApiKey].filter((value): value is string => Boolean(value)))];
}

/**
 * The first candidate the key store accepts, or null when none validates. The key row is read
 * on every call (`bypassCache`): the validation cache would keep answering "valid" for up to a
 * minute after a key's expiry, and this gate has no other expiry check.
 */
async function findValidCandidate(store: SelfServiceKeyStore, candidates: string[]) {
  for (const candidate of candidates) {
    if (await store.validateApiKey(candidate, { bypassCache: true })) return candidate;
  }
  return null;
}

function toSelfServiceKey(metadata: KeyMetadata): SelfServiceKey {
  return {
    id: metadata.id,
    name: metadata.name,
    scopes: Array.isArray(metadata.scopes) ? [...metadata.scopes] : [],
    allowedQuotas: Array.isArray(metadata.allowedQuotas) ? [...metadata.allowedQuotas] : [],
    allowedConnections: Array.isArray(metadata.allowedConnections)
      ? [...metadata.allowedConnections]
      : [],
    expiresAt: metadata.expiresAt ?? null,
  };
}

/** `keyStore` defaults to the API key table in `src/lib/db/apiKeys.ts`. */
export async function authenticateSelfServiceRequest(
  request: Request,
  keyStore?: SelfServiceKeyStore
): Promise<SelfServiceAuth> {
  if (!isFeatureFlagEnabled(SELF_SERVICE_FLAG)) return refuse(404, "Not found");

  let ssoSecret: string | null | undefined;
  try {
    ssoSecret = await resolveSsoSelfServiceSecret(request);
  } catch (error) {
    // The DB error text is logged, never returned.
    log.error(
      { err: error instanceof Error ? error.message : String(error) },
      "Failed to resolve the SSO shadow key"
    );
    return refuse(500, "Failed to authenticate the request");
  }
  if (ssoSecret === null) return refuse(401, INVALID_KEY_MESSAGE);
  const candidates = ssoSecret === undefined ? readCredentialCandidates(request) : [ssoSecret];
  if (candidates.length === 0) return refuse(401, INVALID_KEY_MESSAGE);

  const store: SelfServiceKeyStore = keyStore ?? (await import("@/lib/db/apiKeys"));
  const apiKey = await findValidCandidate(store, candidates);
  if (!apiKey) return refuse(401, INVALID_KEY_MESSAGE);

  // Read from the row too: a scope or connection change made in another process takes effect
  // on the next call, not when the 60 second metadata cache expires.
  const metadata = await store.getApiKeyMetadata(apiKey, { bypassCache: true });
  if (!metadata || metadata.id === "env-key") return refuse(401, INVALID_KEY_MESSAGE);
  if (!hasSelfUsageScope(metadata.scopes)) {
    return refuse(403, "API key lacks the self:usage scope");
  }
  return { ok: true, key: toSelfServiceKey(metadata) };
}
