import { NextResponse } from "next/server";
import { newestChromeProfile } from "@omniroute/open-sse/utils/browserProfiles.ts";
import {
  applyApiKeyCodexServiceMode,
  withApiKeyCodexServiceMode,
} from "@/lib/providers/codexApiKeyServiceMode";
import { randomUUID, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { CodexExecutor } from "@omniroute/open-sse/executors/codex.ts";
import { getApiKeyMetadata } from "@/lib/db/apiKeys";
import { authorizeWebSocketHandshake, extractWsTokenFromRequest } from "@/lib/ws/handshake";
import { getModelInfo } from "@/sse/services/model";
import { resolveCcDiscoveryAliasStrip } from "@/lib/ccDiscoveryAliasResolve";
import { getProviderCredentialsWithQuotaPreflight } from "@/sse/services/auth";
import {
  bindingSchema,
  contextSchema,
  contextFits,
  type WsBinding,
  type WsContext,
} from "@/lib/ws/responsesPiiProtocol";
import { maskPreparedBodies } from "@/lib/ws/responsesPiiPrepare";
import { PiiWsError } from "@/lib/ws/responsesPii";
import {
  acquireCodexWsLease,
  releaseCodexWsLease,
  reservedBinding,
  cancelReservation,
  transitionLease,
  isAttached,
} from "@/sse/services/codexWsLease";
import { enforceApiKeyPolicy } from "@/shared/utils/apiKeyPolicy";
import { checkAndRefreshToken } from "@/sse/services/tokenRefresh";
import { StaleCodexOperationError } from "@/lib/db/codexConnectionFences";
import { resolveCodexWsModelInfo } from "./modelResolution";
import { isFeatureFlagEnabled, isRequireApiKeyEnabled } from "@/shared/utils/featureFlags";
import { buildHandshakeOriginRequest, isWebSocketOriginAllowed } from "@/server/origin/wsOrigin";
import { formatMemoryContext } from "@/lib/memory/injection";
import { retrieveMemories } from "@/lib/memory/retrieval";
import {
  DEFAULT_MEMORY_SETTINGS,
  getMemorySettings,
  toMemoryRetrievalConfig,
} from "@/lib/memory/settings";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { opaqueTokenFingerprint } from "@omniroute/open-sse/utils/opaqueTokenFingerprint.ts";
import { logger } from "@omniroute/open-sse/utils/logger.ts";
import { resolveProxyForConnection } from "@/lib/db/settings";
import { withCodexFingerprintCredentials } from "@omniroute/open-sse/config/codexIdentity.ts";
import { withReasoningRuleContext } from "@omniroute/open-sse/utils/reasoningRuleContext.ts";
import { proxyConfigToUrl } from "@omniroute/open-sse/utils/proxyDispatcher.ts";
import {
  attachReasoningRuleDirective,
  applyReasoningRuleDirective,
  extractReasoningIntent,
  resolveReasoningSourceModels,
  resolveReasoningRoutingRule,
  validateCodexWsDecision,
} from "@/lib/reasoningRouting/policy";
import { resolveRequestRoutingTags } from "@/domain/tagRouter";
import {
  validateApiKeyRoutingTarget,
  type ApiKeyMetadata as PolicyApiKeyMetadata,
} from "@/shared/utils/apiKeyPolicy";
import { persistResponsesWsCallHistory } from "./history";
import { turnTokenLimitRefusal } from "./turnLimits";
import { applyResponsesWsCompression } from "./compression";
import { getComboByName } from "@/lib/db/combos";
import { getComboModelString } from "@/lib/combos/steps";
import { isQuotaModelName } from "@/lib/quota/quotaModelNaming";
import {
  buildManagedLeaseErrorResponse,
  isExclusiveLeaseManagedKey,
  LeaseContextError,
} from "@/sse/services/leaseContext";
import { applyResponsesWsUpstreamHeaders } from "@omniroute/open-sse/handlers/chatCore/upstreamExecuteHeaders.ts";

const CODEX_RESPONSES_WS_URL = "wss://chatgpt.com/backend-api/codex/responses";
const executor = new CodexExecutor();
const log = logger("RESPONSES_WS");

type JsonRecord = Record<string, unknown>;
// Key metadata reaches this bridge from two sources that each declare their own
// shape: `getApiKeyMetadata()` (every field required) and `enforceApiKeyPolicy()`
// (every field optional). The policy shape is the wider of the two and the db
// shape is assignable to it, so it is the only one that can hold both — pinning
// the alias to the db shape is what produced the "Type 'ApiKeyMetadata' is
// missing … from type 'ApiKeyMetadata'" mismatch at the policy boundary.
type ApiKeyMetadata = PolicyApiKeyMetadata | null;

/**
 * Bridge helpers below either fail with a ready-made HTTP response or return
 * their success payload. `error` must exist on exactly ONE member of each union:
 * for an unannotated object-literal union TypeScript synthesises `error?:
 * undefined` on the success member, and `"error" in x` then keeps that member
 * too — which is how every `if ("error" in context)` guard in this file silently
 * stopped narrowing. Annotating the returns keeps the discriminant real.
 */
function invalidContext() {
  return jsonError(400, "pii_ws_invalid_context", "PII request context invalid");
}

type PrepareOperation = {
  pii: WsContext | null;
  signal: AbortSignal;
  principal: string;
  reserved?: string;
};
type CodexWsFailure = { error: Response };

type CodexWsReasoningRoute = {
  decision: Awaited<ReturnType<typeof resolveReasoningRoutingRule>>;
  intent: ReturnType<typeof extractReasoningIntent>;
  sourceModels: Awaited<ReturnType<typeof resolveReasoningSourceModels>>;
  routingTags: ReturnType<typeof resolveRequestRoutingTags>;
};

/** A turn for a non-Codex model: the proxy runs it through the HTTP Responses pipeline. */
type CodexWsHttpTurn = { http: { provider: string | null; model: string | null } };

type CodexWsCredentials = {
  credentials: NonNullable<Awaited<ReturnType<typeof checkAndRefreshToken>>>;
  leaseId: string;
};

type CodexWsRequestContext = CodexWsReasoningRoute & {
  principal: string;
  authRequest: Request;
  apiKey: string | null;
  responseBody: JsonRecord;
  requestedModel: string;
  clientHeaders: Record<string, string>;
  metadata: ApiKeyMetadata;
  allowedConnections: string[] | null;
};

type CodexWsUpstreamContext = CodexWsRequestContext &
  CodexWsCredentials & {
    provider: string;
    model: string;
    reasoningDecision: Awaited<ReturnType<typeof resolveReasoningRoutingRule>>;
  };

const bridgePayloadSchema = z
  .object({
    action: z.string().optional(),
    requestUrl: z.string().optional(),
    headers: z.record(z.string(), z.unknown()).optional(),
    handshake: z.record(z.string(), z.unknown()).optional(),
    response: z.record(z.string(), z.unknown()).optional(),
  })
  .passthrough();

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function toStringOrNull(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

const RESPONSES_WS_MEMORY_CONTEXT_PREFIX = "Memory context:";
const RESPONSES_WS_MEMORY_TEXT_PART_TYPES = new Set(["text", "input_text", "output_text"]);
const RESPONSES_WS_MEMORY_SKIP_ITEM_TYPES = new Set([
  "function_call",
  "function_call_output",
  "tool_call",
  "tool_call_output",
  "reasoning",
  "computer_call",
  "computer_call_output",
  "web_search_call",
  "file_search_call",
]);

function compactText(parts: Array<string | null>): string | null {
  const text = parts
    .map((part) => (typeof part === "string" ? part.trim() : ""))
    .filter(Boolean)
    .join("\n");
  return text.length > 0 ? text : null;
}

function extractResponsesWsContentText(value: unknown): string | null {
  if (typeof value === "string") return toStringOrNull(value);

  if (Array.isArray(value)) {
    return compactText(
      value.map((part) => {
        if (typeof part === "string") return toStringOrNull(part);
        if (!isRecord(part)) return null;

        const type = typeof part.type === "string" ? part.type : "";
        if (type && !RESPONSES_WS_MEMORY_TEXT_PART_TYPES.has(type)) return null;

        return toStringOrNull(part.text) || toStringOrNull(part.input_text);
      })
    );
  }

  if (isRecord(value)) {
    const type = typeof value.type === "string" ? value.type : "";
    if (type && !RESPONSES_WS_MEMORY_TEXT_PART_TYPES.has(type)) return null;
    return toStringOrNull(value.text) || toStringOrNull(value.input_text);
  }

  return null;
}

function extractResponsesWsItemText(value: unknown): string | null {
  if (typeof value === "string") return toStringOrNull(value);
  if (!isRecord(value)) return null;

  return (
    extractResponsesWsContentText(value.content) ||
    extractResponsesWsContentText(value.text) ||
    extractResponsesWsContentText(value.input_text) ||
    extractResponsesWsContentText(value.output_text) ||
    extractResponsesWsContentText(value.output)
  );
}

function isResponsesWsMemoryCandidate(value: unknown): boolean {
  if (!isRecord(value)) return typeof value === "string";
  const type = typeof value.type === "string" ? value.type : "";
  return !RESPONSES_WS_MEMORY_SKIP_ITEM_TYPES.has(type);
}

function extractLatestResponsesWsInputText(input: unknown): string | null {
  if (typeof input === "string") return toStringOrNull(input);
  if (!Array.isArray(input)) return null;

  for (let index = input.length - 1; index >= 0; index -= 1) {
    const item = input[index];
    if (!isResponsesWsMemoryCandidate(item) || !isRecord(item) || item.role !== "user") continue;
    const text = extractResponsesWsItemText(item);
    if (text) return text;
  }

  for (let index = input.length - 1; index >= 0; index -= 1) {
    const item = input[index];
    if (!isResponsesWsMemoryCandidate(item)) continue;
    const text = extractResponsesWsItemText(item);
    if (text) return text;
  }

  return null;
}

export function extractResponsesWsMemoryQuery(body: JsonRecord): string {
  return (
    extractLatestResponsesWsInputText(body.input) ||
    extractLatestResponsesWsInputText(body.messages) ||
    toStringOrNull(body.prompt) ||
    toStringOrNull(body.instructions) ||
    ""
  );
}

export function injectResponsesWsMemoryInstructions(
  body: JsonRecord,
  memoryText: string
): JsonRecord {
  const memoryContext = toStringOrNull(memoryText);
  if (!memoryContext) return body;

  const existingInstructions = toStringOrNull(body.instructions);
  if (existingInstructions?.includes(RESPONSES_WS_MEMORY_CONTEXT_PREFIX)) return body;

  return {
    ...body,
    instructions: [memoryContext, existingInstructions].filter(Boolean).join("\n\n"),
  };
}

async function getMemorySettingsForResponsesWs() {
  try {
    return await getMemorySettings();
  } catch (error) {
    log.warn("memory.settings.defaulted", {
      error: sanitizeErrorMessage(error instanceof Error ? error.message : String(error)),
    });
    return DEFAULT_MEMORY_SETTINGS;
  }
}

async function maybeInjectResponsesWsMemory(
  responseBody: JsonRecord,
  metadata: ApiKeyMetadata | null
): Promise<JsonRecord> {
  if (!metadata?.id) return responseBody;

  const query = extractResponsesWsMemoryQuery(responseBody);
  if (!query) return responseBody;

  try {
    const memorySettings = await getMemorySettingsForResponsesWs();
    const memories = await retrieveMemories(
      metadata.id,
      toMemoryRetrievalConfig(memorySettings, { query })
    );
    const memoryText = formatMemoryContext(memories);
    return injectResponsesWsMemoryInstructions(responseBody, memoryText);
  } catch (error) {
    log.warn("memory.injection.skipped", {
      error: sanitizeErrorMessage(error instanceof Error ? error.message : String(error)),
    });
    return responseBody;
  }
}

function getBridgeSecret(): string {
  return process.env.OMNIROUTE_WS_BRIDGE_SECRET || "";
}

function hashBridgeSecret(value: string): Buffer {
  return Buffer.from(opaqueTokenFingerprint(value), "hex");
}

export function bridgeSecretMatches(expectedSecret: string, receivedSecret: string): boolean {
  if (!expectedSecret || !receivedSecret) return false;
  const expectedHash = hashBridgeSecret(expectedSecret);
  const receivedHash = hashBridgeSecret(receivedSecret);
  return timingSafeEqual(expectedHash, receivedHash);
}

function getAuthRequest(body: JsonRecord): Request {
  const requestUrl = typeof body.requestUrl === "string" ? body.requestUrl : "/api/v1/responses";
  const headers = isRecord(body.headers) ? body.headers : {};
  const url = new URL(requestUrl, "http://omniroute.local");
  const requestHeaders = new Headers();

  for (const [key, value] of Object.entries(headers)) {
    if (typeof value === "string") {
      requestHeaders.set(key, value);
    }
  }

  return new Request(url, { headers: requestHeaders });
}

function jsonError(status: number, code: string, message: string) {
  return NextResponse.json(
    {
      error: {
        code,
        message,
      },
    },
    { status }
  );
}

function normalizeUpstreamHeaders(headers: Record<string, string>): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(headers)) {
    const lower = key.toLowerCase();
    if (
      lower === "host" ||
      lower === "connection" ||
      lower === "upgrade" ||
      lower === "sec-websocket-key" ||
      lower === "sec-websocket-version" ||
      lower === "sec-websocket-extensions"
    ) {
      continue;
    }
    result[key] = value;
  }
  result.Origin = "https://chatgpt.com";
  return result;
}

function getHandshakeOriginRequest(body: JsonRecord, authRequest: Request): Request {
  return buildHandshakeOriginRequest(body.handshake, authRequest.headers.get("origin"));
}

async function authenticate(
  body: JsonRecord,
  {
    checkOrigin = false,
    verified,
  }: {
    checkOrigin?: boolean;
    verified?: (kind: string, session?: string) => void;
  } = {}
) {
  let sessionId: string | undefined;
  const authRequest = getAuthRequest(body);
  // REQUIRE_API_KEY applies to this transport exactly as it does to HTTP /v1/responses.
  const auth = await authorizeWebSocketHandshake(authRequest, {
    requireAuth: isRequireApiKeyEnabled(),
    onVerifiedSession(jti, cookie) {
      sessionId = jti || opaqueTokenFingerprint(cookie, { key: getBridgeSecret() });
    },
  });
  if (!auth.authorized) {
    return jsonError(
      auth.hasCredential ? 403 : 401,
      auth.hasCredential ? "ws_auth_invalid" : "ws_auth_required",
      auth.hasCredential ? "Invalid WebSocket credential" : "WebSocket auth required"
    );
  }

  // Browsers skip CORS for WebSocket, so a cross-site page must be stopped here. A valid
  // API key is exempt, matching the HTTP CORS relaxation for token-authenticated calls:
  // the page cannot know the key. A session cookie is not exempt (browsers attach it).
  if (
    checkOrigin &&
    auth.authType !== "api_key" &&
    !isWebSocketOriginAllowed(getHandshakeOriginRequest(body, authRequest))
  ) {
    return jsonError(403, "ws_origin_forbidden", "WebSocket origin not allowed");
  }

  verified?.(auth.authType, sessionId);
  return NextResponse.json({
    ok: true,
    authenticated: auth.authenticated,
    authType: auth.authType,
    wsAuth: auth.wsAuth,
  });
}

/**
 * #6564: the WS bridge authenticates the API key (see `authenticate()`) but
 * historically never enforced the API-key model/combo policy the HTTP
 * `/v1/responses` path enforces via `enforceApiKeyPolicy()` — a key
 * restricted to `allowedModels`/`allowedCombos` could still reach a direct
 * Codex model through this transport. The bridge's token arrives via query
 * params, not a normal Authorization header, so this builds an equivalent
 * Request carrying the extracted bearer token and evaluates policy against
 * the CLIENT-requested model, before any Codex-specific remapping.
 */
async function enforceCodexWsApiKeyPolicy(
  authRequest: Request,
  apiKey: string | null,
  requestedModel: string
): Promise<{ rejection: Response | null; apiKeyInfo: ApiKeyMetadata | null }> {
  const policyHeaders = new Headers(authRequest.headers);
  if (apiKey) policyHeaders.set("Authorization", `Bearer ${apiKey}`);
  const policyRequest = new Request(authRequest.url, { method: "POST", headers: policyHeaders });
  const policy = await enforceApiKeyPolicy(policyRequest, requestedModel);
  return { rejection: policy.rejection, apiKeyInfo: policy.apiKeyInfo };
}

async function prepareReasoningRoute(
  authRequest: Request,
  apiKey: string | null,
  metadata: ApiKeyMetadata,
  requestedModel: string,
  responseBody: JsonRecord
): Promise<CodexWsFailure | CodexWsReasoningRoute> {
  const reasoningIntent = extractReasoningIntent(requestedModel, responseBody);
  const sourceModels = await resolveReasoningSourceModels(reasoningIntent.model, (model) =>
    resolveCodexWsModelInfo(model, getModelInfo)
  );
  reasoningIntent.model = sourceModels.normalized;
  const routingTags = resolveRequestRoutingTags(responseBody);
  const routeInput = {
    sourceModel: reasoningIntent.model,
    sourceModelAliases: sourceModels.aliases,
    sourceEffort: reasoningIntent.sourceEffort,
    hasReasoningSignal: reasoningIntent.hasReasoningSignal,
    hasThinkingBudget: reasoningIntent.hasThinkingBudget,
    apiKeyId: metadata?.id ?? null,
    requestTags: routingTags.tags,
  };
  let decision = await resolveReasoningRoutingRule(routeInput);
  if (decision) {
    const transportError = validateCodexWsDecision(decision);
    if (transportError)
      return { error: jsonError(400, "reasoning_route_transport", transportError) };
    if (decision.capability === "unsupported") {
      return {
        error: jsonError(
          400,
          "reasoning_effort_unsupported",
          "The configured reasoning effort is not supported by the target model"
        ),
      };
    }
    const rejection = await validateApiKeyRoutingTarget(
      authRequest,
      apiKey,
      metadata,
      decision.targetModel
    );
    if (rejection) return { error: rejection };
  }
  return { decision, intent: reasoningIntent, sourceModels, routingTags };
}

async function resolveCodexCredentials(
  provider: string,
  model: string,
  allowedConnections: string[] | null,
  op: PrepareOperation
): Promise<CodexWsFailure | CodexWsCredentials> {
  const { pii, signal } = op;
  const bound = pii?.binding;
  signal.throwIfAborted();
  if (bound) return resolveBoundCredentials(provider, model, bound, allowedConnections, signal);
  return selectCredentials(provider, model, allowedConnections, op, leaseIntent(pii, op));
}

/** A session that already owns an account keeps it, after the same liveness checks. */
async function resolveBoundCredentials(
  provider: string,
  model: string,
  bound: WsBinding,
  allowedConnections: string[] | null,
  signal: AbortSignal
): Promise<CodexWsFailure | CodexWsCredentials> {
  const { connectionId } = bound;
  if (!isAttached(bound) || (allowedConnections && !allowedConnections.includes(connectionId))) {
    return { error: invalidContext() };
  }
  const current = await getProviderCredentialsWithQuotaPreflight(
    provider,
    null,
    [connectionId],
    model,
    { forcedConnectionId: connectionId }
  );
  signal.throwIfAborted();
  if (!selectableBound(current, connectionId) || !isAttached(bound)) {
    return { error: invalidContext() };
  }
  const refreshed = await checkAndRefreshToken(provider, current);
  signal.throwIfAborted();
  if (!refreshedBound(refreshed, connectionId) || !isAttached(bound)) {
    return { error: invalidContext() };
  }
  return { credentials: refreshed, leaseId: bound.leaseId };
}

function selectableBound(
  candidate: Awaited<ReturnType<typeof getProviderCredentialsWithQuotaPreflight>> | null,
  connectionId: string
): boolean {
  if (!candidate || !("connectionId" in candidate)) return false;
  if ("allRateLimited" in candidate || "allExpired" in candidate) return false;
  return candidate.connectionId === connectionId;
}

function refreshedBound(
  candidate: Awaited<ReturnType<typeof checkAndRefreshToken>> | null,
  connectionId: string
): boolean {
  if (!candidate || !("accessToken" in candidate) || !candidate.accessToken) return false;
  return "connectionId" in candidate && candidate.connectionId === connectionId;
}

function leaseIntent(pii: PrepareOperation["pii"], op: PrepareOperation) {
  if (!pii) return undefined;
  return {
    ownerId: pii.ownerId,
    generation: pii.generation,
    operationId: pii.turnId,
    provider: "codex" as const,
    upstreamUrl: CODEX_RESPONSES_WS_URL,
    principal: op.principal,
  };
}

/** Walk the eligible accounts until one has a free slot; never queue behind a turn. */
async function selectCredentials(
  provider: string,
  model: string,
  allowedConnections: string[] | null,
  op: PrepareOperation,
  intent: ReturnType<typeof leaseIntent>
): Promise<CodexWsFailure | CodexWsCredentials> {
  const { signal } = op;
  const excludedConnectionIds: string[] = [];
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const picked = await getProviderCredentialsWithQuotaPreflight(
      provider,
      null,
      allowedConnections,
      model,
      { excludeConnectionIds: excludedConnectionIds }
    );
    signal.throwIfAborted();
    if (!selectable(picked)) break;
    const connectionId = picked.connectionId;
    const leaseId = await acquireCodexWsLease(
      connectionId,
      "maxConcurrent" in picked ? picked.maxConcurrent : null,
      intent
    );
    if (leaseId) op.reserved = leaseId;
    signal.throwIfAborted();
    if (!leaseId) {
      excludedConnectionIds.push(connectionId);
      continue;
    }
    const outcome = await refreshSelected(provider, picked, leaseId, signal);
    if ("retry" in outcome) continue;
    return outcome.value;
  }
  return {
    error: jsonError(
      503,
      "codex_credentials_unavailable",
      "No available Codex OAuth connection for Responses WebSocket"
    ),
  };
}

/**
 * Models this bridge never serves: the client must retry over HTTP/SSE Responses (426).
 * Runs before the key policy: the refusal dispatches nothing, and a combo or quota model
 * must keep getting the transport hint rather than a model-list 403.
 */
async function httpOnlyTransportRefusal(
  requestedModel: string
): Promise<ReturnType<typeof jsonError> | null> {
  const combo = await getComboByName(requestedModel).catch(() => null);
  if (combo) {
    if (combo.strategy === "quota-share") {
      return jsonError(
        426,
        "responses_websocket_http_fallback",
        "Quota sharing requires the HTTP/SSE Responses transport for lease and quota coordination"
      );
    }
    const models = Array.isArray(combo.models) ? combo.models : [];
    if (models.some((model) => getComboModelString(model)?.startsWith("chatgpt-web-codex/"))) {
      return jsonError(
        426,
        "responses_websocket_http_fallback",
        "This Combo contains ChatGPT Web (Codex) and must use the HTTP/SSE Responses transport"
      );
    }
  }
  if (isQuotaModelName(requestedModel)) {
    return jsonError(
      426,
      "responses_websocket_http_fallback",
      "Quota sharing requires the HTTP/SSE Responses transport for lease and quota coordination"
    );
  }
  return null;
}

/** The client-requested model (default `gpt-5.5`), with a cc discovery alias resolved. */
async function resolveWsRequestedModel(responseBody: JsonRecord): Promise<string> {
  const rawRequestedModel =
    typeof responseBody.model === "string" && responseBody.model.trim()
      ? responseBody.model.trim()
      : "gpt-5.5";
  // cc discovery alias (`claude/<provider>/<model>`, `claude/combo/<name>`):
  // resolve back to the real id before provider/policy resolution — the shared
  // resolver used by src/sse/handlers/chat.ts. This WS bridge never goes through
  // handleChat, so without this a Claude Code client selecting a mirrored model
  // over the Codex Responses WS transport would fail as an unknown model.
  const ccAliasStrip = await resolveCcDiscoveryAliasStrip(rawRequestedModel);
  return ccAliasStrip.stripped ? ccAliasStrip.model : rawRequestedModel;
}

type CredentialsResult = NonNullable<
  Awaited<ReturnType<typeof getProviderCredentialsWithQuotaPreflight>>
>;
type SelectedCredentials = Extract<CredentialsResult, { connectionId: string }>;

function selectable(picked: CredentialsResult | null): picked is SelectedCredentials {
  if (!picked) return false;
  if ("allRateLimited" in picked || "allExpired" in picked) return false;
  return "connectionId" in picked && typeof picked.connectionId === "string";
}

type RefreshOutcome = { retry: true } | { value: CodexWsFailure | CodexWsCredentials };

/** Refresh the selected account, releasing its slot when the attempt cannot be used. */
async function refreshSelected(
  provider: string,
  credentials: { connectionId: string },
  leaseId: string,
  signal: AbortSignal
): Promise<RefreshOutcome> {
  let refreshed: Awaited<ReturnType<typeof checkAndRefreshToken>>;
  try {
    refreshed = await checkAndRefreshToken(provider, credentials);
    signal.throwIfAborted();
  } catch (error) {
    cancelReservation(leaseId);
    signal.throwIfAborted();
    // A stale selection reached no upstream and is no account failure: read the row again.
    if (error instanceof StaleCodexOperationError) return { retry: true };
    return {
      value: {
        error: jsonError(
          502,
          "codex_ws_prepare_failed",
          sanitizeErrorMessage(error instanceof Error ? error.message : String(error))
        ),
      },
    };
  }
  if (!refreshed?.accessToken || refreshed.connectionId !== credentials.connectionId) {
    return {
      value: {
        error: jsonError(401, "codex_oauth_token_missing", "Codex OAuth access token is missing"),
      },
    };
  }
  return { value: { credentials: refreshed, leaseId } };
}

/**
 * A model that is not Codex runs through the normal HTTP Responses pipeline, which applies reasoning
 * rules, combos and translation itself. The 426 refusals run before this.
 */
async function resolveHttpTurn(requestedModel: string): Promise<CodexWsHttpTurn | null> {
  const info = await resolveCodexWsModelInfo(requestedModel, getModelInfo).catch(() => null);
  if (!info || info.provider === "codex") return null;
  return { http: { provider: info.provider ?? null, model: info.model ?? null } };
}

async function resolveCodexRequestContext(
  body: JsonRecord,
  pii: WsContext | null
): Promise<CodexWsFailure | CodexWsHttpTurn | CodexWsRequestContext> {
  const disabled = disabledResponse();
  if (disabled) return { error: disabled };
  const auth = await authenticateRequest(body);
  if (!auth.response.ok) return { error: auth.response };
  const authRequest = getAuthRequest(body);
  const apiKey = extractWsTokenFromRequest(authRequest);
  const responseBody = isRecord(body.response) ? body.response : {};
  const requestedModel = await resolveWsRequestedModel(responseBody);
  const transportRefusal = await httpOnlyTransportRefusal(requestedModel);
  if (transportRefusal) return { error: transportRefusal };
  const policyResult = await enforceCodexWsApiKeyPolicy(authRequest, apiKey, requestedModel);
  if (policyResult.rejection) return { error: policyResult.rejection };
  const metadata = await metadataFor(policyResult, apiKey);
  const leaseError = managedLeaseRejection(metadata);
  if (leaseError) return { error: leaseError };
  const identity = identityOf(auth.kind, auth.sessionId, metadata, pii);
  if (pii && !identity) return { error: invalidContext() };
  const principal = principalOf(auth.kind, identity);
  if (pii?.binding && (pii.principal !== principal || !isAttached(pii.binding))) {
    return { error: invalidContext() };
  }
  const httpTurn = await resolveHttpTurn(requestedModel);
  if (httpTurn) return httpTurn;
  const reasoningRoute = await prepareReasoningRoute(
    authRequest,
    apiKey,
    metadata,
    requestedModel,
    responseBody
  );
  if ("error" in reasoningRoute) return reasoningRoute;
  return {
    authRequest,
    apiKey,
    responseBody,
    requestedModel,
    clientHeaders: Object.fromEntries(authRequest.headers.entries()),
    metadata,
    allowedConnections: allowedFrom(metadata),
    principal,
    ...reasoningRoute,
  };
}

function disabledResponse() {
  if (isFeatureFlagEnabled("OMNIROUTE_CODEX_WS_ENABLED")) return null;
  return jsonError(503, "codex_ws_disabled", "Codex Responses WebSocket transport is disabled");
}

async function authenticateRequest(body: JsonRecord) {
  let kind: string = "none";
  let sessionId: string | undefined;
  const response = await authenticate(body, {
    verified(authType, session) {
      kind = authType;
      sessionId = session;
    },
  });
  return { kind, sessionId, response };
}

async function metadataFor(
  policyResult: Awaited<ReturnType<typeof enforceCodexWsApiKeyPolicy>>,
  apiKey: string | null
) {
  if (policyResult.apiKeyInfo) return policyResult.apiKeyInfo;
  return apiKey ? await getApiKeyMetadata(apiKey).catch(() => null) : null;
}

function managedLeaseRejection(metadata: Awaited<ReturnType<typeof metadataFor>>) {
  if (!isExclusiveLeaseManagedKey(metadata)) return null;
  return buildManagedLeaseErrorResponse(
    new LeaseContextError(
      409,
      "LEASE_UNSUPPORTED_TRANSPORT",
      "Managed leases require the fenced HTTP Responses transport"
    )
  );
}

function identityOf(
  kind: string,
  sessionId: string | undefined,
  metadata: Awaited<ReturnType<typeof metadataFor>>,
  pii: WsContext | null
): string | undefined {
  if (kind === "api_key") return metadata?.id;
  if (kind === "session") return sessionId;
  return pii?.ownerId;
}

function principalOf(kind: string, identity: string | undefined): string {
  return opaqueTokenFingerprint(JSON.stringify(["pii-ws-v1", kind, identity]), {
    key: getBridgeSecret(),
  });
}

function allowedFrom(metadata: Awaited<ReturnType<typeof metadataFor>>): string[] | null {
  const allowed = metadata?.allowedConnections;
  return Array.isArray(allowed) && allowed.length > 0 ? allowed : null;
}

/** Pick the account for the turn, after the key's limits for the provider and model that serve it. */
async function resolveTurnCredentials(
  context: CodexWsRequestContext,
  provider: string,
  model: string,
  op: PrepareOperation
) {
  const overLimit = turnTokenLimitRefusal(context.metadata?.id, provider, model);
  if (overLimit) return { error: jsonError(429, "token_limit_exceeded", overLimit) };
  return resolveCodexCredentials(provider, model, context.allowedConnections, op);
}

async function resolveCodexUpstreamContext(
  context: CodexWsFailure | CodexWsRequestContext,
  op: PrepareOperation
): Promise<CodexWsFailure | CodexWsUpstreamContext> {
  if ("error" in context) return context;
  const routedModel = context.decision?.targetModel ?? context.requestedModel;
  const modelInfo = await resolveCodexWsModelInfo(routedModel, getModelInfo);
  const provider = modelInfo.provider;
  const model = modelInfo.model || context.requestedModel;
  if (provider !== "codex") {
    return {
      error: jsonError(
        400,
        "codex_ws_provider_required",
        `Responses WebSocket bridge only supports Codex models, got ${provider || "unknown"}`
      ),
    };
  }
  const credentialResult = await resolveTurnCredentials(context, provider, model, op);
  if ("error" in credentialResult) return credentialResult;
  let reasoningDecision = context.decision;
  if (!reasoningDecision) {
    try {
      reasoningDecision = await resolveReasoningRoutingRule({
        sourceModel: context.intent.model,
        sourceModelAliases: context.sourceModels.aliases,
        sourceEffort: context.intent.sourceEffort,
        hasReasoningSignal: context.intent.hasReasoningSignal,
        hasThinkingBudget: context.intent.hasThinkingBudget,
        apiKeyId: context.metadata?.id ?? null,
        connectionId: credentialResult.credentials.connectionId,
        requestTags: context.routingTags.tags,
        connectionOnly: true,
        capabilityModel: `codex/${model}`,
      });
    } catch (error) {
      return {
        error: jsonError(
          502,
          "codex_ws_prepare_failed",
          sanitizeErrorMessage(error instanceof Error ? error.message : String(error))
        ),
      };
    }
    if (reasoningDecision?.capability === "unsupported") {
      return {
        error: jsonError(
          400,
          "reasoning_effort_unsupported",
          "The configured reasoning effort is not supported by the selected Codex connection model"
        ),
      };
    }
  }
  return {
    ...context,
    provider,
    model,
    credentials: credentialResult.credentials,
    leaseId: credentialResult.leaseId,
    reasoningDecision,
  };
}

async function resolveCodexProxy(
  connectionId: string,
  apiKeyId?: string | null,
  provider?: string
): Promise<string | undefined> {
  try {
    // #14531: resolve through the same full cascade the HTTP path uses
    // (per-key → account → provider → combo → global, Proxy Registry first,
    // legacy key_value store after). The previous networkProxy.resolveProxy()
    // read only the legacy store, so a proxy assigned in the Proxy Registry —
    // what the dashboard's provider/account/global "Set Proxy" modals write —
    // never reached the upstream WS connect and the bridge went out direct.
    const resolved = await resolveProxyForConnection(
      connectionId,
      apiKeyId ?? undefined,
      provider ?? undefined
    );
    return proxyConfigToUrl(resolved?.proxy ?? null) || undefined;
  } catch (err) {
    log.warn(`[codex-responses-ws] proxy resolution failed: ${sanitizeErrorMessage(err)}`);
    return undefined;
  }
}

async function prepare(body: JsonRecord, op: PrepareOperation) {
  // Resolve the fingerprint profile before anything below can acquire a WS
  // lease: a fail-loud throw here must not strand the account semaphore.
  const browser = newestChromeProfile();
  const context = await resolveCodexRequestContext(body, op.pii);
  if ("error" in context) return context.error;
  if ("http" in context) return NextResponse.json({ ok: true, transport: "http", ...context.http });
  op.principal = context.principal;
  const upstream = await resolveCodexUpstreamContext(context, op);
  if ("error" in upstream) return upstream.error;

  const prepared = await prepareUpstreamRequest(body, upstream, op);
  if ("error" in prepared) return prepared.error;
  const routed = await resolveUpstreamRoute(prepared, upstream);
  if ("error" in routed) return routed.error;

  return NextResponse.json({
    ok: true,
    upstreamUrl: CODEX_RESPONSES_WS_URL,
    browser,
    os: "windows",
    connectionId: prepared.credentials.connectionId,
    leaseId: upstream.leaseId,
    provider: prepared.provider,
    account: prepared.credentials.email || null,
    model: prepared.model,
    headers: routed.headers,
    proxy: routed.proxy,
    reasoningRouting: prepared.reasoningRouting,
    response: prepared.response,
    piiResult: prepared.piiResult,
  });
}

type Upstream = Extract<
  Awaited<ReturnType<typeof resolveCodexUpstreamContext>>,
  { provider: string }
>;

type Failure = { error: ReturnType<typeof jsonError> };

type PreparedUpstream = {
  response: JsonRecord;
  piiResult: Awaited<ReturnType<typeof maskPreparedBodies>>["piiResult"];
  reasoningRouting: JsonRecord | null;
  credentials: Upstream["credentials"];
  provider: string;
  model: string;
  metadata: Upstream["metadata"];
};

/** Memory, reasoning directive, masking, compression and the executor transform. */
async function prepareUpstreamRequest(
  body: JsonRecord,
  upstream: Upstream,
  op: PrepareOperation
): Promise<PreparedUpstream | Failure> {
  const { responseBody, metadata, provider, model, credentials, leaseId } = upstream;
  let reasoningRouting: JsonRecord | null = null;
  try {
    const withMemory = await maybeInjectResponsesWsMemory(responseBody, metadata);
    const reasoning = attachReasoning(
      responseBody,
      withMemory,
      upstream.reasoningDecision,
      metadata
    );
    reasoningRouting = reasoning.routing;
    const masked = await maskTurn(body, reasoning.body, op, leaseId);
    if ("error" in masked) return masked;
    // #8052: the WS bridge previously skipped the whole prompt-compression pipeline that the
    // HTTP/SSE path (chatCore.ts) runs on every request — wire the same core pipeline in here,
    // per logical turn, before handing off to the executor.
    const compressed = await applyResponsesWsCompression(masked.clientRequest, {
      provider,
      model,
      requestId: randomUUID(),
      compressionEnabled: metadata?.compressionEnabled,
      compressionEngines: metadata?.compressionEngines,
      compressionHeader: upstream.authRequest.headers.get("x-omniroute-compression"),
    });
    const finalBody = applyApiKeyCodexServiceMode(provider, compressed, metadata?.codexServiceMode);
    const credentialsWithFingerprint = withCodexFingerprintCredentials(
      withApiKeyCodexServiceMode(
        provider,
        withReasoningRuleContext(credentials, reasoning.directive),
        metadata?.codexServiceMode
      ),
      upstream.clientHeaders,
      finalBody
    );
    const transformed = (await executor.transformRequest(
      model,
      // This route already accepts native Responses input. Match HTTP passthrough
      // so the executor preserves custom tools and native tool-result history.
      { ...finalBody, _nativeCodexPassthrough: true },
      true,
      credentialsWithFingerprint
    )) as JsonRecord;
    transformed.model = model;
    delete transformed.stream;
    delete transformed.stream_options;
    return {
      response: transformed,
      piiResult: masked.piiResult,
      reasoningRouting,
      credentials: credentialsWithFingerprint,
      provider,
      model,
      metadata,
    };
  } catch (error) {
    return {
      error: jsonError(
        502,
        "codex_ws_prepare_failed",
        sanitizeErrorMessage(error instanceof Error ? error.message : String(error))
      ),
    };
  }
}

/** Apply the reasoning rule directive the HTTP path applies before execution. */
function attachReasoning(
  original: JsonRecord,
  body: JsonRecord,
  decision: Upstream["reasoningDecision"],
  metadata: Upstream["metadata"]
) {
  void original;
  void metadata;
  if (!decision) return { body, directive: undefined, routing: null as JsonRecord | null };
  const withDirective = attachReasoningRuleDirective(body, decision);
  const directive = withDirective._omnirouteReasoningRule;
  const routing = isRecord(withDirective._omnirouteReasoningRouteTrace)
    ? withDirective._omnirouteReasoningRouteTrace
    : null;
  const applied = applyReasoningRuleDirective(withDirective, "openai-responses") as JsonRecord;
  delete applied._omnirouteReasoningRouteTrace;
  return { body: applied, directive, routing };
}

/** Mask the turn, mapping protocol violations to a request error. */
async function maskTurn(
  body: JsonRecord,
  prepared: JsonRecord,
  op: PrepareOperation,
  leaseId: string
): Promise<{ clientRequest: JsonRecord; piiResult: PreparedUpstream["piiResult"] } | Failure> {
  try {
    const masked = await maskPreparedBodies(
      prepared,
      body.projections,
      op.pii,
      op.pii?.binding ?? reservedBinding(leaseId)
    );
    return { clientRequest: masked.clientRequest, piiResult: masked.piiResult };
  } catch (error) {
    if (op.signal.aborted) throw error;
    // Only protocol violations are the client's fault; a vault or masker
    // failure is a server error and must not be reported as a bad request.
    if (error instanceof PiiWsError) return { error: invalidContext() };
    throw error;
  }
}

/**
 * Headers the WS upgrade carries, and the proxy the HTTP path would use.
 * #5611 / #14531: resolve the proxy through the full per-connection cascade
 * (Proxy Registry + legacy store, per-key -> account -> provider -> combo ->
 * global) rather than the legacy key_value map alone.
 */
async function resolveUpstreamRoute(
  prepared: PreparedUpstream,
  upstream: Upstream
): Promise<{ headers: Record<string, string>; proxy: string | undefined } | Failure> {
  const { credentials, metadata } = prepared;
  try {
    const executorHeaders = executor.buildBridgeHeaders(credentials, {
      clientHeaders: upstream.clientHeaders,
      body: upstream.responseBody,
      transformedBody: prepared.response,
    });
    const headers = normalizeUpstreamHeaders(
      applyResponsesWsUpstreamHeaders(executorHeaders, {
        provider: upstream.provider,
        model: upstream.model,
        providerSpecificData: credentials.providerSpecificData,
      })
    );
    const proxy = await resolveCodexProxy(
      credentials.connectionId,
      metadata?.id ?? null,
      upstream.provider
    );
    return { headers, proxy };
  } catch (error) {
    return {
      error: jsonError(
        502,
        "codex_ws_prepare_failed",
        sanitizeErrorMessage(error instanceof Error ? error.message : String(error))
      ),
    };
  }
}

export async function POST(request: Request) {
  const expectedSecret = getBridgeSecret();
  const receivedSecret = request.headers.get("x-omniroute-ws-bridge-secret") || "";
  if (!bridgeSecretMatches(expectedSecret, receivedSecret)) {
    return jsonError(403, "internal_bridge_forbidden", "Forbidden");
  }

  const read = await readBridgeBody(request);
  if ("error" in read) return read.error;
  const body = read.body;

  const action = typeof body.action === "string" ? body.action : "";
  if (action === "authenticate") return authenticate(body, { checkOrigin: true });
  if (action === "prepare") return handlePrepare(body, request.signal);
  if (LEASE_ACTIONS.includes(action) && body.binding !== undefined)
    return handleLease(action, body);
  if (action === "release") {
    return NextResponse.json({
      ok: true,
      released: releaseCodexWsLease(toStringOrNull(body.leaseId)),
    });
  }
  if (action === "log") return handleHistoryLog(body);

  return jsonError(400, "invalid_action", "Unsupported bridge action");
}

const LEASE_ACTIONS = ["permit", "attach", "uncertain", "release"];

async function readBridgeBody(
  request: Request
): Promise<{ body: JsonRecord } | { error: Response }> {
  try {
    const parsed = bridgePayloadSchema.safeParse(await request.json());
    if (!parsed.success) {
      return { error: jsonError(400, "invalid_json", "Request body must be a JSON object") };
    }
    return { body: parsed.data as JsonRecord };
  } catch {
    return { error: jsonError(400, "invalid_json", "Request body must be JSON") };
  }
}

async function handlePrepare(body: JsonRecord, signal: AbortSignal) {
  const parsed = parsePiiContext(body);
  if (!parsed.ok) return invalidContext();
  const op: PrepareOperation = { pii: parsed.value, signal, principal: "" };
  try {
    const response = await prepare(body, op);
    signal.throwIfAborted();
    if (parsed.value?.binding && !isAttached(parsed.value.binding)) return invalidContext();
    if (response.ok) op.reserved = undefined;
    return response;
  } catch (error) {
    // A client disconnect aborted the prepare; reporting it as a 502 pollutes
    // failure telemetry with cancellations the client never sees.
    if (signal.aborted) throw error;
    return jsonError(502, "codex_ws_prepare_failed", "Codex WS prepare failed");
  } finally {
    if (op.reserved) cancelReservation(op.reserved);
  }
}

function parsePiiContext(body: JsonRecord): { ok: true; value: WsContext | null } | { ok: false } {
  if (!Object.hasOwn(body, "piiContext")) return { ok: true, value: null };
  if (!contextFits(body.piiContext)) return { ok: false };
  const parsed = contextSchema.safeParse(body.piiContext);
  return parsed.success ? { ok: true, value: parsed.data } : { ok: false };
}

function handleLease(action: string, body: JsonRecord) {
  const binding = bindingSchema.safeParse(body.binding);
  if (!binding.success) return invalidContext();
  const result = transitionLease(binding.data, action, body.evidence);
  return NextResponse.json(result, { status: result.ok ? 200 : 409 });
}

async function handleHistoryLog(body: JsonRecord) {
  try {
    return await persistResponsesWsCallHistory(body);
  } catch (error) {
    return jsonError(
      500,
      "responses_ws_history_log_failed",
      sanitizeErrorMessage(error instanceof Error ? error.message : String(error))
    );
  }
}
