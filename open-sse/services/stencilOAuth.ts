import { z } from "zod";
import { OAUTH_ENDPOINTS } from "../config/constants.ts";
import { STENCIL_AUTH } from "../config/stencilOAuth.ts";
import {
  PROXY_FETCH_NO_REPLAY,
  type FetchWithDispatcherOptions,
} from "../utils/proxyFetchTransportSupport.ts";
import { readResponseTextWithinCap } from "../utils/responseBodyCap.ts";
import { extractOAuthErrorCode } from "./tokenRefresh/shared.ts";

const token = z
  .string()
  .min(1)
  .max(32_768)
  .regex(/^[^\s\p{Cc}]+$/u);
const tokenResponse = z.object({
  access_token: token,
  refresh_token: token.optional(),
  token_type: z.string().regex(/^bearer$/i),
  expires_in: z.number().int().positive().max(2_147_483_647),
});
const profile = z.object({
  sub: z
    .string()
    .min(1)
    .max(255)
    .regex(/^[^\s\p{Cc}]+$/u),
  email: z.email().nullish().catch(null),
  email_verified: z.boolean().optional(),
  name: z
    .string()
    .trim()
    .min(1)
    .max(200)
    .regex(/^[^\p{Cc}]+$/u)
    .nullish()
    .catch(undefined),
});

export type StencilTokens = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
};

export type StencilIdentity = {
  name: string;
  email: string | null;
  providerSpecificData: { accountId: string };
};

type Grant =
  | { grant_type: "authorization_code"; code: string; redirect_uri: string; code_verifier: string }
  | { grant_type: "refresh_token"; refresh_token: string };

// Never propagate token endpoint bodies, JSON parser diagnostics or fetch exceptions.
// Only recognized permanent refusals may deactivate an existing connection.
export async function requestStencilGrant(
  grant: Grant
): Promise<StencilTokens | { error: "unrecoverable_refresh_error"; code: string } | null> {
  const signal = AbortSignal.timeout(15_000);
  try {
    const options: FetchWithDispatcherOptions = {
      method: "POST",
      // A lost response can mean the issuer already consumed the code or rotated the token.
      [PROXY_FETCH_NO_REPLAY]: true,
      headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
      body: new URLSearchParams({ client_id: OAUTH_ENDPOINTS.stencil.clientId, ...grant }),
      redirect: "error",
      signal,
    };
    const response = await fetch(OAUTH_ENDPOINTS.stencil.token, options);
    const raw = await readResponseTextWithinCap(response, 64 * 1024, signal);
    if (!response.ok) {
      if (response.status !== 400 && response.status !== 401) return null;
      const code = extractOAuthErrorCode(JSON.parse(raw));
      // A 401 can reject the public client, not the rotating refresh token.
      if (response.status === 401 && code !== "invalid_grant") return null;
      return code ? { error: "unrecoverable_refresh_error" as const, code } : null;
    }
    const parsed = tokenResponse.safeParse(JSON.parse(raw));
    if (!parsed.success) return null;
    const refreshToken =
      parsed.data.refresh_token ??
      (grant.grant_type === "refresh_token" ? grant.refresh_token : undefined);
    if (!refreshToken) return null;
    return {
      accessToken: parsed.data.access_token,
      refreshToken,
      expiresIn: parsed.data.expires_in,
    };
  } catch {
    return null;
  }
}

// The authenticated userinfo endpoint owns identity; never trust decoded ID-token claims.
export async function getStencilIdentity(accessToken: string): Promise<StencilIdentity | null> {
  const signal = AbortSignal.timeout(10_000);
  try {
    const response = await fetch(STENCIL_AUTH.userinfoUrl, {
      headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/json" },
      redirect: "error",
      signal,
    });
    if (!response.ok) {
      await response.body?.cancel();
      return null;
    }
    const info = profile.safeParse(
      JSON.parse(await readResponseTextWithinCap(response, 64 * 1024, signal))
    );
    if (!info.success) return null;
    const { sub, name, email, email_verified } = info.data;
    const address = email_verified === false ? null : (email ?? null);
    return {
      name: name || address || "OMP Pass",
      email: address,
      providerSpecificData: { accountId: sub },
    };
  } catch {
    return null;
  }
}
