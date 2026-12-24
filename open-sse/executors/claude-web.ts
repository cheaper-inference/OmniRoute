/**
 * Claude Web executor orchestration.
 *
 * Request state, browser identity, direct TLS, and SSE parsing are owned by
 * focused leaf modules. This host validates credentials and organization
 * provenance, prepares one turn, selects a transport, and commits state only
 * after the strict stream parser observes message_stop.
 */
import { z } from "zod";
import { normalizeSessionCookieHeader } from "@/lib/providers/webCookieAuth";

import { claudeWebFingerprint } from "../config/claudeWebFingerprint.ts";
import { FETCH_TIMEOUT_MS } from "../config/constants.ts";
import { tlsFetchClaude } from "../services/claudeTlsClient.ts";
import { buildErrorBody, sanitizeErrorMessage } from "../utils/error.ts";
import { currentAppliedProxySink } from "../utils/proxyFetch.ts";
import {
  BaseExecutor,
  mergeAbortSignals,
  type ExecuteInput,
  type ExecutorLog,
  type ProviderCredentials,
} from "./base.ts";
import {
  applyClaudeWebBrowserTemplate,
  sendClaudeWebBrowser,
  type ClaudeWebTransportRequest,
  type ClaudeWebTransportResult,
} from "./claude-web/browserTransport.ts";
import {
  createClaudeWebClientBuildResolver,
  UNKNOWN_CLAUDE_WEB_CLIENT_BUILD,
  type ClaudeWebClientBuild,
  type ResolveClaudeWebClientBuild,
} from "./claude-web/clientBuild.ts";
import {
  DEFAULT_CLAUDE_MODEL,
  findClaudeWebListedModel,
  type ClaudeWebRequestPayload,
} from "./claude-web/payload.ts";
import {
  commitClaudeWebTurn,
  invalidateClaudeWebTurn,
  prepareClaudeWebTurn,
  type PreparedClaudeWebTurn,
} from "./claude-web/session.ts";
import { createClaudeWebResponse } from "./claude-web/stream.ts";
import { isClaudeWebChallenge, sendClaudeWebDirect } from "./claude-web/transport.ts";

const CLAUDE_WEB_API_BASE = "https://claude.ai/api";
const CLAUDE_WEB_ORGS_URL = `${CLAUDE_WEB_API_BASE}/organizations`;
const CLAUDE_SESSION_COOKIE_NAME = "sessionKey";
const MAX_ERROR_BODY_BYTES = 64 * 1024;
const MAX_LOGGED_ERROR_BODY_CHARS = 500;
// The capability list the claude.ai web client sends with a completion request.
const CLAUDE_WEB_CLIENT_CAPABILITIES =
  "mfa_sms_v1, mfa_email_v1, plugin_reach_v2, saved_notice_line_v1, greeting_timed_line_v1, tawny_sandpiper_v1";
const MAX_FORWARDED_RETRY_AFTER_SECONDS = 24 * 60 * 60;
const HTTP_DATE_PATTERN =
  /^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} GMT$/;

type SendClaudeWebTransport = (
  request: ClaudeWebTransportRequest
) => Promise<ClaudeWebTransportResult>;

type OrganizationResolution = {
  organizationId: string | null;
  failure: "authentication" | "challenge" | "unavailable" | null;
};

export interface ClaudeWebExecutorDeps {
  sendDirect?: SendClaudeWebTransport;
  sendBrowser?: SendClaudeWebTransport;
  /** Defaults to the web client's "unknown" fallback; the registered executor reads the page. */
  resolveClientBuild?: ResolveClaudeWebClientBuild;
}

/** Reads the build stamp from the claude.ai page; shared by every registered executor. */
const resolveClaudeWebClientBuildFromPage = createClaudeWebClientBuildResolver(tlsFetchClaude);

function readCredentialString(credentials: unknown, key: string): string | undefined {
  if (!credentials || typeof credentials !== "object") return undefined;
  const record = credentials as Record<string, unknown>;
  const direct = record[key];
  if (typeof direct === "string" && direct.trim()) return direct.trim();
  const providerData = record.providerSpecificData;
  if (providerData && typeof providerData === "object" && !Array.isArray(providerData)) {
    const nested = (providerData as Record<string, unknown>)[key];
    if (typeof nested === "string" && nested.trim()) return nested.trim();
  }
  return undefined;
}

function readClaudeWebCookie(credentials: unknown): string {
  const direct = readCredentialString(credentials, "cookie");
  if (direct) return direct;
  return readCredentialString(credentials, "apiKey") ?? "";
}

function readClaudeWebDeviceId(credentials: unknown): string | undefined {
  return readCredentialString(credentials, "deviceId");
}

function readClaudeWebOrganizationId(credentials: unknown): string | undefined {
  return readCredentialString(credentials, "orgId");
}

function normalizeClaudeSessionCookie(rawValue: string): string {
  return normalizeSessionCookieHeader(rawValue, CLAUDE_SESSION_COOKIE_NAME);
}

function getBrowserHeaders(
  deviceId?: string,
  referer = "https://claude.ai/new",
  locale = "en-US"
): Record<string, string> {
  const fingerprint = claudeWebFingerprint();
  const headers: Record<string, string> = {
    Accept: "text/event-stream",
    "Accept-Encoding": "gzip, deflate, br, zstd",
    "Accept-Language": `${locale},en;q=0.9`,
    "Content-Type": "application/json",
    Origin: "https://claude.ai",
    Priority: "u=1, i",
    Referer: referer,
    "Sec-Ch-Ua": fingerprint.secChUa,
    "Sec-Ch-Ua-Mobile": "?0",
    "Sec-Ch-Ua-Platform": fingerprint.secChUaPlatform,
    "Sec-Fetch-Dest": "empty",
    "Sec-Fetch-Mode": "cors",
    "Sec-Fetch-Site": "same-origin",
    "User-Agent": fingerprint.userAgent,
    "anthropic-client-platform": "web_claude_ai",
  };
  if (deviceId) headers["anthropic-device-id"] = deviceId;
  return headers;
}

/** Headers of a top-level page load, used to read the build stamp from the page. */
function getDocumentHeaders(locale: string): Record<string, string> {
  const fingerprint = claudeWebFingerprint();
  return {
    Accept:
      "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
    "Accept-Encoding": "gzip, deflate, br, zstd",
    "Accept-Language": `${locale},en;q=0.9`,
    "Sec-Ch-Ua": fingerprint.secChUa,
    "Sec-Ch-Ua-Mobile": "?0",
    "Sec-Ch-Ua-Platform": fingerprint.secChUaPlatform,
    "Sec-Fetch-Dest": "document",
    "Sec-Fetch-Mode": "navigate",
    "Sec-Fetch-Site": "none",
    "Sec-Fetch-User": "?1",
    "Upgrade-Insecure-Requests": "1",
    "User-Agent": fingerprint.userAgent,
  };
}

function getClientHeaders(clientBuild: ClaudeWebClientBuild): Record<string, string> {
  return {
    "anthropic-client-sha": clientBuild.sha,
    "anthropic-client-build": clientBuild.build,
    "anthropic-client-capabilities": CLAUDE_WEB_CLIENT_CAPABILITIES,
  };
}

function combineWithTimeout(signal?: AbortSignal | null): AbortSignal {
  const timeoutSignal = AbortSignal.timeout(FETCH_TIMEOUT_MS);
  return signal ? mergeAbortSignals(signal, timeoutSignal) : timeoutSignal;
}

async function verifyCookieValidity(
  cookieHeader: string,
  deviceId: string | undefined,
  signal?: AbortSignal
): Promise<boolean> {
  try {
    const response = await tlsFetchClaude(CLAUDE_WEB_ORGS_URL, {
      method: "GET",
      headers: { ...getBrowserHeaders(deviceId), Cookie: cookieHeader },
      timeoutMs: FETCH_TIMEOUT_MS,
      signal: combineWithTimeout(signal),
    });
    return response.status === 200;
  } catch {
    return false;
  }
}

function readCookieValue(cookieHeader: string, name: string): string {
  for (const part of cookieHeader.split(";")) {
    const eq = part.indexOf("=");
    if (eq > 0 && part.slice(0, eq).trim() === name) return part.slice(eq + 1).trim();
  }
  return "";
}

/**
 * Choose the organization that can actually chat (#claude-web permission_denied).
 *
 * `/api/organizations` lists every organization the session belongs to, and an
 * account that also has an Anthropic Console (API) organization often gets that
 * one FIRST: `capabilities: ["api", ...]` with no "chat". Posting a conversation
 * there answers 403 `permission_denied` for every model. Prefer, in order:
 *   1. the `lastActiveOrg` cookie, if that organization's capabilities include "chat";
 *   2. the first organization whose capabilities include "chat";
 *   3. the first organization (previous behavior).
 */
// Tolerant on purpose: each malformed record is skipped on its own, and a missing or
// non-array `capabilities` counts as no capabilities.
const ClaudeOrganizationRecordSchema = z.object({
  uuid: z.string().optional(),
  // claude.ai sends `id` as a JSON number on some accounts and as a string on
  // others (#23754); a rejected record here collapses into "unavailable" (502).
  id: z.union([z.string(), z.number().transform(String)]).optional(),
  capabilities: z.array(z.unknown()).optional().catch(undefined),
});

export function pickClaudeChatOrganization(parsed: unknown, cookieHeader = ""): string | null {
  if (!Array.isArray(parsed)) return null;
  const orgs: Array<{ id: string; capabilities: unknown[] }> = [];
  for (const record of parsed) {
    const result = ClaudeOrganizationRecordSchema.safeParse(record);
    if (!result.success) continue;
    const id = (result.data.uuid ?? result.data.id ?? "").trim();
    if (id) orgs.push({ id, capabilities: result.data.capabilities ?? [] });
  }
  if (!orgs.length) return null;
  const lastActive = readCookieValue(cookieHeader, "lastActiveOrg");
  const byCookie = lastActive ? orgs.find((o) => o.id === lastActive) : undefined;
  if (byCookie && byCookie.capabilities.includes("chat")) return byCookie.id;
  const chat = orgs.find((o) => o.capabilities.includes("chat"));
  return (chat ?? orgs[0]).id;
}

async function getOrganizationId(
  cookieHeader: string,
  deviceId: string | undefined,
  signal?: AbortSignal | null
): Promise<OrganizationResolution> {
  try {
    const response = await tlsFetchClaude(CLAUDE_WEB_ORGS_URL, {
      method: "GET",
      headers: { ...getBrowserHeaders(deviceId), Cookie: cookieHeader },
      timeoutMs: FETCH_TIMEOUT_MS,
      signal: combineWithTimeout(signal),
    });
    const sink = currentAppliedProxySink();
    if (sink && response.status >= 400) sink.upstreamStatus = response.status;
    if (response.status === 401) {
      return { organizationId: null, failure: "authentication" };
    }
    if (response.status === 403) {
      const bodyText = response.text ?? "";
      if (
        isClaudeWebChallenge({
          status: response.status,
          headers: response.headers,
          body: null,
          bodyText,
        })
      ) {
        return { organizationId: null, failure: "challenge" };
      }
      return { organizationId: null, failure: "authentication" };
    }
    if (response.status !== 200) {
      return { organizationId: null, failure: "unavailable" };
    }
    const parsed = JSON.parse(response.text ?? "[]") as unknown;
    const organizationId = pickClaudeChatOrganization(parsed, cookieHeader);
    return organizationId
      ? { organizationId, failure: null }
      : { organizationId: null, failure: "unavailable" };
  } catch {
    return { organizationId: null, failure: "unavailable" };
  }
}

function isEnabledFlag(value: string | undefined): boolean {
  return value === "1" || value === "true" || value === "on";
}

function forceBrowserTransport(): boolean {
  return isEnabledFlag(process.env.WEB_COOKIE_USE_BROWSER);
}

function browserFallbackEnabled(): boolean {
  return forceBrowserTransport() || isEnabledFlag(process.env.OMNIROUTE_BROWSER_POOL);
}

function makeCompletionUrl(turn: PreparedClaudeWebTurn, organizationId: string): string {
  return (
    `${CLAUDE_WEB_API_BASE}/organizations/${encodeURIComponent(organizationId)}` +
    `/chat_conversations/${encodeURIComponent(turn.conversationId)}/${turn.endpointSuffix}`
  );
}

function makeErrorResponse(
  status: number,
  message: string,
  options?: {
    details?: unknown;
    type?: string;
    code?: string;
    extraHeaders?: Record<string, string>;
  }
): Response {
  const body = buildErrorBody(status, message, options?.details, {
    type: options?.type,
    code: options?.code,
  });
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (options?.extraHeaders) {
    for (const [key, value] of Object.entries(options.extraHeaders)) {
      headers[key] = value;
    }
  }
  return new Response(JSON.stringify(body), {
    status,
    headers,
  });
}

function makeExecutionResult(
  response: Response,
  transformedBody: Record<string, unknown> | ClaudeWebRequestPayload,
  url = "",
  headers: Record<string, string> = {}
) {
  return { response, url, headers, transformedBody };
}

function makeAuditUrl(turn: PreparedClaudeWebTurn): string {
  return (
    `${CLAUDE_WEB_API_BASE}/organizations/<organization>/chat_conversations/` +
    `<conversation>/${turn.endpointSuffix}`
  );
}

function makeAuditHeaders(): Record<string, string> {
  return {
    Accept: "text/event-stream",
    "Content-Type": "application/json",
    "anthropic-client-platform": "web_claude_ai",
  };
}

function makeAuditBody(
  model: string,
  stream: boolean,
  operation?: PreparedClaudeWebTurn["operation"]
): Record<string, unknown> {
  return {
    model,
    stream,
    claude_web: {
      provider: "claude-web",
      ...(operation ? { operation } : {}),
    },
  };
}

async function readTransportErrorText(result: ClaudeWebTransportResult): Promise<string> {
  if (result.bodyText !== undefined) return result.bodyText;
  if (!result.body) return "";
  const reader = result.body.getReader();
  const decoder = new TextDecoder();
  let total = 0;
  let output = "";
  try {
    while (total < MAX_ERROR_BODY_BYTES) {
      const { value, done } = await reader.read();
      if (done || !value) break;
      const remaining = MAX_ERROR_BODY_BYTES - total;
      const chunk = value.byteLength > remaining ? value.slice(0, remaining) : value;
      total += chunk.byteLength;
      output += decoder.decode(chunk, { stream: total < MAX_ERROR_BODY_BYTES });
      if (chunk.byteLength < value.byteLength) break;
    }
    output += decoder.decode();
    return output;
  } finally {
    await reader.cancel().catch(() => {
      // The bounded error body is already captured; cancel can race an upstream close.
    });
    try {
      reader.releaseLock();
    } catch {
      // The reader may already be released by cancel().
    }
  }
}

function normalizeForwardedRetryAfter(value: string | null): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;

  if (/^\d{1,9}$/.test(trimmed)) {
    const seconds = Number(trimmed);
    return Number.isSafeInteger(seconds) && seconds <= MAX_FORWARDED_RETRY_AFTER_SECONDS
      ? String(seconds)
      : null;
  }

  if (!HTTP_DATE_PATTERN.test(trimmed)) return null;
  const timestamp = Date.parse(trimmed);
  if (!Number.isFinite(timestamp)) return null;
  const normalized = new Date(timestamp).toUTCString();
  if (normalized !== trimmed) return null;
  if (Math.abs(timestamp - Date.now()) > MAX_FORWARDED_RETRY_AFTER_SECONDS * 1000) return null;
  return normalized;
}

async function errorResponseForTransport(
  result: ClaudeWebTransportResult,
  turn: PreparedClaudeWebTurn,
  log?: ExecutorLog | null
): Promise<Response> {
  const sink = currentAppliedProxySink();
  if (sink && result.status >= 400) sink.upstreamStatus = result.status;
  const bodyText = await readTransportErrorText(result);
  if (result.status === 429) {
    // Logged, never returned: the reason claude.ai gives is the only way to tell its limits apart.
    log?.warn?.(
      "CLAUDE-WEB",
      `Rate limited (429): ${sanitizeErrorMessage(bodyText.slice(0, MAX_LOGGED_ERROR_BODY_CHARS))}`
    );
  }
  if (result.status === 401) {
    invalidateClaudeWebTurn(turn, "conversation");
    return makeErrorResponse(401, "Session expired or invalid");
  }
  if (result.status === 429) {
    const extraHeaders: Record<string, string> = {};
    const upstreamRetryAfter = normalizeForwardedRetryAfter(result.headers.get("retry-after"));
    if (upstreamRetryAfter) {
      extraHeaders["Retry-After"] = upstreamRetryAfter;
    }
    return makeErrorResponse(429, "Rate limited by Claude Web API", { extraHeaders });
  }
  if (isClaudeWebChallenge({ ...result, bodyText })) {
    return makeErrorResponse(403, "Claude Web returned a Cloudflare browser challenge", {
      type: "cloudflare_challenge",
      code: "cf_mitigated_challenge",
    });
  }
  return makeErrorResponse(
    result.status >= 400 && result.status <= 599 ? result.status : 502,
    `Claude Web API error (${result.status || 502})`
  );
}

export class ClaudeWebExecutor extends BaseExecutor {
  private readonly sendDirect: SendClaudeWebTransport;
  private readonly sendBrowser: SendClaudeWebTransport;
  private readonly resolveClientBuild: ResolveClaudeWebClientBuild;

  constructor(deps: ClaudeWebExecutorDeps = {}) {
    super("claude-web", { baseUrl: CLAUDE_WEB_API_BASE });
    this.sendDirect = deps.sendDirect ?? sendClaudeWebDirect;
    this.sendBrowser = deps.sendBrowser ?? sendClaudeWebBrowser;
    this.resolveClientBuild =
      deps.resolveClientBuild ?? (async () => UNKNOWN_CLAUDE_WEB_CLIENT_BUILD);
  }

  async testConnection(
    credentials: Record<string, unknown>,
    signal?: AbortSignal
  ): Promise<boolean> {
    try {
      const rawCookie = readClaudeWebCookie(credentials);
      if (!rawCookie.trim()) return false;
      const cookieHeader = normalizeClaudeSessionCookie(rawCookie);
      return verifyCookieValidity(cookieHeader, readClaudeWebDeviceId(credentials), signal);
    } catch {
      // Connection checks deliberately collapse malformed credentials and transport failures to false.
      return false;
    }
  }

  async execute({ model, body, stream, credentials, signal, log }: ExecuteInput) {
    const initialAuditBody = makeAuditBody(model, stream);
    const bodyObj =
      body && typeof body === "object" && !Array.isArray(body)
        ? (body as Record<string, unknown>)
        : null;
    if (!bodyObj) {
      return makeExecutionResult(makeErrorResponse(400, "Invalid request body"), {});
    }
    if (!credentials || typeof credentials !== "object") {
      return makeExecutionResult(makeErrorResponse(400, "Invalid credentials"), initialAuditBody);
    }

    const requestedModel = model || DEFAULT_CLAUDE_MODEL;
    if (!findClaudeWebListedModel(requestedModel)) {
      return makeExecutionResult(
        makeErrorResponse(400, "Claude Web does not offer this model"),
        initialAuditBody
      );
    }

    const rawCookie = readClaudeWebCookie(credentials);
    if (!rawCookie.trim()) {
      return makeExecutionResult(
        makeErrorResponse(401, "Missing session cookie"),
        initialAuditBody
      );
    }

    let cookieHeader: string;
    try {
      cookieHeader = normalizeClaudeSessionCookie(rawCookie);
    } catch (error) {
      return makeExecutionResult(
        makeErrorResponse(401, sanitizeErrorMessage(error)),
        initialAuditBody
      );
    }

    const deviceId = readClaudeWebDeviceId(credentials);
    let organizationId = readClaudeWebOrganizationId(credentials);
    if (!organizationId) {
      const resolution = await getOrganizationId(cookieHeader, deviceId, signal);
      organizationId = resolution.organizationId ?? undefined;
      if (resolution.failure === "authentication") {
        log?.warn?.("CLAUDE-WEB", "Organization discovery rejected the authenticated session");
        return makeExecutionResult(
          makeErrorResponse(401, "Session expired or invalid"),
          initialAuditBody,
          CLAUDE_WEB_ORGS_URL,
          makeAuditHeaders()
        );
      }
      if (resolution.failure === "challenge") {
        log?.warn?.("CLAUDE-WEB", "Organization discovery encountered a browser challenge");
        return makeExecutionResult(
          makeErrorResponse(403, "Claude Web returned a Cloudflare browser challenge", {
            type: "cloudflare_challenge",
            code: "cf_mitigated_challenge",
          }),
          initialAuditBody,
          CLAUDE_WEB_ORGS_URL,
          makeAuditHeaders()
        );
      }
    }
    if (!organizationId) {
      log?.warn?.("CLAUDE-WEB", "Authenticated organization could not be resolved");
      return makeExecutionResult(
        makeErrorResponse(502, "Unable to determine the authenticated Claude Web organization"),
        initialAuditBody,
        CLAUDE_WEB_ORGS_URL,
        makeAuditHeaders()
      );
    }

    let turn: PreparedClaudeWebTurn;
    try {
      turn = prepareClaudeWebTurn({
        body: bodyObj,
        model,
        credentials: credentials as ProviderCredentials,
        organizationId,
        normalizedCookie: cookieHeader,
      });
    } catch (error) {
      return makeExecutionResult(
        makeErrorResponse(400, sanitizeErrorMessage(error)),
        initialAuditBody
      );
    }

    const url = makeCompletionUrl(turn, organizationId);
    const clientBuild = await this.resolveClientBuild({
      cookieHeader,
      headers: getDocumentHeaders(turn.payload.locale),
      signal,
    });
    const headers = {
      ...getBrowserHeaders(deviceId, turn.pageUrl, turn.payload.locale),
      ...getClientHeaders(clientBuild),
    };
    const transportRequest: ClaudeWebTransportRequest = {
      scopeKey: turn.accountScope,
      organizationId,
      conversationId: turn.conversationId,
      endpointSuffix: turn.endpointSuffix,
      pageUrl: turn.pageUrl,
      url,
      cookieString: cookieHeader,
      headers,
      payload: turn.payload,
      locale: turn.payload.locale,
      timezone: turn.payload.timezone,
      signal,
    };
    const auditBody = makeAuditBody(model, stream, turn.operation);
    const auditUrl = makeAuditUrl(turn);
    const auditHeaders = makeAuditHeaders();

    try {
      let transportResult: ClaudeWebTransportResult;
      if (forceBrowserTransport()) {
        transportResult = await this.sendBrowser(transportRequest);
      } else {
        const directRequest = applyClaudeWebBrowserTemplate(transportRequest);
        transportResult = await this.sendDirect(directRequest);
        if (isClaudeWebChallenge(transportResult) && browserFallbackEnabled()) {
          transportResult = await this.sendBrowser(directRequest);
        }
      }

      if (transportResult.status < 200 || transportResult.status >= 300) {
        return makeExecutionResult(
          await errorResponseForTransport(transportResult, turn, log),
          auditBody,
          auditUrl,
          auditHeaders
        );
      }
      if (!transportResult.body) {
        invalidateClaudeWebTurn(turn);
        return makeExecutionResult(
          makeErrorResponse(502, "Claude Web returned no response body"),
          auditBody,
          auditUrl,
          auditHeaders
        );
      }

      const response = await createClaudeWebResponse(transportResult.body, {
        model,
        stream,
        responseMetadata: turn.responseMetadata,
        onComplete: ({ assistantText }) => commitClaudeWebTurn(turn, assistantText),
        onFailure: () => invalidateClaudeWebTurn(turn),
        log,
      });
      return makeExecutionResult(response, auditBody, auditUrl, auditHeaders);
    } catch {
      invalidateClaudeWebTurn(turn);
      log?.error?.("CLAUDE-WEB", "Transport failed");
      return makeExecutionResult(
        makeErrorResponse(502, "Claude Web connection failed"),
        auditBody,
        auditUrl,
        auditHeaders
      );
    }
  }
}

/** The executor the registry serves: it stamps requests with the build of the live claude.ai page. */
export function createClaudeWebExecutor(): ClaudeWebExecutor {
  return new ClaudeWebExecutor({ resolveClientBuild: resolveClaudeWebClientBuildFromPage });
}
