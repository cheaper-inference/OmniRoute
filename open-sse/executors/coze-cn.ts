import { randomUUID } from "node:crypto";

import { PROVIDERS } from "../config/constants.ts";
import { redactSecret } from "../services/codexAccountHeaders.ts";
import { extractTextContent } from "../translator/helpers/geminiHelper.ts";
import { errorResponse, sanitizeErrorMessage } from "../utils/error.ts";
import { markNoSameConnectionReplayResponse } from "../utils/noReplayResponse.ts";
import { opaqueTokenFingerprint } from "../utils/opaqueTokenFingerprint.ts";
import {
  PROXY_FETCH_NO_REPLAY,
  isPreSendConnectionError,
  type FetchWithDispatcherOptions,
} from "../utils/proxyFetchTransportSupport.ts";
import { BaseExecutor, mergeUpstreamExtraHeaders, type ExecuteInput } from "./base.ts";
import { billedRequestSignal } from "./iask.ts";
import { readSseEvents } from "./replicate.ts";

const MAX_MESSAGES = 100;

const STATUS_BY_CODE = new Map([
  [4000, 400], // invalid parameters
  [4013, 429], // too many requests
  [4015, 400], // the bot is not published as an API
  [4016, 400], // the conversation already has a chat running
  [4028, 402], // no calls left
  [4100, 401],
  [4101, 401],
]);

interface Refusal {
  code?: number;
  msg?: string;
}

interface Delta {
  content?: string;
  reasoning_content?: string;
}

interface Usage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

/** The fields read from the events of a chat. */
interface EventData extends Refusal, Delta {
  id?: string;
  type?: string;
  last_error?: Refusal;
  usage?: { input_count: number; output_count: number; token_count: number };
}

type Answer = AsyncGenerator<Delta, Usage | undefined>;
type Step = IteratorResult<Delta, Usage | undefined>;

/** A failure the caller may see. The stream it interrupts reports the same status. */
class CozeError extends Error {
  /** Coze had opened the stream, so the chat may have used up a call whatever the status is. */
  began = false;

  constructor(
    readonly statusCode: number,
    message: string,
    readonly type?: string
  ) {
    super(message);
  }
}

function publicError(error: unknown): CozeError {
  if (error instanceof CozeError) return error;
  const timedOut = error instanceof Error && ["TimeoutError", "AbortError"].includes(error.name);
  return timedOut
    ? // This type says that the account itself is fine, so it does not have to cool down.
      new CozeError(504, "Coze request timed out", "upstream_timeout")
    : new CozeError(502, "Coze request failed");
}

/** A chat that may have used up a call is not repeated on the same account. */
function failureResponse(error: unknown): Response {
  const { statusCode, message, type, began } = publicError(error);
  const failure = errorResponse(statusCode, message, { type });
  const mayCount = began || (statusCode >= 500 && !isPreSendConnectionError(error));
  return mayCount ? markNoSameConnectionReplayResponse(failure) : failure;
}

/** The error Coze describes as `{code, msg}`, or `fallback` when it describes none. */
function refusal({ code, msg }: Refusal, key: string, fallback: CozeError): CozeError {
  if (!code) return fallback;
  const reason = sanitizeErrorMessage(redactSecret(String(msg ?? ""), key)).slice(0, 300);
  const status = STATUS_BY_CODE.get(code) ?? fallback.statusCode;
  return new CozeError(status, `Coze error ${code}: ${reason}`);
}

function parseJson(text: string): EventData {
  try {
    return (JSON.parse(text) as EventData | null) ?? {};
  } catch {
    return {};
  }
}

/** Coze knows two roles, and takes a message of the assistant only when it is an answer. */
function toCozeMessages(messages: { role?: string; content?: unknown }[] = []) {
  return messages
    .map(({ role, content }) => ({
      role: role === "assistant" ? "assistant" : "user",
      type: role === "assistant" ? "answer" : "question",
      content: extractTextContent(content),
      content_type: "text",
    }))
    .filter(({ content }) => content.trim());
}

/** Coze keeps a bot's memory apart by user, so every OmniRoute key is a user of its own. */
function cozeUser(apiKeyId: string | null | undefined): string {
  const secret = process.env.API_KEY_SECRET;
  if (!secret?.trim()) throw new Error("API_KEY_SECRET is required to chat with a Coze bot");
  const identity = JSON.stringify(["coze-cn-user:v1", apiKeyId ?? null]);
  return opaqueTokenFingerprint(identity, { key: secret, length: 32 });
}

/** A refusal that arrives as plain JSON, without a stream. */
async function plainRefusal(response: Response, key: string): Promise<CozeError> {
  const status = response.ok ? 502 : response.status;
  const fallback = new CozeError(status, `Coze returned HTTP ${response.status}`);
  return refusal(parseJson(await response.text()), key, fallback);
}

/** The error of an event that ends the chat without an answer. */
function eventFailure(event: string, item: EventData, key: string): CozeError | undefined {
  if (event === "conversation.chat.requires_action") {
    return new CozeError(400, "This Coze bot needs a caller-side tool, which is not supported");
  }
  if (event !== "conversation.chat.failed" && event !== "error") return undefined;
  const reason = item.last_error?.code ? item.last_error : item;
  return refusal(reason, key, new CozeError(502, "Coze could not answer"));
}

const toUsage = ({ usage }: EventData): Usage | undefined =>
  usage && {
    prompt_tokens: usage.input_count,
    completion_tokens: usage.output_count,
    total_tokens: usage.token_count,
  };

/** The words of an event that belong to the answer. */
function answerWords(event: string, item: EventData, delivered: Set<string>): Delta | undefined {
  // A completed message repeats the text of its deltas.
  const isNew =
    event === "conversation.message.delta" ||
    (event === "conversation.message.completed" && !delivered.has(item.id));
  const { content, reasoning_content } = item;
  if (!isNew || item.type !== "answer" || !(content || reasoning_content)) return undefined;
  delivered.add(item.id);
  return { content, reasoning_content };
}

/** Yields the bot's answer as it arrives and returns the usage of the chat. */
async function* readAnswer(response: Response, key: string): Answer {
  const delivered = new Set<string>();
  const began = Boolean(response.headers.get("content-type")?.includes("text/event-stream"));
  let answered = false;
  let held = "";
  try {
    if (!began) throw await plainRefusal(response, key);
    for await (const { event, data } of readSseEvents(response.body)) {
      const item = parseJson(data);
      if (event === "conversation.chat.completed") {
        if (!answered) throw new CozeError(502, "Coze returned no answer");
        return toUsage(item);
      }
      const failure = eventFailure(event, item, key);
      if (failure) throw failure;
      const words = answerWords(event, item, delivered);
      if (!words) continue;
      held += words.content ?? "";
      answered ||= Boolean(held.trim());
      // Blank lines wait for words: a chat that ends without any is an error with its own status.
      if (!answered && !words.reasoning_content) continue;
      yield { ...words, content: held };
      held = "";
    }
    throw new CozeError(502, "Coze ended the answer early");
  } catch (error) {
    throw Object.assign(publicError(error), { began });
  } finally {
    // Coze may leave the connection open after the event that ends the chat.
    void response.body?.cancel().catch(() => undefined);
  }
}

async function wholeAnswer(answer: Answer, first: Step, envelope: object): Promise<Response> {
  let content = "";
  let reasoning = "";
  let step = first;
  for (; !step.done; step = await answer.next()) {
    const delta = step.value as Delta;
    content += delta.content ?? "";
    reasoning += delta.reasoning_content ?? "";
  }
  const message = {
    role: "assistant",
    content,
    ...(reasoning ? { reasoning_content: reasoning } : {}),
  };
  return Response.json({
    ...envelope,
    object: "chat.completion",
    choices: [{ index: 0, message, finish_reason: "stop" }],
    usage: step.value,
  });
}

function streamedAnswer(
  answer: Answer,
  first: Step,
  envelope: object,
  hangUp: () => void
): Response {
  const encoder = new TextEncoder();
  let step: Step | null = first;
  let opening: object = { role: "assistant" };
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      const { done, value } = step ?? (await answer.next());
      const choice = done
        ? { index: 0, delta: opening, finish_reason: "stop" }
        : { index: 0, delta: { ...opening, ...value }, finish_reason: null };
      const chunk = {
        ...envelope,
        object: "chat.completion.chunk",
        choices: [choice],
        usage: done ? value : undefined,
      };
      step = null;
      opening = {};
      controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`));
      if (!done) return;
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
    cancel: hangUp,
  });
  return new Response(body, { headers: { "Content-Type": "text/event-stream" } });
}

/** Coze China chats with a published bot, whose id is the model id. */
export class CozeCnExecutor extends BaseExecutor {
  constructor() {
    super("coze-cn", PROVIDERS["coze-cn"]);
  }

  /**
   * @executorRecovery native
   * @executorRecoveryReason The body has no reasoning, sampling or schema field for the base loop to drop, and every chat uses up a call of the account, so it is not sent twice.
   * @executorRecoveryTest tests/unit/coze-cn-executor.test.ts
   */
  async execute(input: ExecuteInput) {
    const { model, body, stream, credentials, signal, upstreamExtraHeaders, apiKeyId } = input;
    const url = this.config.baseUrl;
    const key = credentials.apiKey || credentials.accessToken || "";
    const headers: Record<string, string> = {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    };
    mergeUpstreamExtraHeaders(headers, upstreamExtraHeaders);
    const { messages } = body as { messages?: Parameters<typeof toCozeMessages>[0] };
    const transformedBody = {
      bot_id: model,
      user_id: cozeUser(apiKeyId),
      stream: true,
      auto_save_history: false,
      additional_messages: toCozeMessages(messages),
    };
    const result = (response: Response) => ({ response, url, headers, transformedBody });
    const count = transformedBody.additional_messages.length;
    if (!count) return result(errorResponse(400, "Coze needs a message with text"));
    if (count > MAX_MESSAGES) {
      return result(errorResponse(400, `Coze takes up to ${MAX_MESSAGES} messages`));
    }

    const hangUp = new AbortController();
    const limit = billedRequestSignal(this, { model, credentials, signal });
    const giveUp = () => hangUp.abort(limit.reason);
    limit.addEventListener("abort", giveUp);
    const init: FetchWithDispatcherOptions = {
      method: "POST",
      headers,
      body: JSON.stringify(transformedBody),
      redirect: "error",
      signal: AbortSignal.any(signal ? [signal, hangUp.signal] : [hangUp.signal]),
      // Every chat uses up a call: one that may have arrived is not sent again.
      [PROXY_FETCH_NO_REPLAY]: true,
    };
    const envelope = {
      id: `chatcmpl-coze-${randomUUID()}`,
      created: Math.floor(Date.now() / 1000),
      model,
    };
    try {
      this.assertOutboundUrlAllowed(url);
      const answer = readAnswer(await this.dispatchRequest(url, init, credentials), key);
      // Waiting for the first words lets an earlier failure keep its own HTTP status.
      const first = await answer.next();
      const response = stream
        ? streamedAnswer(answer, first, envelope, () => hangUp.abort())
        : await wholeAnswer(answer, first, envelope);
      // The call is used up: a stream that ends badly later is not asked again either.
      return result(markNoSameConnectionReplayResponse(response));
    } catch (error) {
      if (signal?.aborted) throw signal.reason;
      return result(failureResponse(error));
    } finally {
      // From the first words on, the chat watches a stream as it does for every provider.
      limit.removeEventListener("abort", giveUp);
    }
  }
}
