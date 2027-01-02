import { NextResponse } from "next/server";
import { getApiKeyMetadata } from "@/lib/db/apiKeys";
import { extractWsTokenFromRequest } from "@/lib/ws/handshake";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import {
  protectLoggedCredentialBody,
  runWithCredentialProtection,
} from "@/lib/guardrails/credentialProtectionScope";
import { redactCredentialsForLog } from "@/lib/guardrails/logCredentialRedaction";
import { bookResponsesWsTurn } from "./turnLimits";

const CODEX_RESPONSES_WS_URL = "wss://chatgpt.com/backend-api/codex/responses";
type JsonRecord = Record<string, unknown>;
type ApiKeyMetadata = Awaited<ReturnType<typeof getApiKeyMetadata>>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function toStringOrNull(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

/** For a field read from an original body: it skips the masked log copy, so mask it here. */
function toMaskedStringOrNull(value: unknown): string | null {
  return redactCredentialsForLog(toStringOrNull(value));
}

function toFiniteNumber(value: unknown, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function toHttpStatus(value: unknown, fallback: number): number {
  const status = Number(value);
  return Number.isInteger(status) && status >= 100 && status <= 599 ? status : fallback;
}

function getResponseCreateBody(body: JsonRecord): JsonRecord {
  if (isRecord(body.clientRequest)) return body.clientRequest;
  if (isRecord(body.response)) return body.response;
  return {};
}

function getTerminalMessage(body: JsonRecord): JsonRecord | null {
  return isRecord(body.terminalMessage) ? body.terminalMessage : null;
}

function getTerminalResponseBody(body: JsonRecord): JsonRecord | null {
  if (isRecord(body.responseBody)) return body.responseBody;
  const terminalMessage = getTerminalMessage(body);
  if (isRecord(terminalMessage?.response)) return terminalMessage.response;
  return terminalMessage;
}

function getErrorRecord(body: JsonRecord, responseBody: JsonRecord | null): JsonRecord | null {
  if (isRecord(body.error)) return body.error;
  if (isRecord(responseBody?.error)) return responseBody.error;
  const terminalMessage = getTerminalMessage(body);
  if (isRecord(terminalMessage?.error)) return terminalMessage.error;
  return null;
}

function getTimestamp(value: unknown): string {
  const raw = toStringOrNull(value);
  if (!raw) return new Date().toISOString();
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString();
}

function getRequestPath(body: JsonRecord): string {
  const explicitPath = toStringOrNull(body.path);
  if (explicitPath) return explicitPath;
  try {
    const requestUrl = toStringOrNull(body.requestUrl) || "/v1/responses";
    return new URL(requestUrl, "http://omniroute.local").pathname;
  } catch {
    return "/v1/responses";
  }
}

export function getServiceTier(requestBody: JsonRecord | null): string | null {
  if (!requestBody) return null;
  return (
    toMaskedStringOrNull(requestBody.service_tier) || toMaskedStringOrNull(requestBody.serviceTier)
  );
}

/** The tier sent to the provider: a key or an account can set another one than the client asked. */
function getSentServiceTier(body: JsonRecord): string | null {
  return getServiceTier(
    isRecord(body.providerRequest) ? body.providerRequest : getResponseCreateBody(body)
  );
}

/** Model read off a request body that a failed scan may have omitted. Null reads as no model. */
export function modelFromRequestBody(requestBody: JsonRecord | null): string | null {
  return toStringOrNull(requestBody?.model);
}

function getAuthRequest(body: JsonRecord): Request {
  const requestUrl = typeof body.requestUrl === "string" ? body.requestUrl : "/api/v1/responses";
  const headers = isRecord(body.headers) ? body.headers : {};
  const url = new URL(requestUrl, "http://omniroute.local");
  const requestHeaders = new Headers();
  for (const [key, value] of Object.entries(headers)) {
    if (typeof value === "string") requestHeaders.set(key, value);
  }
  return new Request(url, { headers: requestHeaders });
}

async function getApiKeyMetadataFromBody(body: JsonRecord) {
  const apiKey = extractWsTokenFromRequest(getAuthRequest(body));
  return apiKey ? getApiKeyMetadata(apiKey).catch(() => null) : null;
}

type ResponsesWsHistoryContext = {
  metadata: ApiKeyMetadata | null;
  requestBody: JsonRecord | null;
  providerRequest: JsonRecord | null;
  terminalMessage: JsonRecord | null;
  responseBody: JsonRecord | null;
  usage: JsonRecord;
  status: number;
  success: boolean;
  errorCode: string | null;
  errorMessage: string | null;
  timestamp: string;
  durationMs: number;
  /** Turn start → first output event, in ms; null when the turn produced none. */
  firstOutputMs: number | null;
  provider: string;
  model: string;
  /** Read from raw bodies so a failed scan does not clear it. */
  serviceTier: string | null;
  requestedModel: string | null;
  connectionId: string | null;
  apiKeyId: string | null;
  apiKeyName: string | null;
  noLog: boolean;
  path: string;
  sourceFormat: string;
  targetFormat: string;
  targetUrl: string;
  account: string | null;
};

function resolveOutcome(
  body: JsonRecord,
  errorRecord: JsonRecord | null
): Pick<ResponsesWsHistoryContext, "status" | "success" | "errorCode" | "errorMessage"> {
  const status = toHttpStatus(
    body.status ?? errorRecord?.status_code ?? errorRecord?.status,
    body.success === false ? 500 : 200
  );
  const success = typeof body.success === "boolean" ? body.success : status < 400;
  const errorCode =
    toStringOrNull(body.errorCode) ||
    toStringOrNull(errorRecord?.code) ||
    (success ? null : "responses_websocket_failed");
  const errorMessage = success
    ? null
    : sanitizeErrorMessage(
        toStringOrNull(body.errorMessage) ||
          toStringOrNull(errorRecord?.message) ||
          "Responses WebSocket request failed"
      );
  return { status, success, errorCode, errorMessage };
}

/**
 * Scan each body this history row persists. The WebSocket path has no request scope, so
 * the scan runs here. A scan that fails returns null: the row is kept and that body is omitted.
 */
export async function scanPersistedBodies(
  body: JsonRecord,
  scan: typeof protectLoggedCredentialBody = protectLoggedCredentialBody
): Promise<{
  requestBody: JsonRecord | null;
  providerRequest: JsonRecord | null;
  terminalMessage: JsonRecord | null;
  responseBody: JsonRecord | null;
}> {
  return runWithCredentialProtection(async () => {
    const requestBody = (await scan(getResponseCreateBody(body))) as JsonRecord | null;
    return {
      requestBody,
      providerRequest: isRecord(body.providerRequest)
        ? ((await scan(body.providerRequest)) as JsonRecord | null)
        : requestBody,
      terminalMessage: (await scan(getTerminalMessage(body))) as JsonRecord | null,
      responseBody: (await scan(getTerminalResponseBody(body))) as JsonRecord | null,
    };
  });
}

/** Exported so a test can inject a failing scan and check what the row still records. */
export async function buildHistoryContext(
  body: JsonRecord,
  scan: typeof protectLoggedCredentialBody = protectLoggedCredentialBody
): Promise<ResponsesWsHistoryContext> {
  const metadata = await getApiKeyMetadataFromBody(body);
  // Two layers: the structured policy-gated scan above decides whether this PR's scanner runs;
  // redactCredentialsForLog is the always-on lightweight log floor merged in #23569, so an OFF
  // structured switch never writes raw credentials to stored history.
  const rawRequestBody = getResponseCreateBody(body);
  const rawResponseBody = getTerminalResponseBody(body);
  const scanned = await scanPersistedBodies(body, scan);
  const requestBody = scanned.requestBody ? redactCredentialsForLog(scanned.requestBody) : null;
  const providerRequest = scanned.providerRequest
    ? redactCredentialsForLog(scanned.providerRequest)
    : null;
  const terminalMessage = scanned.terminalMessage
    ? redactCredentialsForLog(scanned.terminalMessage)
    : null;
  const responseBody = scanned.responseBody ? redactCredentialsForLog(scanned.responseBody) : null;
  const usage = numericUsage(rawResponseBody?.usage);
  const outcome = resolveOutcome(body, getErrorRecord(body, responseBody));
  const timestamp = getTimestamp(body.startedAt);
  const durationMs = Math.max(0, Math.round(toFiniteNumber(body.durationMs, 0)));
  const rawFirstOutputMs = Number(body.firstOutputMs);
  const firstOutputMs =
    body.firstOutputMs !== null &&
    body.firstOutputMs !== undefined &&
    Number.isFinite(rawFirstOutputMs)
      ? Math.max(0, Math.round(rawFirstOutputMs))
      : null;
  const provider = toStringOrNull(body.provider) || "codex";
  const requestModel = toMaskedStringOrNull(rawRequestBody.model);
  const model =
    toMaskedStringOrNull(body.model) ||
    toMaskedStringOrNull(rawResponseBody?.model) ||
    requestModel ||
    "-";
  const requestedModel = toMaskedStringOrNull(body.requestedModel) || requestModel;
  const connectionId = toStringOrNull(body.connectionId);
  const path = getRequestPath(body);
  return {
    metadata,
    requestBody,
    providerRequest,
    terminalMessage,
    responseBody,
    usage,
    ...outcome,
    timestamp,
    durationMs,
    firstOutputMs,
    provider,
    model,
    serviceTier: getSentServiceTier(body),
    requestedModel,
    connectionId,
    apiKeyId: metadata?.id || null,
    apiKeyName: metadata?.name || null,
    noLog: metadata?.noLog === true,
    path,
    sourceFormat: toStringOrNull(body.sourceFormat) || "openai-responses",
    targetFormat: toStringOrNull(body.targetFormat) || "openai-responses",
    targetUrl: toStringOrNull(body.upstreamUrl) || CODEX_RESPONSES_WS_URL,
    account: toStringOrNull(body.account),
  };
}

function buildCallLogEntry(body: JsonRecord, context: ResponsesWsHistoryContext): JsonRecord {
  return {
    id: toStringOrNull(body.sessionId) || undefined,
    timestamp: context.timestamp,
    method: "WEBSOCKET",
    path: context.path,
    status: context.status,
    model: context.model,
    requestedModel: context.requestedModel,
    provider: context.provider,
    connectionId: context.connectionId,
    duration: context.durationMs,
    tokens: context.usage,
    requestType: "responses_websocket",
    sourceFormat: context.sourceFormat,
    targetFormat: context.targetFormat,
    apiKeyId: context.apiKeyId,
    apiKeyName: context.apiKeyName,
    noLog: context.noLog,
    requestBody: context.requestBody,
    responseBody: context.responseBody ?? context.terminalMessage,
    error: context.errorMessage ? { code: context.errorCode, message: context.errorMessage } : null,
    pipelinePayloads: {
      ...(isRecord(body.reasoningRouting) ? { routeDecision: body.reasoningRouting } : {}),
      clientRequest: context.requestBody,
      providerRequest: context.providerRequest,
      providerResponse: context.responseBody,
      clientResponse: context.terminalMessage,
    },
  };
}

/**
 * The counts alone, at every depth: `input_tokens_details.cached_tokens` is where cache reads live.
 * The same object also appears, masked, inside the logged response body, so keeping only finite
 * numbers here means the accounting copy cannot carry a string a provider put in it.
 */
function numericUsage(value: unknown, depth = 0): JsonRecord {
  if (!isRecord(value) || depth > 4) return {};
  const counts: JsonRecord = {};
  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry === "number" && Number.isFinite(entry)) counts[key] = entry;
    else if (isRecord(entry)) {
      const nested = numericUsage(entry, depth + 1);
      if (Object.keys(nested).length > 0) counts[key] = nested;
    }
  }
  return counts;
}

function buildUsageEntry(context: ResponsesWsHistoryContext): JsonRecord {
  return {
    timestamp: context.timestamp,
    provider: context.provider,
    model: context.model,
    connectionId: context.connectionId,
    apiKeyId: context.apiKeyId,
    apiKeyName: context.apiKeyName,
    tokens: context.usage,
    serviceTier: context.serviceTier,
    status: String(context.status),
    success: context.success,
    latencyMs: context.durationMs,
    // Older proxies do not send firstOutputMs; keep their previous value (the duration).
    timeToFirstTokenMs: context.firstOutputMs ?? context.durationMs,
    errorCode: context.errorCode,
    endpoint: "/v1/responses",
  };
}

export async function persistResponsesWsCallHistory(body: JsonRecord) {
  const [{ saveCallLog }, { saveRequestUsage }, { logProxyEvent }] = await Promise.all([
    import("@/lib/usage/callLogs"),
    import("@/lib/usage/usageHistory"),
    import("@/lib/proxyLogger"),
  ]);
  const context = await buildHistoryContext(body);
  await saveCallLog(buildCallLogEntry(body, context));
  // The proxy sends each turn once. The timestamp is the turn's start, so two requests can share
  // every field the repeat check compares.
  await saveRequestUsage(buildUsageEntry(context), { deduplicate: false });
  bookResponsesWsTurn(context);
  logProxyEvent({
    status: context.success ? "success" : "error",
    level: "direct",
    provider: context.provider,
    targetUrl: context.targetUrl,
    latencyMs: context.durationMs,
    error: context.errorMessage,
    connectionId: context.connectionId,
    account: context.account,
  });
  return NextResponse.json({ ok: true, logged: true });
}
