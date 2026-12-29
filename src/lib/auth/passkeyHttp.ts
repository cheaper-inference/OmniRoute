/**
 * HTTP helpers for the passkey routes. Error bodies go through `buildErrorBody`,
 * which sanitizes the message. The cookie store is a seam so unit tests can
 * inject a jar; `next/headers` `cookies()` does not see a plain Request.
 */
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { shouldUseSecureAuthCookie } from "@/server/auth/mfaRouteSupport";
import type { JWTPayload } from "jose";
import {
  DASHBOARD_SESSION_COOKIE,
  verifyDashboardSessionToken,
} from "@/shared/utils/dashboardSessionToken";
import {
  PASSKEY_CHALLENGE_COOKIE,
  PASSKEY_CHALLENGE_MAX_AGE_SECONDS,
  consumePasskeyChallenge,
  resolvePasskeyRp,
  type PasskeyChallengeKind,
} from "@/lib/auth/passkey";

export const passkeyRouteInternals = {
  getCookieStore: cookies,
};

const NO_STORE = { "Cache-Control": "no-store" } as const;

export function passkeyError(
  status: number,
  message: string,
  extra: Record<string, unknown> = {},
  headers: Record<string, string> = {},
  retryAfterSeconds?: number
): Response {
  const body = buildErrorBody(
    status,
    message,
    undefined,
    retryAfterSeconds ? { retryAfter: new Date(Date.now() + retryAfterSeconds * 1000) } : undefined
  );
  return NextResponse.json({ ...body, ...extra }, { status, headers: { ...NO_STORE, ...headers } });
}

export function passkeyJson(body: unknown, status = 200): Response {
  return NextResponse.json(body, { status, headers: NO_STORE });
}

export async function readJsonBody(request: Request): Promise<unknown | Response> {
  let text: string;
  try {
    text = await request.text();
  } catch {
    return passkeyError(400, "Invalid JSON body");
  }
  if (!text.trim()) return {};
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return passkeyError(400, "Invalid JSON body");
  }
}

export function isPasskeyError(value: unknown): value is Response {
  return value instanceof Response;
}

export function readRequestCookie(request: Request, name: string): string | null {
  for (const part of (request.headers.get("cookie") || "").split(";")) {
    const separator = part.indexOf("=");
    if (separator > 0 && part.slice(0, separator).trim() === name) {
      return part.slice(separator + 1).trim() || null;
    }
  }
  return null;
}

export async function readPasskeyChallengeCookie(request: Request): Promise<string | null> {
  const fromHeader = readRequestCookie(request, PASSKEY_CHALLENGE_COOKIE);
  if (fromHeader) return fromHeader;
  try {
    const store = await passkeyRouteInternals.getCookieStore();
    return store.get(PASSKEY_CHALLENGE_COOKIE)?.value || null;
  } catch {
    return null;
  }
}

export async function writePasskeyChallengeCookie(
  request: Request,
  id: string | null
): Promise<void> {
  const store = await passkeyRouteInternals.getCookieStore();
  store.set(PASSKEY_CHALLENGE_COOKIE, id ?? "", {
    httpOnly: true,
    secure: shouldUseSecureAuthCookie(request),
    sameSite: "strict",
    path: "/api/auth/passkey",
    maxAge: id ? PASSKEY_CHALLENGE_MAX_AGE_SECONDS : 0,
  });
}

/**
 * A real dashboard session, including when `requireLogin` is false.
 * Missing `jti` fails closed: registration challenges are bound to it.
 */
export async function requirePasskeySession(
  request: Request
): Promise<{ payload: JWTPayload; sessionJti: string } | { response: Response }> {
  const token = readRequestCookie(request, DASHBOARD_SESSION_COOKIE);
  const payload = await verifyDashboardSessionToken(token);
  if (!payload || typeof payload.jti !== "string" || payload.jti.length === 0) {
    return { response: passkeyError(401, "Sign in to manage passkeys.") };
  }
  return { payload, sessionJti: payload.jti };
}

export type ConsumedPasskeyChallenge = NonNullable<ReturnType<typeof consumePasskeyChallenge>>;

/**
 * Consume this client's challenge (single use: the cookie is cleared whatever happens) and
 * check that the request still comes from the origin and RP ID the challenge was issued for.
 */
export async function consumePasskeyCeremony(
  request: Request,
  kind: PasskeyChallengeKind,
  sessionJti?: string
): Promise<{ challenge: ConsumedPasskeyChallenge } | { response: Response }> {
  const challengeId = await readPasskeyChallengeCookie(request);
  const challenge = consumePasskeyChallenge(kind, challengeId, sessionJti);
  await writePasskeyChallengeCookie(request, null);
  if (!challenge) {
    return { response: passkeyError(400, "This passkey challenge expired or was already used.") };
  }
  const rp = resolvePasskeyRp(request);
  if (!rp || rp.origin !== challenge.origin || rp.rpID !== challenge.rpID) {
    return { response: passkeyError(400, "The request origin is not allowed for passkeys.") };
  }
  return { challenge };
}
