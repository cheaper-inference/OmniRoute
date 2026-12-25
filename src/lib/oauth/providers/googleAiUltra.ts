/**
 * Google AI Ultra sign-in — the Hermes desktop client, replayed.
 *
 * Hermes reaches Google AI Ultra through Nous Research's registered Desktop
 * OAuth client, reading only its secret from the Portal, and exchanges the
 * code with PKCE plus an ES256 DPoP proof. This module does the same, so the
 * account is signed in through the same client identity and Google sees the
 * Hermes contract rather than a made-up one.
 *
 * Only the sign-in is shared with Hermes; the token then drives
 * `generativelanguage.googleapis.com` over plain Bearer calls (see
 * `googleAiUltraAuth.ts` and the provider registry entry).
 */
import {
  GOOGLE_AI_ULTRA_NOT_CONFIGURED,
  GOOGLE_AI_ULTRA_TOKEN_URL,
  buildDpopProof,
  codeExchangeJti,
  generateDpopJwk,
  resolveGoogleAiUltraClient,
  type DpopPrivateJwk,
} from "@omniroute/open-sse/services/googleAiUltraAuth.ts";

import { GOOGLE_AI_ULTRA_CONFIG } from "../constants/oauth";

const QUOTA_SCOPE = "https://www.googleapis.com/auth/generative-language.peruserquota";
const ID_TOKEN_ISSUERS = new Set(["https://accounts.google.com", "accounts.google.com"]);

type TokenBody = Record<string, unknown>;

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  const part = token.split(".")[1];
  if (!part) return null;
  try {
    return JSON.parse(Buffer.from(part, "base64url").toString("utf8")) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function assertValidGoogleAiUltraIdToken(
  claims: Record<string, unknown>,
  clientId: string,
  state: string | undefined
): void {
  if (!ID_TOKEN_ISSUERS.has(String(claims.iss || ""))) {
    throw new Error("Google AI Ultra token exchange returned an ID token from another issuer.");
  }
  if (claims.aud && String(claims.aud) !== clientId) {
    throw new Error("Google AI Ultra ID token was issued for another client.");
  }
  const exp = Number(claims.exp);
  if (Number.isFinite(exp) && exp * 1000 < Date.now()) {
    throw new Error("Google AI Ultra ID token is already expired.");
  }
  if (state && claims.nonce && String(claims.nonce) !== state) {
    throw new Error("Google AI Ultra ID token nonce does not match this sign-in.");
  }
}

function assertValidGoogleAiUltraTokenResponse(
  response: Response,
  body: TokenBody,
  clientId: string,
  state: string | undefined
): void {
  if (!response.ok) {
    const code_ = String(body.error || "");
    throw new Error(
      `Google AI Ultra token exchange was rejected (HTTP ${response.status}${code_ ? `, ${code_}` : ""}).`
    );
  }
  if (!String(body.access_token || "") || !String(body.refresh_token || "")) {
    throw new Error("Google AI Ultra token exchange returned no usable token.");
  }
  const claims = body.id_token ? decodeJwtPayload(String(body.id_token)) : null;
  if (claims) {
    assertValidGoogleAiUltraIdToken(claims, clientId, state);
  }
  const grantedScopes = String(body.scope || "").split(" ");
  if (grantedScopes.length && !grantedScopes.includes(QUOTA_SCOPE)) {
    throw new Error(
      "Google AI Ultra sign-in did not grant the per-user quota scope; sign in again with every permission allowed."
    );
  }
}

/**
 * The code exchange. `state` doubles as the OIDC nonce the authorize URL
 * carried — the core does not round-trip a separate one, and state is already
 * a crypto-random value this route keeps until the callback.
 */
async function exchangeGoogleAiUltraToken(
  config: typeof GOOGLE_AI_ULTRA_CONFIG,
  code: string,
  redirectUri: string,
  codeVerifier: string | undefined,
  state: string | undefined
): Promise<TokenBody & { dpop_jwk: DpopPrivateJwk; dpop_nonce: string }> {
  const client = await resolveGoogleAiUltraClient();
  if (!client.clientSecret) throw new Error(GOOGLE_AI_ULTRA_NOT_CONFIGURED);
  const jwk = generateDpopJwk();
  const form = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
    client_id: client.clientId,
  });
  if (codeVerifier) form.set("code_verifier", codeVerifier);
  if (client.clientSecret) form.set("client_secret", client.clientSecret);

  const response = await fetch(config.tokenUrl || GOOGLE_AI_ULTRA_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
      DPoP: buildDpopProof(jwk, { jti: codeExchangeJti(code) }),
    },
    body: form,
    signal: AbortSignal.timeout(30_000),
  });
  const body = (await response.json().catch(() => ({}))) as TokenBody;
  assertValidGoogleAiUltraTokenResponse(response, body, client.clientId, state);

  return {
    ...body,
    dpop_jwk: jwk,
    dpop_nonce: response.headers.get("dpop-nonce") || "",
  };
}

export const googleAiUltra = {
  config: GOOGLE_AI_ULTRA_CONFIG,
  flowType: "authorization_code_pkce" as const,
  buildAuthUrl: (
    config: typeof GOOGLE_AI_ULTRA_CONFIG,
    redirectUri: string,
    state: string,
    codeChallenge?: string
  ): string => {
    const params = new URLSearchParams({
      client_id: config.clientId,
      response_type: "code",
      redirect_uri: redirectUri,
      scope: config.scopes.join(" "),
      state,
      access_type: "offline",
      prompt: "consent",
      // The exchange validates the ID token against this same value.
      nonce: state,
    });
    if (codeChallenge) {
      params.set("code_challenge", codeChallenge);
      params.set("code_challenge_method", "S256");
    }
    return `${config.authorizeUrl}?${params.toString()}`;
  },
  exchangeToken: exchangeGoogleAiUltraToken,
  mapTokens: (
    tokens: TokenBody & { dpop_jwk: DpopPrivateJwk; dpop_nonce: string },
    _extra: unknown
  ) => {
    const claims = tokens.id_token ? decodeJwtPayload(String(tokens.id_token)) : null;
    return {
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
      expiresIn: tokens.expires_in,
      scope: tokens.scope,
      email: claims?.email,
      providerSpecificData: {
        plan: "google-ai-ultra-hermes",
        sub: claims?.sub,
        dpopPrivateJwk: JSON.stringify(tokens.dpop_jwk),
        ...(tokens.dpop_nonce ? { dpopNonce: tokens.dpop_nonce } : {}),
        autoSync: true,
      },
    };
  },
};
