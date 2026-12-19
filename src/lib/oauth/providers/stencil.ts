import { STENCIL_CONFIG } from "../constants/oauth";
import { isStencilRedirectUri } from "@omniroute/open-sse/config/stencilOAuth.ts";
import {
  getStencilIdentity,
  requestStencilGrant,
  type StencilTokens,
  type StencilIdentity,
} from "@omniroute/open-sse/services/stencilOAuth.ts";

export const stencil = {
  config: STENCIL_CONFIG,
  flowType: "authorization_code_pkce" as const,
  callbackHost: STENCIL_CONFIG.callbackHost,
  callbackPath: STENCIL_CONFIG.callbackPath,

  buildAuthUrl(
    config: typeof STENCIL_CONFIG,
    redirectUri: string,
    state: string,
    challenge: string
  ) {
    if (!isStencilRedirectUri(redirectUri)) throw new Error("Invalid OMP Pass callback");
    const query = new URLSearchParams({
      response_type: "code",
      client_id: config.clientId,
      redirect_uri: redirectUri,
      scope: config.scope,
      code_challenge: challenge,
      code_challenge_method: config.codeChallengeMethod,
      state,
    });
    return `${config.authorizeUrl}?${query}`;
  },

  async exchangeToken(
    _config: typeof STENCIL_CONFIG,
    code: string,
    redirectUri: string,
    codeVerifier: string
  ) {
    if (!isStencilRedirectUri(redirectUri)) throw new Error("Invalid OMP Pass callback");
    const tokens = await requestStencilGrant({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
      code_verifier: codeVerifier,
    });
    if (!tokens || "error" in tokens) throw new Error("OMP Pass token response is invalid");
    return tokens;
  },

  postExchange(tokens: StencilTokens) {
    return getStencilIdentity(tokens.accessToken);
  },

  mapTokens(tokens: StencilTokens, identity: StencilIdentity | null) {
    if (!tokens?.accessToken || !tokens.refreshToken || !tokens.expiresIn || !identity) {
      throw new Error("OMP Pass token response is invalid");
    }
    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      expiresIn: tokens.expiresIn,
      ...identity,
    };
  },
};
