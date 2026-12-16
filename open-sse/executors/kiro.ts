import { readResponseTextWithinCap } from "../utils/responseBodyCap.ts";
import { sanitizeErrorMessage } from "../utils/error.ts";
import {
  BaseExecutor,
  mergeUpstreamExtraHeaders,
  type ExecuteInput,
  type ExecutorLog,
  type ProviderCredentials,
} from "./base.ts";
import { PROVIDERS } from "../config/constants.ts";
import { getRegistryEntry } from "../config/providerRegistry.ts";
import { v4 as uuidv4 } from "uuid";
import { refreshKiroToken } from "../services/tokenRefresh.ts";
import {
  isExternalIdpAuthMethod,
  KIRO_EXTERNAL_IDP_TOKEN_TYPE_HEADER,
  KIRO_EXTERNAL_IDP_TOKEN_TYPE_VALUE,
} from "../services/kiroExternalIdp.ts";
import {
  splitInlineThinking,
  flushPendingThinking,
  type KiroThinkingState,
} from "./kiroThinking.ts";
import { ByteQueue, TEXT_ENCODER, parseEventFrame } from "./kiro/eventstream.ts";
import { readKiroReasoningText } from "./kiro/reasoning.ts";
import {
  kiroApiKeyRuntimeHost,
  kiroRuntimeHost,
  resolveKiroRuntimeRegion,
} from "../services/kiroRegion.ts";
import {
  KIRO_TOOL_CALL_WRAPPER,
  appendBufferedKiroToolInput,
  encodeSse,
  getBufferedKiroToolInput,
  kiroRequestDeclaresToolCallWrapperName,
  normalizeKiroToolCallWrapperInput,
  validateKiroToolName,
  validateKiroToolUse,
  type PendingKiroWrapperToolCall,
} from "./kiroToolCallValidation.ts";
import { addKiroCredits } from "./kiroCredits.ts";
import {
  buildKiroIdentityHeaders,
  KIRO_VERSION_GATE_TEXT,
  kiroVersionGateHint,
  resolveKiroUserAgentOverride,
} from "../shared/kiroIdentity.ts";
import {
  createKiroToolCallRepairStream,
  isKiroToolCallRepairEnabled,
} from "./kiro/toolCallRepair.ts";

export { validateKiroToolUse } from "./kiroToolCallValidation.ts";

type JsonRecord = Record<string, unknown>;

type UsageSummary = {
  provider_credits?: number;
  cost_in_usd_ticks?: number;
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
  cache_read_input_tokens?: number;
  cache_creation_input_tokens?: number;
};

type KiroStreamState = {
  endDetected: boolean;
  finishEmitted: boolean;
  startEmitted: boolean;
  stopSeen: boolean;
  stopReason?: string;
  hasToolCalls: boolean;
  toolCallIndex: number;
  seenToolIds: Map<string, number>;
  toolArgsEmitted: Map<string, string>;
  toolArgsBuffered: Map<string, { toolIndex: number; canonical: string }>;
  generatedToolIdCounter: number;
  pendingWrapperToolCalls: Map<string, PendingKiroWrapperToolCall>;
  invalidToolCall?: boolean;
  totalContentLength?: number;
  contextUsagePercentage?: number;
  hasContextUsage?: boolean;
  hasMeteringEvent?: boolean;
  usage?: Partial<UsageSummary>;
  hasReasoningContent?: boolean;
  reasoningChunkCount?: number;
  // Inline-thinking splitter state (populated only when thinkingExpected=true).
  thinking?: KiroThinkingState;
};

/**
 * Flush buffered tool arguments at finish boundaries.
 *
 * Kiro/CodeWhisperer streams toolUseEvent.input as PARTIAL OBJECTS that grow over time
 * (e.g. {command:"cat /home"} then {command:"cat /home/wxsys"}). Re-stringifying each one
 * and emitting it as an OpenAI argument delta produces overlapping prefixes that
 * concatenate into unparseable garbage downstream ("Unterminated string").
 *
 * Fix: defer object-form payloads into state.toolArgsBuffered keyed by toolCallId, keep
 * only the latest canonical, and emit ONCE here as the complete arguments string (the
 * final object is the source of truth — intermediate states are noise). String-form
 * payloads are already concatenable deltas and are emitted incrementally.
 */
export function flushBufferedToolArgs(
  state: Pick<KiroStreamState, "toolArgsBuffered" | "toolArgsEmitted">,
  controller: { enqueue: (chunk: Uint8Array) => void },
  ctx: { responseId: string; created: number; model: string }
): void {
  if (!state.toolArgsBuffered || state.toolArgsBuffered.size === 0) return;
  const { responseId, created, model } = ctx;
  for (const [toolCallId, info] of state.toolArgsBuffered) {
    const alreadyEmitted = state.toolArgsEmitted.get(toolCallId) || "";
    if (info.canonical && info.canonical !== alreadyEmitted) {
      const argsChunk: JsonRecord = {
        id: responseId,
        object: "chat.completion.chunk",
        created,
        model,
        choices: [
          {
            index: 0,
            delta: {
              tool_calls: [
                {
                  index: info.toolIndex,
                  function: { arguments: info.canonical },
                },
              ],
            },
            finish_reason: null,
          },
        ],
      };
      controller.enqueue(TEXT_ENCODER.encode(`data: ${JSON.stringify(argsChunk)}\n\n`));
      state.toolArgsEmitted.set(toolCallId, info.canonical);
    }
  }
  state.toolArgsBuffered.clear();
}

/**
 * Give argument-less tool calls a parseable `"{}"` before the stream finishes.
 *
 * A tool call starts with `arguments: ""`. When Kiro sends no input for it (a
 * tool with no parameters, or one whose parameters are all optional and the
 * model passed none), nothing replaces that empty string, so the client
 * reassembles `""` — which strict OpenAI clients reject as a malformed call.
 * OpenAI itself sends `"{}"` for these, so match that.
 *
 * Only call this at the terminal flush: injecting `"{}"` earlier could be
 * followed by a late argument fragment for the same call.
 */
export function flushEmptyToolCallArgs(
  state: Pick<KiroStreamState, "seenToolIds" | "toolArgsEmitted">,
  controller: { enqueue: (chunk: Uint8Array) => void },
  ctx: { responseId: string; created: number; model: string }
): void {
  if (!state.seenToolIds || state.seenToolIds.size === 0) return;
  const { responseId, created, model } = ctx;
  for (const [toolCallId, toolIndex] of state.seenToolIds) {
    const emitted = state.toolArgsEmitted.get(toolCallId) || "";
    if (emitted.trim() !== "") continue;
    const argsChunk: JsonRecord = {
      id: responseId,
      object: "chat.completion.chunk",
      created,
      model,
      choices: [
        {
          index: 0,
          delta: {
            tool_calls: [{ index: toolIndex, function: { arguments: "{}" } }],
          },
          finish_reason: null,
        },
      ],
    };
    controller.enqueue(TEXT_ENCODER.encode(`data: ${JSON.stringify(argsChunk)}\n\n`));
    state.toolArgsEmitted.set(toolCallId, emitted + "{}");
  }
}

// Kiro puts the stop reason in a metadataEvent (or a Bedrock-style messageStopEvent).
const KIRO_STOP_REASON_FINISH: Record<string, string> = {
  TOOL_USE: "tool_calls",
  MAX_TOKENS: "length",
  MODEL_CONTEXT_WINDOW_EXCEEDED: "length",
  CONTENT_FILTERED: "content_filter",
  GUARDRAIL_INTERVENED: "content_filter",
};

// No stop event and no trailing accounting frame (metering, context usage, token usage): the stream was cut.
function kiroStreamCutShort(state: KiroStreamState): boolean {
  const sawTrailingFrame = state.hasMeteringEvent || state.hasContextUsage || !!state.usage;
  return !state.finishEmitted && !state.stopSeen && !sawTrailingFrame;
}

function readKiroStopReason(payload: unknown): string | undefined {
  const p = payload as JsonRecord | null | undefined;
  const nested = (p?.metadataEvent ?? p?.messageStopEvent) as JsonRecord | undefined;
  const value = p?.stopReason ?? nested?.stopReason;
  return typeof value === "string" && value ? value.toUpperCase() : undefined;
}

// AWS EventStream reports an exception inside an HTTP 200 body. Unknown names stay 502 so
// failover still runs.
function kiroExceptionStatus(name: string): number {
  if (/Throttling|ServiceQuotaExceeded/i.test(name)) return 429;
  if (/Unauthorized/i.test(name)) return 401;
  if (/AccessDenied/i.test(name)) return 403;
  if (/Validation|InvalidModel/i.test(name)) return 400;
  if (/ResourceNotFound/i.test(name)) return 404;
  if (/Conflict/i.test(name)) return 409;
  return 502;
}

function buildKiroFinishChunk(
  state: KiroStreamState,
  responseId: string,
  created: number,
  model: string,
  includeUsage: boolean
): JsonRecord {
  const finishChunk: JsonRecord = {
    id: responseId,
    object: "chat.completion.chunk",
    created,
    model,
    choices: [
      {
        index: 0,
        delta: {},
        finish_reason:
          KIRO_STOP_REASON_FINISH[state.stopReason ?? ""] ??
          (state.hasToolCalls ? "tool_calls" : "stop"),
      },
    ],
  };

  if (includeUsage && state.usage) {
    finishChunk.usage = state.usage;
  }

  return finishChunk;
}

/**
 * Kiro's fallback input-token budget when the model is absent from the registry.
 * Mirrors the registry's own `defaultContextLength` and kiro-gateway's
 * DEFAULT_MAX_INPUT_TOKENS.
 */
const KIRO_DEFAULT_MAX_INPUT_TOKENS = 200000;

/**
 * Input-token budget for a Kiro model, used to turn `contextUsagePercentage`
 * into an absolute token count.
 *
 * Kiro reports only a percentage, so the budget it is a percentage OF decides the
 * result. A fixed 200000 undercounts every model with a larger window by the
 * ratio of the two windows — claude-sonnet-5 and gpt-5.6-* (both 1M) by 5x —
 * and those numbers land in usage_history and the API-key token-limit counters,
 * and drive clients' compaction decisions. The registry `contextLength` must
 * therefore track provider-side window changes.
 */
function resolveKiroMaxInputTokens(model: string): number {
  const entry = getRegistryEntry("kiro");
  const modelEntry = entry?.models?.find((m) => m.id === model);
  return modelEntry?.contextLength || entry?.defaultContextLength || KIRO_DEFAULT_MAX_INPUT_TOKENS;
}

/**
 * Synthesize a usage block when Kiro sent no token counts of its own.
 *
 * Live `generateAssistantResponse` traffic carries no token counts at all — only
 * `contextUsageEvent.contextUsagePercentage` and a `meteringEvent` credit figure
 * (verified against the live API: frames are assistantResponseEvent /
 * metadataEvent / contextUsageEvent / meteringEvent). So these numbers are
 * ESTIMATES, derived the same way kiro-gateway derives them: the percentage
 * yields the total, the response text yields the completion, and the prompt is
 * the remainder.
 *
 * Subtracting matters: the percentage already covers the whole context, so
 * adding a separately-estimated completion on top would double-count it and
 * inflate `total_tokens`.
 */
function ensureKiroUsage(state: KiroStreamState, model: string) {
  if (state.usage?.total_tokens !== undefined) return;
  const estimatedOutputTokens =
    state.totalContentLength && state.totalContentLength > 0
      ? Math.max(1, Math.floor(state.totalContentLength / 4))
      : 0;

  const estimatedTotalTokens =
    state.contextUsagePercentage && state.contextUsagePercentage > 0
      ? Math.floor((state.contextUsagePercentage * resolveKiroMaxInputTokens(model)) / 100)
      : 0;

  if (estimatedTotalTokens <= 0 && estimatedOutputTokens <= 0) {
    // A credit-only response still needs explicit zero token counts so the
    // usage block is well-formed and its credits reach billing.
    if (state.usage?.provider_credits !== undefined) {
      state.usage = { ...state.usage, prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 };
    }
    return;
  }
  // Without a percentage there is no total to split, so the output estimate is
  // all that is known and stands on its own.
  if (estimatedTotalTokens <= 0) {
    state.usage = {
      ...state.usage,
      prompt_tokens: 0,
      completion_tokens: estimatedOutputTokens,
      total_tokens: estimatedOutputTokens,
    };
    return;
  }

  const promptTokens = Math.max(0, estimatedTotalTokens - estimatedOutputTokens);

  state.usage = {
    ...state.usage,
    prompt_tokens: promptTokens,
    completion_tokens: estimatedOutputTokens,
    total_tokens: promptTokens + estimatedOutputTokens,
  };
}

/**
 * Resolve the RUNTIME AWS region for a Kiro/CodeWhisperer connection.
 *
 * The runtime region is the region of the Amazon Q Developer profile (embedded in the
 * profileArn — always us-east-1 or eu-central-1), NOT the IAM Identity Center / OIDC token
 * region. An enterprise IdC instance may live in eu-north-1 (or any region), but the Q Developer
 * profile that serves generateAssistantResponse only exists in us-east-1 / eu-central-1, so a
 * runtime call must target the profileArn's region — routing to q.{idcRegion}.amazonaws.com
 * (a host that does not exist) is what caused "no limits + 502 on every request". Delegates to
 * the shared resolver (profileArn region → valid stored profile region → us-east-1). The IdC
 * token region is used only for oidc.{region} token mint/refresh, elsewhere.
 */
export function resolveKiroRegion(
  credentials: { providerSpecificData?: unknown } | null | undefined
): string {
  return resolveKiroRuntimeRegion(
    (credentials?.providerSpecificData || {}) as { region?: unknown; profileArn?: unknown }
  );
}

// Re-exported from the shared region module so existing importers (and tests) that pull
// kiroRuntimeHost from this executor keep working.
export { kiroRuntimeHost };

/**
 * Status codes for which trying the next candidate endpoint may succeed where the
 * current one failed (auth/profile mismatch, not a payload problem). Mirrors
 * 9router's KIRO_ENDPOINT_FALLBACK_STATUSES — a 400 (malformed body) is deliberately
 * excluded since resending the same body to another host cannot fix it.
 */
const KIRO_ENDPOINT_FALLBACK_STATUSES = new Set([401, 403, 404]);

/**
 * The branded `runtime.*.kiro.dev` gateway (tried first for any auth method
 * other than api_key/idc/external_idp — see `isCodeWhispererOnly` below)
 * enforces a `profileArn` even for connections that legitimately have none —
 * Builder ID and other no-entitlement Kiro accounts, which the raw
 * CodeWhisperer/Amazon Q host serves normally.
 *
 * Verified live (2026-09-10): the identical access token + request body gets
 *   400 {"message":"profileArn is required for this request.","reason":null}
 * from `runtime.us-east-1.kiro.dev`, and a normal streaming
 * `generateAssistantResponse` from `codewhisperer.us-east-1.amazonaws.com` —
 * confirmed both against a live Builder ID kiro-cli session and against the
 * production accounts that were surfacing this 400 to end users.
 * Keep that host for us-east-1 (see kiroRuntimeHost): `q.us-east-1` answers a
 * profileArn-less Builder ID token with the same 400, so moving the fallback
 * there leaves Builder ID with no working host (#19748, Windows Builder ID
 * report on a 3.8.53 install patched with the #19607 hotfix).
 *
 * A plain 400 is deliberately excluded from KIRO_ENDPOINT_FALLBACK_STATUSES
 * above (a malformed request body cannot be fixed by resending it to another
 * host), so this exact, narrowly-matched message gets its own fallback
 * trigger instead of widening 400 fallback in general.
 */
const KIRO_PROFILE_ARN_REQUIRED_MESSAGE = "profileArn is required for this request";

/**
 * The branded gateway's path-style GenerateAssistantResponse is deprecated: it now answers
 * valid payloads with 400 {"message":"Improperly formed request.","reason":"REQUEST_BODY_INVALID"}
 * (#15621). The same body is accepted by the CodeWhisperer host, so this shape also falls back
 * (only while a next candidate exists; the final host's 400 is returned untouched).
 */
const KIRO_IMPROPERLY_FORMED_MESSAGE = "Improperly formed request";

/**
 * Whether `response` is the branded gateway's profileArn-required rejection
 * described above. Reads a clone of the body so the original response stream
 * is left untouched for the caller (the success path, and the final
 * not-ok-and-no-more-candidates path, both still need an unconsumed body).
 */
async function isBrandedGatewayProfileArnRejection(response: Response): Promise<boolean> {
  if (response.status !== 400) return false;
  try {
    const text = await readResponseTextWithinCap(response.clone());
    return (
      text.includes(KIRO_PROFILE_ARN_REQUIRED_MESSAGE) ||
      text.includes(KIRO_IMPROPERLY_FORMED_MESSAGE)
    );
  } catch {
    return false;
  }
}

/** Kiro's version-gate answer (403 until 2026-11-12, 400 since, same message). */
async function isKiroVersionGateResponse(response: Response): Promise<boolean> {
  if (response.status !== 400 && response.status !== 403) return false;
  try {
    const text = await readResponseTextWithinCap(response.clone());
    return text.includes(KIRO_VERSION_GATE_TEXT);
  } catch {
    return false;
  }
}

/** Logs how to recover when Kiro answered with its version gate. */
async function warnOnKiroVersionGate(
  response: Response,
  userAgent: unknown,
  log?: ExecutorLog | null
): Promise<void> {
  if (await isKiroVersionGateResponse(response)) {
    log?.warn?.("KIRO", kiroVersionGateHint(userAgent));
  }
}

/**
 * KiroExecutor - Executor for Kiro AI (AWS CodeWhisperer)
 * Uses AWS CodeWhisperer streaming API with AWS EventStream binary format
 */
export class KiroExecutor extends BaseExecutor {
  constructor(providerId = "kiro") {
    super(providerId, PROVIDERS[providerId] || PROVIDERS.kiro);
  }

  buildHeaders(credentials: ProviderCredentials, stream = true) {
    void stream;
    const providerSpecificData = credentials.providerSpecificData;
    const authMethod = providerSpecificData?.authMethod;
    const isApiKey = authMethod === "api_key";
    const token = isApiKey
      ? credentials.apiKey || credentials.accessToken
      : credentials.accessToken;
    const headers = {
      ...this.config.headers,
      ...buildKiroIdentityHeaders({ accessToken: token, providerSpecificData }, "streaming"),
      "Amz-Sdk-Request": "attempt=1; max=3",
      "Amz-Sdk-Invocation-Id": uuidv4(),
      "x-amzn-bedrock-cache-control": "enable",
      "anthropic-beta": "prompt-caching-2024-07-31",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
      // Long-lived Kiro/CodeWhisperer API keys authenticate with `tokentype: API_KEY`.
      if (isApiKey) headers["tokentype"] = "API_KEY";

      // Enterprise / Microsoft Entra "Your organization" (external_idp) logins send an
      // org-IdP-issued access token. CodeWhisperer only binds it to the Amazon Q Developer
      // profile when the request carries `TokenType: EXTERNAL_IDP`; without it every call
      // returns `ValidationException: Invalid ARN <clientId>` (the service falls back to the
      // token's client id as the resource ARN). AWS SSO (Builder ID / IDC) and social tokens
      // must NOT send this header, so it is gated on the persisted authMethod.
      if (isExternalIdpAuthMethod(authMethod)) {
        headers[KIRO_EXTERNAL_IDP_TOKEN_TYPE_HEADER] = KIRO_EXTERNAL_IDP_TOKEN_TYPE_VALUE;
      }
    }

    // <PROVIDER>_USER_AGENT override, as BaseExecutor applies it for other providers. Kiro
    // overrides buildHeaders, so it never reached Kiro requests before; it is honored only
    // when it carries a Kiro IDE version newer than the pin (see resolveKiroUserAgentOverride).
    const envKey = `${this.provider.toUpperCase().replace(/[^A-Z0-9]/g, "_")}_USER_AGENT`;
    const override = resolveKiroUserAgentOverride(process.env[envKey]);
    if (override) headers["User-Agent"] = override;

    return headers;
  }

  transformRequest(model: string, body: unknown, stream: boolean, credentials: unknown): unknown {
    void stream;
    void credentials;
    const b = body as Record<string, unknown>;

    // Kiro API is strict and rejects any unknown top-level fields (like 'tools', 'stream', 'model', etc.)
    // We only preserve the fields specifically built by the openai-to-kiro translator.
    const kiroPayload: Record<string, unknown> = {};
    if (b.conversationState !== undefined) kiroPayload.conversationState = b.conversationState;
    if (b.profileArn !== undefined) kiroPayload.profileArn = b.profileArn;
    if (b.inferenceConfig !== undefined) kiroPayload.inferenceConfig = b.inferenceConfig;
    // Thinking control: `additionalModelRequestFields` ({output_config.effort,
    // thinking:{type:"adaptive"}, max_tokens}) is a recognized top-level field on
    // GenerateAssistantResponse — it steers adaptive reasoning. Built by the
    // openai-to-kiro translator only when the request asked for thinking.
    if (b.additionalModelRequestFields !== undefined)
      kiroPayload.additionalModelRequestFields = b.additionalModelRequestFields;

    // Fallback: if somehow conversationState isn't there, return the rest without model
    // (for backward compatibility if something else bypasses the translator)
    if (!kiroPayload.conversationState) {
      const { model: _model, ...rest } = b;
      return rest;
    }

    return kiroPayload;
  }

  /**
   * Custom execute for Kiro - handles AWS EventStream binary response
   */
  async execute({
    model,
    body,
    stream,
    credentials,
    signal,
    log,
    upstreamExtraHeaders,
  }: ExecuteInput) {
    // Route to the region-specific CodeWhisperer/Amazon Q endpoint. Enterprise IAM Identity
    // Center accounts (e.g. eu-central-1) are rejected by the default us-east-1 host; only the
    // regional endpoint accepts the region-bound token + profileArn.
    const region = resolveKiroRegion(credentials);
    const authMethod =
      typeof credentials.providerSpecificData?.authMethod === "string"
        ? credentials.providerSpecificData.authMethod
        : undefined;
    // Long-lived API keys only work on the regional Amazon Q host (q.<region>), including
    // us-east-1 where codewhisperer.us-east-1 rejects API-key payloads with
    // REQUEST_BODY_INVALID. Every other auth method keeps codewhisperer.us-east-1 in
    // us-east-1 (see kiroRuntimeHost). One persisted region, no surface rotation.
    const runtimeHost =
      authMethod === "api_key" ? kiroApiKeyRuntimeHost(region) : kiroRuntimeHost(region);
    const regionalUrl = `${runtimeHost}/generateAssistantResponse`;

    // The Kiro branded gateway (runtime.*.kiro.dev) is only used for us-east-1. It rejects
    // TokenType=API_KEY and external-IdP org tokens (403 "bearer token invalid"), so those
    // go straight to the region-resolved host. IdC also stays on that single host, as before
    // #19607: Kiro's version gate checks the User-Agent, not the host (live, 2026-11-10).
    // Everything else tries the gateway first — the surface the native Kiro IDE talks to —
    // and falls back to the region-resolved host on an auth/profile-shaped failure.
    const isCodeWhispererOnly =
      authMethod === "api_key" || authMethod === "idc" || isExternalIdpAuthMethod(authMethod);
    const candidateUrls =
      region === "us-east-1" && !isCodeWhispererOnly
        ? ["https://runtime.us-east-1.kiro.dev/generateAssistantResponse", regionalUrl]
        : [regionalUrl];

    const headers = this.buildHeaders(credentials, stream);
    mergeUpstreamExtraHeaders(headers, upstreamExtraHeaders);
    const transformedBody = await this.transformRequest(model, body, stream, credentials);

    // Branded gateway first, raw CodeWhisperer host on an auth/profile-shaped failure.
    // Shared with the one-shot tool_call repair retry so it takes the same path.
    const send = async (payload: unknown, sendSignal: AbortSignal | null | undefined) => {
      let res!: Response;
      let target = candidateUrls[0];
      for (let i = 0; i < candidateUrls.length; i++) {
        target = candidateUrls[i];
        res = await fetch(target, {
          method: "POST",
          headers,
          body: JSON.stringify(payload),
          signal: sendSignal,
        });
        const hasFallback = i + 1 < candidateUrls.length;
        if (res.ok || !hasFallback) break;
        const shouldFallback =
          KIRO_ENDPOINT_FALLBACK_STATUSES.has(res.status) ||
          (await isBrandedGatewayProfileArnRejection(res));
        if (!shouldFallback) break;
      }
      return { res, target };
    };
    const { res: response, target: url } = await send(transformedBody, signal);

    if (!response.ok) {
      await warnOnKiroVersionGate(response, headers["User-Agent"], log);
      return { response, url, headers, transformedBody };
    }

    // For Kiro, we need to transform the binary EventStream to SSE.
    // Create a TransformStream to convert binary to SSE text.
    //
    // When the user enabled thinking, Claude on Kiro streams its reasoning
    // **inline** as `<thinking>…</thinking>` blocks inside
    // `assistantResponseEvent.content` rather than as separate
    // `reasoningContentEvent` frames. We pass a hint so the transform stream
    // can split that inline reasoning into the OpenAI `delta.reasoning_content`
    // channel.
    const tb = transformedBody as Record<string, unknown>;
    const userContent =
      ((
        (
          (tb?.conversationState as Record<string, unknown>)?.currentMessage as Record<
            string,
            unknown
          >
        )?.userInputMessage as Record<string, unknown>
      )?.content as string) || "";
    const thinkingExpected = userContent.includes("<thinking_mode>enabled</thinking_mode>");
    // A client tool named `tool_call` is not the Kiro MCP wrapper (#18675). Read the
    // pre-allowlist body: it carries the names openai-to-kiro synthesized from history.
    const sseOpts = {
      thinkingExpected,
      clientDeclaresWrapperName: kiroRequestDeclaresToolCallWrapperName(body),
    };
    const transformedResponse =
      stream && isKiroToolCallRepairEnabled()
        ? createKiroToolCallRepairStream({
            upstream: response,
            transform: (raw, opts) =>
              this.transformEventStreamToSSE(raw, model, { ...sseOpts, ...opts }),
            retry: async (payload, retrySignal) => (await send(payload, retrySignal)).res,
            transformedBody,
            signal,
            log,
          })
        : this.transformEventStreamToSSE(response, model, sseOpts);

    return { response: transformedResponse, url, headers, transformedBody };
  }

  /**
   * Transform AWS EventStream binary response to SSE text stream.
   * Using TransformStream instead of ReadableStream.pull() to avoid Workers timeout.
   *
   * @param response        Upstream raw fetch response (binary EventStream).
   * @param model           Logical model id (kept in OpenAI chunks for clients).
   * @param opts
   * @param opts.thinkingExpected  When true, scan inbound
   *   `assistantResponseEvent.content` for inline `<thinking>…</thinking>`
   *   blocks and split them into the OpenAI `delta.reasoning_content` channel.
   *   Required for Claude on Kiro when `<thinking_mode>enabled</thinking_mode>`
   *   is in the system prompt, because Kiro streams reasoning inline rather
   *   than as separate `reasoningContentEvent` frames.
   */
  transformEventStreamToSSE(
    response: Response,
    model: string,
    opts: {
      thinkingExpected?: boolean;
      /**
       * The request declared its own tool named `tool_call`: treat those events as
       * ordinary client tool calls instead of the Kiro MCP wrapper (#18675).
       */
      clientDeclaresWrapperName?: boolean;
      /** Return true to suppress the error frame (the one-shot repair will retry). */
      onInvalidToolCall?: (message: string) => boolean;
      responseId?: string;
    } = {}
  ) {
    const thinkingExpected = !!opts.thinkingExpected;
    const buffer = new ByteQueue();
    let chunkIndex = 0;
    const responseId = opts.responseId || `chatcmpl-${Date.now()}`;
    const created = Math.floor(Date.now() / 1000);
    const state: KiroStreamState = {
      endDetected: false,
      finishEmitted: false,
      startEmitted: false,
      stopSeen: false,
      hasToolCalls: false,
      toolCallIndex: 0,
      seenToolIds: new Map(),
      toolArgsEmitted: new Map(),
      toolArgsBuffered: new Map(),
      generatedToolIdCounter: 0,
      pendingWrapperToolCalls: new Map(),
      hasReasoningContent: false,
      reasoningChunkCount: 0,
      thinking: thinkingExpected ? { thinkingMode: false, pendingTag: "" } : undefined,
    };

    const getToolCallId = (toolUse: JsonRecord): string => {
      if (typeof toolUse.toolUseId === "string" && toolUse.toolUseId) {
        return toolUse.toolUseId;
      }
      state.generatedToolIdCounter += 1;
      return `call_${created}_${state.generatedToolIdCounter}`;
    };

    const emitToolCallStart = (
      controller: TransformStreamDefaultController,
      toolCallId: string,
      toolName: string,
      toolIndex: number
    ) => {
      const startChunk: JsonRecord = {
        id: responseId,
        object: "chat.completion.chunk",
        created,
        model,
        choices: [
          {
            index: 0,
            delta: {
              ...(chunkIndex === 0 ? { role: "assistant" } : {}),
              tool_calls: [
                {
                  index: toolIndex,
                  id: toolCallId,
                  type: "function",
                  function: { name: toolName, arguments: "" },
                },
              ],
            },
            finish_reason: null,
          },
        ],
      };
      chunkIndex += 1;
      controller.enqueue(encodeSse(`data: ${JSON.stringify(startChunk)}\n\n`));
    };

    const emitToolCallArguments = (
      controller: TransformStreamDefaultController,
      toolIndex: number,
      argumentsStr: string
    ) => {
      const argsChunk: JsonRecord = {
        id: responseId,
        object: "chat.completion.chunk",
        created,
        model,
        choices: [
          {
            index: 0,
            delta: {
              tool_calls: [{ index: toolIndex, function: { arguments: argumentsStr } }],
            },
            finish_reason: null,
          },
        ],
      };
      chunkIndex += 1;
      controller.enqueue(encodeSse(`data: ${JSON.stringify(argsChunk)}\n\n`));
    };

    const failInvalidToolCall = (controller: TransformStreamDefaultController, message: string) => {
      const safeMessage = sanitizeErrorMessage(message);
      const error = {
        error: {
          message: safeMessage,
          type: "invalid_request_error",
          code: "invalid_kiro_tool_call",
        },
      };
      state.invalidToolCall = true;
      state.finishEmitted = true;
      if (!opts.onInvalidToolCall?.(safeMessage)) {
        controller.enqueue(encodeSse(`data: ${JSON.stringify(error)}\n\n`));
        controller.enqueue(encodeSse("data: [DONE]\n\n"));
      }
      controller.terminate();
    };

    const failStream = (
      controller: TransformStreamDefaultController,
      status: number,
      code: string,
      message: string
    ) => {
      const error = {
        error: {
          message,
          type: status === 400 ? "invalid_request_error" : "server_error",
          code,
          status_code: status,
        },
      };
      state.finishEmitted = true;
      controller.enqueue(encodeSse(`data: ${JSON.stringify(error)}\n\n`));
      controller.enqueue(encodeSse("data: [DONE]\n\n"));
      controller.terminate();
    };

    const flushPendingWrapperToolCalls = (
      controller: TransformStreamDefaultController
    ): boolean => {
      for (const toolCall of state.pendingWrapperToolCalls.values()) {
        let argumentsStr: string;
        try {
          const input = normalizeKiroToolCallWrapperInput(getBufferedKiroToolInput(toolCall));
          argumentsStr = typeof input === "string" ? input : JSON.stringify(input);
        } catch (error) {
          failInvalidToolCall(controller, error instanceof Error ? error.message : String(error));
          return false;
        }

        const toolIndex = state.toolCallIndex++;
        state.seenToolIds.set(toolCall.toolCallId, toolIndex);
        emitToolCallStart(controller, toolCall.toolCallId, toolCall.toolName, toolIndex);
        emitToolCallArguments(controller, toolIndex, argumentsStr);
        state.toolArgsEmitted.set(toolCall.toolCallId, argumentsStr);
      }
      state.pendingWrapperToolCalls.clear();
      return true;
    };

    const transformStream = new TransformStream(
      {
        async transform(chunk, controller) {
          buffer.push(chunk);

          // Parse events from buffer
          let iterations = 0;
          const maxIterations = 1000;
          while (buffer.length >= 16 && iterations < maxIterations) {
            iterations++;
            const totalLength = buffer.peekUint32BE(0);

            if (!totalLength || totalLength < 16 || totalLength > buffer.length) break;

            const eventData = buffer.read(totalLength);
            if (!eventData) break;

            const event = parseEventFrame(eventData);
            if (!event) continue;

            // Before the start chunk: a first-frame exception must reach the readiness gate as an
            // error-only frame (no role chunk to mark the stream ready), so the request fails over.
            const exceptionName = event.headers[":exception-type"];
            if (event.headers[":message-type"] === "exception" || exceptionName) {
              const name = exceptionName || "UnknownException";
              const detail = String(event.payload?.message ?? "").slice(0, 300);
              failStream(
                controller,
                kiroExceptionStatus(name),
                "kiro_stream_exception",
                `Kiro stream exception ${name}${detail ? `: ${detail}` : ""}`
              );
              return;
            }

            // Emit a role-only start chunk on the FIRST successfully-parsed AWS
            // EventStream frame. CodeWhisperer sends framing/metadata events before
            // the first content token, and on large/agentic contexts the gap before
            // that first `assistantResponseEvent` can be many seconds. The backend
            // stream-readiness gate (ensureStreamReadiness) holds the ENTIRE response
            // from the client until it observes a useful SSE frame, so without an
            // early frame the client sees a frozen connection for that whole window
            // (up to STREAM_READINESS_TIMEOUT_MS — 180s as configured by VibeProxy),
            // then a burst — the "minutes instead of seconds, not streaming" symptom.
            // A role-only `chat.completion.chunk` is a non-ping structured payload, so
            // it satisfies hasStreamReadinessSignal and hands the stream off
            // immediately. Mirrors the early lifecycle frame other executors already
            // emit (Claude message_start / OpenAI response.created). The downstream
            // idle timeout still guards genuine post-start stalls.
            if (!state.startEmitted) {
              state.startEmitted = true;
              const startChunk: JsonRecord = {
                id: responseId,
                object: "chat.completion.chunk",
                created,
                model,
                choices: [
                  {
                    index: 0,
                    delta: { role: "assistant" },
                    finish_reason: null,
                  },
                ],
              };
              chunkIndex++;
              controller.enqueue(TEXT_ENCODER.encode(`data: ${JSON.stringify(startChunk)}\n\n`));
            }

            const eventType = event.headers[":event-type"] || "";

            // Track total content length for token estimation
            if (!state.totalContentLength) state.totalContentLength = 0;
            if (!state.contextUsagePercentage) state.contextUsagePercentage = 0;

            // Native reasoning frames. Verified against the live CodeWhisperer
            // stream (2026-07): with adaptive thinking enabled (via
            // additionalModelRequestFields), Kiro streams reasoning as a dedicated
            // `reasoningContentEvent` frame carrying `{ text, signature }` — NOT
            // inline `<thinking>` tags and NOT `assistantResponseEvent`. Some
            // models/variants instead use a `reasoningText` object or a flat
            // `{ text }` (cf. javargasm/pi-kiro `src/event-parser.ts`). OmniRoute
            // had no handler for this event, so the reasoning was silently dropped;
            // route it to the OpenAI `reasoning_content` channel.
            {
              const rp = event.payload as Record<string, unknown> | undefined;
              const rt = rp?.reasoningText;
              if (eventType === "reasoningContentEvent" || rt !== undefined) {
                const nativeReasoning = readKiroReasoningText(eventType, rp);
                if (nativeReasoning !== undefined) {
                  if (nativeReasoning) state.hasReasoningContent = true;
                  const reasoningDelta: JsonRecord =
                    (state.reasoningChunkCount ?? 0) === 0 && chunkIndex === 0
                      ? { role: "assistant", reasoning_content: nativeReasoning }
                      : { reasoning_content: nativeReasoning };
                  const chunk: JsonRecord = {
                    id: responseId,
                    object: "chat.completion.chunk",
                    created,
                    model,
                    choices: [{ index: 0, delta: reasoningDelta, finish_reason: null }],
                  };
                  chunkIndex++;
                  state.reasoningChunkCount = (state.reasoningChunkCount ?? 0) + 1;
                  controller.enqueue(TEXT_ENCODER.encode(`data: ${JSON.stringify(chunk)}\n\n`));
                }
                // Consume the reasoning frame (incl. signature-only) so it never
                // falls through to the content handlers below.
                continue;
              }
            }

            // Handle assistantResponseEvent
            if (eventType === "assistantResponseEvent") {
              const content =
                typeof event.payload?.content === "string" ? event.payload.content : "";
              if (!content) {
                continue;
              }
              state.totalContentLength += content.length;

              if (thinkingExpected && state.thinking) {
                // Claude on Kiro emits reasoning inline as `<thinking>…</thinking>`
                // when `<thinking_mode>enabled</thinking_mode>` is in the system prompt.
                // Split it into the OpenAI `reasoning_content` channel so downstream
                // consumers see the same shape they would get from a native reasoning model.
                const thinkingState = state.thinking;
                splitInlineThinking(
                  thinkingState,
                  content,
                  (text) => {
                    if (!text) return;
                    const chunk: JsonRecord = {
                      id: responseId,
                      object: "chat.completion.chunk",
                      created,
                      model,
                      choices: [
                        {
                          index: 0,
                          delta:
                            chunkIndex === 0
                              ? { role: "assistant", content: text }
                              : { content: text },
                          finish_reason: null,
                        },
                      ],
                    };
                    chunkIndex++;
                    controller.enqueue(TEXT_ENCODER.encode(`data: ${JSON.stringify(chunk)}\n\n`));
                  },
                  (reasoning) => {
                    if (!reasoning) return;
                    state.hasReasoningContent = true;
                    const reasoningDelta: JsonRecord =
                      (state.reasoningChunkCount ?? 0) === 0 && chunkIndex === 0
                        ? { role: "assistant", reasoning_content: reasoning }
                        : { reasoning_content: reasoning };
                    const chunk: JsonRecord = {
                      id: responseId,
                      object: "chat.completion.chunk",
                      created,
                      model,
                      choices: [
                        {
                          index: 0,
                          delta: reasoningDelta,
                          finish_reason: null,
                        },
                      ],
                    };
                    chunkIndex++;
                    state.reasoningChunkCount = (state.reasoningChunkCount ?? 0) + 1;
                    controller.enqueue(TEXT_ENCODER.encode(`data: ${JSON.stringify(chunk)}\n\n`));
                  }
                );
              } else {
                const chunk: JsonRecord = {
                  id: responseId,
                  object: "chat.completion.chunk",
                  created,
                  model,
                  choices: [
                    {
                      index: 0,
                      delta: chunkIndex === 0 ? { role: "assistant", content } : { content },
                      finish_reason: null,
                    },
                  ],
                };
                chunkIndex++;
                controller.enqueue(TEXT_ENCODER.encode(`data: ${JSON.stringify(chunk)}\n\n`));
              }
            }

            // Handle codeEvent
            if (eventType === "codeEvent" && event.payload?.content) {
              const chunk: JsonRecord = {
                id: responseId,
                object: "chat.completion.chunk",
                created,
                model,
                choices: [
                  {
                    index: 0,
                    delta: { content: event.payload.content },
                    finish_reason: null,
                  },
                ],
              };
              chunkIndex++;
              controller.enqueue(TEXT_ENCODER.encode(`data: ${JSON.stringify(chunk)}\n\n`));
            }

            // Handle toolUseEvent
            if (eventType === "toolUseEvent" && event.payload) {
              state.hasToolCalls = true;
              const toolUse = event.payload;
              const toolUses = Array.isArray(toolUse) ? toolUse : [toolUse];

              for (const rawToolUse of toolUses) {
                const singleToolUse = rawToolUse as JsonRecord;
                let toolName: string;
                try {
                  toolName = validateKiroToolName(singleToolUse);
                } catch (error) {
                  failInvalidToolCall(
                    controller,
                    error instanceof Error ? error.message : String(error)
                  );
                  return;
                }

                const toolCallId = getToolCallId(singleToolUse);
                const toolInput = singleToolUse.input;

                if (toolName === KIRO_TOOL_CALL_WRAPPER && !opts.clientDeclaresWrapperName) {
                  let pending = state.pendingWrapperToolCalls.get(toolCallId);
                  if (!pending) {
                    if (state.seenToolIds.has(toolCallId)) {
                      failInvalidToolCall(
                        controller,
                        "Invalid Kiro tool_call payload: duplicate toolUseId reused by wrapper"
                      );
                      return;
                    }
                    pending = { toolCallId, toolName };
                    state.pendingWrapperToolCalls.set(toolCallId, pending);
                  }
                  try {
                    appendBufferedKiroToolInput(pending, toolInput);
                  } catch (error) {
                    failInvalidToolCall(
                      controller,
                      error instanceof Error ? error.message : String(error)
                    );
                    return;
                  }
                  continue;
                }

                if (state.pendingWrapperToolCalls.has(toolCallId)) {
                  failInvalidToolCall(
                    controller,
                    "Invalid Kiro tool_call payload: mixed wrapper and direct tool fragments"
                  );
                  return;
                }

                let toolIndex;
                const isNewTool = !state.seenToolIds.has(toolCallId);

                if (isNewTool) {
                  toolIndex = state.toolCallIndex++;
                  state.seenToolIds.set(toolCallId, toolIndex);
                  emitToolCallStart(controller, toolCallId, toolName, toolIndex);
                } else {
                  toolIndex = state.seenToolIds.get(toolCallId) as number;
                }

                if (toolInput !== undefined) {
                  if (typeof toolInput === "string") {
                    // String-form payloads are already concatenable incremental deltas —
                    // emit immediately and track what we've sent.
                    state.toolArgsEmitted.set(
                      toolCallId,
                      (state.toolArgsEmitted.get(toolCallId) || "") + toolInput
                    );

                    const argsChunk = {
                      id: responseId,
                      object: "chat.completion.chunk",
                      created,
                      model,
                      choices: [
                        {
                          index: 0,
                          delta: {
                            tool_calls: [
                              {
                                index: toolIndex,
                                function: {
                                  arguments: toolInput,
                                },
                              },
                            ],
                          },
                          finish_reason: null,
                        },
                      ],
                    };
                    chunkIndex++;
                    controller.enqueue(
                      TEXT_ENCODER.encode(`data: ${JSON.stringify(argsChunk)}\n\n`)
                    );
                  } else if (typeof toolInput === "object" && toolInput !== null) {
                    // Object-form payloads are PARTIAL OBJECTS that grow over time. Buffer
                    // the latest canonical and flush once at a finish boundary, otherwise the
                    // overlapping JSON prefixes concatenate into unparseable garbage.
                    state.toolArgsBuffered.set(toolCallId, {
                      toolIndex,
                      canonical: JSON.stringify(toolInput),
                    });
                  }
                }
              }
            }

            // Handle messageStopEvent
            if (eventType === "messageStopEvent") {
              if (!flushPendingWrapperToolCalls(controller)) return;
              flushBufferedToolArgs(state, controller, { responseId, created, model });
              state.stopSeen = true;
            }
            if (eventType === "messageStopEvent" || eventType === "metadataEvent") {
              const stopReason = readKiroStopReason(event.payload);
              if (stopReason) {
                state.stopReason = stopReason;
                state.stopSeen = true;
              }
            }

            // Handle contextUsageEvent to extract contextUsagePercentage
            if (eventType === "contextUsageEvent") {
              const contextUsage =
                typeof event.payload?.contextUsagePercentage === "number"
                  ? event.payload.contextUsagePercentage
                  : 0;
              if (contextUsage <= 0) {
                continue;
              }
              state.contextUsagePercentage = contextUsage;
              // Mark that we received context usage event
              state.hasContextUsage = true;
            }

            // Handle meteringEvent - mark that we received it
            if (eventType === "meteringEvent") {
              state.hasMeteringEvent = true;
              // A metering frame without a `usage` figure has nothing to add and is
              // skipped. With KIRO_REQUIRE_CREDITS every frame is validated, so a
              // malformed one fails the stream; a stream with no credits at all is
              // rejected in flush().
              if (
                event.payload?.usage !== undefined ||
                process.env.KIRO_REQUIRE_CREDITS === "true"
              ) {
                state.usage = addKiroCredits(state.usage, event.payload);
              }
            }

            // Handle token usage. Kiro reports it under more than one frame: the
            // `metricsEvent` shape covered by unit tests, and a `metadataEvent`
            // carrying a nested `usage` object — the shape observed on live
            // API-key traffic (see tests/unit/executor-kiro.test.ts, the
            // "live API-key event shape" case, whose frames are
            // assistantResponseEvent / metadataEvent / contextUsageEvent /
            // meteringEvent with no metricsEvent at all). Reading only
            // `metricsEvent` meant cache tokens were never picked up in
            // production even after their field names were corrected, because
            // the branch holding that code never ran.
            if (eventType === "metricsEvent" || eventType === "metadataEvent") {
              const metrics =
                event.payload?.metricsEvent ||
                event.payload?.usage ||
                (event.payload?.metadataEvent as JsonRecord)?.usage ||
                event.payload;
              if (metrics && typeof metrics === "object") {
                const readNumber = (...candidates: unknown[]) =>
                  candidates.find((value) => typeof value === "number") as number | undefined;

                // Bedrock-style (`inputTokens`) and OpenAI-style
                // (`prompt_tokens`) spellings both appear across Kiro frames.
                const inputTokens =
                  readNumber(
                    (metrics as JsonRecord).inputTokens,
                    (metrics as JsonRecord).prompt_tokens
                  ) || 0;
                const outputTokens =
                  readNumber(
                    (metrics as JsonRecord).outputTokens,
                    (metrics as JsonRecord).completion_tokens
                  ) || 0;

                const cacheReadTokens = readNumber(
                  (metrics as JsonRecord).cacheReadInputTokens,
                  (metrics as JsonRecord).cacheReadTokens,
                  (metrics as JsonRecord).cache_read_input_tokens
                );

                const cacheCreationTokens = readNumber(
                  (metrics as JsonRecord).cacheWriteInputTokens,
                  (metrics as JsonRecord).cacheCreationTokens,
                  (metrics as JsonRecord).cache_creation_input_tokens
                );

                if (inputTokens > 0 || outputTokens > 0) {
                  state.usage = {
                    ...state.usage,
                    prompt_tokens: inputTokens,
                    completion_tokens: outputTokens,
                    total_tokens: inputTokens + outputTokens,
                    ...((cacheReadTokens || 0) > 0 && {
                      cache_read_input_tokens: cacheReadTokens,
                    }),
                    ...((cacheCreationTokens || 0) > 0 && {
                      cache_creation_input_tokens: cacheCreationTokens,
                    }),
                  };
                } else if ((cacheReadTokens || 0) > 0 || (cacheCreationTokens || 0) > 0) {
                  // Cache counts can arrive on a frame that carries no
                  // input/output totals. Preserve them instead of dropping the
                  // whole frame, and let ensureKiroUsage() fill the totals from
                  // contextUsagePercentage.
                  state.usage = {
                    ...(state.usage || {}),
                    ...((cacheReadTokens || 0) > 0 && {
                      cache_read_input_tokens: cacheReadTokens,
                    }),
                    ...((cacheCreationTokens || 0) > 0 && {
                      cache_creation_input_tokens: cacheCreationTokens,
                    }),
                  };
                }
              }
            }
          }

          if (iterations >= maxIterations) {
            console.warn("[Kiro] Max iterations reached in event parsing");
          }
        },

        flush(controller) {
          if (!flushPendingWrapperToolCalls(controller)) return;
          if (state.invalidToolCall) return;
          // Flush any buffered tool arguments (partial-object payloads) before finishing —
          // idempotent against toolArgsEmitted if messageStopEvent already flushed them.
          flushBufferedToolArgs(state, controller, { responseId, created, model });
          // A tool call that never received input still has `arguments: ""`; send "{}".
          flushEmptyToolCallArgs(state, controller, { responseId, created, model });

          // Drain any pending inline-thinking tag fragment so we don't drop
          // trailing characters when the stream ends mid-tag (e.g. `<thi`).
          if (thinkingExpected && state.thinking) {
            const thinkingState = state.thinking;
            flushPendingThinking(
              thinkingState,
              (text) => {
                if (!text) return;
                const chunk: JsonRecord = {
                  id: responseId,
                  object: "chat.completion.chunk",
                  created,
                  model,
                  choices: [{ index: 0, delta: { content: text }, finish_reason: null }],
                };
                chunkIndex++;
                controller.enqueue(TEXT_ENCODER.encode(`data: ${JSON.stringify(chunk)}\n\n`));
              },
              (reasoning) => {
                if (!reasoning) return;
                const chunk: JsonRecord = {
                  id: responseId,
                  object: "chat.completion.chunk",
                  created,
                  model,
                  choices: [
                    { index: 0, delta: { reasoning_content: reasoning }, finish_reason: null },
                  ],
                };
                chunkIndex++;
                controller.enqueue(TEXT_ENCODER.encode(`data: ${JSON.stringify(chunk)}\n\n`));
              }
            );
          }

          if (
            process.env.KIRO_REQUIRE_CREDITS === "true" &&
            state.usage?.provider_credits === undefined
          ) {
            throw new Error("Kiro response ended without credit metering");
          }

          if (state.stopReason?.startsWith("MALFORMED")) {
            failStream(controller, 502, "kiro_malformed_stop", `Kiro stopped: ${state.stopReason}`);
            return;
          }
          // No stop event: the stream was cut. Kiro sends its accounting frames (metering,
          // context usage, token usage) last, so one of them proves the answer finished;
          // some accounts end there without any stop reason.
          if (kiroStreamCutShort(state)) {
            failStream(
              controller,
              502,
              "kiro_incomplete_stream",
              "Kiro stream ended without a stop event"
            );
            return;
          }

          // Emit finish chunk if not already sent
          if (!state.finishEmitted) {
            state.finishEmitted = true;
            ensureKiroUsage(state, model);
            const finishChunk = buildKiroFinishChunk(state, responseId, created, model, true);
            controller.enqueue(TEXT_ENCODER.encode(`data: ${JSON.stringify(finishChunk)}\n\n`));
          }

          // Send final done message
          controller.enqueue(TEXT_ENCODER.encode("data: [DONE]\n\n"));
        },
      },
      { highWaterMark: 16384 },
      { highWaterMark: 16384 }
    );

    // Pipe response body through transform stream
    const transformedStream = response.body.pipeThrough(transformStream);

    return new Response(transformedStream, {
      status: response.status,
      statusText: response.statusText,
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  }

  async refreshCredentials(credentials: ProviderCredentials, log?: ExecutorLog | null) {
    if (credentials.providerSpecificData?.authMethod === "api_key") return null;
    if (!credentials.refreshToken) return null;

    try {
      // Use centralized refreshKiroToken function (handles both AWS SSO OIDC and Social Auth)
      const result = await refreshKiroToken(
        credentials.refreshToken,
        credentials.providerSpecificData,
        log
      );

      if (!result || result.error) return result;

      // If client was re-registered (expired/invalid clientId/clientSecret after DB import,
      // TTL expiry, or browser conflict), update providerSpecificData with new credentials (#2524).
      if (result._newClientId) {
        const updatedPsd = {
          ...(credentials.providerSpecificData || {}),
          clientId: result._newClientId,
          clientSecret: result._newClientSecret,
          clientSecretExpiresAt: result._newClientSecretExpiresAt,
        };
        return {
          accessToken: result.accessToken,
          refreshToken: result.refreshToken,
          expiresIn: result.expiresIn,
          providerSpecificData: updatedPsd,
        };
      }

      return result;
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));
      log?.error?.("TOKEN", `Kiro refresh error: ${err.message}`);
      return null;
    }
  }
}

export default KiroExecutor;
