import { createHash, randomUUID } from "node:crypto";
import { z } from "zod";

import {
  BaseExecutor,
  type ExecuteInput,
  type ExecutorExecuteResult,
  type ProviderCredentials,
  type ExecutorLog,
} from "./base.ts";
import { PROVIDERS } from "../config/constants.ts";
import { QWENWORK_CHAT_PATH } from "../config/qwenwork.ts";
import { fetchQwenwork, qwenworkOrigin, type QwenworkProvider } from "../services/qwenwork.ts";
import {
  getQwenworkCatalog,
  QwenworkCatalogAuthError,
  qwenworkSignedHeaders,
} from "../services/qwenworkCatalog.ts";
import { getAccessToken } from "../services/tokenRefresh.ts";
import { buildErrorBody, errorResponse } from "../utils/error.ts";
import { parseSSEDataPayload } from "../utils/streamHelpers.ts";
import { hasQoderImageParts } from "../services/qoderCapabilities.ts";

const messageSchema = z.object({ role: z.string(), content: z.unknown().optional() }).passthrough();
const chatSchema = z.object({
  messages: z.array(messageSchema),
  tools: z.array(z.unknown()).optional(),
  max_tokens: z.number().positive().optional(),
  max_completion_tokens: z.number().positive().optional(),
});
type Chat = z.infer<typeof chatSchema>;

function textContent(content: unknown): string {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content.map((part) => (typeof part?.text === "string" ? part.text : "")).join("\n");
}

function buildChatPayload(
  chat: Chat,
  modelConfig: { key: string; is_reasoning?: boolean; max_output_tokens?: number },
  userId: unknown
) {
  const systems = chat.messages.filter(
    (message) => message.role === "system" || message.role === "developer"
  );
  const messages = chat.messages
    .filter((message) => !systems.includes(message))
    .map((message) => ({
      ...message,
      content: Array.isArray(message.content) ? textContent(message.content) : message.content,
    }));
  const text = textContent(messages.findLast((message) => message.role === "user")?.content);
  const requestId = randomUUID();
  const session = createHash("sha256")
    .update(JSON.stringify([userId, modelConfig.key]))
    .digest("hex")
    .slice(0, 32);
  return {
    request_id: requestId,
    request_set_id: requestId,
    chat_record_id: requestId,
    session_id: session,
    stream: true,
    chat_task: "FREE_INPUT",
    is_reply: true,
    is_retry: false,
    source: 1,
    version: "3",
    session_type: "qodercli",
    agent_id: "agent_common",
    task_id: "common",
    system: systems.map((message) => textContent(message.content)).join("\n\n"),
    messages,
    tools: chat.tools ?? [],
    parameters: {
      max_tokens: Math.min(
        chat.max_completion_tokens ?? chat.max_tokens ?? Infinity,
        modelConfig.max_output_tokens || 32_768
      ),
    },
    chat_context: {
      chatPrompt: "",
      imageUrls: null,
      extra: {
        context: [],
        modelConfig: { key: modelConfig.key, is_reasoning: !!modelConfig.is_reasoning },
        originalContent: text,
      },
      features: [],
      text,
    },
    model_config: modelConfig,
    business: {
      product: "cli",
      version: "1.0.0",
      type: "agent",
      stage: "start",
      id: requestId,
      name: text.slice(0, 30),
      begin_at: Date.now(),
    },
  };
}

const chunkSchema = z
  .object({
    choices: z.array(
      z
        .object({
          finish_reason: z.string().nullish(),
          delta: z.object({ finish_reason: z.string().nullish() }).passthrough().optional(),
        })
        .passthrough()
    ),
  })
  .passthrough();

type ChatEvent = { payload?: unknown; done?: boolean };

function readChatEvent(text: string): ChatEvent {
  const event = parseSSEDataPayload(text, { logWarning: false });
  if (event?.done || event?.body === "[DONE]") return { done: true };
  const status = Number(event?.statusCodeValue ?? 200);
  if (status !== 200) {
    const errorStatus = status >= 400 && status <= 599 ? status : 502;
    return {
      payload: buildErrorBody(errorStatus, `QwenWork chat failed with status ${errorStatus}.`),
      done: true,
    };
  }
  return readChatChunk(event);
}

function readChatChunk(event: ReturnType<typeof parseSSEDataPayload>): ChatEvent {
  const body =
    typeof event?.body === "string"
      ? parseSSEDataPayload(event.body, { logWarning: false })
      : (event?.body ?? event);
  const chunk = chunkSchema.safeParse(body);
  if (!chunk.success)
    return { payload: buildErrorBody(502, "QwenWork returned an invalid chat event."), done: true };
  for (const choice of chunk.data.choices) {
    if (choice.delta?.finish_reason) {
      choice.finish_reason ??= choice.delta.finish_reason;
      delete choice.delta.finish_reason;
    }
  }
  return { payload: chunk.data };
}

function translateChatStream(body: NonNullable<Response["body"]>) {
  const decoder = new TextDecoder();
  let partial = "";
  let done = false;
  function emit(line: string, controller: TransformStreamDefaultController<string>) {
    if (done || !line.trimStart().startsWith("data:")) return;
    const result = readChatEvent(line.trimStart().slice(5).trim());
    if (result.payload) controller.enqueue(`data: ${JSON.stringify(result.payload)}\n\n`);
    if (result.done) {
      done = true;
      controller.enqueue("data: [DONE]\n\n");
      controller.terminate();
    }
  }
  return body
    .pipeThrough(
      new TransformStream<Uint8Array<ArrayBuffer>, string>({
        transform(chunk, controller) {
          const lines = (partial + decoder.decode(chunk, { stream: true })).split("\n");
          partial = lines.pop() ?? "";
          for (const line of lines) emit(line, controller);
        },
        flush(controller) {
          emit(partial + decoder.decode(), controller);
        },
      })
    )
    .pipeThrough(new TextEncoderStream());
}

export class QwenworkExecutor extends BaseExecutor {
  constructor(private readonly edition: QwenworkProvider) {
    super(edition, PROVIDERS[edition]);
  }

  async refreshCredentials(credentials: ProviderCredentials, log: ExecutorLog | null) {
    const result = await getAccessToken(this.edition, credentials, log);
    return result && "accessToken" in result ? result : null;
  }

  /**
   * Run one chat request through the signed QwenWork transport.
   *
   * @executorRecovery custom
   * @executorRecoveryReason Owns its own dispatch: the OpenAI chat body is rebuilt into the signed QwenWork chat payload for the model the account catalog resolves, and the SSE answer is translated back here. None of the three recovery kinds of the base loop applies to that payload (no reasoning enum, no field the base recovery repairs, no Gemini budget); sign-in, validation and catalog refusals keep their own status.
   * @executorRecoveryTest tests/unit/qwenwork.test.ts
   */
  async execute(input: ExecuteInput): Promise<ExecutorExecuteResult> {
    const { body, credentials, signal } = input;
    const origin = qwenworkOrigin(this.edition, credentials.providerSpecificData?.enterpriseHost);
    if (!origin || !credentials.accessToken)
      return errorResponse(401, "QwenWork sign-in is required.");
    const chat = chatSchema.safeParse(body);
    if (!chat.success) return errorResponse(400, "QwenWork requires a valid chat request.");
    if (hasQoderImageParts(body))
      return errorResponse(400, "This QwenWork transport supports text input.");

    try {
      return await this.sendChat(input, origin, chat.data);
    } catch (error) {
      if (signal?.aborted) throw signal.reason ?? error;
      if (input.validationDispatch) throw error;
      if (error instanceof QwenworkCatalogAuthError)
        return errorResponse(error.status, error.message);
      return errorResponse(502, "QwenWork upstream request failed.");
    }
  }

  private async sendChat(
    input: ExecuteInput,
    origin: string,
    chat: Chat
  ): Promise<ExecutorExecuteResult> {
    const { credentials, model, signal } = input;
    const catalog = await getQwenworkCatalog(this.edition, credentials, { signal });
    if (!catalog) return errorResponse(502, "QwenWork model discovery failed.");
    const config = catalog.configs.find((entry) => entry.key === model);
    if (!config) return errorResponse(404, "The model is unavailable on this QwenWork account.");

    const url = new URL(QWENWORK_CHAT_PATH, origin);
    url.search = "FetchKeys=llm_model_result&AgentId=agent_common";
    const payload = buildChatPayload(chat, config, credentials.providerSpecificData?.userId);
    const wire = JSON.stringify(payload);
    const headers = {
      ...qwenworkSignedHeaders(url, Buffer.from(wire), credentials),
      "Content-Type": "application/json",
      "Accept-Encoding": "identity",
      Accept: "text/event-stream",
      "X-Model-Key": config.key,
      "X-Model-Source": config.source ?? "system",
    };
    input.validationDispatch?.beforeFetch({
      provider: this.edition,
      model,
      credentials,
      url: url.href,
      headers,
      body: wire,
    });
    const response = await fetchQwenwork(url, {
      method: "POST",
      headers,
      body: wire,
      signal,
      timeoutMs: 120_000,
    });
    if (!response.ok || !response.body) {
      await response.body?.cancel();
      const status = response.status >= 400 ? response.status : 502;
      return errorResponse(status, `QwenWork chat failed with status ${status}.`);
    }
    return {
      response: new Response(translateChatStream(response.body), {
        headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache" },
      }),
      url: url.href,
      transformedBody: payload,
    };
  }
}
