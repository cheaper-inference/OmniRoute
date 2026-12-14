import { NextResponse } from "next/server";
import { newestChromeProfile } from "@omniroute/open-sse/utils/browserProfiles.ts";
import {
  applyApiKeyCodexServiceMode,
  withApiKeyCodexServiceMode,
} from "@/lib/providers/codexApiKeyServiceMode";
import { createHash, createHmac, randomUUID, timingSafeEqual } from "node:crypto";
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
  return createHash("sha256").update(value).digest();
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
      sessionId = jti || createHmac("sha256", getBridgeSecret()).update(cookie).digest("hex");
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
  const policyRequest = new Request(authRequest.url, { headers: policyHeaders });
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
  if (bound) {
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
    if (
      !current ||
      !("connectionId" in current) ||
      "allRateLimited" in current ||
      "allExpired" in current ||
      current.connectionId !== connectionId ||
      !isAttached(bound)
    )
      return { error: invalidContext() };
    const refreshed = await checkAndRefreshToken(provider, current);
    signal.throwIfAborted();
    if (
      !refreshed?.accessToken ||
      !("connectionId" in refreshed) ||
      refreshed.connectionId !== connectionId ||
      !isAttached(bound)
    )
      return { error: invalidContext() };
    return { credentials: refreshed, leaseId: bound.leaseId };
  }
  const intent = pii
    ? {
        ownerId: pii.ownerId,
        generation: pii.generation,
        operationId: pii.turnId,
        provider: "codex" as const,
        upstreamUrl: CODEX_RESPONSES_WS_URL,
        principal: op.principal,
      }
    : undefined;
  const excludedConnectionIds: string[] = [];
  let credentials: Awaited<ReturnType<typeof getProviderCredentialsWithQuotaPreflight>> = null;

  // A saturated account is excluded and another eligible account is selected;
  // never queue a Responses WS session behind an existing tool turn — a queued
  // session times out client-side as 499/502.
  for (let attempt = 0; attempt < 8; attempt += 1) {
    credentials = await getProviderCredentialsWithQuotaPreflight(
      provider,
      null,
      allowedConnections,
      model,
      { excludeConnectionIds: excludedConnectionIds }
    );
    signal.throwIfAborted();
    if (
      !credentials ||
      "allRateLimited" in credentials ||
      "allExpired" in credentials ||
      !("connectionId" in credentials) ||
      typeof credentials.connectionId !== "string"
    )
      break;

    const leaseId = await acquireCodexWsLease(
      credentials.connectionId,
      "maxConcurrent" in credentials ? credentials.maxConcurrent : null,
      intent
    );
    if (leaseId) op.reserved = leaseId;
    signal.throwIfAborted();
    if (!leaseId) {
      excludedConnectionIds.push(credentials.connectionId);
      continue;
    }

    let refreshed: Awaited<ReturnType<typeof checkAndRefreshToken>>;
    try {
      refreshed = await checkAndRefreshToken(provider, credentials);
      signal.throwIfAborted();
    } catch (error) {
      cancelReservation(leaseId);
      signal.throwIfAborted();
      // A stale selection reached no upstream and is no account failure: read the row again.
      if (error instanceof StaleCodexOperationError) continue;
      return {
        error: jsonError(
          502,
          "codex_ws_prepare_failed",
          sanitizeErrorMessage(error instanceof Error ? error.message : String(error))
        ),
      };
    }

    if (!refreshed?.accessToken || refreshed.connectionId !== credentials.connectionId) {
      return {
        error: jsonError(401, "codex_oauth_token_missing", "Codex OAuth access token is missing"),
      };
    }
    return { credentials: refreshed, leaseId };
  }

  return {
    error: jsonError(
      503,
      "codex_credentials_unavailable",
      "No available Codex OAuth connection for Responses WebSocket"
    ),
  };
}

async function resolveCodexRequestContext(
  body: JsonRecord,
  pii: WsContext | null
): Promise<CodexWsFailure | CodexWsRequestContext> {
  if (!isFeatureFlagEnabled("OMNIROUTE_CODEX_WS_ENABLED")) {
    return {
      error: jsonError(503, "codex_ws_disabled", "Codex Responses WebSocket transport is disabled"),
    };
  }
  let kind: string = "none";
  let sessionId: string | undefined;
  const authResponse = await authenticate(body, {
    verified(authType, session) {
      kind = authType;
      sessionId = session;
    },
  });
  if (!authResponse.ok) return { error: authResponse };

  const authRequest = getAuthRequest(body);
  const apiKey = extractWsTokenFromRequest(authRequest);
  const responseBody = isRecord(body.response) ? body.response : {};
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
  const requestedModel = ccAliasStrip.stripped ? ccAliasStrip.model : rawRequestedModel;
  const policyResult = await enforceCodexWsApiKeyPolicy(authRequest, apiKey, requestedModel);
  if (policyResult.rejection) return { error: policyResult.rejection };
  const metadata =
    policyResult.apiKeyInfo ?? (apiKey ? await getApiKeyMetadata(apiKey).catch(() => null) : null);
  if (isExclusiveLeaseManagedKey(metadata)) {
    return {
      error: buildManagedLeaseErrorResponse(
        new LeaseContextError(
          409,
          "LEASE_UNSUPPORTED_TRANSPORT",
          "Managed leases require the fenced HTTP Responses transport"
        )
      ),
    };
  }
  const identity =
    kind === "api_key" ? metadata?.id : kind === "session" ? sessionId : pii?.ownerId;
  if (pii && !identity) return { error: invalidContext() };
  const principal = createHmac("sha256", getBridgeSecret())
    .update(JSON.stringify(["pii-ws-v1", kind, identity]))
    .digest("hex");
  if (pii?.binding && (pii.principal !== principal || !isAttached(pii.binding)))
    return { error: invalidContext() };
  const allowedConnections =
    metadata && Array.isArray(metadata.allowedConnections) && metadata.allowedConnections.length > 0
      ? metadata.allowedConnections
      : null;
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
    allowedConnections,
    principal,
    ...reasoningRoute,
  };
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
  const credentialResult = await resolveCodexCredentials(
    provider,
    model,
    context.allowedConnections,
    op
  );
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
  const combo = await getComboByName(context.requestedModel).catch(() => null);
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
  if (isQuotaModelName(context.requestedModel)) {
    return jsonError(
      426,
      "responses_websocket_http_fallback",
      "Quota sharing requires the HTTP/SSE Responses transport for lease and quota coordination"
    );
  }
  op.principal = context.principal;
  const upstream = await resolveCodexUpstreamContext(context, op);
  if ("error" in upstream) return upstream.error;
  const {
    responseBody,
    metadata,
    provider,
    model,
    credentials: refreshedCredentials,
    leaseId,
  } = upstream;
  const reasoningDecision = upstream.reasoningDecision;

  let piiResult: Awaited<ReturnType<typeof maskPreparedBodies>>["piiResult"];
  let responseBodyWithMemory: JsonRecord;
  let reasoningRouting: JsonRecord | null = null;
  let transformed: JsonRecord;
  let credentialsWithFingerprint: typeof refreshedCredentials;
  let reasoningRuleDirective: unknown;
  try {
    responseBodyWithMemory = await maybeInjectResponsesWsMemory(responseBody, metadata);
    if (reasoningDecision) {
      const withDirective = attachReasoningRuleDirective(responseBodyWithMemory, reasoningDecision);
      reasoningRuleDirective = withDirective._omnirouteReasoningRule;
      reasoningRouting = isRecord(withDirective._omnirouteReasoningRouteTrace)
        ? withDirective._omnirouteReasoningRouteTrace
        : null;
      responseBodyWithMemory = applyReasoningRuleDirective(
        withDirective,
        "openai-responses"
      ) as JsonRecord;
      delete responseBodyWithMemory._omnirouteReasoningRouteTrace;
    }
    op.signal.throwIfAborted();
    try {
      const masked = await maskPreparedBodies(
        responseBodyWithMemory,
        body.projections,
        op.pii,
        op.pii?.binding ?? reservedBinding(leaseId)
      );
      responseBodyWithMemory = masked.clientRequest;
      piiResult = masked.piiResult;
    } catch (error) {
      if (op.signal.aborted) throw error;
      // Only protocol violations are the client's fault; a vault or masker
      // failure is a server error and must not be reported as a bad request.
      if (error instanceof PiiWsError) return invalidContext();
      throw error;
    }
    op.signal.throwIfAborted();
    // #8052: the WS bridge previously skipped the whole prompt-compression pipeline that the
    // HTTP/SSE path (chatCore.ts) runs on every request — wire the same core pipeline in here,
    // per logical turn, before handing off to the executor.
    responseBodyWithMemory = await applyResponsesWsCompression(responseBodyWithMemory, {
      provider,
      model,
      requestId: randomUUID(),
      compressionEnabled: metadata?.compressionEnabled,
      compressionEngines: metadata?.compressionEngines,
      compressionHeader: upstream.authRequest.headers.get("x-omniroute-compression"),
    });
    responseBodyWithMemory = applyApiKeyCodexServiceMode(
      provider,
      responseBodyWithMemory,
      metadata?.codexServiceMode
    );
    credentialsWithFingerprint = withCodexFingerprintCredentials(
      withApiKeyCodexServiceMode(
        provider,
        withReasoningRuleContext(refreshedCredentials, reasoningRuleDirective),
        metadata?.codexServiceMode
      ),
      context.clientHeaders,
      responseBodyWithMemory
    );
    transformed = (await executor.transformRequest(
      model,
      // This route already accepts native Responses input. Match HTTP passthrough
      // so the executor preserves custom tools and native tool-result history.
      { ...responseBodyWithMemory, _nativeCodexPassthrough: true },
      true,
      credentialsWithFingerprint
    )) as JsonRecord;
    transformed.model = model;
    delete transformed.stream;
    delete transformed.stream_options;
  } catch (error) {
    return jsonError(
      502,
      "codex_ws_prepare_failed",
      sanitizeErrorMessage(error instanceof Error ? error.message : String(error))
    );
  }

  let headers: Record<string, string>;
  let proxy: string | undefined;
  try {
    // The HTTP/SSE path merges per-model upstreamHeaders and connection custom headers after the
    // executor's own headers; without the same merge here a per-model `Version` override that
    // unlocks a model over HTTP never reaches the WS upgrade (ChatGPT answers model_not_found).
    headers = normalizeUpstreamHeaders(
      applyResponsesWsUpstreamHeaders(executor.buildHeaders(credentialsWithFingerprint, true), {
        provider,
        model,
        providerSpecificData: refreshedCredentials.providerSpecificData,
      })
    );

    // #5611: apply the configured proxy to the upstream Codex Responses
    // WebSocket too. #14531: resolve it through the full per-connection
    // cascade (Proxy Registry + legacy store, per-key → account → provider →
    // combo → global) the HTTP path uses, not just the legacy key_value map.
    proxy = await resolveCodexProxy(
      refreshedCredentials.connectionId,
      metadata?.id ?? null,
      provider
    );
  } catch (error) {
    return jsonError(
      502,
      "codex_ws_prepare_failed",
      sanitizeErrorMessage(error instanceof Error ? error.message : String(error))
    );
  }

  return NextResponse.json({
    ok: true,
    upstreamUrl: CODEX_RESPONSES_WS_URL,
    browser,
    os: "windows",
    connectionId: refreshedCredentials.connectionId,
    leaseId,
    provider,
    account: refreshedCredentials.email || null,
    model,
    headers,
    proxy,
    reasoningRouting,
    response: transformed,
    piiResult,
  });
}

export async function POST(request: Request) {
  const expectedSecret = getBridgeSecret();
  const receivedSecret = request.headers.get("x-omniroute-ws-bridge-secret") || "";
  if (!bridgeSecretMatches(expectedSecret, receivedSecret)) {
    return jsonError(403, "internal_bridge_forbidden", "Forbidden");
  }

  let body: JsonRecord;
  try {
    const parsed = bridgePayloadSchema.safeParse(await request.json());
    if (!parsed.success) {
      return jsonError(400, "invalid_json", "Request body must be a JSON object");
    }
    body = parsed.data as JsonRecord;
  } catch {
    return jsonError(400, "invalid_json", "Request body must be JSON");
  }

  const action = typeof body.action === "string" ? body.action : "";
  if (action === "authenticate") {
    return authenticate(body, { checkOrigin: true });
  }
  if (action === "prepare") {
    let pii: WsContext | null = null;
    if (Object.hasOwn(body, "piiContext")) {
      if (!contextFits(body.piiContext)) return invalidContext();
      const parsed = contextSchema.safeParse(body.piiContext);
      if (!parsed.success) return invalidContext();
      pii = parsed.data;
    }
    const op: PrepareOperation = { pii, signal: request.signal, principal: "" };
    try {
      const response = await prepare(body, op);
      op.signal.throwIfAborted();
      if (pii?.binding && !isAttached(pii.binding)) return invalidContext();
      if (response.ok) op.reserved = undefined;
      return response;
    } catch (error) {
      // A client disconnect aborted the prepare; reporting it as a 502 pollutes
      // failure telemetry with cancellations the client never sees.
      if (request.signal.aborted) throw error;
      return jsonError(502, "codex_ws_prepare_failed", "Codex WS prepare failed");
    } finally {
      if (op.reserved) cancelReservation(op.reserved);
    }
  }
  if (["permit", "attach", "uncertain", "release"].includes(action) && body.binding !== undefined) {
    const binding = bindingSchema.safeParse(body.binding);
    if (!binding.success) return invalidContext();
    const result = transitionLease(binding.data, action, body.evidence);
    return NextResponse.json(result, { status: result.ok ? 200 : 409 });
  }
  if (action === "release") {
    return NextResponse.json({
      ok: true,
      released: releaseCodexWsLease(toStringOrNull(body.leaseId)),
    });
  }
  if (action === "log") {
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

  return jsonError(400, "invalid_action", "Unsupported bridge action");
}
