/**
 * Browser login for the quota of a Qwen (Alibaba) Token Plan connection.
 *
 * Alibaba sends the browser back to a loopback address. This server listens there for the time of a
 * login. A browser on another machine cannot reach it, so the operator can paste that address instead.
 */
import {
  buildConsoleLoginUrl,
  exchangeConsoleCode,
  revokeConsoleLogin,
  type ConsoleLogin,
} from "@omniroute/open-sse/services/modelStudioConsole.ts";
import {
  TOKEN_PLAN_PROVIDER,
  consoleFetcher,
  endTokenPlanLogin,
  hasTokenPlanLogin,
  openTokenPlanLogin,
  tokenPlanLoginFields,
} from "@omniroute/open-sse/services/qwenTokenPlanLogin.ts";
import { invalidateQwenTokenPlanQuotaCache } from "@omniroute/open-sse/services/qwenTokenPlanQuotaFetcher.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { getProviderConnectionById, mergeConnectionProviderSpecificData } from "@/lib/db/providers";
import {
  resolveAlibabaProviderRegion,
  type AlibabaProviderRegion,
} from "@/shared/constants/alibabaProviderRegions";
import { generatePKCE } from "./utils/pkce";
import { startLocalServer } from "./utils/server";

const CALLBACK_PATH = "/oauth/callback";
/** Used when this server cannot listen, so that the address can still be pasted. */
const FALLBACK_PORT = 12345;
const ATTEMPT_TTL_MS = 10 * 60_000;

export type QuotaLoginStatus = "waiting" | "working" | "done" | "failed";

interface Attempt {
  state: string;
  region: AlibabaProviderRegion;
  codeVerifier: string;
  redirectUri: string;
  status: QuotaLoginStatus;
  error?: string;
  /** Stops the listener and the timer. */
  close: () => void;
}

// A route can be compiled more than once, and the listener and the status must meet in one place.
const holder = globalThis as typeof globalThis & { __tokenPlanLogins?: Map<string, Attempt> };
const attempts = (holder.__tokenPlanLogins ??= new Map<string, Attempt>());

export class QuotaLoginError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message);
  }
}

async function planConnection(connectionId: string): Promise<Record<string, unknown>> {
  const connection = await getProviderConnectionById(connectionId);
  if (!connection) throw new QuotaLoginError(404, "Connection not found");
  if (connection.provider !== TOKEN_PLAN_PROVIDER) {
    throw new QuotaLoginError(400, "This login is for Qwen (Alibaba) Token Plan connections");
  }
  return (connection.providerSpecificData as Record<string, unknown> | undefined) ?? {};
}

/** Exchanges the code and saves the login, unless the attempt was ended or replaced meanwhile. */
async function redeem(connectionId: string, attempt: Attempt, code: string): Promise<void> {
  const { region, codeVerifier, redirectUri } = attempt;
  const login: ConsoleLogin = await exchangeConsoleCode(
    region,
    { code, codeVerifier, redirectUri },
    consoleFetcher(connectionId, true)
  );
  let isSaved = false;
  try {
    const opened = await openTokenPlanLogin(connectionId, region, login);
    const previous = await planConnection(connectionId);
    await mergeConnectionProviderSpecificData(connectionId, () => {
      // Checked in the transaction of the write, so that a logout cannot come between them.
      isSaved = attempts.get(connectionId) === attempt;
      return isSaved ? tokenPlanLoginFields(opened) : null;
    });
    if (!isSaved) throw new Error("This login was ended or replaced by another one");
    invalidateQwenTokenPlanQuotaCache(connectionId);
    // The replaced login would stay open at Alibaba. The new one does not wait for its end.
    void endTokenPlanLogin(connectionId, previous).catch(() => {});
  } finally {
    // Nor may a login stay open that nobody keeps.
    if (!isSaved) {
      await revokeConsoleLogin(region, login.refreshToken, consoleFetcher(connectionId)).catch(
        () => {}
      );
    }
  }
}

async function finish(
  connectionId: string,
  attempt: Attempt,
  params: Record<string, string>
): Promise<void> {
  // The state ties an answer to the login that asked for it, and an answer counts once.
  if (params.state !== attempt.state || attempt.status !== "waiting") return;
  attempt.status = "working";
  attempt.close();
  try {
    if (!params.code) throw new Error(params.error_description || params.error || "No login code");
    await redeem(connectionId, attempt, params.code);
    attempt.status = "done";
  } catch (error) {
    attempt.status = "failed";
    attempt.error = sanitizeErrorMessage(error) || "The login failed";
  }
}

export async function startQuotaLogin(connectionId: string): Promise<{ authUrl: string }> {
  const region = resolveAlibabaProviderRegion(
    TOKEN_PLAN_PROVIDER,
    await planConnection(connectionId)
  );
  const { codeVerifier, codeChallenge, state } = generatePKCE();
  const attempt: Attempt = {
    state,
    region,
    codeVerifier,
    redirectUri: "",
    status: "waiting",
    close: () => {},
  };
  const listener = await startLocalServer(
    (params) => void finish(connectionId, attempt, params),
    null,
    CALLBACK_PATH
  ).catch(() => null);
  const timer = setTimeout(() => {
    attempt.close();
    if (attempt.status === "waiting") {
      attempt.status = "failed";
      attempt.error = "The login took too long. Start it again.";
    }
  }, ATTEMPT_TTL_MS);
  timer.unref?.();
  attempt.close = () => {
    clearTimeout(timer);
    listener?.close();
  };
  attempt.redirectUri = `http://127.0.0.1:${listener?.port ?? FALLBACK_PORT}${CALLBACK_PATH}`;
  attempts.get(connectionId)?.close();
  attempts.set(connectionId, attempt);
  const { redirectUri } = attempt;
  return { authUrl: buildConsoleLoginUrl(region, { redirectUri, state, codeChallenge }) };
}

/** How the last login went, and whether the connection has one that works, as far as known. */
export async function readQuotaLogin(connectionId: string): Promise<{
  status: QuotaLoginStatus | "none";
  error?: string;
  loggedIn: boolean;
}> {
  const loggedIn = hasTokenPlanLogin(connectionId, await planConnection(connectionId));
  const attempt = attempts.get(connectionId);
  return { status: attempt?.status ?? "none", error: attempt?.error, loggedIn };
}

/** Takes the address that the browser could not open after the login. */
export async function completeQuotaLogin(connectionId: string, callbackUrl: string) {
  const attempt = attempts.get(connectionId);
  if (attempt?.status !== "waiting") throw new QuotaLoginError(409, "Start the login again");
  const url = URL.canParse(callbackUrl) ? new URL(callbackUrl) : null;
  if (url?.pathname !== CALLBACK_PATH || url.searchParams.get("state") !== attempt.state) {
    throw new QuotaLoginError(400, "This is not the address that this login opened");
  }
  await finish(connectionId, attempt, Object.fromEntries(url.searchParams));
  return readQuotaLogin(connectionId);
}

export async function removeQuotaLogin(connectionId: string): Promise<void> {
  // First, so that a login that is still under way cannot be saved after this.
  attempts.get(connectionId)?.close();
  attempts.delete(connectionId);
  const settings = await planConnection(connectionId);
  await mergeConnectionProviderSpecificData(connectionId, tokenPlanLoginFields(undefined));
  invalidateQwenTokenPlanQuotaCache(connectionId);
  // The connection is logged out either way. Alibaba may not answer.
  await endTokenPlanLogin(connectionId, settings).catch(() => undefined);
}
