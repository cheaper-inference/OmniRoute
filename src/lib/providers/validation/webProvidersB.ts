// Web-cookie provider key validators (part B): muse-spark-web, adapta-web, claude-web, gemini-web,
// copilot-web, t3-web, jules, devin (cloud-agent), inner-ai. Extracted from validation.ts (god-file
// decomposition) — top-level functions with no dispatcher-state captures; behavior is byte-identical
// to the inline defs.
import { spawn } from "child_process";
import { applyCustomUserAgent } from "./headers";
import {
  isSecurityBlockError,
  toValidationErrorResult,
  validationRead,
  validationWrite,
} from "./transport";
import { SafeOutboundFetchError } from "@/shared/network/safeOutboundFetch";
import { normalizeSessionCookieHeader } from "@/lib/providers/webCookieAuth";
import { parseInnerAiCredential } from "@omniroute/open-sse/utils/innerAiCredential.ts";
import { parseM365PastedCredential } from "@omniroute/open-sse/utils/m365Credentials.ts";
import {
  currentM365AccessToken,
  decodeJwtClaims,
} from "@omniroute/open-sse/executors/copilot-m365-connection.ts";
import { normalizeGeminiValidationCookie } from "@omniroute/open-sse/utils/geminiCookies.ts";
import {
  looksLikeJwt,
  resolveSyntxToken,
  syntxAuthHeaders,
} from "@omniroute/open-sse/services/syntxAuth.ts";
import { SYNTX_MODELS_URL } from "@omniroute/open-sse/services/syntxModels.ts";
import {
  flattenTwinmindModelsCatalog,
  TWINMIND_MODELS_URLS,
} from "@omniroute/open-sse/services/twinmindModels.ts";
import {
  isTwinmindAccessTokenFresh,
  parseTwinmindCredentialInput,
  resolveTwinmindAccessToken,
  resolveTwinmindRefreshToken,
} from "@omniroute/open-sse/services/twinmindAuth.ts";
import { buildJulesApiUrl } from "@/lib/cloudAgent/julesApi.ts";
import {
  META_AI_ASBD_ID,
  META_AI_FRIENDLY_NAME,
  META_AI_REQUEST_ANALYTICS_TAGS,
  META_AI_USER_AGENT,
  buildMetaAiValidationBody,
} from "./metaAi";
import { MUSE_SPARK_MISSING_CHROMIUM_ERROR } from "@omniroute/open-sse/executors/muse-spark-web/fresh-access-token.ts";
import {
  headlessBrowserAvailability,
  type HeadlessBrowserAvailability,
} from "@omniroute/open-sse/services/browserPool.ts";

const LINE_TERMINATORS = ["\n", "\r", "\u2028", "\u2029"];

/** Value of an SSE `data:` line, or undefined when the line carries none. */
function metaAiDataLineValue(line: string): string | undefined {
  const text = line.trimStart();
  if (!text.startsWith("data:")) return undefined;
  const value = text.slice(5).trimStart();
  // A value that contains a line terminator is not read as a frame.
  if (LINE_TERMINATORS.some((terminator) => value.includes(terminator))) return undefined;
  return value.trim() || undefined;
}

/**
 * GraphQL answers errors with HTTP 200. Meta AI returns the session rejection there (the
 * executor already parses this shape in `graphqlPost`), and the response may be plain JSON or
 * `text/event-stream` frames. Messages are collected only to distinguish a rejected request
 * from a healthy one — they are never echoed back to the caller.
 */
function metaAiResponseFrames(responseText: string): string[] {
  const frames = responseText
    .split(/\r?\n/)
    .map(metaAiDataLineValue)
    .filter((frame): frame is string => Boolean(frame));
  return [...new Set([responseText.trim(), ...frames])].filter(Boolean);
}

/** Messages from one JSON frame's GraphQL `errors` array (empty when absent). */
function graphqlErrorMessages(frame: string): string[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(frame);
  } catch {
    return [];
  }
  const errors = (parsed as { errors?: unknown } | null)?.errors;
  if (!Array.isArray(errors)) return [];
  return errors
    .map((entry) => (entry as { message?: unknown } | null)?.message)
    .filter(
      (message): message is string => typeof message === "string" && message.trim().length > 0
    )
    .map((message) => message.trim());
}

function collectMetaAiGraphqlErrors(responseText: string): string[] {
  return [...new Set(metaAiResponseFrames(responseText).flatMap(graphqlErrorMessages))];
}

// The executor refreshes the WebSocket access token through a headless browser from the shared
// pool (#10727). Probe whether that pool can launch one.
let museSparkBrowserProbe: () => Promise<HeadlessBrowserAvailability> = headlessBrowserAvailability;

export function __setMuseSparkBrowserProbeForTesting(
  probe?: () => Promise<HeadlessBrowserAvailability>
): void {
  museSparkBrowserProbe = probe ?? headlessBrowserAvailability;
}

const MUSE_SPARK_POOL_DISABLED_ERROR =
  "Muse Spark Web refreshes its access token through the browser pool, which is turned off. " +
  "Unset OMNIROUTE_BROWSER_POOL (or set it to on) and restart OmniRoute.";

const MUSE_SPARK_SESSION_ERROR =
  "Invalid Meta AI session cookie — re-paste ecto_1_sess from meta.ai and include the ecto1: WS auth token from the clippy WebSocket request";

// A working session is not enough: with no headless browser the executor cannot refresh the
// token and every request reuses the stale static one, so report the host problem here too
// (#22524). The credential health sweep runs this same validator through testSingleConnection().
async function museSparkBrowserResult() {
  const availability = await museSparkBrowserProbe();
  if (availability === "available") return { valid: true, error: null };
  const error =
    availability === "pool_disabled"
      ? MUSE_SPARK_POOL_DISABLED_ERROR
      : MUSE_SPARK_MISSING_CHROMIUM_ERROR;
  return { valid: false, error };
}

export async function validateMuseSparkWebProvider({ apiKey, providerSpecificData = {} }: any) {
  try {
    const cookieHeader = normalizeSessionCookieHeader(apiKey, "ecto_1_sess");
    const response = await validationWrite("https://www.meta.ai/api/graphql", {
      method: "POST",
      headers: applyCustomUserAgent(
        {
          "Content-Type": "application/json",
          Accept: "text/event-stream",
          "Accept-Language": "en-US,en;q=0.9",
          Cookie: cookieHeader,
          Origin: "https://www.meta.ai",
          Referer: "https://www.meta.ai/",
          "Sec-Fetch-Dest": "empty",
          "Sec-Fetch-Mode": "cors",
          "Sec-Fetch-Site": "same-origin",
          "User-Agent": META_AI_USER_AGENT,
          "X-ASBD-ID": META_AI_ASBD_ID,
          "X-FB-Friendly-Name": META_AI_FRIENDLY_NAME,
          "X-FB-Request-Analytics-Tags": META_AI_REQUEST_ANALYTICS_TAGS,
        },
        providerSpecificData
      ),
      body: JSON.stringify(buildMetaAiValidationBody()),
    });

    const responseText = await response.text();
    if (response.status === 401 || response.status === 403) {
      return {
        valid: false,
        error: MUSE_SPARK_SESSION_ERROR,
      };
    }

    if (/authentication required to send messages|login is required|sign in/i.test(responseText)) {
      return {
        valid: false,
        error: MUSE_SPARK_SESSION_ERROR,
      };
    }

    if (
      response.status === 429 ||
      /limit exceeded|rate limit|too many requests/i.test(responseText)
    ) {
      return {
        valid: false,
        error: "Meta AI rate limited (429) — wait before retrying",
      };
    }

    // A rejected session often answers 200 with a GraphQL `errors` payload (expired
    // `ecto_1_sess`, missing conversation, upstream refusal). Treating that as healthy made
    // the connection test pass while every chat then failed before the WebSocket opened
    // (#22524). The executor already fails on this same shape.
    if (response.ok && collectMetaAiGraphqlErrors(responseText).length > 0) {
      return {
        valid: false,
        error: MUSE_SPARK_SESSION_ERROR,
      };
    }

    if (response.ok) return await museSparkBrowserResult();

    if (response.status >= 500) {
      return { valid: false, error: `Meta AI unavailable (${response.status})` };
    }

    return { valid: false, error: `Validation failed: ${response.status}` };
  } catch (error: any) {
    return toValidationErrorResult(error);
  }
}

/**
 * Twinmind auth is a Firebase ID-token JWT (optionally refreshed through a Firebase
 * refreshToken from the pasted stsTokenManager JSON). Probe the models endpoint with
 * `Authorization: Bearer` instead of the generic web-cookie `/models` ping, which sent
 * the token as a Cookie header and reported every credential as SESSION_EXPIRED.
 */
async function interpretTwinmindProbeResponse(response: Response): Promise<{
  result?: { valid: boolean; error: string | null };
  error?: string;
}> {
  if (response.status === 401 || response.status === 403) {
    return {
      result: {
        valid: false,
        error:
          "Twinmind session is invalid or expired — sign in at app.twinmind.com and paste a fresh stsTokenManager JSON.",
      },
    };
  }
  if (response.ok) {
    const payload = await response.json().catch(() => null);
    if (flattenTwinmindModelsCatalog(payload).length > 1) {
      return { result: { valid: true, error: null } };
    }
    return {
      error:
        "Twinmind returned an unexpected response instead of its model catalog — verify the session and try again.",
    };
  }
  if (response.status >= 500) {
    return { error: `Twinmind unavailable (${response.status})` };
  }
  return { error: `Twinmind validation failed (${response.status})` };
}

async function probeTwinmindModels(
  token: string
): Promise<{ valid: boolean; error: string | null }> {
  let lastError = "Twinmind validation failed";
  let lastFailure: unknown = null;
  for (const url of TWINMIND_MODELS_URLS) {
    let response: Response;
    try {
      response = await validationRead(url, {
        method: "GET",
        headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      });
      lastFailure = null;
    } catch (error) {
      if (isSecurityBlockError(error)) throw error;
      lastFailure = error;
      continue;
    }
    const interpreted = await interpretTwinmindProbeResponse(response);
    if (interpreted.result) return interpreted.result;
    if (interpreted.error) lastError = interpreted.error;
  }
  if (lastFailure) throw lastFailure;
  return { valid: false, error: lastError };
}

export async function validateTwinmindProvider({
  apiKey,
  providerSpecificData = {},
  accessToken,
  refreshToken,
  credentials = {},
}: any) {
  const columns = credentials && typeof credentials === "object" ? credentials : {};
  const parsed = parseTwinmindCredentialInput(apiKey);
  if (parsed.malformedJson) {
    return {
      valid: false,
      error:
        'Twinmind stsTokenManager JSON is invalid. Paste the full stsTokenManager object with "accessToken" and "refreshToken" from app.twinmind.com IndexedDB.',
    };
  }

  const resolvedAccess = resolveTwinmindAccessToken({
    apiKey,
    accessToken: accessToken ?? columns.accessToken,
    providerSpecificData,
  });
  const resolvedRefresh = resolveTwinmindRefreshToken({
    apiKey,
    refreshToken: refreshToken ?? columns.refreshToken,
    providerSpecificData,
  });
  if (!resolvedAccess && !resolvedRefresh) {
    return {
      valid: false,
      error:
        "Paste the Firebase stsTokenManager JSON from app.twinmind.com IndexedDB (accessToken + refreshToken) or a current Bearer JWT. A Cookie header is not accepted.",
    };
  }
  if (!resolvedAccess || !isTwinmindAccessTokenFresh(resolvedAccess)) {
    if (!resolvedRefresh) {
      return {
        valid: false,
        error:
          "Twinmind accessToken is expired and no refreshToken was provided — sign in at app.twinmind.com and paste a fresh stsTokenManager JSON.",
      };
    }
    // A live refresh would rotate the Firebase refresh token, but validation has no
    // persistence hook and the credential health sweep calls this routinely. Accept the
    // shape and let the executor refresh and persist on the next request instead.
    return {
      valid: true,
      error: null,
      warning:
        "Twinmind accessToken is expired or missing; OmniRoute refreshes it with the stored refreshToken when the connection is used. Paste a fresh stsTokenManager JSON if the session was signed out.",
    };
  }
  try {
    return await probeTwinmindModels(resolvedAccess);
  } catch (error: any) {
    return toValidationErrorResult(error);
  }
}

export async function validateAdaptaWebProvider({ apiKey, providerSpecificData = {} }: any) {
  try {
    const raw = typeof apiKey === "string" ? apiKey.trim() : "";
    if (!raw)
      return { valid: false, error: "Paste your __client cookie from .clerk.agent.adapta.one" };
    const eqIdx = raw.indexOf("=");
    const clientJwt = eqIdx > 0 && !raw.startsWith("eyJ") ? raw.slice(eqIdx + 1).trim() : raw;

    const response = await validationRead("https://clerk.agent.adapta.one/v1/client", {
      headers: applyCustomUserAgent(
        {
          Cookie: `__client=${clientJwt}`,
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36",
          Origin: "https://agent.adapta.one",
        },
        providerSpecificData
      ),
    });

    if (response.status === 401 || response.status === 403) {
      return {
        valid: false,
        error: "Invalid or expired __client cookie — re-paste from .clerk.agent.adapta.one",
      };
    }

    if (!response.ok) {
      return { valid: false, error: `Adapta Clerk returned HTTP ${response.status}` };
    }

    const body = await response.json().catch(() => null);
    const sessions: Array<{ id: string; status: string }> = body?.response?.sessions ?? [];
    const hasActive = sessions.some((s) => s.status === "active");
    if (!hasActive) {
      return {
        valid: false,
        error: "No active Adapta session — your __client cookie may be expired",
      };
    }

    return { valid: true, error: null };
  } catch (error: any) {
    return toValidationErrorResult(error);
  }
}

export async function validateClaudeWebProvider({ apiKey, providerSpecificData = {} }: any) {
  try {
    const cookieHeader = normalizeSessionCookieHeader(String(apiKey || ""), "sessionKey");
    if (!cookieHeader) {
      return { valid: false, error: "Paste your sessionKey cookie from claude.ai" };
    }

    const { tlsFetchClaude, TlsClientUnavailableError } =
      await import("@omniroute/open-sse/services/claudeTlsClient.ts");

    let response: { status: number; text: string | null };
    try {
      response = await tlsFetchClaude("https://claude.ai/api/organizations", {
        method: "GET",
        headers: applyCustomUserAgent(
          {
            Accept: "application/json",
            "Accept-Language": "en-US,en;q=0.9",
            "Cache-Control": "no-cache",
            Cookie: cookieHeader,
            Origin: "https://claude.ai",
            Pragma: "no-cache",
            Referer: "https://claude.ai/new",
            "Sec-Fetch-Dest": "empty",
            "Sec-Fetch-Mode": "cors",
            "Sec-Fetch-Site": "same-origin",
            "User-Agent":
              "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36",
            "anthropic-client-platform": "web_claude_ai",
          },
          providerSpecificData
        ),
        timeoutMs: 30_000,
      });
    } catch (err: any) {
      if (err instanceof TlsClientUnavailableError) {
        return {
          valid: false,
          error: `${err.message} (claude-web requires this — without it, Cloudflare blocks every request)`,
        };
      }
      throw err;
    }

    if (response.status === 200) {
      return { valid: true, error: null };
    }

    if (response.status === 401 || response.status === 403) {
      return {
        valid: false,
        error:
          "Invalid or expired session cookie — re-paste sessionKey from claude.ai DevTools → Cookies",
      };
    }

    if (response.status === 429) {
      return {
        valid: false,
        error: "Claude Web API rate limited (429) — wait before retrying",
      };
    }

    if (response.status >= 500) {
      return { valid: false, error: `Claude.ai unavailable (${response.status})` };
    }

    return { valid: false, error: `Claude.ai validation failed (${response.status})` };
  } catch (error: any) {
    return toValidationErrorResult(error);
  }
}

// ── Gemini Web cookie validator ──
// Same source WEB-COOKIE-GUIDE.md asks for: a live request, not the browser's cookie storage.
// Keep the word "network" out of it: classifyFailure() would report a network_error.
const GEMINI_COOKIE_SOURCE =
  "full Cookie header from the request headers of a live gemini.google.com request";

export async function validateGeminiWebProvider({ apiKey, providerSpecificData = {} }: any) {
  try {
    const raw = String(apiKey || "").trim();
    if (!raw) {
      return { valid: false, error: "Paste your __Secure-1PSID cookie from gemini.google.com" };
    }

    // Accept full cookie blob, bare value, or browser-export JSON.
    // #15387: reject credentials without a __Secure-1PSID cookie before any network call.
    const cookieHeader = normalizeGeminiValidationCookie(raw);
    if (!cookieHeader) {
      return {
        valid: false,
        error: `No __Secure-1PSID cookie found — paste the ${GEMINI_COOKIE_SOURCE}`,
      };
    }

    const response = await validationRead("https://gemini.google.com/app", {
      headers: applyCustomUserAgent(
        {
          Accept: "text/html,application/xhtml+xml",
          Cookie: cookieHeader,
          Origin: "https://gemini.google.com",
          Referer: "https://gemini.google.com/",
        },
        providerSpecificData
      ),
    });

    if (response.status === 401) {
      return {
        valid: false,
        error: `Invalid or expired __Secure-1PSID cookie (401) — re-paste the ${GEMINI_COOKIE_SOURCE}`,
      };
    }

    // #22589: a 403 does not say why Google refused, so do not call the cookie expired.
    if (response.status === 403) {
      return {
        valid: false,
        error: `Access denied by Google (403) — the cookie may not be the cause. Check that Gemini opens in your browser, then re-paste the ${GEMINI_COOKIE_SOURCE}`,
      };
    }

    // #15387: a 200 is only a signed-in session when the page carries the SNlM0e token;
    // a signed-out landing page also answers 200 for any junk cookie value.
    if (response.status === 200) {
      const body = await response.text().catch(() => "");
      if (/"SNlM0e"\s*:\s*"[^"]+"/.test(body)) return { valid: true, error: null };
      return {
        valid: false,
        error: `Not signed in — the cookie was not accepted by gemini.google.com. Re-paste the ${GEMINI_COOKIE_SOURCE}`,
      };
    }
    if (response.status < 500) {
      return { valid: true, error: null };
    }

    return { valid: false, error: `Gemini validation failed (${response.status})` };
  } catch (error: any) {
    // #7859: gemini.google.com/app answers EVERY session probe (valid or not) with a
    // 302 redirect (typically onward to accounts.google.com). validationRead() uses the
    // no-redirect preset, so safeOutboundFetch throws REDIRECT_BLOCKED before the
    // "200/302 = valid" status check above ever runs. A redirect to a PUBLIC host means
    // the redirect was never followed (no SSRF) and is exactly what a valid Gemini
    // session looks like here, so treat it as success. A redirect to a private/internal
    // host is a genuine SSRF signal and must stay invalid — isSecurityBlockError()
    // already makes that distinction.
    //
    // #9407: EXPIRED gemini sessions redirect to accounts.google.com/ServiceLogin,
    // which is a PUBLIC redirect (not SSRF) but represents a dead session. Inspect
    // the redirect target to distinguish between:
    //   - accounts.google.com/ServiceLogin — expired session → valid:false
    //   - other accounts.google.com paths — ambiguous, warn but treat as valid
    //   - non-Google redirects (e.g. gemini.google.com redirect loop) — valid
    if (
      error instanceof SafeOutboundFetchError &&
      error.code === "REDIRECT_BLOCKED" &&
      !isSecurityBlockError(error)
    ) {
      const location = error.location ?? "";
      if (/accounts\.google\.com\/.*ServiceLogin/i.test(location)) {
        return {
          valid: false,
          error: `Session expired — re-paste the ${GEMINI_COOKIE_SOURCE}`,
        };
      }
      if (/accounts\.google\.com/i.test(location)) {
        return {
          valid: true,
          error: null,
          warning: "Cookie accepted. Full verification requires browser test on first chat.",
        };
      }
      // #15387: only Google-owned redirect targets are acceptable; anything else is not a
      // Gemini session signal.
      if (/^https:\/\/([a-z0-9-]+\.)*google\.com(\/|$)/i.test(location)) {
        return { valid: true, error: null };
      }
      return {
        valid: false,
        error: "Unexpected redirect from gemini.google.com — cookie not verified",
      };
    }
    return toValidationErrorResult(error);
  }
}

// ── Copilot Web token validator ──
export async function validateCopilotWebProvider({ apiKey, providerSpecificData = {} }: any) {
  try {
    const raw = String(apiKey || "").trim();
    if (!raw) {
      return {
        valid: false,
        error:
          "Paste your access_token from an authenticated copilot.microsoft.com request (DevTools → Network → Authorization)",
      };
    }

    // Extract token — may be bare JWT, cookie string with access_token=, or Bearer prefix
    const { extractAccessToken } = await import("@omniroute/open-sse/executors/copilot-web.ts");
    const token = extractAccessToken(raw);
    if (!token) {
      return { valid: false, error: "Could not extract access_token from input" };
    }

    // Probe Copilot's conversation API to verify token
    const response = await validationWrite(
      "https://copilot.microsoft.com/c/api/conversations?language=en",
      {
        method: "GET",
        headers: applyCustomUserAgent(
          {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
            Origin: "https://copilot.microsoft.com",
            Referer: "https://copilot.microsoft.com/",
          },
          providerSpecificData
        ),
      }
    );

    if (response.status === 401 || response.status === 403) {
      return {
        valid: false,
        error:
          "Invalid or expired access_token — capture a fresh Authorization bearer token from copilot.microsoft.com DevTools → Network",
      };
    }

    if (response.status >= 500) {
      return { valid: false, error: `Copilot unavailable (${response.status})` };
    }

    // 200, 400, 404 etc. all indicate the token was accepted
    return { valid: true, error: null };
  } catch (error: any) {
    return toValidationErrorResult(error);
  }
}

export function extractM365CredentialParts(
  raw: string,
  providerSpecificData: Record<string, unknown>
) {
  const parts = parseM365PastedCredential(raw);

  return {
    accessToken:
      parts.accessToken ||
      (typeof providerSpecificData.access_token === "string"
        ? providerSpecificData.access_token
        : "") ||
      (typeof providerSpecificData.accessToken === "string"
        ? providerSpecificData.accessToken
        : ""),
    chathubPath:
      parts.chathubPath ||
      (typeof providerSpecificData.chathubPath === "string"
        ? providerSpecificData.chathubPath
        : "") ||
      (typeof providerSpecificData.userTenant === "string" ? providerSpecificData.userTenant : ""),
  };
}

// ── Microsoft 365 Copilot Web token validator ──
/**
 * When the sign-in the executor would use has provably expired and nothing can refresh it,
 * the ISO time it expired; otherwise null. Uses the executor's own token precedence (the
 * connection's token column, then the pasted credential), so a refreshed connection is
 * judged by its current token, never by the stale paste.
 */
function m365SignInExpiredAt(
  apiKey: string,
  providerSpecificData: Record<string, unknown>,
  credentials: { accessToken?: unknown; refreshToken?: unknown }
): string | null {
  const refreshable =
    (typeof credentials.refreshToken === "string" && credentials.refreshToken) ||
    (typeof providerSpecificData.refreshToken === "string" && providerSpecificData.refreshToken);
  if (refreshable) return null;
  const token = currentM365AccessToken({
    apiKey,
    accessToken: typeof credentials.accessToken === "string" ? credentials.accessToken : undefined,
    providerSpecificData,
  });
  const exp = decodeJwtClaims(token)?.exp;
  return typeof exp === "number" && Number.isFinite(exp) && exp * 1000 <= Date.now()
    ? new Date(exp * 1000).toISOString()
    : null;
}

export async function validateCopilotM365WebProvider({
  apiKey,
  providerSpecificData = {},
  credentials = {},
}: any) {
  const { accessToken, chathubPath } = extractM365CredentialParts(
    String(apiKey || ""),
    providerSpecificData
  );

  if (!accessToken) {
    return {
      valid: false,
      error: "Could not extract access_token from the Microsoft 365 Copilot credential",
    };
  }

  if (!chathubPath || !chathubPath.includes("@")) {
    return {
      valid: false,
      error: "Could not extract the account-specific Chathub path from the credential",
    };
  }

  const expiredAt = m365SignInExpiredAt(String(apiKey || ""), providerSpecificData, credentials);
  if (expiredAt) {
    return {
      valid: false,
      error: `The Microsoft 365 Copilot sign-in expired at ${expiredAt}. Sign in again with Microsoft.`,
    };
  }

  // The live provider uses a SignalR WebSocket. The generic web-cookie /models
  // probe builds an invalid wss://.../models URL, so validation here confirms
  // the captured credential shape and lets the executor perform the live check.
  return {
    valid: true,
    error: null,
    warning: "Credential format accepted. The session is verified when the provider sends a chat.",
  };
}

// ── t3.chat Web cookie validator ──
export async function validateT3WebProvider({ apiKey, providerSpecificData = {} }: any) {
  try {
    const raw = String(apiKey || "").trim();
    if (!raw) {
      return {
        valid: false,
        error: "Paste your Cookie header and convex-session-id from t3.chat",
      };
    }

    // The cookie field may contain "cookies=<Cookie header>\nconvexSessionId=<id>"
    // or just the Cookie header value. Try to parse.
    let cookieHeader = raw;
    let convexSessionId = "";

    if (raw.includes("convexSessionId") || raw.includes("convex-session-id")) {
      // Structured format: "cookies=...; convexSessionId=..."
      const parts = raw.split(/[,;\n]/).map((s: string) => s.trim());
      const cookieParts: string[] = [];
      for (const part of parts) {
        if (part.startsWith("convexSessionId=") || part.startsWith("convex-session-id=")) {
          convexSessionId = part.split("=").slice(1).join("=");
        } else if (part.startsWith("cookies=")) {
          cookieParts.push(part.slice("cookies=".length));
        } else if (part.includes("=")) {
          cookieParts.push(part);
        }
      }
      if (cookieParts.length) cookieHeader = cookieParts.join("; ");
    }

    // Build final cookie with convex-session-id if found
    const finalCookie = convexSessionId
      ? `${cookieHeader}; convex-session-id=${convexSessionId}`
      : cookieHeader;

    const response = await validationRead("https://t3.chat", {
      headers: applyCustomUserAgent(
        {
          Accept: "text/html",
          Cookie: finalCookie,
        },
        providerSpecificData
      ),
    });

    // t3.chat returns 200/302/404 for valid sessions, 5xx for down
    if (response.status >= 500) {
      return { valid: false, error: `t3.chat unavailable (${response.status})` };
    }

    return { valid: true, error: null };
  } catch (error: any) {
    return toValidationErrorResult(error);
  }
}

/** Jules API — GET /v1alpha/sources with X-Goog-Api-Key (see developers.google.com/jules/api). */
export async function validateJulesProvider({ apiKey }: { apiKey: string }) {
  try {
    const response = await validationWrite(buildJulesApiUrl("/sources"), {
      method: "GET",
      headers: {
        "X-Goog-Api-Key": apiKey,
      },
    });

    if (response.status === 401 || response.status === 403) {
      return { valid: false, error: "Invalid API key" };
    }

    if (response.ok) {
      return { valid: true, error: null };
    }

    const errorText = await response.text().catch(() => "");
    return {
      valid: false,
      error: errorText.trim() || `Jules API returned ${response.status}`,
    };
  } catch (error: unknown) {
    return toValidationErrorResult(error);
  }
}

/**
 * #devin-cli-key: fallback validator for CLI-format Devin keys.
 *
 * The devin provider's actual routing path (open-sse/executors/devin-cli.ts)
 * shells out to the Devin CLI binary and passes the connection's apiKey as
 * WINDSURF_API_KEY — never touching api.devin.ai. CLI keys (apk_user_…) are
 * rejected by the HTTP API, so a 401 from the HTTP probe is NOT evidence the
 * connection is broken. This runs the same probe the executor uses:
 * `devin acp --agent-type summarizer` with the key in the environment
 * (`devin models list` does NOT honor WINDSURF_API_KEY). Exit 0 = key works.
 */
async function validateDevinCliKeyFallback(
  apiKey: unknown
): Promise<{ valid: boolean; error: string | null }> {
  const bin = process.env.CLI_DEVIN_BIN?.trim() || "devin";
  return new Promise((resolve) => {
    try {
      const child = spawn(bin, ["acp", "--agent-type", "summarizer"], {
        env: { ...process.env, WINDSURF_API_KEY: String(apiKey || "") },
        stdio: ["ignore", "pipe", "pipe"],
        timeout: 30_000,
      });
      child.on("error", () =>
        resolve({ valid: false, error: "Devin CLI not available for fallback validation" })
      );
      child.on("close", (code) => {
        if (code === 0) resolve({ valid: true, error: null });
        else resolve({ valid: false, error: `Devin CLI key check failed (exit ${code})` });
      });
    } catch {
      resolve({ valid: false, error: "Devin CLI fallback spawn failed" });
    }
  });
}

/**
 * Devin cloud-agent (Cognition) — GET /v1/sessions with Bearer auth
 * (see docs.devin.ai/api-reference/sessions/list-sessions). Distinct from the
 * "devin-cli" LLM provider (ACP), which is already wired via providerRegistry.
 */
export async function validateDevinCloudAgentProvider({
  apiKey,
  allowLocalSpawn = true,
}: {
  apiKey: string;
  /**
   * S-01 (#15159): whether this caller may cause the local Devin CLI fallback to
   * spawn. Defaults to permissive because the direct callers (credential-health
   * scheduler, VNC harvest — the latter is already loopback-gated) are internal.
   * Remote-reachable routes MUST pass `false` for non-loopback callers: the
   * fallback is `spawn(bin, ["acp","--agent-type","summarizer"])`, and Hard Rules
   * #15/#17 require loopback enforcement before any auth check so a leaked JWT via
   * tunnel cannot trigger process spawning.
   */
  allowLocalSpawn?: boolean;
}): Promise<{ valid: boolean; error: string | null; warning?: string }> {
  try {
    const response = await validationWrite("https://api.devin.ai/v1/sessions?limit=1", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
    });

    if (response.status === 401 || response.status === 403) {
      // #devin-cli-key: CLI-format keys (apk_user_…) are rejected by the HTTP API
      // but are exactly what the devin-cli executor authenticates with (via
      // WINDSURF_API_KEY). Fall back to probing the CLI itself — the real
      // routing path — before declaring the key invalid.
      //
      // S-01 (#15159): that fallback spawns a child process, so it is skipped
      // entirely for callers that are not loopback. The HTTP verdict below is
      // unchanged — a rejected key is still invalid, just not re-probed on the
      // host on behalf of a remote caller.
      if (!allowLocalSpawn) {
        return { valid: false, error: "Invalid API key" };
      }
      const cliCheck = await validateDevinCliKeyFallback(apiKey);
      if (cliCheck.valid) {
        return {
          valid: true,
          error: null,
          warning: "HTTP API rejected this key; validated via Devin CLI instead",
        };
      }
      return { valid: false, error: "Invalid API key" };
    }

    if (response.ok) {
      return { valid: true, error: null };
    }

    const errorText = await response.text().catch(() => "");
    return {
      valid: false,
      error: errorText.trim() || `Devin API returned ${response.status}`,
    };
  } catch (error: unknown) {
    return toValidationErrorResult(error);
  }
}

// ── Notion AI Web (Unofficial/Experimental) cookie validator ──
// #6758: no public Notion inference API exists; validate by probing a stable,
// low-privilege authenticated Notion endpoint (getSpaces) with the session
// cookie rather than the experimental runInferenceTranscript endpoint itself
// (a live inference call is expensive and unnecessary just to confirm the
// session is valid).
export async function validateNotionWebProvider({ apiKey, providerSpecificData = {} }: any) {
  try {
    const raw = String(apiKey || "").trim();
    if (!raw) {
      return { valid: false, error: "Paste your token_v2 cookie value from notion.so" };
    }

    const cookieHeader = raw.includes("=") ? raw : `token_v2=${raw}`;

    const response = await validationWrite("https://www.notion.so/api/v3/getSpaces", {
      method: "POST",
      headers: applyCustomUserAgent(
        {
          "Content-Type": "application/json",
          Accept: "application/json",
          Cookie: cookieHeader,
          Origin: "https://www.notion.so",
          Referer: "https://www.notion.so/",
        },
        providerSpecificData
      ),
      body: "{}",
    });

    if (response.status === 401 || response.status === 403) {
      return {
        valid: false,
        error: "Invalid or expired token_v2 cookie — re-paste from notion.so DevTools → Cookies",
      };
    }

    if (response.status >= 500) {
      return { valid: false, error: `Notion unavailable (${response.status})` };
    }

    if (response.ok) {
      return { valid: true, error: null };
    }

    return { valid: false, error: `Notion validation failed (${response.status})` };
  } catch (error: any) {
    return toValidationErrorResult(error);
  }
}

export async function validateInnerAiProvider({ apiKey }: any) {
  try {
    const raw = typeof apiKey === "string" ? apiKey.trim() : "";
    if (!raw) {
      return {
        valid: false,
        error:
          "Paste your Inner.ai session token (JWT from DevTools Authorization/USER-TOKEN header or Cookies) and optional email: eyJ... user@example.com",
      };
    }

    const { token: parsedToken } = parseInnerAiCredential(raw);
    const token = parsedToken.trim();

    // Validate JWT structure (3 parts separated by dots)
    const parts = token.split(".");
    if (parts.length < 3) {
      return {
        valid: false,
        error: "Invalid token format — paste your Inner.ai session token (JWT starting with eyJ…)",
      };
    }

    // Decode payload and check expiry
    const b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    let payload: Record<string, unknown> = {};
    try {
      const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
      payload = JSON.parse(Buffer.from(padded, "base64").toString("utf8"));
    } catch {
      return { valid: false, error: "Could not parse Inner.ai token — re-paste from DevTools" };
    }

    if (typeof payload.exp === "number" && payload.exp * 1000 < Date.now()) {
      return {
        valid: false,
        error:
          "Inner.ai token has expired — re-login at app.innerai.com and re-paste your session token",
      };
    }

    // Verify the token carries at least one known Inner.ai identity field
    const hasIdentity =
      payload.device_id ??
      payload.deviceId ??
      payload["device-id"] ??
      payload.did ??
      payload.user_id ??
      payload.userId ??
      payload.sub ??
      payload.email;
    if (!hasIdentity) {
      return {
        valid: false,
        error:
          "Token does not look like an Inner.ai session token — re-paste from DevTools (Authorization/USER-TOKEN header or Cookies)",
      };
    }

    return { valid: true, error: null };
  } catch (error: any) {
    return toValidationErrorResult(error);
  }
}

export async function validateSyntxProvider({
  apiKey,
  providerSpecificData = {},
  accessToken,
}: any) {
  try {
    const token = resolveSyntxToken({ apiKey, accessToken, providerSpecificData });
    if (!looksLikeJwt(token)) {
      return {
        valid: false,
        error: "Paste your SYNTX.ai Bearer JWT from syntx.ai DevTools -> Network -> api.syntx.ai",
      };
    }

    const response = await validationRead(SYNTX_MODELS_URL, {
      method: "GET",
      headers: applyCustomUserAgent(syntxAuthHeaders(token), providerSpecificData),
    });

    if (response.status === 401 || response.status === 403) {
      return {
        valid: false,
        error: "Invalid or expired SYNTX JWT — re-paste Authorization Bearer from syntx.ai",
      };
    }
    if (response.status >= 500) {
      return { valid: false, error: `SYNTX unavailable (${response.status})` };
    }
    if (response.ok) return { valid: true, error: null };
    return { valid: false, error: `SYNTX validation failed (${response.status})` };
  } catch (error: any) {
    return toValidationErrorResult(error);
  }
}
