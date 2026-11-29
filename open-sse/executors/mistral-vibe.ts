/**
 * Mistral Vibe CLI executor (`mistral-vibe` / `mvibe`).
 *
 * Supports two transports selectable per connection via
 * `providerSpecificData.transportMode`:
 *
 *   - `"acp"` (default): spawns Mistral's official `vibe-acp` stdio agent over
 *     JSON-RPC 2.0 (`./mistral-vibe/acpTransport.ts`).
 *   - `"http"`: delegates to `DefaultExecutor` against
 *     `https://api.mistral.ai/v1/chat/completions`, optionally stamping
 *     `metadata.call_source = "vibe_code"` when BOTH the feature flag and the
 *     per-connection opt-in are enabled on a `plan_type == "chat"` key
 *     (`./mistral-vibe/httpTransport.ts`).
 */

import { PROVIDERS } from "../config/constants.ts";
import { buildErrorBody, errorResponse, sanitizeErrorMessage } from "../utils/error.ts";
import {
  BaseExecutor,
  type ExecuteInput,
  type ExecutorExecuteResult,
  type ProviderCredentials,
} from "./base.ts";
import { getDefaultExecutor } from "./defaultResolver.ts";
import { runVibeAcpTurn, type VibeAcpTurnExtendedOptions } from "./mistral-vibe/acpTransport.ts";
import {
  VIBE_API_BUDGET_HINT,
  isVibeApiBudgetExhausted,
  shouldStampVibeCallSource,
  withVibeCallSource,
} from "./mistral-vibe/httpTransport.ts";
import {
  VIBE_MISSING_KEY_MESSAGE,
  resolveVibeApiKey,
  resolveVibeThinkingLevel,
  resolveVibeTransportMode,
  vibeErrorMessage,
} from "./mistral-vibe/shared.ts";

type JsonRecord = Record<string, unknown>;

export interface MistralVibeExecutorOptions {
  /** Override ACP binary / args / temp root (used by unit tests). */
  acpOptions?: Pick<
    VibeAcpTurnExtendedOptions,
    "binary" | "args" | "vibeHomeParent" | "timeoutMs" | "cwd"
  >;
}

function stripProviderPrefix(model: string): string {
  const trimmed = String(model || "").trim();
  for (const prefix of ["mistral-vibe/", "mvibe/"]) {
    if (trimmed.startsWith(prefix)) return trimmed.slice(prefix.length);
  }
  return trimmed;
}

function mapAcpStopReason(reason: string): "stop" | "length" {
  if (reason === "max_tokens" || reason === "max_turn_requests") return "length";
  return "stop";
}

function normalizeAcpUsage(raw: JsonRecord | null): JsonRecord | undefined {
  if (!raw || Object.keys(raw).length === 0) return undefined;
  const promptTokens =
    typeof raw.input_tokens === "number"
      ? raw.input_tokens
      : typeof raw.prompt_tokens === "number"
        ? raw.prompt_tokens
        : undefined;
  const completionTokens =
    typeof raw.output_tokens === "number"
      ? raw.output_tokens
      : typeof raw.completion_tokens === "number"
        ? raw.completion_tokens
        : undefined;
  if (promptTokens !== undefined || completionTokens !== undefined) {
    const p = promptTokens ?? 0;
    const c = completionTokens ?? 0;
    return { prompt_tokens: p, completion_tokens: c, total_tokens: p + c };
  }
  if (typeof raw.used === "number") {
    return { prompt_tokens: 0, completion_tokens: 0, total_tokens: raw.used };
  }
  return undefined;
}

export class MistralVibeExecutor extends BaseExecutor {
  private readonly options: MistralVibeExecutorOptions;

  constructor(options: MistralVibeExecutorOptions = {}) {
    super("mistral-vibe", PROVIDERS["mistral-vibe"] || PROVIDERS.mistral || PROVIDERS.openai);
    this.options = options;
  }

  override buildUrl(
    model?: string,
    stream?: boolean,
    urlIndex = 0,
    credentials: ProviderCredentials | null = null
  ): string {
    if (credentials && resolveVibeTransportMode(credentials) === "http") {
      return getDefaultExecutor("mistral-vibe").buildUrl(model, stream, urlIndex, credentials);
    }
    return "vibe://acp/stdio";
  }

  override buildHeaders(
    credentials: ProviderCredentials,
    stream = true,
    clientHeaders?: Record<string, string> | null,
    model?: string | null,
    health?: unknown,
    body?: unknown
  ): Record<string, string> {
    if (resolveVibeTransportMode(credentials) === "http") {
      return getDefaultExecutor("mistral-vibe").buildHeaders(
        credentials,
        stream,
        clientHeaders,
        model,
        health,
        body
      );
    }
    return {};
  }

  /**
   * Dispatch a `mistral-vibe` request over ACP (`vibe-acp`) or direct HTTP.
   *
   * @executorRecovery custom
   * @executorRecoveryReason Routes either through the official ACP stdio harness (which owns its turn lifecycle) or delegates to DefaultExecutor for plain Mistral HTTP completions with opt-in call_source attribution and 402 budget-exhaustion guidance.
   * @executorRecoveryTest tests/unit/mistral-vibe-executor.test.ts
   */
  async execute(input: ExecuteInput): Promise<ExecutorExecuteResult> {
    const mode = resolveVibeTransportMode(input.credentials);
    if (mode === "http") {
      return this.executeHttp(input);
    }
    return this.executeAcp(input);
  }

  private async executeHttp(input: ExecuteInput): Promise<ExecutorExecuteResult> {
    const httpExecutor = getDefaultExecutor("mistral-vibe");
    let body = input.body;
    if (await shouldStampVibeCallSource(input.credentials)) {
      const stamped = withVibeCallSource(body);
      if (stamped) body = stamped;
    }

    const result = await httpExecutor.execute({ ...input, body });
    const response = result instanceof Response ? result : result.response;

    if (response.status === 402) {
      try {
        const cloned = response.clone();
        const payload = await cloned.json().catch(() => null);
        if (isVibeApiBudgetExhausted(payload)) {
          return errorResponse(402, VIBE_API_BUDGET_HINT, {
            type: "insufficient_quota",
            code: "billing_api_budget_exhausted",
          });
        }
      } catch {
        /* preserve upstream 402 if body cannot be inspected */
      }
    }

    return result;
  }

  private async executeAcp(input: ExecuteInput): Promise<ExecutorExecuteResult> {
    const apiKey = resolveVibeApiKey(input.credentials);
    if (!apiKey) {
      return errorResponse(401, VIBE_MISSING_KEY_MESSAGE);
    }

    const model = stripProviderPrefix(input.model);
    const body =
      input.body && typeof input.body === "object" && !Array.isArray(input.body)
        ? (input.body as JsonRecord)
        : {};
    const thinking = resolveVibeThinkingLevel(body);
    const maxTurns =
      typeof body.max_turns === "number" && Number.isFinite(body.max_turns)
        ? body.max_turns
        : undefined;

    const acpOptions: VibeAcpTurnExtendedOptions = {
      ...this.options.acpOptions,
      model: model || undefined,
      thinking,
      maxTurns,
    };

    const responseId = `chatcmpl-vibe-${Date.now()}`;
    const created = Math.floor(Date.now() / 1000);

    if (!input.stream) {
      return this.executeAcpNonStreaming(input, model, acpOptions, responseId, created);
    }

    let consumerGone = false;
    let cancelTurn: (() => void) | null = null;

    const sseStream = new ReadableStream<Uint8Array>({
      start(controller) {
        const encoder = new TextEncoder();
        let closed = false;
        let roleEmitted = false;
        let lastUsage: JsonRecord | null = null;

        const emit = (frame: string) => {
          if (consumerGone || closed) return;
          controller.enqueue(encoder.encode(frame));
        };

        const ensureRole = () => {
          if (roleEmitted) return;
          roleEmitted = true;
          emit(
            `data: ${JSON.stringify({
              id: responseId,
              object: "chat.completion.chunk",
              created,
              model,
              choices: [
                { index: 0, delta: { role: "assistant", content: "" }, finish_reason: null },
              ],
            })}\n\n`
          );
        };

        const closeStream = () => {
          if (closed) return;
          closed = true;
          if (!consumerGone) {
            try {
              controller.close();
            } catch {
              /* stream already closed */
            }
          }
        };

        const turn = runVibeAcpTurn(input, acpOptions, {
          text(delta) {
            ensureRole();
            emit(
              `data: ${JSON.stringify({
                id: responseId,
                object: "chat.completion.chunk",
                created,
                model,
                choices: [{ index: 0, delta: { content: delta }, finish_reason: null }],
              })}\n\n`
            );
          },
          reasoning(delta) {
            ensureRole();
            emit(
              `data: ${JSON.stringify({
                id: responseId,
                object: "chat.completion.chunk",
                created,
                model,
                choices: [{ index: 0, delta: { reasoning_content: delta }, finish_reason: null }],
              })}\n\n`
            );
          },
          usage(usage) {
            lastUsage = usage;
          },
          fail(message) {
            const body = buildErrorBody(502, sanitizeErrorMessage(message));
            emit(`data: ${JSON.stringify(body)}\n\n`);
            emit("data: [DONE]\n\n");
            closeStream();
          },
        });
        cancelTurn = turn.cancel;

        turn.promise.then(
          (stopReason) => {
            if (closed) return;
            ensureRole();
            const normalizedUsage = normalizeAcpUsage(lastUsage);
            const finalChunk: JsonRecord = {
              id: responseId,
              object: "chat.completion.chunk",
              created,
              model,
              choices: [{ index: 0, delta: {}, finish_reason: mapAcpStopReason(stopReason) }],
            };
            if (normalizedUsage) finalChunk.usage = normalizedUsage;
            emit(`data: ${JSON.stringify(finalChunk)}\n\n`);
            emit("data: [DONE]\n\n");
            closeStream();
          },
          () => {
            // `sink.fail` already emitted the sanitized error and closed the stream.
            closeStream();
          }
        );
      },
      cancel() {
        consumerGone = true;
        cancelTurn?.();
      },
    });

    return {
      response: new Response(sseStream, {
        status: 200,
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      }),
      url: "vibe://acp/stdio",
      headers: {},
      transformedBody: { model, transport: "acp" },
    };
  }

  private async executeAcpNonStreaming(
    input: ExecuteInput,
    model: string,
    acpOptions: VibeAcpTurnExtendedOptions,
    responseId: string,
    created: number
  ): Promise<ExecutorExecuteResult> {
    let content = "";
    let reasoning = "";
    let lastUsage: JsonRecord | null = null;
    let failedMessage: string | null = null;

    const turn = runVibeAcpTurn(input, acpOptions, {
      text(delta) {
        content += delta;
      },
      reasoning(delta) {
        reasoning += delta;
      },
      usage(usage) {
        lastUsage = usage;
      },
      fail(message) {
        failedMessage = message;
      },
    });

    try {
      const stopReason = await turn.promise;
      const normalizedUsage = normalizeAcpUsage(lastUsage);
      const message: JsonRecord = { role: "assistant", content };
      if (reasoning) message.reasoning_content = reasoning;

      const completion: JsonRecord = {
        id: responseId,
        object: "chat.completion",
        created,
        model,
        choices: [
          {
            index: 0,
            message,
            finish_reason: mapAcpStopReason(stopReason),
          },
        ],
      };
      if (normalizedUsage) completion.usage = normalizedUsage;

      return {
        response: new Response(JSON.stringify(completion), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
        url: "vibe://acp/stdio",
        headers: {},
        transformedBody: { model, transport: "acp" },
      };
    } catch (error) {
      return errorResponse(502, sanitizeErrorMessage(failedMessage || vibeErrorMessage(error)));
    }
  }
}
