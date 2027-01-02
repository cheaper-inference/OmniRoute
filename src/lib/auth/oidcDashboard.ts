/**
 * OIDC client pieces shared by the dashboard sign-in callback and session revalidation, so a
 * refreshed ID token passes exactly the checks the first one did.
 */
import { createRemoteJWKSet, jwtVerify, type JWTPayload } from "jose";
import {
  matchesOidcAdmissionClaim,
  oidcAdmissionClaimSchema,
  type OidcAdmissionClaim,
} from "@/shared/utils/oidcAdmissionClaim";

export type OidcDashboardConfig = {
  rawIssuer: string;
  issuerBase: string;
  clientId: string;
  clientSecret: string;
  allowedSubjects: string[];
  admissionClaim: OidcAdmissionClaim | null;
};

export type OidcEndpoints = {
  tokenEndpoint: string;
  jwksUri: string;
  expectedIssuers: string[];
};

// Cache JWKS clients globally to reuse retrieved keys and avoid fetching JWKS on every request.
const jwksClientsCache = new Map<string, ReturnType<typeof createRemoteJWKSet>>();

function getJwksClient(jwksUri: string) {
  let client = jwksClientsCache.get(jwksUri);
  if (!client) {
    client = createRemoteJWKSet(new URL(jwksUri));
    jwksClientsCache.set(jwksUri, client);
  }
  return client;
}

export function clearOidcJwksCache(): void {
  jwksClientsCache.clear();
}

const trimmed = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** The dashboard OIDC configuration, or null when it is off, incomplete or invalid. */
export function readOidcDashboardConfig(
  settings: Record<string, unknown>
): OidcDashboardConfig | null {
  const rawIssuer = trimmed(settings.oidcIssuer);
  const clientId = trimmed(settings.oidcClientId);
  const clientSecret = trimmed(settings.oidcClientSecret);
  if (settings.oidcEnabled !== true || !rawIssuer || !clientId || !clientSecret) return null;

  const allowedSubjects = Array.isArray(settings.oidcAllowedSubjects)
    ? settings.oidcAllowedSubjects.filter(
        (v: unknown): v is string => typeof v === "string" && v.trim() !== ""
      )
    : [];
  let admissionClaim: OidcAdmissionClaim | null = null;
  if (settings.oidcAdmissionClaim != null) {
    const parsed = oidcAdmissionClaimSchema.safeParse(settings.oidcAdmissionClaim);
    if (!parsed.success) return null;
    admissionClaim = parsed.data;
  }
  // Without an admission rule every account at the identity provider would be let in as the
  // dashboard admin, so that counts as not configured.
  if (allowedSubjects.length === 0 && !admissionClaim) return null;

  return {
    rawIssuer,
    issuerBase: rawIssuer.replace(/\/+$/, ""),
    clientId,
    clientSecret,
    allowedSubjects,
    admissionClaim,
  };
}

/** Discover the endpoints, falling back to conventional paths when discovery is unavailable. */
export async function discoverOidcEndpoints(config: OidcDashboardConfig): Promise<OidcEndpoints> {
  const { rawIssuer, issuerBase } = config;
  let tokenEndpoint = `${issuerBase}/token`;
  let jwksUri = `${issuerBase}/jwks`;
  let discoveredIssuer = "";
  try {
    const response = await fetch(`${issuerBase}/.well-known/openid-configuration`, {
      signal: AbortSignal.timeout(5000),
    });
    if (response.ok) {
      const data: unknown = await response.json();
      if (data && typeof data === "object") {
        const rec = data as Record<string, unknown>;
        if (typeof rec.token_endpoint === "string" && rec.token_endpoint.length > 0) {
          tokenEndpoint = rec.token_endpoint;
        }
        if (typeof rec.jwks_uri === "string" && rec.jwks_uri.length > 0) jwksUri = rec.jwks_uri;
        discoveredIssuer = trimmed(rec.issuer);
      }
    }
  } catch {
    // use conventional endpoints
  }

  const discoveredBase = discoveredIssuer.replace(/\/+$/, "");
  const candidates = [rawIssuer, issuerBase, `${issuerBase}/`];
  if (discoveredIssuer) candidates.push(discoveredIssuer, discoveredBase, `${discoveredBase}/`);
  return { tokenEndpoint, jwksUri, expectedIssuers: [...new Set(candidates.filter(Boolean))] };
}

export function postOidcTokenRequest(
  endpoints: OidcEndpoints,
  config: OidcDashboardConfig,
  params: Record<string, string>
): Promise<Response> {
  return fetch(endpoints.tokenEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      ...params,
      client_id: config.clientId,
      client_secret: config.clientSecret,
    }).toString(),
    // The body carries the client secret and the code or refresh token: they go to this endpoint only.
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });
}

/**
 * Verify signature, issuer, audience and expiry. Throws the jose error on failure. jose checks a
 * time claim only when it is present; name it in `requiredClaims` to refuse a token without it.
 */
export async function verifyOidcIdToken(
  idToken: string,
  config: OidcDashboardConfig,
  endpoints: OidcEndpoints,
  requiredClaims: string[] = []
): Promise<JWTPayload> {
  const { payload } = await jwtVerify(idToken, getJwksClient(endpoints.jwksUri), {
    issuer: endpoints.expectedIssuers,
    audience: config.clientId,
    requiredClaims,
  });
  return payload;
}

/**
 * The operator's subject/email allowlist. `verifiedEmail` is the email a verified ID token
 * carried (lower-case), or "" when there is none to compare.
 */
export function oidcSubjectAdmissionError(
  sub: string,
  verifiedEmail: string,
  config: OidcDashboardConfig
): "subject_not_allowed" | null {
  if (config.allowedSubjects.length === 0) return null;
  const listed = config.allowedSubjects.some(
    (v) => v === sub || (verifiedEmail !== "" && v.toLowerCase() === verifiedEmail)
  );
  return listed ? null : "subject_not_allowed";
}

/** Apply the operator's admission rules; returns the sign-in error code, or null when admitted. */
export function oidcAdmissionError(
  payload: JWTPayload,
  config: OidcDashboardConfig
): "subject_not_allowed" | "role_not_allowed" | null {
  const sub = typeof payload.sub === "string" ? payload.sub : "";
  const email =
    payload.email_verified === true && typeof payload.email === "string"
      ? payload.email.toLowerCase()
      : "";
  const subjectError = oidcSubjectAdmissionError(sub, email, config);
  if (subjectError) return subjectError;
  if (config.admissionClaim && !matchesOidcAdmissionClaim(payload, config.admissionClaim)) {
    return "role_not_allowed";
  }
  return null;
}
