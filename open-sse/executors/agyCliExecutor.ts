/**
 * agyCliExecutor.ts — the opt-in ACP transport for the `agy` / `antigravity` providers.
 *
 * Antigravity is normally reached over HTTP with a harvested OAuth token. This
 * executor instead drives the operator's own `agy` CLI over ACP
 * (`open-sse/services/agyCliAcp.ts`), which signs its own calls: the account,
 * the quota and the client fingerprint are the CLI's, so there is no token to
 * burn and no request shape to imitate. That is the anti-ban path.
 *
 * It is opt-in and stays opt-in. HTTP remains the default for both provider ids
 * and is untouched by this file:
 *
 *   - `AGY_CLI_TRANSPORT=acp` in the environment, or
 *   - `credentials.providerSpecificData.transport === "acp"` on the connection.
 *
 * The output side is ordinary: agy's reply is re-emitted as the same
 * Antigravity `candidates` frames the HTTP path produces, so response
 * translation, usage accounting and every client format downstream work exactly
 * as they do for HTTP. Nothing about this transport leaks into the caller.
 */

import { agyAccountContext, isCachedAgyNativeModel } from "../services/agyCliModels.ts";
import { randomBytes } from "node:crypto";

import {
  AGY_NATIVE_ORCHESTRATOR_UNAVAILABLE,
  agyNativeOrchestrator,
  markAgyNativeOrchestratorFailure,
} from "../services/agyNativeOrchestrator.ts";
import { AgyNativeOrchestratorError } from "../services/agyCliProtocol.ts";

import { buildErrorBody } from "../utils/error.ts";
import { AGY_PROMPT_USAGE_SOURCE } from "../utils/agyPromptUsage.ts";
import { ANTIGRAVITY_DEFAULT_SYSTEM } from "../config/constants.ts";
import {
  AgyTurnError,
  runAgyPrompt,
  type AgyAccountTier,
  type AgyToolCall,
  type AgyTurnResult,
} from "../services/agyCliAcp.ts";
import type { BridgeTool } from "../services/agyMcpBridge.ts";
import {
  AGY_SIGN_IN_REQUIRED,
  agyHomeOf,
  discardAccountHome,
  ensureAgyBinary,
  inAccount,
  newHome,
  requiresAgySignIn,
  writeAccountToken,
} from "../services/agyCliPlatform.ts";
import { agyAcpTierPatch } from "../services/agyAcpTier.ts";
import { connectionProxyEnv } from "../services/agyCliProxy.ts";
import { antigravityBodyToMessages } from "../services/agyPromptRender.ts";
import { classify429, decide429, SHORT_COOLDOWN_MS } from "../services/antigravity429Engine.ts";
import { markConnectionQuotaExhausted } from "./antigravity.ts";
import { getRegisteredConnectionStore } from "../utils/registeredConnectionStore.ts";
import type { ProviderCredentials } from "./base.ts";

// The question lives in `services/agyTransport.ts` so every layer — this
// executor, the usage readers, the provider-limits cache and the model
// discovery route — asks it in one place. Re-exported here because callers and
// tests already import it from this file.
export {
  resolveAgyTransport,
  isAgyAcpConnection,
  assertAgyDirectApiAllowed,
  agyDirectApiBlocked,
  transportOf,
  AgyDirectApiBlocked,
  type AgyTransport,
} from "../services/agyTransport.ts";

/** The tools the client declared, from the translated Antigravity envelope. */
export function declaredTools(body: unknown): Array<Record<string, unknown> & { name: string }> {
  const envelope = isRecord(body) ? body : {};
  const request = isRecord(envelope.request) ? envelope.request : envelope;
  const declarations = Array.isArray(request.tools)
    ? request.tools.flatMap((tool) =>
        isRecord(tool) && Array.isArray(tool.functionDeclarations) ? tool.functionDeclarations : []
      )
    : [];
  return declarations.filter(
    (entry): entry is Record<string, unknown> & { name: string } =>
      isRecord(entry) && typeof entry.name === "string" && entry.name.length > 0
  );
}

/** The declared tools in the shape the bridge lists and agy calls them by. */
export function bridgeTools(body: unknown): BridgeTool[] {
  return declaredTools(body).map((tool) => {
    const out: Record<string, unknown> = { name: tool.name };
    if (typeof tool.description === "string") out.description = tool.description;
    // agy reads a tool's arguments from `inputSchema`; the translator writes
    // Gemini's `parameters`, which is the same JSON Schema under another name.
    if (isRecord(tool.parameters)) out.inputSchema = tool.parameters;
    else if (isRecord(tool.inputSchema)) out.inputSchema = tool.inputSchema;
    return out;
  });
}

export function agyToolChoice(
  inner: Record<string, unknown>,
  tools: BridgeTool[]
): { tools: BridgeTool[]; directive: string } {
  const config = isRecord(inner.toolConfig) ? inner.toolConfig.functionCallingConfig : undefined;
  if (!isRecord(config)) return { tools, directive: "" };
  if (config.mode === "NONE") return { tools: [], directive: "" };
  if (config.mode !== "ANY") return { tools, directive: "" };
  const names = Array.isArray(config.allowedFunctionNames) ? config.allowedFunctionNames : [];
  const allowed = names.length
    ? [...new Set(names)].map((name) => {
        const tool = tools.find((tool) => tool.name === name);
        if (!tool) throw new AgyTurnError("A requested tool is not declared.", 400, true);
        return tool;
      })
    : tools;
  if (!allowed.length)
    throw new AgyTurnError("Required tool choice needs a declared tool.", 400, true);
  const directive =
    names.length === 0
      ? "You must call exactly one of the declared tools now."
      : allowed.length === 1
        ? `You must call the \`${allowed[0].name}\` tool now.`
        : `You must call one of these tools now: ${allowed.map((tool) => tool.name).join(", ")}.`;
  return { tools: allowed, directive };
}

function checkTurnOutcome(
  result: AgyTurnResult,
  choice: ReturnType<typeof agyToolChoice>,
  signal?: AbortSignal
): void {
  if (signal?.aborted) throw new AgyTurnError("The client cancelled the ACP turn.", 499, true);
  if (
    choice.directive &&
    (!result.toolCalls.length ||
      result.toolCalls.some(({ name }) => !choice.tools.some((tool) => tool.name === name)))
  ) {
    throw new AgyTurnError("The ACP runtime did not fulfill the required tool choice.", 502, true);
  }
  if (result.stopReason === "cancelled" && !result.toolCalls.length) {
    throw new AgyTurnError("The ACP runtime cancelled the turn.", 502, true);
  }
  if (result.thinking && !result.text.trim() && !result.toolCalls.length) {
    throw new AgyTurnError("The ACP runtime returned no answer or tool call.", 502, true);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** The model names agy reports for this provider, so a bare id is passed through. */
export function agyModelId(model: string): string {
  return model.replace(/^(?:antigravity|agy|agy-acp)\//, "");
}

const EFFORT_SUFFIX = /-(none|low|medium|high|xhigh|max)$/i;

function bodyEffort(body: Record<string, unknown>): string | undefined {
  const generation = isRecord(body.generationConfig) ? body.generationConfig : body;
  const thinking = isRecord(generation.thinkingConfig) ? generation.thinkingConfig : {};
  const output = isRecord(body.output_config) ? body.output_config : {};
  for (const level of [output.effort, body.reasoning_effort, thinking.thinkingLevel]) {
    if (typeof level !== "string") continue;
    const normalized = level.trim().toLowerCase();
    if (normalized === "minimal") return "none";
    if (/^(none|low|medium|high|xhigh|max)$/.test(normalized)) return normalized;
  }
  return undefined;
}

export function agyEffort(model: string, ...bodies: Record<string, unknown>[]): string | undefined {
  for (const body of bodies) {
    const effort = bodyEffort(body);
    if (effort !== undefined) return effort;
  }
  return model.match(EFFORT_SUFFIX)?.[1].toLowerCase();
}

// ── Rendering the reply as Antigravity frames ───────────────────────────────

/** One part of an Antigravity candidate, as the response translators read it. */
type CandidatePart = Record<string, unknown>;

function textPart(text: string): CandidatePart {
  return { text };
}

/** Gemini spells a tool call `functionCall`; a proxied caller needs the id too. */
function functionCallPart(call: AgyToolCall, index: number): CandidatePart {
  return {
    functionCall: {
      name: call.name,
      args: isRecord(call.arguments) ? call.arguments : {},
      // agy's own MCP layer does not mint a client-visible id, so one is made
      // here: the caller must be able to send the result back against it.
      id: call.id ?? `agy_call_${index}`,
    },
  };
}

export type AgyReplyParts = {
  parts: CandidatePart[];
  finishReason: string;
  usageMetadata?: Record<string, number>;
};

/**
 * Turn one finished ACP turn into the parts of a single Antigravity candidate.
 *
 * Text and tool calls arrive together when the model narrates a call it is
 * about to make, so both are kept and in that order.
 */
export function replyParts(
  result: Pick<AgyTurnResult, "text" | "toolCalls" | "stopReason" | "usage"> & { thinking?: string }
): AgyReplyParts {
  const parts: CandidatePart[] = [];
  if (result.thinking && (result.text || result.toolCalls.length)) {
    parts.push({ text: result.thinking, thought: true });
  }
  if (result.text) parts.push(textPart(result.text));
  result.toolCalls.forEach((call, index) => parts.push(functionCallPart(call, index)));
  const reply: AgyReplyParts = {
    parts,
    finishReason: finishReasonOf(result.stopReason, result.toolCalls.length > 0),
  };
  if (result.usage) {
    const {
      inputTokens,
      outputTokens,
      thoughtTokens,
      cachedReadTokens,
      cachedWriteTokens,
      totalTokens,
    } = result.usage;
    reply.usageMetadata = {
      ...(inputTokens !== undefined && { promptTokenCount: inputTokens }),
      ...(outputTokens !== undefined && { candidatesTokenCount: outputTokens }),
      ...(thoughtTokens !== undefined && { thoughtsTokenCount: thoughtTokens }),
      ...(cachedReadTokens !== undefined && { cachedContentTokenCount: cachedReadTokens }),
      ...(cachedWriteTokens !== undefined && { cache_creation_input_tokens: cachedWriteTokens }),
      ...(totalTokens !== undefined && { totalTokenCount: totalTokens }),
    };
  }
  return reply;
}

/**
 * agy's stop reason as Gemini's `finishReason`.
 *
 * `tool_calls` is what makes the downstream translators open a tool-use block
 * instead of ending the message as prose, so it is decided by whether calls
 * were emitted rather than by agy's own wording.
 */
export function finishReasonOf(stopReason: string, hasToolCalls: boolean): string {
  if (hasToolCalls) return "STOP";
  if (/max[_-]?tokens?|length/i.test(stopReason)) return "MAX_TOKENS";
  if (/refus|block|safety/i.test(stopReason)) return "SAFETY";
  return "STOP";
}

/** One Antigravity SSE frame, as `alt=sse` produces it. */
function sseFrame(payload: Record<string, unknown>): string {
  return `data: ${JSON.stringify(payload)}\n\n`;
}

function agyPartFrame(model: string, part: CandidatePart): string {
  return sseFrame({
    response: {
      candidates: [{ content: { role: "model", parts: [part] } }],
      modelVersion: model,
    },
  });
}

/**
 * A whole turn as an SSE stream.
 *
 * The frame is wrapped in `response` because that is the envelope the HTTP path
 * sends, and `geminiToOpenAIResponse` unwraps it (`chunk.response || chunk`).
 */
export function agySseBody(model: string, reply: AgyReplyParts): string {
  return sseFrame(agyJsonBody(model, reply)) + "data: [DONE]\n\n";
}

/** The same turn as a single non-streaming Antigravity body. */
export function agyJsonBody(model: string, reply: AgyReplyParts): Record<string, unknown> {
  return {
    response: {
      candidates: [
        { content: { role: "model", parts: reply.parts }, finishReason: reply.finishReason },
      ],
      modelVersion: model,
      usageSource: AGY_PROMPT_USAGE_SOURCE,
      ...(reply.usageMetadata && { usageMetadata: reply.usageMetadata }),
    },
  };
}

// ── The failure surface ─────────────────────────────────────────────────────

/**
 * An agy failure as the response the caller sees.
 *
 * `AgyTurnError` already carries the HTTP status the transport derived from
 * agy's own words (a spent balance is 402, a turned-away system prompt is not a
 * 429 to retry), so this maps it onto exactly that status and never invents one.
 *
 * Hard Rule #12: the body is built by `buildErrorBody()`, never by handing the
 * caller raw error text.
 */
export function agyErrorResponse(error: unknown): Response {
  const status = error instanceof AgyTurnError ? error.status : 502;
  const message =
    error instanceof Error && error.message ? error.message : "agy: the turn failed with no detail";
  const type =
    status === 402 || status === 429
      ? "rate_limit_error"
      : status >= 500
        ? "provider_error"
        : "invalid_request_error";
  const code =
    error instanceof AgyNativeOrchestratorError ? AGY_NATIVE_ORCHESTRATOR_UNAVAILABLE : undefined;
  const response = new Response(
    JSON.stringify(buildErrorBody(status, message, undefined, { type, code })),
    {
      status,
      headers: { "Content-Type": "application/json" },
    }
  );
  return code ? markAgyNativeOrchestratorFailure(response) : response;
}

// ── The plan agy reported ───────────────────────────────────────────────────

function persistAgyTier(
  credentials: ProviderCredentials,
  home: string | null,
  tier: AgyAccountTier | null | undefined
): void {
  const { connectionId, providerSpecificData } = credentials;
  if (!connectionId || !tier?.name) return;
  if (providerSpecificData && !agyAcpTierPatch(providerSpecificData, tier.name, tier.id)) return;
  void getRegisteredConnectionStore()
    ?.mergeConnectionProviderSpecificData(connectionId, (current) => {
      // A turn may finish after the same connection has signed in to a new home.
      if (agyHomeOf({ providerSpecificData: current }) !== home) return null;
      return agyAcpTierPatch(current, tier.name, tier.id);
    })
    .catch(() => {
      // A failed badge write must not fail a completed turn.
    });
}

// ── Running one request ─────────────────────────────────────────────────────

export type AgyCliRequest = {
  model: string;
  body: unknown;
  stream: boolean;
  credentials: ProviderCredentials;
  provider?: string | null;
  signal?: AbortSignal | null;
  conversationId?: string;
  explicitEffort?: boolean;
  onSelectedEffort?: (effort: string | undefined) => void;
};

/**
 * The client's system prompt.
 *
 * The translator leaves Antigravity's own default in `systemInstruction` and
 * moves the client's text into the first user part (#9030), so what survives
 * here is either that default — which is not the client's and must not be
 * replayed to agy as if it were — or a genuine session-level instruction.
 */
export function clientInstructions(system: string): string {
  const text = system.trim();
  if (!text || text === ANTIGRAVITY_DEFAULT_SYSTEM.trim()) return "";
  return text;
}

export { connectionProxyEnv };

/**
 * Give a token-holding `agy-acp` row the home the CLI needs.
 *
 * A row created by the browser OAuth route stores a token but no home, and the
 * ACP turn spawns `agy`, which never reads the database. Adopt it on first use:
 * write the token where agy looks for it and record the home on the row so the
 * next turn reuses it. A concurrent sign-in invalidates the original request.
 */
export async function adoptOAuthTokenHome(
  credentials: AgyCliRequest["credentials"]
): Promise<string | null> {
  if (!credentials.accessToken && !credentials.refreshToken) return null;
  const { id, home } = newHome();
  const expiresAtMs = Date.parse(String(credentials.expiresAt ?? ""));
  const expiresIn = Number.isFinite(expiresAtMs)
    ? Math.max(0, Math.round((expiresAtMs - Date.now()) / 1000))
    : 0;
  writeAccountToken(home, {
    token: {
      access_token: credentials.accessToken ?? "",
      token_type: "Bearer",
      refresh_token: credentials.refreshToken ?? "",
      ...(expiresIn > 0
        ? { expiry: new Date(expiresAtMs).toISOString(), expires_in: expiresIn }
        : {}),
    },
    auth_method: "consumer",
    writer_id: randomBytes(32).toString("base64url"),
  });
  const store = getRegisteredConnectionStore();
  if (!store || !credentials.connectionId) return home;
  let claimed = false;
  try {
    await store.mergeConnectionProviderSpecificData(credentials.connectionId, (current) => {
      if (current.agyHome) return null;
      claimed = true;
      return { transport: "acp", agyHome: id, agyStorage: "file", authMethod: "oauth" };
    });
  } catch {
    // The write may have committed. Never remove a home still referenced by a row.
    return null;
  }
  if (claimed) return home;
  discardAccountHome(id);
  return null;
}

/**
 * The connection's own account home and the CLI found there.
 *
 * `null` is the first account: agy's own home, exactly as before account homes
 * existed. A dedicated provider must never borrow it — two connections sharing
 * one sign-in is the multi-account bleed this transport avoids.
 */
async function agyTurnHome(request: AgyCliRequest, credentials: AgyCliRequest["credentials"]) {
  const dedicated = request.provider?.toLowerCase() === "agy-acp";
  if (dedicated && requiresAgySignIn(credentials)) {
    throw new AgyTurnError(AGY_SIGN_IN_REQUIRED, 409, true);
  }
  let home = agyHomeOf(credentials);
  if (dedicated && !home) {
    home = await adoptOAuthTokenHome(credentials);
    if (!home) {
      throw new AgyTurnError(
        "This ACP connection has no account home. Sign the account in again from the dashboard.",
        400,
        true
      );
    }
  }
  return { home, agyPath: await ensureAgyBinary() };
}

function outputTokenLimit(limit: unknown): number | undefined {
  return typeof limit === "number" && Number.isInteger(limit) && limit > 0 ? limit : undefined;
}

/** The request one ACP turn runs with, from the translated body and the tool choice. */
async function agyTurnInput(
  request: AgyCliRequest,
  inner: Record<string, unknown>,
  parsed: ReturnType<typeof antigravityBodyToMessages>,
  choice: ReturnType<typeof agyToolChoice>,
  agyPath: string | null,
  home: string | null
) {
  const generation = isRecord(inner.generationConfig) ? inner.generationConfig : {};
  const limit = generation.maxOutputTokens;
  const envelope = isRecord(request.body) ? request.body : {};
  const connectionId = request.credentials.connectionId || "default";
  const model = agyModelId(request.model);
  const accountContext = agyAccountContext(request.provider, request.credentials.authType);
  const extraEnv = await connectionProxyEnv(request.credentials.connectionId);
  const nativeOrchestrator =
    Boolean(agyNativeOrchestrator(model)) ||
    isCachedAgyNativeModel(connectionId, model, agyPath, home, accountContext, extraEnv);
  const effort = agyEffort(nativeOrchestrator ? "" : model, envelope, inner);
  return {
    connectionId,
    accountContext,
    conversationId: request.credentials.connectionId ? request.conversationId : undefined,
    workDir: typeof inner.cwd === "string" ? inner.cwd : process.cwd(),
    model: nativeOrchestrator ? model : model.replace(EFFORT_SUFFIX, ""),
    nativeOrchestrator,
    messages: parsed.messages,
    parts: parsed.messages.at(-1)?.parts ?? [],
    instructions: clientInstructions(parsed.system),
    tools: choice.tools,
    directive: choice.directive,
    maxOutputTokens: outputTokenLimit(limit),
    effort,
    parallelToolCalls: (inner.parallel_tool_calls ?? envelope.parallel_tool_calls) !== false,
    explicitEffort: request.explicitEffort,
    onSelectedEffort: request.onSelectedEffort,
    signal: request.signal ?? undefined,
    agyPath,
    extraEnv,
  };
}

/**
 * Drive one completion through ACP and return the Antigravity response.
 *
 * Both failure layers are reported as responses rather than thrown: agy missing
 * from the host is an operational state with an actionable message, not a crash
 * of the request pipeline.
 */
export async function executeViaAgyCli(
  request: AgyCliRequest
): Promise<{ response: Response; url: string }> {
  const { model, body, stream, credentials, signal } = request;
  const envelope = isRecord(body) ? body : {};
  const inner = isRecord(envelope.request) ? envelope.request : envelope;
  const parsed = antigravityBodyToMessages(body);
  const modelId = agyModelId(model);
  let nativeOrchestrator = Boolean(agyNativeOrchestrator(modelId));
  const noteQuotaFailure = (error: unknown) => {
    if (error instanceof AgyTurnError && error.status === 429) {
      markConnectionQuotaExhausted(
        credentials.connectionId || "default",
        quotaCooldownMs(error.message),
        modelId
      );
    }
  };

  try {
    const choice = agyToolChoice(inner, bridgeTools(body));
    const { home, agyPath } = await agyTurnHome(request, credentials);
    const input = await agyTurnInput(request, inner, parsed, choice, agyPath, home);
    nativeOrchestrator ||= input.nativeOrchestrator;
    const url = `agy-cli://${modelId}`;

    if (stream) {
      return {
        response: await streamAgyTurn({
          input,
          model,
          signal: signal ?? undefined,
          home,
          credentials,
          choice,
          noteQuota: noteQuotaFailure,
        }),
        url,
      };
    }

    const result = await inAccount(home, () => runAgyPrompt(input));
    checkTurnOutcome(result, choice, input.signal);
    const reply = replyParts(result);
    persistAgyTier(credentials, home, result.tier);
    return {
      response: new Response(JSON.stringify(agyJsonBody(model, reply)), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
      url,
    };
  } catch (error) {
    noteQuotaFailure(error);
    const failure =
      nativeOrchestrator && !(error instanceof AgyNativeOrchestratorError)
        ? new AgyNativeOrchestratorError(
            error instanceof Error ? error.message : "Native Orchestrator turn failed.",
            error instanceof AgyTurnError ? error.status : 502
          )
        : error;
    return { response: agyErrorResponse(failure), url: "agy-cli://error" };
  }
}

/** Stream one turn as it arrives; a failure before the first frame keeps its status. */
async function streamAgyTurn(args: {
  input: Parameters<typeof runAgyPrompt>[0];
  model: string;
  signal?: AbortSignal;
  home: string | null;
  credentials: AgyCliRequest["credentials"];
  choice: ReturnType<typeof agyToolChoice>;
  noteQuota: (error: unknown) => void;
}): Promise<Response> {
  const { input, model, signal, home, credentials, choice, noteQuota } = args;
  const ready = Promise.withResolvers<void>();
  const abort = new AbortController();
  const encoder = new TextEncoder();
  let started = false;
  const readable = new ReadableStream<Uint8Array>({
    async start(controller) {
      const enqueue = (frame: string) => {
        if (abort.signal.aborted) return;
        controller.enqueue(encoder.encode(frame));
        started = true;
        ready.resolve();
      };
      const chunk = (part: CandidatePart) => enqueue(agyPartFrame(model, part));
      // Delay the first frame until there is an answer or call. A thought alone is not a successful response.
      let pendingThought = "";
      try {
        const result = await inAccount(home, () =>
          runAgyPrompt({
            ...input,
            signal: signal ? AbortSignal.any([signal, abort.signal]) : abort.signal,
            onText: (text) => {
              if (pendingThought) {
                chunk({ text: pendingThought, thought: true });
                pendingThought = "";
              }
              chunk({ text });
            },
            onThinking: (text) => {
              if (started) chunk({ text, thought: true });
              else pendingThought += text;
            },
          })
        );
        checkTurnOutcome(result, choice, signal);
        persistAgyTier(credentials, home, result.tier);
        const reply = replyParts(result);
        if (pendingThought) chunk({ text: pendingThought, thought: true });
        reply.parts = reply.parts.filter((part) => part.functionCall);
        enqueue(agySseBody(model, reply));
      } catch (error) {
        if (!started) {
          ready.reject(error);
          controller.error(error);
          return;
        }
        noteQuota(error);
        const failure = agyErrorResponse(error);
        enqueue(
          sseFrame({ ...(await failure.json()), status: failure.status }) + "data: [DONE]\n\n"
        );
      }
      try {
        controller.close();
      } catch {
        /* a downstream cancel may have closed it already */
      }
    },
    cancel: () => abort.abort(),
  });
  // A failure before the first frame can still use its real HTTP status.
  await ready.promise;
  return new Response(readable, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}

/**
 * How long a quota failure should keep a model unselected.
 *
 * `decide429` owns the numbers, so the same message the HTTP path classifies
 * lands on the same cooldown: a bare 429 that names no quota is a short switch
 * of account, and a spent quota is the full one.
 */
export function quotaCooldownMs(message: string): number {
  const decision = decide429(classify429(message), null);
  return decision.retryAfterMs ?? SHORT_COOLDOWN_MS;
}
