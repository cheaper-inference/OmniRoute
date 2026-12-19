import { NextResponse } from "next/server";
import { z } from "zod";
import {
  STENCIL_REDIRECT_URI,
  isStencilRedirectUri,
} from "@omniroute/open-sse/config/stencilOAuth.ts";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { runCommittedWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch.ts";
import { generateAuthData, exchangeTokens } from "@/lib/oauth/providers";
import { generateCodeChallenge } from "@/lib/oauth/utils/pkce";
import { isStencilAuthorizationCode } from "@/lib/oauth/utils/stencilCallback";
import { persistOAuthConnection, safeEqual } from "@/lib/oauth/connectionPersistence";
import { getProviderConnectionById } from "@/lib/db/providers";
import { triggerAutoModelSync } from "@/lib/providerModels/autoModelSyncTrigger";
import { resolveProxyForProvider } from "@/models";

const provider = "stencil";
const noStore = { "Cache-Control": "no-store" };
const connectionId = z.string().min(1).max(256).optional();
const completion = z.object({
  code: z.string().refine(isStencilAuthorizationCode),
  state: z.string().regex(/^[\w-]{43}$/),
  codeVerifier: z.string().regex(/^[\w-]{43}$/),
  redirectUri: z.string().refine(isStencilRedirectUri),
  connectionId,
});

// As with the other browser flows, a restart invalidates pending logins. Keep only
// the challenge (not the verifier) and bind each tab to its own callback and target.
const attempts = new Map<
  string,
  {
    challenge: string;
    redirectUri: string;
    connectionId?: string;
    expiresAt: number;
  }
>();

function invalid(message: string) {
  return NextResponse.json(buildErrorBody(400, message), { status: 400, headers: noStore });
}

export async function authorizeStencil(query: URLSearchParams) {
  const redirectUri = query.get("redirect_uri") ?? STENCIL_REDIRECT_URI;
  const target = connectionId.safeParse(query.get("connectionId") ?? undefined);
  if (!isStencilRedirectUri(redirectUri) || !target.success)
    return invalid("Invalid OMP Pass sign-in request");
  if (target.data) {
    const row = await getProviderConnectionById(target.data);
    if (row?.provider !== provider || row.authType !== "oauth")
      return invalid("OMP Pass account not found");
  }
  const now = Date.now();
  for (const [state, attempt] of attempts) {
    if (attempt.expiresAt <= now) attempts.delete(state);
  }
  if (attempts.size >= 64) return invalid("Too many pending OMP Pass sign-ins. Try again later.");
  const auth = generateAuthData(provider, redirectUri);
  if (!auth.state || !auth.codeChallenge) return invalid("Cannot start OMP Pass sign-in");
  attempts.set(auth.state, {
    challenge: auth.codeChallenge,
    redirectUri,
    connectionId: target.data,
    expiresAt: now + 10 * 60_000,
  });
  return NextResponse.json(auth, { headers: noStore });
}

export async function exchangeStencil(raw: unknown) {
  const parsed = completion.safeParse(raw);
  if (!parsed.success) return invalid("Invalid OMP Pass callback");
  const { code, state, codeVerifier, redirectUri, connectionId } = parsed.data;
  const attempt = attempts.get(state);
  if (
    !attempt ||
    attempt.expiresAt <= Date.now() ||
    attempt.redirectUri !== redirectUri ||
    attempt.connectionId !== connectionId ||
    !safeEqual(attempt.challenge, generateCodeChallenge(codeVerifier))
  ) {
    return invalid("OMP Pass sign-in expired or does not match this callback");
  }
  // Consume before the first await; concurrent submissions must not exchange twice.
  attempts.delete(state);
  try {
    const proxy = await resolveProxyForProvider(provider);
    // A negative probe must not discard the response after Stencil consumes the code.
    const tokens = await runCommittedWithProxyContext(proxy, () =>
      exchangeTokens(provider, code, redirectUri, codeVerifier, state)
    );
    const connection = await persistOAuthConnection(provider, tokens, connectionId);
    triggerAutoModelSync(connection);
    return NextResponse.json(
      {
        success: true,
        connection: {
          id: connection.id,
          provider,
          email: connection.email,
          displayName: connection.displayName,
        },
      },
      { headers: noStore }
    );
  } catch {
    return invalid("OMP Pass sign-in failed. Restart sign-in with the same Stencil account.");
  }
}
