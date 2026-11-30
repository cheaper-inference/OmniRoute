import crypto from "node:crypto";
import { CLAUDE_CONFIG, CLAUDE_SETUP_TOKEN_OAUTH } from "../constants/oauth";
import { generatePKCE } from "./pkce";
import { parseClaudeSetupToken } from "./claudeSetupToken";

/**
 * Server-side OAuth of `claude setup-token` (IAF-2818 R2): authorize data for the
 * portal and the code -> long-lived token exchange. No CLI is involved; the server
 * replicates the CLI's two HTTP steps.
 *
 * SECURITY: the code, the PKCE verifier, the state, the response body and the token
 * are never logged and never put in an error message. Errors carry only a `kind`.
 */

export const CLAUDE_SETUP_TOKEN_MODE = "setup_token";

const EXCHANGE_TIMEOUT_MS = 15_000;
const DEFAULT_EXPIRES_IN_SECONDS = 365 * 24 * 60 * 60;
const MIN_EXPIRES_IN_SECONDS = 3600;
const MAX_EXPIRES_IN_SECONDS = 10 * 365 * 24 * 60 * 60;
const MAX_RESPONSE_BYTES = 64 * 1024;
const MAX_CODE_LENGTH = 512;

export function buildClaudeSetupTokenAuthUrl(state: string, codeChallenge: string): string {
  const params = new URLSearchParams({
    code: "true",
    client_id: CLAUDE_CONFIG.clientId,
    response_type: "code",
    redirect_uri: CLAUDE_SETUP_TOKEN_OAUTH.redirectUri,
    scope: CLAUDE_SETUP_TOKEN_OAUTH.scopes.join(" "),
    code_challenge: codeChallenge,
    code_challenge_method: CLAUDE_SETUP_TOKEN_OAUTH.codeChallengeMethod,
    state,
    // No `prompt=login`: the CLI's setup-token flow does not send it.
  });
  return `${CLAUDE_SETUP_TOKEN_OAUTH.authorizeUrl}?${params.toString()}`;
}

/** Same shape as `generateAuthData("claude", ...)` plus `mode`. */
export function generateClaudeSetupTokenAuthData() {
  const { codeVerifier, codeChallenge, state } = generatePKCE();
  return {
    authUrl: buildClaudeSetupTokenAuthUrl(state, codeChallenge),
    state,
    codeVerifier,
    codeChallenge,
    redirectUri: CLAUDE_SETUP_TOKEN_OAUTH.redirectUri,
    flowType: "authorization_code_pkce",
    mode: CLAUDE_SETUP_TOKEN_MODE,
  };
}

/**
 * Token endpoint: `CLAUDE_OAUTH_TOKEN_URL` (operator-only; tests/stubs) when it is a
 * valid http(s) URL, otherwise the default. Env-only on purpose: never from a request
 * (SSRF / code exfiltration). Read on every call.
 */
export function resolveClaudeOAuthTokenUrl(): string {
  const raw = process.env.CLAUDE_OAUTH_TOKEN_URL?.trim();
  if (!raw) return CLAUDE_SETUP_TOKEN_OAUTH.tokenUrl;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return CLAUDE_SETUP_TOKEN_OAUTH.tokenUrl;
    }
    return parsed.toString();
  } catch {
    return CLAUDE_SETUP_TOKEN_OAUTH.tokenUrl;
  }
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
}

/**
 * Pasted value is `code#state` (what the Anthropic page shows) or just `code`.
 * A `#state` that differs from the expected state is `state_mismatch`; an empty state
 * after `#` counts as absent.
 */
export function splitClaudePastedCode(
  pasted: unknown,
  expectedState: string
): { code: string } | { error: "invalid_code" | "state_mismatch" } {
  if (typeof pasted !== "string") return { error: "invalid_code" };
  const value = pasted.trim();
  if (!value || value.length > MAX_CODE_LENGTH) return { error: "invalid_code" };
  const parts = value.split("#");
  if (parts.length > 2) return { error: "invalid_code" };
  const [code, pastedState = ""] = parts;
  if (!code || !/^[\x21-\x7e]+$/.test(code)) return { error: "invalid_code" };
  if (pastedState && !safeEqual(pastedState, expectedState)) return { error: "state_mismatch" };
  return { code };
}

export type ClaudeSetupTokenExchangeErrorKind =
  "invalid_grant" | "upstream_unavailable" | "upstream_invalid_token";

/** Non-secret diagnostics of a failed exchange: HTTP status or the kind of failure. */
export interface ClaudeSetupTokenExchangeFailureDetail {
  /** HTTP status returned by the token endpoint (a number, never the body). */
  status?: number;
  /** `timeout | network | body_too_large | invalid_json | missing_token | not_setup_token`. */
  failure?: string;
}

export class ClaudeSetupTokenExchangeError extends Error {
  readonly kind: ClaudeSetupTokenExchangeErrorKind;
  readonly status?: number;
  readonly failure?: string;
  constructor(
    kind: ClaudeSetupTokenExchangeErrorKind,
    detail: ClaudeSetupTokenExchangeFailureDetail = {}
  ) {
    super(kind);
    this.name = "ClaudeSetupTokenExchangeError";
    this.kind = kind;
    this.status = detail.status;
    this.failure = detail.failure;
  }
}

export interface ExchangeClaudeSetupTokenInput {
  /** Plain authorization code (already split from `#state`). */
  code: string;
  codeVerifier: string;
  state: string;
  /** Test hook; defaults to 15 s. */
  timeoutMs?: number;
}

/**
 * Read a body as UTF-8 text, aborting as soon as it exceeds `maxBytes`
 * (returns null; the rest of the stream is cancelled, never buffered).
 */
export async function readBodyTextCapped(
  body: ReadableStream<Uint8Array> | null,
  maxBytes: number
): Promise<string | null> {
  if (!body) return "";
  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel().catch(() => undefined);
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  // TextDecoder drops a leading UTF-8 BOM (Buffer#toString does not).
  return new TextDecoder("utf-8").decode(Buffer.concat(chunks));
}

function expiresAtFrom(expiresIn: unknown): string {
  const seconds =
    typeof expiresIn === "number" &&
    Number.isFinite(expiresIn) &&
    expiresIn >= MIN_EXPIRES_IN_SECONDS
      ? Math.min(expiresIn, MAX_EXPIRES_IN_SECONDS)
      : DEFAULT_EXPIRES_IN_SECONDS;
  return new Date(Date.now() + seconds * 1000).toISOString();
}

/**
 * Exchange the code for the long-lived token. Returns ONLY `{ accessToken, expiresAt }`:
 * `refresh_token` and every other field of the response are discarded.
 * 4xx -> `invalid_grant` (408/429 excepted: they say nothing about the code);
 * 3xx (redirects are not followed), 5xx, network, timeout, bad JSON -> `upstream_unavailable`;
 * an `access_token` that is not a setup token -> `upstream_invalid_token`.
 */
export async function exchangeClaudeSetupTokenCode(
  input: ExchangeClaudeSetupTokenInput
): Promise<{ accessToken: string; expiresAt: string }> {
  let status: number;
  let text: string | null;
  try {
    const response = await fetch(resolveClaudeOAuthTokenUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        grant_type: "authorization_code",
        code: input.code,
        redirect_uri: CLAUDE_SETUP_TOKEN_OAUTH.redirectUri,
        client_id: CLAUDE_CONFIG.clientId,
        code_verifier: input.codeVerifier,
        state: input.state,
        expires_in: CLAUDE_SETUP_TOKEN_OAUTH.expiresInSeconds,
      }),
      redirect: "manual",
      signal: AbortSignal.timeout(input.timeoutMs ?? EXCHANGE_TIMEOUT_MS),
    });
    status = response.status;
    text = status === 200 ? await readBodyTextCapped(response.body, MAX_RESPONSE_BYTES) : "";
    // Release the connection without reading an error body we never use.
    if (status !== 200) await response.body?.cancel().catch(() => undefined);
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    throw new ClaudeSetupTokenExchangeError("upstream_unavailable", {
      failure: timedOut ? "timeout" : "network",
    });
  }

  if (status >= 400 && status < 500 && status !== 408 && status !== 429) {
    throw new ClaudeSetupTokenExchangeError("invalid_grant", { status });
  }
  if (status !== 200 || text === null) {
    throw new ClaudeSetupTokenExchangeError("upstream_unavailable", {
      status,
      ...(status === 200 ? { failure: "body_too_large" } : {}),
    });
  }

  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new ClaudeSetupTokenExchangeError("upstream_unavailable", {
      status,
      failure: "invalid_json",
    });
  }
  const record =
    data && typeof data === "object" && !Array.isArray(data)
      ? (data as Record<string, unknown>)
      : null;
  const rawToken = record?.access_token;
  if (typeof rawToken !== "string" || !rawToken) {
    throw new ClaudeSetupTokenExchangeError("upstream_unavailable", {
      status,
      failure: "missing_token",
    });
  }
  const accessToken = parseClaudeSetupToken(rawToken);
  if (!accessToken) {
    throw new ClaudeSetupTokenExchangeError("upstream_invalid_token", {
      status,
      failure: "not_setup_token",
    });
  }

  return { accessToken, expiresAt: expiresAtFrom(record?.expires_in) };
}
