import { HIGGSFIELD_OAUTH_CONFIG } from "../constants/oauth";

const BASE64_BLOCK_SIZE = 4;

/** Display metadata from Higgsfield / Clerk id_token — not used to authorize MCP calls. */
export function decodeHiggsfieldIdTokenIdentity(idToken: unknown): {
  email: string | null;
  name: string | null;
} {
  if (typeof idToken !== "string") return { email: null, name: null };
  const parts = idToken.split(".");
  if (parts.length < 2) return { email: null, name: null };
  try {
    const padded =
      parts[1] +
      "=".repeat((BASE64_BLOCK_SIZE - (parts[1].length % BASE64_BLOCK_SIZE)) % BASE64_BLOCK_SIZE);
    const json = Buffer.from(padded.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString(
      "utf8"
    );
    const payload = JSON.parse(json) as {
      email?: unknown;
      name?: unknown;
      preferred_username?: unknown;
    };
    const email =
      typeof payload.email === "string" && payload.email.trim() ? payload.email.trim() : null;
    const name =
      (typeof payload.name === "string" && payload.name.trim() ? payload.name.trim() : null) ||
      (typeof payload.preferred_username === "string" && payload.preferred_username.trim()
        ? payload.preferred_username.trim()
        : null);
    return { email, name };
  } catch {
    return { email: null, name: null };
  }
}

export const higgsfieldOauth = {
  config: HIGGSFIELD_OAUTH_CONFIG,
  flowType: "authorization_code_pkce",
  fixedPort: HIGGSFIELD_OAUTH_CONFIG.loopbackPort,
  callbackPath: HIGGSFIELD_OAUTH_CONFIG.callbackPath,
  callbackHost: HIGGSFIELD_OAUTH_CONFIG.callbackHost,

  buildAuthUrl: (config, redirectUri, state, codeChallenge) => {
    if (!config.clientId) {
      throw new Error("Higgsfield MCP OAuth client_id missing — DCR must run before authorize");
    }
    const params = new URLSearchParams({
      response_type: "code",
      client_id: config.clientId,
      redirect_uri: redirectUri,
      scope: config.scope,
      code_challenge: codeChallenge,
      code_challenge_method: config.codeChallengeMethod,
      state,
      resource: config.resource,
    });
    return `${config.authorizeUrl}?${params.toString()}`;
  },

  exchangeToken: async (config, code, redirectUri, codeVerifier) => {
    if (!config.clientId) {
      throw new Error(
        "Higgsfield MCP OAuth client_id missing — DCR must run before token exchange"
      );
    }
    const response = await fetch(config.tokenUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        client_id: config.clientId,
        code,
        redirect_uri: redirectUri,
        code_verifier: codeVerifier,
        resource: config.resource,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Higgsfield MCP token exchange failed: ${error}`);
    }

    return response.json();
  },

  mapTokens: (tokens) => {
    const identity = decodeHiggsfieldIdTokenIdentity(tokens.id_token);
    const email = identity.email;
    const name = identity.name || email || "Higgsfield Plan";

    return {
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
      idToken: tokens.id_token,
      expiresIn: tokens.expires_in,
      email,
      name,
      providerSpecificData: {
        scope: tokens.scope || HIGGSFIELD_OAUTH_CONFIG.scope,
        tokenType: tokens.token_type || "Bearer",
        clientId: HIGGSFIELD_OAUTH_CONFIG.clientId,
        resource: HIGGSFIELD_OAUTH_CONFIG.resource,
        mcpUrl: HIGGSFIELD_OAUTH_CONFIG.resource,
      },
    };
  },
};
