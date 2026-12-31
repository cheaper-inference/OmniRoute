import { isAstraRequest, validateAstraRequest } from "./codex/astraPolicy.ts";
import { scopeCodexServiceTierDefault } from "../config/codexServiceTierModels.ts";
import { getCodexRequestDefaults } from "@/lib/providers/requestDefaults";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { safeOutboundFetch } from "@/shared/network/safeOutboundFetch";
import { copyCodexRequestForMutation } from "./codex/requestCopy.ts";
import {
  parsePersistentModeIntent,
  validateSharedPersistentInvariants,
  CODEX_APP_SERVER_MIN_PERSISTENT_VERSION,
} from "./codex/persistentMode.ts";
import { neutraliseHarmonyTokensInBody } from "../utils/harmonyTokens.ts";
import { isResponsesTerminalLine, RESPONSES_TERMINAL_EVENT_TYPES } from "./opencodeMuseSpark.ts";
import { newestChromeProfile } from "../utils/browserProfiles.ts";
import { getApiKeyCodexServiceTier } from "../../src/lib/providers/codexApiKeyServiceMode";
import { buildErrorBody } from "../utils/error.ts";
import { containsMediaKind } from "../utils/mediaParts.ts";
import {
  getCodexModelScope,
  getCodexRateLimitKey,
  type CodexQuotaScope,
} from "../config/codexQuotaScopes.ts";
import {
  BaseExecutor,
  mergeUpstreamExtraHeaders,
  setUserAgentHeader,
  type ExecutorLog,
  type ExecuteInput,
  type ProviderCredentials,
} from "./base.ts";
import { CODEX_CHAT_DEFAULT_INSTRUCTIONS } from "../config/codexInstructions.ts";
import { FETCH_BODY_TIMEOUT_MS, HTTP_STATUS, PROVIDERS } from "../config/constants.ts";
import { readCodexPeekChunk, buildCodexTimeoutSafePassthroughBody } from "./codex/bodyTimeout.ts";
import { stripCodexPassthroughRejectedParams } from "./codex/stripPassthroughRejectedParams.ts";
import { isSynthesizedSessionPromptCacheKey } from "../handlers/chatCore/sessionPromptCacheKey.ts";
import {
  applyCodexCacheSessionHeader,
  CODEX_TRANSIENT_CACHE_SESSION_KEY,
  readCodexCacheSessionHeader,
  resolveCodexPromptCacheKey,
} from "./codex/promptCacheKey.ts";
import {
  CODEX_CLI_RS_ORIGINATOR,
  getCodexUserAgent,
  normalizeCodexSessionId,
  prepareCodexInferenceVersion,
  resolveCodexAdvertisedVersion,
} from "../config/codexClient.ts";
import type { KeyHealth } from "../services/apiKeyRotator.ts";
import {
  applyCodexClientIdentityHeaders,
  applyCodexClientMetadata,
  applyCodexOriginalIdentityHeaders,
  type CodexClientIdentity,
  getCodexClientSessionId,
  isCodexIdentityWithheld,
  withCodexFingerprintCredentials,
} from "../config/codexIdentity.ts";
import { getAccessToken } from "../services/tokenRefresh.ts";
import {
  applyCodexAccountHeaders,
  applyCodexResidencyHeader,
  CODEX_PAT_REPLACEMENT_MESSAGE,
  isCodexPatCredentials,
} from "../services/codexAccountHeaders.ts";
import { isUnrecoverableRefreshError } from "../services/tokenRefresh/shared.ts";
import { sanitizeCodexResponsesInput } from "../services/responsesInputSanitizer.ts";
import { applyReasoningInputPolicy } from "../services/reasoningInputPolicy.ts";
import { getForcedReasoningEffort } from "../utils/reasoningRuleContext.ts";
import { normalizeCodexVerbosity } from "../services/codexVerbosity.ts";
import { getThinkingBudgetConfig, ThinkingMode } from "../services/thinkingBudget.ts";
import { CORS_HEADERS } from "../utils/cors.ts";
import { projectCodexPublicError } from "../utils/codexPublicError.ts";
import { classifyProviderSafetyError } from "../utils/providerSafety.ts";
import { errorResponse } from "../utils/error.ts";
import {
  buildSyntheticResponsesFailureId,
  buildSyntheticResponsesFailedEvent,
} from "../utils/responsesSequence.ts";
import { inspectCodexSsePeek } from "./codex/ssePeekFailure.ts";
import { normalizeCodexResponsesInput } from "../utils/responsesInputNormalization.ts";
import * as prl from "../utils/providerRequestLogging.ts";
import { loadCodexWreqModule } from "./codex/wreqLoader.ts";
// Quota parsing/scheduling extracted to a pure leaf; re-exported for the
// Codex account module and tests.
export {
  type CodexQuotaSnapshot,
  parseCodexQuotaHeaders,
  getCodexResetTime,
  getCodexDualWindowCooldownMs,
} from "./codex/quota.ts";
import { isCodexFreePlan, normalizeCodexTools } from "./codex/tools.ts";
import { replaceUnsupportedImages } from "../utils/imageMimeFilter.ts";
import {
  ensureCodexCompactionReplayTools,
  isCodexCompactionWebReplay,
} from "./codex/compactionReplay.ts";
import { CODEX_ULTRA_ALIAS_MODELS, splitCodexReasoningSuffix } from "./codex/reasoningSuffix.ts";
import {
  applyCodexReasoningSelection,
  normalizeCodexSummaryStreamOptions,
} from "./codex/reasoningPolicy.ts";
import { repairMissingCodexToolCallOutputs } from "./codex/toolCallRepair.ts";
import { recoverCodexReasoningReplayRejection } from "./codex/reasoningReplayRejection.ts";
import { isCodexAppServerRequired } from "./codex/appServerTransport.ts";
export { isCodexAppServerRequired } from "./codex/appServerTransport.ts";
import { buildCodexBetaFeaturesHeader, CODEX_BETA_FEATURES_HEADER } from "./codex/betaFeatures.ts";
import { getResponsesSubpath } from "./codex/responsesSubpath.ts";
import { inlineCodexRemoteImages } from "./codex/remoteImages.ts";
import {
  codexPlaintextCollaborationEnabled,
  resolveCodexPlaintextCollaborationAlias,
  rewriteCodexCollaborationPayload,
  rewriteCodexCollaborationRequest,
  rewriteCodexCollaborationResponse,
} from "./codex/collaborationPlaintext.ts";
import { CodexAppServerExecutor } from "./codex-app-server.ts";
// Re-exported for external importers (tests + provider services).
export { isCodexFreePlan, normalizeCodexTools } from "./codex/tools.ts";
export { codexPlaintextCollaborationEnabled };

// ─── wreq-js lazy loader ───────────────────────────────────────────────────
// wreq-js is a Rust-native module that requires platform-specific .node binaries.
// Loading it eagerly crashes the server when the binary is missing (pnpm, Docker
// Alpine, unsupported architectures). We lazy-load with try/catch to gracefully
// fall back to HTTP transport when the WebSocket transport is unavailable.
type WreqWebSocket = {
  send: (data: string) => void;
  close: (code?: number, reason?: string) => void;
  onmessage: ((event: { data: unknown }) => void) | null;
  onerror: ((event: { message?: string }) => void) | null;
  onclose: ((event?: { code?: number; reason?: string }) => void) | null;
};
type WebsocketFn = (url: string, opts?: Record<string, unknown>) => Promise<WreqWebSocket>;
type ResponsesMessageInput = { role?: unknown; phase?: unknown; content?: unknown };

let _websocketFn: WebsocketFn | null = null;
let _wreqChecked = false;
let _websocketOverride: WebsocketFn | null | undefined;

function getCodexWebSocketTransport(): WebsocketFn | null {
  if (_websocketOverride !== undefined) return _websocketOverride;
  if (_wreqChecked) return _websocketFn;
  _wreqChecked = true;
  try {
    const mod = loadCodexWreqModule() as { websocket?: WebsocketFn };
    _websocketFn = typeof mod.websocket === "function" ? mod.websocket : null;
  } catch {
    console.warn("[codex] wreq-js import failed, websocket disabled");
    _websocketFn = null;
  }
  return _websocketFn;
}

export function __setCodexWebSocketTransportForTesting(
  websocket: WebsocketFn | null | undefined
): void {
  _websocketOverride = websocket;
}

// Exposed for the app-server transport, which needs the same wreq-js websocket
// factory (with the testing override honored) to open its JSON-RPC socket.
export function getCodexAppServerWebsocketTransport(): WebsocketFn | null {
  return getCodexWebSocketTransport();
}

function codexWebSocketUnavailableResponse(): Response {
  return new Response(
    JSON.stringify({
      error: {
        code: "wreq_unavailable",
        message:
          "Codex WebSocket transport unavailable: wreq-js native module is missing for this platform",
      },
    }),
    {
      status: 503,
      headers: {
        "Content-Type": "application/json",
        ...CORS_HEADERS,
      },
    }
  );
}

// ─── T09: Codex vs Spark Scope-Aware Rate Limiting ────────────────────────
// Codex has two independent quota pools: "codex" (standard) and "spark" (premium).
// Exhausting one should NOT block requests to the other.
// Ref: sub2api PR #1129 (feat(openai): split codex spark rate limiting from codex)
export { getCodexModelScope, getCodexRateLimitKey, type CodexQuotaScope };

const CODEX_FAST_WIRE_VALUE = "priority";
const CODEX_RESPONSES_WS_URL = "wss://chatgpt.com/backend-api/codex/responses";
const CODEX_RESPONSES_LITE_HEADER = "x-openai-internal-codex-responses-lite";
const CODEX_RESPONSES_LITE_WS_METADATA_KEY =
  "ws_request_header_x_openai_internal_codex_responses_lite";

// The official Codex client marks Responses Lite over an HTTP header or, for WebSocket
// requests, mirrors the same signal into client_metadata. Lite rejects parallel tool calls.
function isEnabledResponsesLiteFlag(value: unknown): boolean {
  return value === true || (typeof value === "string" && value.trim().toLowerCase() === "true");
}

function isCodexResponsesLiteRequest(
  bodyInput: unknown,
  clientHeaders?: Record<string, string> | null
): boolean {
  const hasLiteHeader = Object.entries(clientHeaders ?? {}).some(
    ([key, value]) =>
      key.toLowerCase() === CODEX_RESPONSES_LITE_HEADER && isEnabledResponsesLiteFlag(value)
  );
  if (hasLiteHeader) return true;

  if (!bodyInput || typeof bodyInput !== "object" || Array.isArray(bodyInput)) return false;
  const metadata = (bodyInput as Record<string, unknown>).client_metadata;
  if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) return false;

  return isEnabledResponsesLiteFlag(
    (metadata as Record<string, unknown>)[CODEX_RESPONSES_LITE_WS_METADATA_KEY]
  );
}

// Astra/Sol/Terra at "ultra" and Luna at "max" coordinate delegation to
// sub-agents via parallel tool calls (see the effort-clamp comment near clampEffort()).
// Responses Lite must not strip parallel_tool_calls for those model/effort combos, or
// delegation silently breaks while the request still returns HTTP 200 (issue #7821).
function isCodexDelegationDependentModel(model: unknown): boolean {
  const { baseModel, effort } = splitCodexReasoningSuffix(model);
  if (effort === "ultra" && CODEX_ULTRA_ALIAS_MODELS.has(baseModel)) return true;
  if (effort === "max" && baseModel === "gpt-5.6-luna") return true;
  return false;
}

function enforceCodexResponsesLiteParallelToolCalls(
  bodyInput: unknown,
  clientHeaders: Record<string, string> | null | undefined,
  model: unknown
): unknown {
  if (
    !isCodexResponsesLiteRequest(bodyInput, clientHeaders) ||
    !bodyInput ||
    typeof bodyInput !== "object" ||
    Array.isArray(bodyInput) ||
    isCodexDelegationDependentModel(model)
  ) {
    return bodyInput;
  }

  const body = bodyInput as Record<string, unknown>;
  if (body.parallel_tool_calls === false) return bodyInput;
  return { ...body, parallel_tool_calls: false };
}

export function getCodexUpstreamModel(model: unknown): string {
  return splitCodexReasoningSuffix(model).baseModel;
}

/**
 * Chat Completions translation lifts the first system/developer message into
 * `instructions` and drops it from `input`. GPT-5 and GPT-6.2 do not cache
 * `instructions`, so that hoist re-bills the system prompt on every turn.
 * Restore the text to the front of `input` as a developer message and keep
 * only the short neutral instructions the translated Codex path requires.
 */
function restoreHoistedInstructionsToInput(body: Record<string, unknown>): void {
  const instructions = body.instructions;
  if (typeof instructions !== "string") return;
  const trimmed = instructions.trim();
  if (!trimmed || trimmed === CODEX_CHAT_DEFAULT_INSTRUCTIONS) return;

  const item = {
    type: "message",
    role: "developer",
    content: [{ type: "input_text", text: instructions }],
    status: "completed",
  };
  if (Array.isArray(body.input)) body.input.unshift(item);
  else body.input = [item];
  body.instructions = CODEX_CHAT_DEFAULT_INSTRUCTIONS;
}

/**
 * Convert role=system messages in `input` to role=developer.
 *
 * GPT-5 and GPT-6.2 cache the serialized prefix of `input` (+ tools). The
 * `instructions` field is not in that key. `system` is rejected upstream, so
 * the role is rewritten in place and the text stays in `input`.
 *
 * Ref: https://community.openai.com/t/caching-is-borked-for-gpt-5-models/1359574
 * Ref: https://community.openai.com/t/no-caching-with-model-responses/1338627
 */
function convertSystemToDeveloperRole(body: Record<string, unknown>): void {
  if (!Array.isArray(body.input)) return;

  for (const itemValue of body.input) {
    if (!itemValue || typeof itemValue !== "object" || Array.isArray(itemValue)) {
      continue;
    }

    const item = itemValue as Record<string, unknown>;
    const role = typeof item.role === "string" ? item.role : "";
    const type = typeof item.type === "string" ? item.type : "";
    const isSystemMessage = role === "system" && (!type || type === "message");
    if (isSystemMessage) {
      item.role = "developer";
    }
  }
}

function stripOrphanedCodexFunctionCallOutputs(body: Record<string, unknown>): void {
  if (!Array.isArray(body.input)) return;
  const input = body.input;
  // A previous_response_id delegates history resolution to the upstream
  // Responses service, so a matching function_call may legitimately live in
  // that remote response rather than in the local input array.
  if (typeof body.previous_response_id === "string" && body.previous_response_id.trim()) return;

  const callIds = new Set<string>();
  let outputCount = 0;

  for (const item of input) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const record = item as Record<string, unknown>;

    if (record.type === "function_call" && typeof record.call_id === "string") {
      callIds.add(record.call_id);
    }

    if (Array.isArray(record.tool_calls)) {
      for (const toolCall of record.tool_calls) {
        if (!toolCall || typeof toolCall !== "object" || Array.isArray(toolCall)) continue;
        const toolCallId = (toolCall as Record<string, unknown>).id;
        if (typeof toolCallId === "string") {
          callIds.add(toolCallId);
        }
      }
    }

    if (record.type === "function_call_output") {
      outputCount++;
    }
  }

  if (outputCount === 0) return;
  const filteredInput = input.filter((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return true;
    const record = item as Record<string, unknown>;
    if (record.type === "function_call_output" && typeof record.call_id === "string") {
      return callIds.has(record.call_id);
    }
    return true;
  });

  const removedCount = input.length - filteredInput.length;
  body.input = filteredInput;
  if (removedCount > 0) {
    console.debug(
      `[Codex] stripOrphanedCodexFunctionCallOutputs: removed ${removedCount} orphaned function_call_output item(s)`
    );
  }
}

export function isCompactResponsesEndpoint(endpointPath: unknown): boolean {
  return getResponsesSubpath(endpointPath)?.toLowerCase() === "/compact";
}

function normalizeServiceTierValue(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const normalized = value.trim().toLowerCase();
  if (!normalized) return undefined;
  if (normalized === "fast") return CODEX_FAST_WIRE_VALUE;
  return normalized;
}

const CODEX_REASONING_ENCRYPTED_CONTENT_INCLUDE = "reasoning.encrypted_content";
const CODEX_DEFAULT_REASONING_SUMMARY = "auto";

function normalizeEffortValue(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const normalized = value.trim().toLowerCase();
  return normalized || undefined;
}

function ensureCodexReasoningSummary(body: Record<string, unknown>, skipDefaults = false): void {
  // #18124: a Chat-translated request for a safety-block model stays effort-only.
  if (skipDefaults) return;
  const reasoning =
    body.reasoning && typeof body.reasoning === "object" && !Array.isArray(body.reasoning)
      ? (body.reasoning as Record<string, unknown>)
      : null;
  if (!reasoning || normalizeEffortValue(reasoning.effort) === "none") return;

  if (!("summary" in reasoning)) {
    reasoning.summary = CODEX_DEFAULT_REASONING_SUMMARY;
  }

  if (!Array.isArray(body.include)) {
    body.include = [CODEX_REASONING_ENCRYPTED_CONTENT_INCLUDE];
    return;
  }

  if (!body.include.includes(CODEX_REASONING_ENCRYPTED_CONTENT_INCLUDE)) {
    body.include = [...body.include, CODEX_REASONING_ENCRYPTED_CONTENT_INCLUDE];
  }
}

// Set by the Chat -> Responses translator (#18124); see REASONING_SUMMARY_OPT_OUT_MARKER.
function consumeReasoningSummaryOptOutMarker(body: Record<string, unknown>): boolean {
  const marker = body._omnirouteSkipReasoningSummaryDefault;
  delete body._omnirouteSkipReasoningSummaryDefault;
  return marker === true;
}

function consumeResponsesStoreMarker(body: Record<string, unknown>): unknown {
  const marker = body._omnirouteResponsesStore;
  delete body._omnirouteResponsesStore;
  return marker;
}

/**
 * Global Codex WebSocket kill-switch (feature flag OMNIROUTE_CODEX_WS_ENABLED,
 * default ON). Fail-open: if the flag store is unreachable (e.g. DB not yet
 * ready), treat as enabled so codex routing is never broken by the read itself.
 */
function isCodexWsGloballyEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("OMNIROUTE_CODEX_WS_ENABLED");
  } catch {
    return true;
  }
}

export function isCodexResponsesWebSocketRequired(_model: string, credentials: unknown): boolean {
  // Global kill-switch (default ON). When disabled, Codex never uses the WS
  // transport — even per-connection codexTransport=websocket falls back to the
  // HTTP Responses SSE endpoint.
  if (!isCodexWsGloballyEnabled()) return false;
  // OmniRoute is an HTTP→SSE gateway — WebSocket transport is unnecessary and
  // breaks when upstream requests go through an HTTP proxy (403 on WS upgrade).
  // Default to the standard HTTP Responses SSE endpoint for all Codex models.
  // Users who need WebSocket can opt in via the provider codexTransport setting.
  const providerSpecificData =
    credentials && typeof credentials === "object"
      ? (credentials as { providerSpecificData?: Record<string, unknown> }).providerSpecificData
      : null;
  return !!(providerSpecificData?.codexTransport === "websocket" && getCodexWebSocketTransport());
}

function toStatusCode(value: unknown): number | null {
  if (typeof value === "number" && Number.isInteger(value) && value >= 400 && value <= 599) {
    return value;
  }
  if (typeof value === "string" && /^\d{3}$/.test(value.trim())) {
    const parsed = Number(value.trim());
    return parsed >= 400 && parsed <= 599 ? parsed : null;
  }
  return null;
}

function looksLikeQuotaOrRateLimit(code: string, type: string, message: string): boolean {
  const haystack = `${code} ${type} ${message}`.toLowerCase();
  return (
    haystack.includes("usage_limit_reached") ||
    haystack.includes("rate_limit") ||
    haystack.includes("rate limit") ||
    haystack.includes("quota") ||
    haystack.includes("too many requests") ||
    haystack.includes("limit has been reached") ||
    haystack.includes("limit reached")
  );
}

function toCodexResponseFailedEvent(parsed: Record<string, unknown>): Record<string, unknown> {
  const response =
    parsed.response && typeof parsed.response === "object" && !Array.isArray(parsed.response)
      ? (parsed.response as Record<string, unknown>)
      : null;
  const upstreamError =
    response?.error && typeof response.error === "object" && !Array.isArray(response.error)
      ? (response.error as Record<string, unknown>)
      : parsed.error && typeof parsed.error === "object" && !Array.isArray(parsed.error)
        ? (parsed.error as Record<string, unknown>)
        : parsed;
  const code =
    typeof upstreamError.code === "string"
      ? upstreamError.code
      : typeof upstreamError.type === "string"
        ? upstreamError.type
        : "upstream_error";
  const type = typeof upstreamError.type === "string" ? upstreamError.type : "";
  const message =
    typeof upstreamError.message === "string" && upstreamError.message.trim()
      ? upstreamError.message
      : "Codex upstream error";
  const explicitStatus =
    toStatusCode(parsed.status_code) ??
    toStatusCode(parsed.status) ??
    toStatusCode(response?.status_code) ??
    toStatusCode(response?.status) ??
    toStatusCode(upstreamError.status_code) ??
    toStatusCode(upstreamError.status);
  const safety = classifyProviderSafetyError({ status: explicitStatus, code, type, message });
  const statusCode =
    explicitStatus ??
    safety?.status ??
    // A full context window is the request's fault: Codex compacts on this code, not on a 502.
    (code === "context_length_exceeded"
      ? 400
      : looksLikeQuotaOrRateLimit(code, type, message)
        ? 429
        : null);
  const error: Record<string, unknown> = {
    ...projectCodexPublicError({ status: statusCode, code, type, message }),
  };

  if (statusCode !== null) error.status_code = statusCode;

  return buildSyntheticResponsesFailedEvent({
    id: typeof response?.id === "string" ? response.id : buildSyntheticResponsesFailureId(),
    status: "failed",
    error,
  });
}

// Drop non-standard `codex.*` SSE events (notably `codex.rate_limits`) from
// the Responses stream. These events are NOT part of the OpenAI Responses API
// — strict clients (e.g. the OpenAI SDK's `responses.stream()`) choke on the
// unknown event type / empty data field and tear the stream down, surfacing as
// 502 "Unknown error" / "Invalid state: Controller is already closed".
// Default ON (#11014). Opt out with 0/false/no/off if a client consumes them.
export function codexDropNonstandardEvents(): boolean {
  const v = process.env.OMNIROUTE_CODEX_DROP_NONSTANDARD_EVENTS;
  if (v === undefined || v.trim() === "") return true;
  const n = v.trim().toLowerCase();
  if (n === "0" || n === "false" || n === "no" || n === "off") return false;
  return true;
}

// SSE block filter for the HTTP Responses path (super.execute). The HTTP
// transport forwards the upstream stream verbatim — including the non-standard
// `event: codex.rate_limits` frame (no data line) — so the WS-only filter in
// encodeResponseSseEvent never runs for it. When the kill-switch is on, strip
// every `codex.*` event block from the byte stream before it reaches the client.
// Exported for unit testing (#4715). Strips `codex.*` SSE event blocks from a
// streaming Response when `codexDropNonstandardEvents()` is on (default, #11014).
// Pre-compiled: the filter's transform() runs on every chunk, so these were
// re-allocated per block/iteration before hoisting.
const CODEX_SSE_EVENT_LINE_RE = /^event:\s*(.+)$/m;
const CODEX_SSE_BLOCK_SEP_RE = /\r?\n\r?\n/;
export function filterNonstandardCodexSse(response: Response, assumeSse = false): Response {
  const contentType = response.headers.get("content-type") || "";
  const isSse = contentType.includes("text/event-stream") || (assumeSse && contentType === "");
  if (!response.body || !isSse) {
    return response;
  }
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";
  const dropBlock = (block: string): boolean => {
    const match = CODEX_SSE_EVENT_LINE_RE.exec(block);
    return !!match && match[1].trim().startsWith("codex.");
  };
  const transform = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      buffer += decoder.decode(chunk, { stream: true });
      while (true) {
        const separator = CODEX_SSE_BLOCK_SEP_RE.exec(buffer);
        if (!separator) break;
        const blockEnd = separator.index + separator[0].length;
        const block = buffer.slice(0, blockEnd);
        buffer = buffer.slice(blockEnd);
        if (!dropBlock(block)) controller.enqueue(encoder.encode(block));
      }
    },
    flush(controller) {
      if (buffer && !dropBlock(buffer)) controller.enqueue(encoder.encode(buffer));
    },
  });
  return new Response(response.body.pipeThrough(transform), {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}

/**
 * Codex Responses upstream sometimes leaves the HTTP connection open after
 * emitting a terminal event (such as `response.completed` with tool calls or
 * `response.incomplete`), sending keep-alive pings or idling until timeout.
 * That post-completion silence holds downstream chat completions / SSE streams
 * open, preventing clients (such as OpenCode or agent loops) from receiving
 * the final [DONE] marker and executing tool calls.
 *
 * Wrap the HTTP SSE response body to cleanly close the stream as soon as an
 * authoritative Responses terminal line has been forwarded to the client.
 */
export function terminateCodexHttpStreamOnTerminal(response: Response): Response {
  const contentType = response.headers.get("content-type") || "";
  if (!response.body || !contentType.includes("text/event-stream")) {
    return response;
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";
  let closed = false;

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        while (!closed) {
          const { done, value } = await reader.read();
          if (done) {
            buffer += decoder.decode();
            if (buffer.length > 0 && !closed) {
              controller.enqueue(encoder.encode(buffer));
            }
            if (!closed) {
              closed = true;
              controller.close();
            }
            return;
          }

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            controller.enqueue(encoder.encode(line + "\n"));
            if (isResponsesTerminalLine(line)) {
              closed = true;
              void reader.cancel().catch(() => undefined);
              controller.enqueue(encoder.encode("\n"));
              controller.close();
              return;
            }
          }
        }
      } catch (err) {
        if (!closed) {
          closed = true;
          controller.error(err);
        }
      }
    },
    cancel(reason) {
      closed = true;
      reader.cancel(reason).catch(() => undefined);
    },
  });

  return new Response(stream, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}

// ─── Sub-bug #3 of upstream decolua/9router#2452 (@ryanngit) ─────────────────
// Codex sometimes answers with HTTP 200 and a text/event-stream body whose
// payload carries a transient "model at capacity" / overloaded error mid-stream,
// e.g. { "error": { "message": "Selected model is at capacity..." } },
// server_is_overloaded, or service_unavailable_error. Left as a 200, this looks
// like a successful response to every caller — no retry, no circuit breaker, no
// combo/account fallback engages (open-sse/services/accountFallback.ts never
// sees a failure status). Peek the first few SSE bytes; when a transient-error
// signature is found, convert the response into a real 503 so account rotation
// kicks in. Otherwise re-assemble the stream from the peeked prefix + the
// remaining upstream body so the passthrough stays byte-identical.
// A capacity/overloaded rejection is delivered as the very first SSE event, so a
// small peek window is enough — this bounds how much of a legitimate response we
// buffer before giving up and passing the stream through unchanged.
const CODEX_SSE_PEEK_MAX_BYTES = 8192;

type CodexSseTransientErrorPeek =
  | {
      matched: string;
      message: string;
      replacementBody: null;
      timedOut?: false;
      modelUnavailable?: boolean;
    }
  | {
      matched: null;
      message: null;
      replacementBody: ReadableStream<Uint8Array> | null;
      timedOut?: boolean;
      modelUnavailable?: false;
    };

/**
 * Peek the first bytes of a Codex SSE response body looking for a transient
 * error embedded in an otherwise 200-OK stream. Exported for unit testing.
 * `timeoutMs` bounds EACH individual read (#8020) — defaults to
 * FETCH_BODY_TIMEOUT_MS; overridable so tests can settle fast/deterministically.
 */
export async function peekCodexSseTransientError(
  response: Response,
  timeoutMs: number = FETCH_BODY_TIMEOUT_MS,
  assumeSse = false
): Promise<CodexSseTransientErrorPeek> {
  const contentType = response.headers.get("content-type") || "";
  // #7536: check content-type BEFORE touching `response.body`. On the wreq-js
  // TLS-fingerprint transport (used by Codex), the Response is backed by a native
  // body handle and merely accessing `.body` disturbs it, so a downstream
  // `.text()` throws "Response body is already used". The Codex non-stream
  // upstream response has an empty content-type, so it must short-circuit here
  // WITHOUT reading `.body` — otherwise chatCore's readNonStreamingResponseBody
  // 502s. Only genuine SSE responses (which this peek intends to buffer) reach
  // the `.body` access below. When the request was explicitly streaming (assumeSse),
  // an empty content-type from chatgpt.com is treated as SSE.
  const isSse = contentType.includes("text/event-stream") || (assumeSse && contentType === "");
  if (!response.ok || !isSse || !response.body) {
    return { matched: null, message: null, replacementBody: null };
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  const chunks: Uint8Array[] = [];
  let text = "";
  let peekedBytes = 0;
  let decision: ReturnType<typeof inspectCodexSsePeek> = null;

  try {
    while (peekedBytes < CODEX_SSE_PEEK_MAX_BYTES) {
      const { done, value, timedOut } = await readCodexPeekChunk(reader, timeoutMs);
      if (timedOut) {
        return { matched: null, message: null, replacementBody: null, timedOut: true };
      }
      if (done) {
        // Preserve the existing EOF-only model-unavailable/fake-output handling,
        // but never inspect an unfinished JSON prefix as a failure declaration.
        decision = inspectCodexSsePeek(text + decoder.decode(), true);
        break;
      }
      if (!value) continue;
      chunks.push(value);
      // A single upstream chunk can exceed the peek budget. Retain its original
      // bytes for passthrough, but do not inspect or decode beyond that budget.
      const prefix = value.subarray(0, CODEX_SSE_PEEK_MAX_BYTES - peekedBytes);
      peekedBytes += prefix.byteLength;
      text += decoder.decode(prefix, { stream: true });
      decision = inspectCodexSsePeek(text);
      if (decision) break;
    }
  } catch (err) {
    console.warn(
      `[codex] peekCodexSseTransientError: read error, passing stream through: ${
        err instanceof Error ? err.message : String(err)
      }`
    );
  }

  if (decision?.kind === "failure") {
    try {
      await reader.cancel();
    } catch {
      // Upstream socket may already be closing; nothing to clean up.
    }
    return {
      matched: decision.matched,
      message: decision.message,
      replacementBody: null,
      modelUnavailable: decision.modelUnavailable === true,
    };
  }

  // Re-assemble the stream: peeked prefix chunks, then continue draining the
  // SAME reader we already hold. The previous code called reader.releaseLock()
  // and then response.body.getReader() a second time — but re-acquiring a reader
  // on an already-disturbed body throws "Response body is already used" on
  // undici (every non-stream Codex request 502'd, then got mis-classified as a
  // 60s rate limit). Keep the original reader; never touch response.body again.
  const upstreamReader = reader;
  const replacementBody = buildCodexTimeoutSafePassthroughBody(chunks, upstreamReader, timeoutMs);

  return { matched: null, message: null, replacementBody };
}

export function encodeResponseSseEvent(
  raw: string,
  collaborationAlias?: string | null
): { sse: string; terminal: boolean } {
  let eventType = "message";
  let payload = raw;
  let terminal = false;

  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.type === "string" && parsed.type.trim()) {
      eventType = parsed.type.trim();
      if (eventType === "error" || eventType === "response.failed") {
        const failed = toCodexResponseFailedEvent(parsed as Record<string, unknown>);
        payload = JSON.stringify(failed);
        eventType = "response.failed";
      } else if (collaborationAlias) {
        const rewritten = rewriteCodexCollaborationPayload(parsed, collaborationAlias);
        if (rewritten.changed) {
          payload = JSON.stringify(rewritten.payload);
        }
      }
      terminal = RESPONSES_TERMINAL_EVENT_TYPES.has(eventType);
    }
  } catch {
    console.warn("[codex] SSE payload parse failed, using raw payload");
    // Keep message as the generic SSE event for non-JSON upstream payloads.
  }

  // Env-gated: drop non-standard `codex.*` events (notably `codex.rate_limits`)
  // before they reach the client. They are NOT part of the OpenAI Responses API
  // and break strict consumers: the OpenAI SDK's responses.stream() chokes on
  // the unknown event type / empty data and tears the stream down, surfacing as
  // "Invalid state: Controller is already closed". The earlier empty-payload
  // check below never caught codex.rate_limits — over WS the frame carries a
  // non-empty JSON payload (`{"type":"codex.rate_limits", ...}`), so
  // `!payload.trim()` is false. Match by event type instead. Default ON via
  // OMNIROUTE_CODEX_DROP_NONSTANDARD_EVENTS (#11014); the HTTP transport is handled
  // separately by filterNonstandardCodexSse, since super.execute forwards the
  // upstream stream verbatim and never runs this function).
  if (eventType.startsWith("codex.") && codexDropNonstandardEvents()) {
    return { sse: "", terminal };
  }

  // Drop frames whose raw payload is empty (defensive; non-JSON / blank upstream
  // chunks). Frames that carry a payload are preserved.
  if (!payload.trim()) {
    return { sse: "", terminal };
  }

  return { sse: `event: ${eventType}\ndata: ${payload}\n\n`, terminal };
}

function toWebSocketUrl(url: string): string {
  // Symmetric scheme map that PRESERVES the caller's transport choice by
  // rewriting only the leading scheme: https→secure WS (production, e.g.
  // chatgpt.com), http→plain WS (local/dev only). Not a hardcoded cleartext
  // endpoint — the production codex upstream is the secure CODEX_RESPONSES_WS_URL.
  if (/^wss?:\/\//.test(url)) return url;
  if (url.startsWith("https:")) return url.replace(/^https:/, "wss:");
  if (url.startsWith("http:")) return url.replace(/^http:/, "ws:");
  return CODEX_RESPONSES_WS_URL;
}

function normalizeCodexWsHeaders(headers: Record<string, string>): Record<string, string> {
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

/** Same audio detection as the combo media admission (requestMediaRequirements). */
function requestCarriesAudio(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const { messages, input, contents, attachments } = body as Record<string, unknown>;
  return containsMediaKind([{ content: [messages, input, contents, attachments] }], "audio");
}

/**
 * Requests the app-server adapter cannot honor. It forwards neither service tiers nor
 * inline audio (only text and input_image parts), so refuse instead of silently
 * ignoring an API-key override (especially a cost-controlling Standard mode) or
 * dropping the audio from the turn (#23657 review).
 */
function codexAppServerRefusal(input: { credentials?: unknown; body?: unknown }) {
  const message = getApiKeyCodexServiceTier(input.credentials)
    ? "Forced API-key Codex service mode requires the HTTP or Responses WebSocket transport; the app-server transport cannot enforce it"
    : requestCarriesAudio(input.body)
      ? "Inline audio input requires the HTTP or Responses WebSocket transport; the app-server transport cannot forward it"
      : null;
  if (!message) return null;
  return {
    response: Response.json(buildErrorBody(400, message), { status: 400 }),
    url: "",
    headers: {},
    transformedBody: input.body,
  };
}

/**
 * Codex Executor - handles OpenAI Codex API (Responses API format)
 * Automatically injects default instructions if missing.
 * IMPORTANT: Includes chatgpt-account-id header for workspace binding.
 */
export class CodexExecutor extends BaseExecutor {
  private appServer: CodexAppServerExecutor | null = null;

  constructor() {
    super("codex", PROVIDERS.codex);
  }

  async execute(input: ExecuteInput) {
    const requestBody = enforceCodexResponsesLiteParallelToolCalls(
      input.body,
      input.clientHeaders,
      input.model
    );
    const requestInput = requestBody === input.body ? input : { ...input, body: requestBody };
    const fingerprintedCredentials = withCodexFingerprintCredentials(
      requestInput.credentials,
      requestInput.clientHeaders,
      requestInput.body
    );
    const headerCacheSessionId = readCodexCacheSessionHeader(requestInput.clientHeaders);
    const credentials = headerCacheSessionId
      ? {
          ...fingerprintedCredentials,
          providerSpecificData: {
            ...(fingerprintedCredentials?.providerSpecificData || {}),
            [CODEX_TRANSIENT_CACHE_SESSION_KEY]: headerCacheSessionId,
          },
        }
      : fingerprintedCredentials;
    const nextInput = { ...requestInput, credentials };
    const persistentIntent = parsePersistentModeIntent(nextInput.body);
    const forcedEffort = getForcedReasoningEffort(credentials);
    if (forcedEffort && !persistentIntent.active) {
      const nextBody =
        nextInput.body && typeof nextInput.body === "object"
          ? (nextInput.body as Record<string, unknown>)
          : {};
      nextInput.body = {
        ...nextBody,
        reasoning: {
          ...(nextBody.reasoning && typeof nextBody.reasoning === "object"
            ? nextBody.reasoning
            : {}),
          effort: forcedEffort,
        },
      };
    }

    const appServerRequired = isCodexAppServerRequired(nextInput.credentials);
    if (persistentIntent.active && !appServerRequired) {
      const invariantFailure = validateSharedPersistentInvariants(persistentIntent);
      const failure = invariantFailure ?? {
        ok: false as const,
        status: 400,
        code: "persistent_unsupported_transport" as const,
        message: `Codex OAuth HTTP/WebSocket does not support Persistent mode; use an eligible OpenAI Responses connection or codex-app-server >= ${CODEX_APP_SERVER_MIN_PERSISTENT_VERSION}.`,
      };
      return {
        response: Response.json(
          buildErrorBody(failure.status, failure.message, undefined, { code: failure.code }),
          { status: failure.status }
        ),
        url: "",
        headers: {},
        transformedBody: nextInput.body,
      };
    }

    if (isAstraRequest(nextInput.model)) {
      const selected = nextInput.credentials.astraCatalog;
      if (selected?.status === "available" && selected.revalidate)
        selected.status = await selected.revalidate(nextInput.credentials.connectionId);
      const reason = validateAstraRequest(
        nextInput,
        appServerRequired,
        getApiKeyCodexServiceTier(nextInput.credentials),
        getCodexRequestDefaults(nextInput.credentials.providerSpecificData).reasoningEffort,
        scopeCodexServiceTierDefault(
          getCodexRequestDefaults(nextInput.credentials.providerSpecificData).serviceTier,
          nextInput.model
        )
      );
      if (reason)
        return {
          response: Response.json(buildErrorBody(400, reason), { status: 400 }),
          url: "",
          headers: {},
          transformedBody: null,
        };
    }
    if (appServerRequired) {
      const refusal = codexAppServerRefusal(nextInput);
      if (refusal) return refusal;
      if (!this.appServer) {
        this.appServer = new CodexAppServerExecutor({
          websocketFn: getCodexAppServerWebsocketTransport(),
        });
      }
      return this.appServer.execute(nextInput);
    }

    try {
      nextInput.body = await inlineCodexRemoteImages(nextInput.body, nextInput.signal);
    } catch (error) {
      if (nextInput.signal?.aborted) throw error;
      return {
        response: errorResponse(
          HTTP_STATUS.BAD_REQUEST,
          "Could not fetch the public image URL in a Codex input_image."
        ),
        url: "",
        headers: {},
        transformedBody: null,
      };
    }

    const collaborationAlias = resolveCodexPlaintextCollaborationAlias(
      nextInput.body,
      nextInput.credentials?.providerSpecificData
    );

    await prepareCodexInferenceVersion(
      safeOutboundFetch,
      nextInput.clientHeaders,
      nextInput.signal
    );

    if (!isCodexResponsesWebSocketRequired(nextInput.model, nextInput.credentials)) {
      const replay = await recoverCodexReasoningReplayRejection(
        await super.execute(nextInput),
        nextInput.body,
        (body) => super.execute({ ...nextInput, body }),
        input.log
      );
      const httpResult = replay.result;
      if (replay.rejected) return httpResult;
      if (codexDropNonstandardEvents()) {
        const resp = (httpResult as { response?: Response }).response;
        if (resp?.body) {
          (httpResult as { response: Response }).response = filterNonstandardCodexSse(
            resp,
            input.stream === true
          );
        }
      }
      const resp = (httpResult as { response?: Response }).response;
      if (resp) {
        const peek = await peekCodexSseTransientError(resp, undefined, input.stream === true);
        if (peek.modelUnavailable) {
          // Model + account scoped: a 400 lets isModelScoped400 lock the model on this
          // connection and advance the combo; a 503 would feed the provider breaker.
          input.log?.warn?.(
            "FALLBACK",
            `CODEX | 200-OK SSE reported model unavailable "${peek.matched}" — converting to 400`
          );
          (httpResult as { response: Response }).response = errorResponse(
            HTTP_STATUS.BAD_REQUEST,
            peek.message
          );
        } else if (peek.matched) {
          input.log?.warn?.(
            "RETRY",
            `CODEX | 200-OK SSE carried transient error "${peek.matched}" — converting to 503 for account fallback`
          );
          (httpResult as { response: Response }).response = errorResponse(
            HTTP_STATUS.SERVICE_UNAVAILABLE,
            peek.message,
            peek.matched === "server_is_overloaded" ? { code: peek.matched } : undefined
          );
        } else if (peek.timedOut) {
          // #8020: the peek's first-chunk read never returned (upstream body went
          // silent). Convert to a bounded 504 instead of letting the caller hang.
          input.log?.warn?.(
            "TIMEOUT",
            "CODEX | 200-OK SSE peek read timed out — upstream body stalled, returning 504"
          );
          (httpResult as { response: Response }).response = errorResponse(
            HTTP_STATUS.GATEWAY_TIMEOUT,
            "Upstream Codex SSE body read timed out"
          );
        } else if (peek.replacementBody) {
          (httpResult as { response: Response }).response = new Response(peek.replacementBody, {
            status: resp.status,
            statusText: resp.statusText,
            headers: resp.headers,
          });
        }
      }
      const finalResp = (httpResult as { response?: Response }).response;
      if (
        finalResp?.ok &&
        finalResp.body &&
        finalResp.headers.get("content-type")?.includes("text/event-stream")
      ) {
        (httpResult as { response: Response }).response =
          terminateCodexHttpStreamOnTerminal(finalResp);
      }
      if (collaborationAlias) {
        const respToRewrite = (httpResult as { response?: Response }).response;
        if (respToRewrite?.ok) {
          (httpResult as { response: Response }).response = rewriteCodexCollaborationResponse(
            respToRewrite,
            collaborationAlias,
            input.stream === true
          );
        }
      }
      return httpResult;
    }

    const url = CODEX_RESPONSES_WS_URL;
    // Same identity inputs as the HTTP path (base.ts): the client's session headers and body.
    const headers = normalizeCodexWsHeaders(
      this.buildHeaders(
        nextInput.credentials,
        true,
        nextInput.clientHeaders,
        nextInput.model,
        undefined,
        nextInput.body
      )
    );
    mergeUpstreamExtraHeaders(headers, nextInput.upstreamExtraHeaders);

    const transformedBody = (await this.transformRequest(
      nextInput.model,
      nextInput.body,
      true,
      nextInput.credentials
    )) as Record<string, unknown>;
    applyCodexCacheSessionHeader(headers, transformedBody, nextInput.credentials);
    // transformRequest has resolved the catalog ID. Preserve literal suffixed IDs.
    transformedBody.model ||= getCodexUpstreamModel(nextInput.model);
    delete transformedBody.stream;
    delete transformedBody.stream_options;

    const bodyString = JSON.stringify({
      type: "response.create",
      ...transformedBody,
    });

    const websocketFn = getCodexWebSocketTransport();
    if (!websocketFn) {
      return {
        response: codexWebSocketUnavailableResponse(),
        url,
        headers,
        transformedBody,
      };
    }

    const encoder = new TextEncoder();
    let closed = false;
    let ws: WreqWebSocket | null = null;
    let streamController: ReadableStreamDefaultController<Uint8Array> | null = null;

    const closeUpstream = (reason: string) => {
      try {
        ws?.close(1000, reason);
      } catch {
        console.warn("[codex] closeUpstream: socket close race ignored");
        // ignore close races
      }
    };

    const cleanupWsListeners = () => {
      if (ws) {
        ws.onmessage = null;
        ws.onerror = null;
        ws.onclose = null;
      }
    };

    let abortHandler: (() => void) | null = null;
    const removeAbortListener = () => {
      if (!abortHandler) return;
      nextInput.signal?.removeEventListener("abort", abortHandler);
      abortHandler = null;
    };

    const finishStream = ({
      reason,
      emitDone = true,
      closeController = true,
      closeSocket = true,
    }: {
      reason: string;
      emitDone?: boolean;
      closeController?: boolean;
      closeSocket?: boolean;
    }) => {
      if (closed) return;
      closed = true;
      removeAbortListener();
      cleanupWsListeners();
      if (closeSocket) closeUpstream(reason);

      const controller = streamController;
      if (!controller || !closeController) return;
      if (emitDone) {
        try {
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        } catch {
          console.warn("[codex] finishStream: failed to enqueue [DONE]");
          // The downstream may already have gone away.
        }
      }
      try {
        controller.close();
      } catch {
        console.warn("[codex] finishStream: failed to close controller");
        // The controller may already be closed.
      }
    };

    const failController = (code: string, message: string) => {
      if (closed) return;
      nextInput.log?.warn?.("CODEX", `WebSocket stream failed (${code}): ${message}`);
      const controller = streamController;
      const payload = JSON.stringify(
        buildSyntheticResponsesFailedEvent({
          // #15202: the WebSocket failure path has no upstream id to preserve, so it
          // must synthesize a string id instead of emitting `id: null`.
          id: buildSyntheticResponsesFailureId(),
          status: "failed",
          error: projectCodexPublicError({ status: 502, code, type: "provider_error" }),
        })
      );
      try {
        controller?.enqueue(encoder.encode(`event: response.failed\ndata: ${payload}\n\n`));
      } catch {
        console.warn("[codex] failController: failed to enqueue response.failed");
        // Downstream closed before the failure could be delivered.
      }
      finishStream({ reason: "upstream_failed" });
    };

    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        streamController = controller;
        abortHandler = () => {
          finishStream({ reason: "client_aborted" });
        };
        nextInput.signal?.addEventListener("abort", abortHandler, { once: true });

        try {
          ws = await websocketFn(toWebSocketUrl(url), {
            browser: newestChromeProfile(),
            os: "windows",
            headers,
          });
          if (closed) return;
          if (nextInput.signal?.aborted) {
            finishStream({ reason: "client_aborted" });
            return;
          }
          ws.onmessage = (event) => {
            if (closed) return;
            const raw =
              typeof event.data === "string"
                ? event.data
                : Buffer.from(event.data as Buffer).toString("utf8");
            const sseEvent = encodeResponseSseEvent(raw, collaborationAlias);
            if (closed) return;
            // Filtered events (codex.* / empty payload) return an empty `sse` —
            // skip them so no empty frame reaches the client.
            if (sseEvent.sse) {
              try {
                controller.enqueue(encoder.encode(sseEvent.sse));
              } catch {
                finishStream({
                  reason: "downstream_closed",
                  emitDone: false,
                  closeController: false,
                });
                return;
              }
            }
            if (sseEvent.terminal) {
              finishStream({ reason: "terminal_event" });
            }
          };
          ws.onerror = (event) => {
            failController(
              "upstream_websocket_error",
              event.message || "Codex upstream WebSocket error"
            );
          };
          ws.onclose = (event) => {
            // A close after a terminal event already finished the stream — no-op.
            // A close before any terminal event means the upstream died mid-response:
            // emit a terminal response.failed instead of ending the client stream as
            // if it completed normally (silent truncation).
            if (closed) return;
            cleanupWsListeners();
            const closeDetail = event
              ? ` (code ${event.code ?? "unknown"}${event.reason ? `: ${event.reason}` : ""})`
              : "";
            failController(
              "upstream_websocket_closed",
              `Codex upstream WebSocket closed before a terminal response event${closeDetail}`
            );
          };
          if (!closed) {
            await prl.captureCurrentProviderBody(url, headers, bodyString, nextInput.log);
            ws.send(bodyString);
          }
        } catch (error) {
          failController(
            "upstream_websocket_connect_failed",
            error instanceof Error ? error.message : String(error)
          );
        }
      },
      cancel() {
        finishStream({ reason: "client_cancelled", emitDone: false, closeController: false });
      },
    });

    return {
      response: new Response(stream, {
        status: 200,
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      }),
      url,
      headers,
      transformedBody,
    };
  }

  buildUrl(
    model: string,
    stream: boolean,
    urlIndex = 0,
    credentials: ProviderCredentials | null = null
  ) {
    void model;
    void stream;
    void urlIndex;

    const responsesSubpath = getResponsesSubpath(credentials?.requestEndpointPath);
    if (responsesSubpath !== null) {
      const baseUrl = String(this.config.baseUrl || "").replace(/\/$/, "");
      if (baseUrl.endsWith("/responses")) {
        return `${baseUrl}${responsesSubpath}`;
      }
      return `${baseUrl}/responses${responsesSubpath}`;
    }

    return super.buildUrl(model, stream, urlIndex, credentials);
  }

  /**
   * Codex Responses endpoint is SSE-first.
   * Always request event-stream from upstream, even when client requested stream=false.
   * Includes chatgpt-account-id header for strict workspace binding.
   */
  buildHeaders(
    credentials: ProviderCredentials,
    _stream = true,
    clientHeaders?: Record<string, string> | null,
    model?: string,
    health?: Record<string, KeyHealth>,
    body?: unknown
  ) {
    const isCompactRequest = isCompactResponsesEndpoint(credentials?.requestEndpointPath);
    const headers = super.buildHeaders(
      credentials,
      isCompactRequest ? false : true,
      clientHeaders,
      model,
      health
    );

    // Forward the CALLER's own Codex client version upstream instead of a pinned
    // default. The ChatGPT backend gates newer models on the reported client
    // version (e.g. "The 'gpt-6-astra' model requires a newer version of Codex"),
    // so a hardcoded value silently rots whenever the user upgrades their CLI.
    // Falls back to the configured/default version when the caller sends none.
    const clientVersion = resolveCodexAdvertisedVersion(clientHeaders);
    headers.Version = clientVersion;
    setUserAgentHeader(headers, getCodexUserAgent(clientVersion));

    // Add workspace binding header if workspaceId is persisted.
    // A personal access token stores the account id under chatgptAccountId;
    // the helper fills that gap and adds the FedRAMP header when required.
    const workspaceId = credentials?.providerSpecificData?.workspaceId;
    if (typeof workspaceId === "string" && workspaceId) {
      headers["chatgpt-account-id"] = workspaceId;
    }
    applyCodexAccountHeaders(headers, credentials?.providerSpecificData);
    applyCodexResidencyHeader(headers, credentials?.accessToken);
    const clientIdentity = credentials?.providerSpecificData?.codexClientIdentity as
      CodexClientIdentity | null | undefined;
    const originalIdentityHeaders = credentials?.providerSpecificData
      ?.codexOriginalIdentityHeaders as Record<string, string> | null | undefined;
    const turnStateEcho = credentials?.providerSpecificData?.codexTurnStateEcho;

    // Originator header — identifies the client type to the Codex backend.
    // Ref: openai/codex login/src/auth/default_client.rs DEFAULT_ORIGINATOR = "codex_cli_rs"
    headers["originator"] = CODEX_CLI_RS_ORIGINATOR;

    // x-codex-beta-features: preserve the caller's feature advertisement and always
    // include remote_compaction_v2 (the in-band compaction_trigger Responses protocol).
    // Native clients send it on every request; dropping it in a gateway breaks native
    // remote compaction for Codex/ChatGPT OAuth sessions.
    headers[CODEX_BETA_FEATURES_HEADER] = buildCodexBetaFeaturesHeader(clientHeaders);

    // session_id header — the CLIENT's own session (the official Codex client sends its
    // conversation_id). Never the account-wide workspaceId: that presented every
    // conversation on an account to the backend as one session. Converged identity below
    // still owns this header when fingerprint convergence is enabled.
    // Without a client session, applyCodexCacheSessionHeader() fills it after the transform.
    // It also replaces a session id that a client without an envelope must not send.
    const requestSessionId = this.getClientRequestSessionId(credentials, clientHeaders, body);
    if (requestSessionId) {
      headers["session_id"] = requestSessionId;
      // The ChatGPT backend routes its prompt cache on the dashed `session-id` (codex-rs
      // codex-api headers.rs); without convergence only the underscore spelling went out.
      // Same value, never the workspace id. Native and converged identity below still win.
      headers["session-id"] = requestSessionId;
    }
    applyCodexOriginalIdentityHeaders(headers, originalIdentityHeaders);
    applyCodexClientIdentityHeaders(headers, clientIdentity);

    // x-codex-turn-state: forward the client's echo when the provenance guard
    // (in withCodexFingerprintCredentials) cleared it as same-account. The
    // blob is account-bound; a stripped (absent) value must stay absent.
    if (typeof turnStateEcho === "string" && turnStateEcho) {
      headers["x-codex-turn-state"] = turnStateEcho;
    }

    return headers;
  }

  /**
   * Headers for the Responses WebSocket bridge. A client that is not Codex gets no identity
   * envelope there, so its session headers for the prompt cache are built as on HTTP.
   */
  buildBridgeHeaders(
    credentials: ProviderCredentials,
    client: { clientHeaders: Record<string, string>; body: unknown; transformedBody: unknown }
  ): Record<string, string> {
    if (!isCodexIdentityWithheld(credentials.providerSpecificData)) {
      // Do not pass caller headers into the identity-bearing buildHeaders path (that
      // would change its session identity), but preserve the beta feature advertisement.
      const headers = this.buildHeaders(credentials, true);
      headers[CODEX_BETA_FEATURES_HEADER] = buildCodexBetaFeaturesHeader(client.clientHeaders);
      return headers;
    }
    const headers = this.buildHeaders(
      credentials,
      true,
      client.clientHeaders,
      undefined,
      undefined,
      client.body
    );
    applyCodexCacheSessionHeader(headers, client.transformedBody, credentials);
    return headers;
  }

  /**
   * The session the client itself presented: a session header/alias first, then the
   * outbound `prompt_cache_key` unless that is only the account-wide workspace fallback.
   * Ref: openai/codex codex-api/src/requests/headers.rs build_conversation_headers()
   */
  private getClientRequestSessionId(
    credentials: ProviderCredentials | null | undefined,
    clientHeaders: Record<string, string> | null | undefined,
    body: unknown
  ): string | null {
    const fromHeaders = getCodexClientSessionId(clientHeaders);
    if (fromHeaders) return fromHeaders;
    const record = body && typeof body === "object" ? (body as Record<string, unknown>) : null;
    // OmniRoute's synthesized authenticated-session key is not the client's session:
    // only a client-presented session may become the upstream session_id (#21317).
    if (isSynthesizedSessionPromptCacheKey(record?.prompt_cache_key)) return null;
    const cacheKey = normalizeCodexSessionId(record?.prompt_cache_key);
    const workspace = normalizeCodexSessionId(credentials?.providerSpecificData?.workspaceId);
    return cacheKey && cacheKey !== workspace ? cacheKey : null;
  }

  /**
   * Derive a stable per-conversation key for prompt cache affinity (#1643, #21077).
   * Priority: explicit body key/session → inbound client session headers / preserved
   * Claude metadata → deterministic per-conversation UUID → workspaceId (last resort).
   * Ref: openai/codex core/src/client.rs line 853
   */
  private getPromptCacheSessionId(
    credentials: ProviderCredentials | null | undefined,
    body: Record<string, unknown> | null
  ): string | null {
    return resolveCodexPromptCacheKey(credentials, body);
  }

  needsRefresh(credentials?: ProviderCredentials | null) {
    if (isCodexPatCredentials(credentials)) return false;
    return super.needsRefresh(credentials);
  }

  /**
   * Refresh Codex OAuth credentials when a 401 is received.
   * OpenAI uses rotating (one-time-use) refresh tokens — if the token was already
   * consumed by a concurrent refresh, this returns null to signal re-auth is needed.
   *
   * Fixes #251: After a server restart/upgrade, previously cached access tokens may
   * have expired or become invalid. chatCore.ts calls this on 401; previously the
   * base class returned null causing the request to fail instead of refreshing.
   * A stored personal access token never enters this exchange.
   */
  async refreshCredentials(credentials: ProviderCredentials, log?: ExecutorLog | null) {
    if (isCodexPatCredentials(credentials)) {
      log?.warn?.("TOKEN_REFRESH", CODEX_PAT_REPLACEMENT_MESSAGE);
      return null;
    }
    if (!credentials?.refreshToken) {
      log?.warn?.("TOKEN_REFRESH", "Codex: no refresh token available, re-authentication required");
      return null;
    }
    const result = await getAccessToken("codex", credentials, log);
    if (!result) {
      log?.warn?.("TOKEN_REFRESH", "Codex: token refresh failed — re-authentication required");
      return null;
    }
    if (result.error) {
      log?.warn?.(
        "TOKEN_REFRESH",
        `Codex: token refresh failed (${result.error}) — re-authentication required`
      );
      // A dead refresh token is terminal for this connection, not a provider
      // outage: surface it so the retry helper skips retries and leaves the
      // provider breaker alone. Other connections keep serving (the proactive
      // path drops this shape before spreading it onto live credentials).
      if (isUnrecoverableRefreshError(result)) return result;
      // Return null (not the error-only object): base.ts spreads any truthy
      // result onto activeCredentials and persists it via onCredentialsRefreshed.
      // Spreading `{ error }` would keep the stale/expired accessToken in place
      // and write garbage to the connection. Returning null leaves the original
      // credentials untouched so the upstream 401/403 drives the proper
      // re-auth / mark-expired path instead.
      return null;
    }
    return result;
  }

  /**
   * Transform request before sending - inject default instructions if missing
   */
  transformRequest(
    model: string,
    bodyInput: unknown,
    stream: boolean,
    credentials: ProviderCredentials
  ) {
    void stream;
    // Preserve caller-owned inputs while avoiding a deep clone of large histories.
    // normalizeCodexResponsesInput below makes fresh input items before mutation.
    const body = copyCodexRequestForMutation(bodyInput);

    const nativeCodexPassthrough = body?._nativeCodexPassthrough === true;
    const isCompactRequest = isCompactResponsesEndpoint(credentials?.requestEndpointPath);
    ensureCodexCompactionReplayTools(body, isCompactRequest);
    const requestDefaults = getCodexRequestDefaults(credentials?.providerSpecificData);
    const thinkingBudgetConfig = getThinkingBudgetConfig();
    const allowConnectionReasoningDefaults = thinkingBudgetConfig.mode === ThinkingMode.PASSTHROUGH;
    consumeResponsesStoreMarker(body);
    const skipReasoningSummaryDefaults = consumeReasoningSummaryOptOutMarker(body);

    // Codex /responses rejects stream=false, but /responses/compact rejects the stream field entirely.
    if (isCompactRequest) {
      delete body.stream;
      delete body.stream_options;
      delete body.client_metadata;
      delete body.include;
    } else {
      body.stream = true;
      normalizeCodexSummaryStreamOptions(body);
    }
    delete body._nativeCodexPassthrough;

    const connectionServiceTier = scopeCodexServiceTierDefault(requestDefaults.serviceTier, model);
    const requestServiceTier =
      getApiKeyCodexServiceTier(credentials) ?? normalizeServiceTierValue(body.service_tier);
    if (requestServiceTier) {
      body.service_tier = requestServiceTier;
    } else if (connectionServiceTier) {
      body.service_tier = connectionServiceTier;
    }

    // Issue #1832 & #1853: Map messages to input for clients like Cursor 5.5 that use responses/compact but send messages instead of input.
    // This MUST run before convertSystemToDeveloperRole.
    if (!body.input && Array.isArray(body.messages)) {
      body.input = body.messages.map((msg: ResponsesMessageInput) => ({
        type: "message",
        role: typeof msg.role === "string" ? msg.role : "user",
        ...(typeof msg.phase === "string" ? { phase: msg.phase } : {}),
        content:
          typeof msg.content === "string"
            ? [{ type: "input_text", text: msg.content }]
            : Array.isArray(msg.content)
              ? msg.content.map((contentPart: unknown) => {
                  if (
                    contentPart &&
                    typeof contentPart === "object" &&
                    !Array.isArray(contentPart) &&
                    (contentPart as Record<string, unknown>).type === "text"
                  ) {
                    return {
                      type: "input_text",
                      text: (contentPart as Record<string, unknown>).text,
                    };
                  }
                  return contentPart;
                })
              : [],
      }));
    } else if (!body.input && typeof body.prompt === "string" && body.prompt.trim()) {
      // Issue #1872: Cursor occasionally passes the request as `prompt` instead of `messages`.
      body.input = [
        {
          type: "message",
          role: "user",
          content: [{ type: "input_text", text: body.prompt }],
        },
      ];
    } else if (!body.input && Array.isArray(body.prompt)) {
      body.input = body.prompt.map((p: unknown) => ({
        type: "message",
        role: "user",
        content: [{ type: "input_text", text: typeof p === "string" ? p : JSON.stringify(p) }],
      }));
    }

    normalizeCodexResponsesInput(body);

    sanitizeCodexResponsesInput(body, nativeCodexPassthrough);
    stripOrphanedCodexFunctionCallOutputs(body);
    repairMissingCodexToolCallOutputs(body);

    // ── Cache-aware system prompt handling (both paths) ──
    //
    // Convert system → developer role IN-PLACE so system prompts remain in the
    // `input` array where they contribute to the automatic prompt cache prefix.
    // The `instructions` field is NOT included in the cache key for GPT-5 models.
    //
    // This applies to BOTH native passthrough (Responses API) and translated
    // (Chat Completions) paths. Previously the translated path used
    // hoistSystemMessagesToInstructions() which moved system content out of
    // `input` and into `instructions`, destroying cache eligibility.
    //
    // Ref: PR #1346 (original fix for passthrough only)
    convertSystemToDeveloperRole(body);

    // Passthrough forwards the client's own `instructions` (or their absence): native Codex
    // 0.166+ sends none and the backend accepts that, so injecting a placeholder made
    // OmniRoute's wire differ from the same client talking to Codex directly.
    // Translated clients (OpenCode, SDKs) are not Codex CLI: never give them the Codex CLI
    // persona (whose approval/sandbox rules tell the model to work around constraints). The
    // Chat Completions translator still puts the client system prompt in `instructions`.
    // GPT-6.2 does not cache that field, so the translated path moves it back to `input`.
    if (!nativeCodexPassthrough) {
      restoreHoistedInstructionsToInput(body);
      if (
        !body.instructions ||
        (typeof body.instructions === "string" && body.instructions.trim() === "")
      ) {
        body.instructions = CODEX_CHAT_DEFAULT_INSTRUCTIONS;
      }
    }

    // Store: regular Codex Responses rejects store=true with
    // "Store must be set to false", while /responses/compact rejects the
    // store field entirely. Native Codex OAuth accounts always get
    // store=false; the opt-in is only meaningful for API-key Codex accounts
    // that support persistence.
    // Ref: sub2api openai_codex_transform.go line 75-80
    const explicitStoreSetting =
      credentials?.providerSpecificData &&
      typeof credentials.providerSpecificData === "object" &&
      !Array.isArray(credentials.providerSpecificData)
        ? credentials.providerSpecificData.openaiStoreEnabled
        : undefined;
    const oauthCodexCredentials = Boolean(credentials?.accessToken);
    const canUseStoreOptIn = Boolean(credentials?.apiKey) && !oauthCodexCredentials;
    if (isCompactRequest) {
      delete body.store;
    } else if (explicitStoreSetting === true && canUseStoreOptIn) {
      body.store = true;
    } else {
      // The native Codex backend rejects store=true ("Store must be set to
      // false"); an OAuth connection can carry a persisted opt-in from an
      // imported or previously-edited profile, so ignore it here.
      body.store = false;
    }

    // Codex Responses only supports function tools with non-empty names.
    // Cursor may include custom tools (e.g. ApplyPatch) that work locally but are
    // invalid upstream, and translation bugs can leave orphaned/empty tool_choice names.
    normalizeCodexTools(body, {
      // gpt-5.3-codex-spark (and other Spark-scope models) reject image_generation
      // upstream even on paid-plan accounts, so drop it independent of plan (#6651).
      dropImageGeneration:
        isCodexFreePlan(credentials?.providerSpecificData) || getCodexModelScope(model) === "spark",
      preserveCustomTools: nativeCodexPassthrough,
      preserveWebSearchPreviewVersion: isCodexCompactionWebReplay(body),
      defaultFunctionStrict: nativeCodexPassthrough ? undefined : false,
    });

    // #24229: opt-in plaintext collaboration rewrite so Codex multi_agent_v2
    // sub-agents routed to non-Codex providers receive unencrypted tasks.
    rewriteCodexCollaborationRequest(body, credentials?.providerSpecificData);

    // Issue #806: Even for native passthrough, some clients (purist completions) might indiscriminately inject
    // a `messages` or `prompt` array which the strict Codex Responses schema rejects.
    delete body.messages;
    delete body.prompt;

    applyCodexReasoningSelection(
      model,
      body,
      credentials.providerSpecificData?._omnirouteCodexThinking,
      allowConnectionReasoningDefaults ? requestDefaults.reasoningEffort : undefined,
      allowConnectionReasoningDefaults,
      getForcedReasoningEffort(credentials)
    );
    // Native passthrough keeps the client's reasoning object as sent (a summary it did not
    // ask for is a rewrite); translated clients get summaries unless #18124 opted them out.
    if (!nativeCodexPassthrough) ensureCodexReasoningSummary(body, skipReasoningSummaryDefaults);
    if (isCompactRequest) {
      delete body.include;
    }
    delete body.reasoning_effort;

    // Remove unsupported token limit parameters BEFORE the passthrough return.
    // Codex API rejects both max_tokens and max_output_tokens regardless of
    // whether the request came via native passthrough or translation.
    delete body.max_tokens;
    delete body.max_output_tokens;
    // VS Code Copilot BYOK Responses requests include `truncation` (for example
    // "auto" or "disabled"). The Codex /responses backend currently rejects this
    // field entirely with 400 Unsupported parameter: truncation, so strip it for
    // both native passthrough and translated requests.
    delete body.truncation;
    delete body.background; // Droid CLI sends this but Codex Responses API rejects it

    // applyCodexReasoningSelection already replaced body.model with the suffix-free base id.
    stripCodexPassthroughRejectedParams(typeof body.model === "string" ? body.model : model, body);

    // Inject prompt_cache_key for Codex prompt caching.
    // The official Codex client sets this to conversation_id (a stable UUID per session).
    // Ref: openai/codex core/src/client.rs line 853:
    //   let prompt_cache_key = Some(self.client.state.conversation_id.to_string());
    // IMPORTANT: Capture session/conversation IDs BEFORE deletion below (#1643, #21077).
    const resolvedPromptCacheKey = this.getPromptCacheSessionId(credentials, body);
    if (resolvedPromptCacheKey) {
      body.prompt_cache_key = resolvedPromptCacheKey;
    }
    if (!isCompactRequest) {
      applyCodexClientMetadata(
        body,
        credentials?.providerSpecificData?.codexClientIdentity as
          CodexClientIdentity | null | undefined
      );
    }

    // Delete session_id and conversation_id from the body.
    // These are often injected by OmniRoute's fallback logic for store=true,
    // but the upstream Codex API strictly rejects them as unsupported parameters.
    delete body.session_id;
    delete body.conversation_id;

    applyReasoningInputPolicy(body, "responses", {
      provider: "codex",
      preserveWebSearchCalls: isCodexCompactionWebReplay(body),
      preserveEncryptedReasoning:
        credentials?.providerSpecificData?.preserveEncryptedReasoning === true,
    });

    const imageFiltered = replaceUnsupportedImages(body, "codex");
    if (imageFiltered !== body) body.input = imageFiltered.input;
    neutraliseHarmonyTokensInBody(body);

    if (nativeCodexPassthrough) {
      return body;
    }

    // GPT-5 verbosity: fold Chat-style `verbosity` / Responses `text.verbosity` into a
    // single validated `text:{verbosity}` so the allowlist below (which now permits
    // `text`) lets it reach upstream instead of dropping it silently.
    normalizeCodexVerbosity(body);

    // Issue #2608: Use an allowlist of known Responses API fields instead of a
    // denylist of Chat Completions fields. The denylist approach missed fields
    // like `stop`, `response_format`, `logit_bias`, `function_call`, `functions`,
    // `max_completion_tokens`, and `parallel_tool_calls` — causing gpt-5.5 to
    // reject with "routing_unsupported" (400). An allowlist is future-proof:
    // any unknown field from Chat Completions (or other formats) is stripped.
    const RESPONSES_API_ALLOWLIST = new Set([
      "model",
      "input",
      "instructions",
      "tools",
      "tool_choice",
      "stream",
      "stream_options",
      "store",
      "reasoning",
      "service_tier",
      "include",
      "previous_response_id",
      "prompt_cache_key",
      "client_metadata",
      // GPT-5 output verbosity ({ verbosity } — normalized above by normalizeCodexVerbosity).
      "text",
      // Responses Lite (#7171/#7821/#11707): enforceCodexResponsesLiteParallelToolCalls()
      // forces this field on the translated (non-_nativeCodexPassthrough) path too — it
      // must survive this allowlist filter or upstream rejects with "X-OpenAI-Internal-
      // Codex-Responses-Lite requires `parallel_tool_calls` to be false."
      "parallel_tool_calls",
      // Internal markers used by OmniRoute pipeline
      "_omnirouteResponsesStore",
    ]);

    for (const key of Object.keys(body)) {
      if (!RESPONSES_API_ALLOWLIST.has(key)) {
        delete body[key];
      }
    }

    return body;
  }
}
