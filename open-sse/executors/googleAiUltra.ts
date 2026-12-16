/**
 * Google AI Ultra — the Interactions endpoint Hermes speaks.
 *
 * Ultra plan tokens cannot call `generateContent` (403 insufficient scopes);
 * they only work on `interactions:createPerUserQuota`, with bare model ids and
 * a step-typed request. This executor translates OpenAI chat requests to that
 * wire, stays stateless (`store: false`), and maps the step stream back to
 * OpenAI chunks. Auth, DPoP and refresh live in `googleAiUltraAuth.ts`.
 */
import { BaseExecutor, type ExecuteInput, type ExecutorExecuteResult } from "./base.ts";
import { FORMATS } from "../translator/formats.ts";
import { getAccessToken, runWithOnPersist } from "../services/tokenRefresh.ts";
import { errorResponse, sanitizeErrorMessage } from "../utils/error.ts";

const INTERACTIONS_URL =
  "https://generativelanguage.googleapis.com/v1beta/interactions:createPerUserQuota";
const USER_AGENT = "hermes-agent";
/** Placeholder Google accepts in front of a tool-calling turn from another provider. */
const SKIP_SIGNATURE = "skip_thought_signature_validator";
const DEFAULT_MAX_OUTPUT_TOKENS = 32_768;
const EFFORT_SUFFIXES = ["xhigh", "high", "medium", "low", "minimal"] as const;
const THINKING_LEVELS = new Set<string>(EFFORT_SUFFIXES);
/**
 * Levels each model accepts and the one an unspecified effort gets, as the
 * Hermes client sends them: any other level is an HTTP 400, Gemini 4 rejects
 * `minimal`, and Carbon/Flash-Lite reject `xhigh`.
 */
const THINKING_BY_MODEL: Record<string, { levels: readonly string[]; fallback: string }> = {
  "gemini-4-hydrogen": { levels: ["low", "medium", "high", "xhigh"], fallback: "high" },
  "gemini-4-neon": { levels: ["low", "medium", "high", "xhigh"], fallback: "high" },
  "gemini-4-carbon": { levels: ["low", "medium", "high"], fallback: "medium" },
  "gemini-3.5-flash-lite": { levels: ["minimal", "low", "medium", "high"], fallback: "low" },
  "gemini-flash-lite-latest": { levels: ["minimal", "low", "medium", "high"], fallback: "low" },
};
const IMAGE_MIME = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/heic",
  "image/heif",
  "image/gif",
  "image/bmp",
  "image/tiff",
]);

type Json = Record<string, unknown>;

function record(value: unknown): Json {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Json) : {};
}

function textOf(item: unknown): string {
  if (typeof item === "string") return item;
  const block = record(item);
  return block.type === "text" && typeof block.text === "string" ? block.text : "";
}

function coerceText(content: unknown): string {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content.map(textOf).join("");
}

function imageContent(item: unknown): Json | null {
  const block = record(item);
  const url = record(block.image_url).url;
  if (block.type !== "image_url" || typeof url !== "string" || !url.startsWith("data:"))
    return null;
  const comma = url.indexOf(",");
  if (comma < 0) return null;
  const mime = url.slice(5, comma).split(";")[0].trim().toLowerCase();
  if (!IMAGE_MIME.has(mime)) return null;
  return { type: "image", mime_type: mime, data: url.slice(comma + 1) };
}

function contentBlocks(content: unknown): Json[] {
  if (!Array.isArray(content)) {
    const text = coerceText(content);
    return text ? [{ type: "text", text }] : [];
  }
  const blocks: Json[] = [];
  for (const item of content) {
    const text = textOf(item);
    if (text) blocks.push({ type: "text", text });
    else {
      const image = imageContent(item);
      if (image) blocks.push(image);
    }
  }
  return blocks;
}

function callArguments(toolCall: Json): Json {
  const raw = record(toolCall.function).arguments;
  if (raw && typeof raw === "object" && !Array.isArray(raw)) return raw as Json;
  if (typeof raw !== "string" || !raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed
      : { _value: parsed };
  } catch {
    return { _raw: raw };
  }
}

function toolSignature(source: Json): string | null {
  const google = record(record(source.extra_content).google);
  return typeof google.thought_signature === "string" && google.thought_signature
    ? google.thought_signature
    : null;
}

function functionResult(message: Json, names: Map<string, string>): Json {
  const callId = String(message.tool_call_id ?? "");
  const text = coerceText(message.content);
  let result: unknown = text;
  if (text.trim().startsWith("{") || text.trim().startsWith("[")) {
    try {
      result = JSON.parse(text);
    } catch {
      result = text;
    }
  }
  const step: Json = { type: "function_result", call_id: callId, result };
  const name = names.get(callId) || message.name;
  if (typeof name === "string" && name) step.name = name;
  return step;
}

function assistantSteps(message: Json, names: Map<string, string>): Json[] {
  const steps: Json[] = [];
  const replayed = new Set<string>();
  const toolCalls = Array.isArray(message.tool_calls)
    ? message.tool_calls.map(record).filter((tc) => Object.keys(tc).length > 0)
    : [];
  const pushThought = (signature: string | null) => {
    if (!signature || replayed.has(signature)) return;
    replayed.add(signature);
    steps.push({ type: "thought", signature });
  };
  const text = contentBlocks(message.content).filter((block) => block.type === "text");
  if (text.length > 0) {
    pushThought(toolSignature(message));
    steps.push({ type: "model_output", content: text });
  }
  for (const [index, toolCall] of toolCalls.entries()) {
    const fn = record(toolCall.function);
    const name = typeof fn.name === "string" ? fn.name : "";
    const callId = typeof toolCall.id === "string" && toolCall.id ? toolCall.id : `call_${index}`;
    names.set(callId, name);
    pushThought(toolSignature(toolCall));
    steps.push({ type: "function_call", id: callId, name, arguments: callArguments(toolCall) });
  }
  if (text.length === 0 && toolCalls.length === 0) pushThought(toolSignature(message));
  if (toolCalls.length > 0 && steps[0]?.type !== "thought") {
    steps.unshift({ type: "thought", signature: SKIP_SIGNATURE });
  }
  return steps;
}

function buildSteps(messages: unknown): { steps: Json[]; system: string | null } {
  const system: string[] = [];
  const steps: Json[] = [];
  const names = new Map<string, string>();
  for (const raw of Array.isArray(messages) ? messages : []) {
    const message = record(raw);
    const role = typeof message.role === "string" ? message.role : "user";
    if (role === "system" || role === "developer") {
      system.push(coerceText(message.content));
    } else if (role === "tool" || role === "function") {
      steps.push(functionResult(message, names));
    } else if (role === "assistant") {
      steps.push(...assistantSteps(message, names));
    } else {
      const blocks = contentBlocks(message.content);
      if (blocks.length === 0) continue;
      const last = steps[steps.length - 1];
      if (last?.type === "user_input") (last.content as Json[]).push(...blocks);
      else steps.push({ type: "user_input", content: blocks });
    }
  }
  const joined = system.filter(Boolean).join("\n").trim();
  return { steps, system: joined || null };
}

function toolsOf(tools: unknown): Json[] {
  const out: Json[] = [];
  for (const raw of Array.isArray(tools) ? tools : []) {
    const fn = record(record(raw).function);
    if (typeof fn.name !== "string" || !fn.name) continue;
    const entry: Json = { type: "function", name: fn.name };
    if (typeof fn.description === "string" && fn.description) entry.description = fn.description;
    if (fn.parameters && typeof fn.parameters === "object") entry.parameters = fn.parameters;
    out.push(entry);
  }
  return out;
}

function toolChoiceOf(choice: unknown): Json | null {
  if (typeof choice === "string") {
    if (choice === "auto") return { allowed_tools: { mode: "auto" } };
    if (choice === "required") return { allowed_tools: { mode: "any" } };
    if (choice === "none") return { allowed_tools: { mode: "none" } };
    return null;
  }
  const name = record(choice).function;
  const fnName = typeof record(name).name === "string" ? String(record(name).name) : "";
  return fnName ? { allowed_tools: { mode: "any", tools: [fnName] } } : null;
}

function responseFormatOf(format: unknown): Json | null {
  const spec = record(format);
  if (spec.type !== "json_object" && spec.type !== "json_schema") return null;
  const schema = record(record(spec.json_schema).schema);
  const out: Json = { type: "text", mime_type: "application/json" };
  if (Object.keys(schema).length > 0) out.schema = schema;
  return out;
}

function bareModel(model: string): { model: string; effort: string | null } {
  for (const suffix of EFFORT_SUFFIXES) {
    if (model.endsWith(`-${suffix}`)) {
      return { model: model.slice(0, -(suffix.length + 1)), effort: suffix };
    }
  }
  return { model, effort: null };
}

function buildRequest(input: ExecuteInput): Json {
  const body = record(input.body);
  const { model, effort } = bareModel(input.model);
  const { steps, system } = buildSteps(body.messages);
  const tools = toolsOf(body.tools);
  const requestedEffort = typeof body.reasoning_effort === "string" ? body.reasoning_effort : null;
  const requested = [effort, requestedEffort].find(
    (value): value is string => typeof value === "string" && THINKING_LEVELS.has(value)
  );
  // A suffix pins the level; otherwise the caller decides and an unset effort
  // takes the model's default rather than sending no thinking config at all.
  const modelThinking = THINKING_BY_MODEL[model];
  const thinkingLevel = modelThinking
    ? requested && modelThinking.levels.includes(requested)
      ? requested
      : modelThinking.fallback
    : requested;
  const maxTokens =
    Number(body.max_tokens) || Number(body.max_completion_tokens) || DEFAULT_MAX_OUTPUT_TOKENS;
  const generation: Json = { max_output_tokens: maxTokens };
  if (thinkingLevel) {
    generation.thinking_level = thinkingLevel;
    generation.thinking_summaries = "auto";
  }
  if (body.stop)
    generation.stop_sequences = Array.isArray(body.stop) ? body.stop : [String(body.stop)];
  const choice = tools.length > 0 ? toolChoiceOf(body.tool_choice) : null;
  if (choice) generation.tool_choice = choice;
  const request: Json = { model, input: steps, store: false, generation_config: generation };
  if (system) request.system_instruction = system;
  if (tools.length > 0) request.tools = tools;
  const format = responseFormatOf(body.response_format);
  if (format && !(choice && (choice.allowed_tools as Json)?.mode === "any")) {
    request.response_format = format;
  }
  return request;
}

function usageOf(usage: unknown): Json {
  const source = record(usage);
  const count = (key: string) => {
    const value = Number(source[key]);
    return Number.isFinite(value) ? value : 0;
  };
  const thoughts = count("total_thought_tokens");
  return {
    prompt_tokens: count("total_input_tokens"),
    completion_tokens: count("total_output_tokens") + thoughts,
    total_tokens: count("total_tokens"),
    prompt_tokens_details: { cached_tokens: count("total_cached_tokens") },
    completion_tokens_details: { reasoning_tokens: thoughts },
  };
}

function finishReason(status: string, hasTools: boolean): string {
  const mapped =
    status === "incomplete" || status === "budget_exceeded" || status === "requires_continuation"
      ? "length"
      : "stop";
  return hasTools && mapped === "stop" ? "tool_calls" : mapped;
}

function stepText(step: Json): string {
  return Array.isArray(step.content) ? step.content.map(textOf).join("") : "";
}

function thoughtText(step: Json): string {
  return Array.isArray(step.summary)
    ? step.summary
        .map((part) => ((record(part).type ?? "text") === "text" ? textOf(part) : ""))
        .join("")
    : "";
}

function messageOf(interaction: Json): Json {
  const text: string[] = [];
  const reasoning: string[] = [];
  const toolCalls: Json[] = [];
  let signature: string | null = null;
  let textSignature: string | null = null;
  for (const raw of Array.isArray(interaction.steps) ? interaction.steps : []) {
    const step = record(raw);
    if (step.type === "thought") {
      reasoning.push(thoughtText(step));
      if (typeof step.signature === "string" && step.signature) signature = step.signature;
    } else if (step.type === "model_output") {
      const pieces = stepText(step);
      text.push(pieces);
      if (pieces) textSignature = signature ?? textSignature;
    } else if (step.type === "function_call" && typeof step.name === "string" && step.name) {
      toolCalls.push({
        id: typeof step.id === "string" && step.id ? step.id : `call_${toolCalls.length}`,
        type: "function",
        function: { name: step.name, arguments: JSON.stringify(step.arguments ?? {}) },
        ...(signature ? { extra_content: { google: { thought_signature: signature } } } : {}),
      });
    }
  }
  const joinedReasoning = reasoning.join("") || null;
  const message: Json = {
    role: "assistant",
    content: text.join(""),
    tool_calls: toolCalls.length > 0 ? toolCalls : null,
    reasoning,
    reasoning_content: joinedReasoning,
  };
  const finalSignature = text.some(Boolean)
    ? textSignature
    : toolCalls.length > 0
      ? null
      : signature;
  message.extra_content = { google: { thought_signature: finalSignature } };
  const status = typeof interaction.status === "string" ? interaction.status : "completed";
  return {
    message,
    finish: finishReason(status, toolCalls.length > 0),
    usage: usageOf(interaction.usage),
  };
}

function completionResponse(model: string, interaction: Json): Response {
  const { message, finish, usage } = messageOf(interaction);
  const envelope = {
    id: `chatcmpl-${Math.random().toString(36).slice(2, 14)}`,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1000),
    model,
    choices: [{ index: 0, message, finish_reason: finish }],
    usage,
  };
  return new Response(JSON.stringify(envelope), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

function streamChunk(
  model: string,
  delta: Json,
  finish: string | null = null,
  usage: Json | null = null
) {
  return `data: ${JSON.stringify({
    id: "chatcmpl-stream",
    object: "chat.completion.chunk",
    created: Math.floor(Date.now() / 1000),
    model,
    choices: [{ index: 0, delta: { role: "assistant", ...delta }, finish_reason: finish }],
    ...(usage ? { usage } : {}),
  })}\n\n`;
}

function parseUpstreamEvent(payload: string): Json | null {
  try {
    const parsed = JSON.parse(payload);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as Json) : null;
  } catch {
    return null;
  }
}

function sseResponse(upstream: Response, model: string): Response {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let closed = false;
      const push = (text: string) => {
        if (!closed) controller.enqueue(encoder.encode(text));
      };
      const done = () => {
        if (closed) return;
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        closed = true;
        controller.close();
      };
      const steps = new Map<number, Json>();
      let signature: string | null = null;
      let outputSignature: string | null = null;
      let toolCalls = 0;
      let offset = 0;
      let completed = false;
      const emitSignature = () => {
        if (!signature || signature === outputSignature) return;
        outputSignature = signature;
        push(
          streamChunk(model, {
            content: null,
            extra_content: { google: { thought_signature: signature } },
          })
        );
      };
      const toolDelta = (slot: Json, args: string, first: boolean) => {
        push(
          streamChunk(model, {
            content: null,
            tool_calls: [
              {
                index: slot.index,
                id: slot.id,
                ...(first
                  ? { type: "function", function: { name: slot.name, arguments: args } }
                  : { function: { arguments: args } }),
                ...(first && signature
                  ? { extra_content: { google: { thought_signature: signature } } }
                  : {}),
              },
            ],
          })
        );
      };
      const handle = (event: Json) => {
        const type = event.event_type;
        if (type === "interaction.created") return;
        if (type === "error") {
          const error = record(event.error);
          push(
            `data: ${JSON.stringify({ error: { message: String(error.message ?? "Gemini stream error"), type: "upstream_error" } })}\n\n`
          );
          return;
        }
        if (type === "interaction.status_update") {
          if (typeof event.continuation_token === "string") void event.continuation_token;
          return;
        }
        if (type === "step.start") {
          const step = record(event.step);
          const index = offset + (Number(event.index) || 0);
          const entry: Json = { type: step.type };
          steps.set(index, entry);
          if (step.type === "thought") {
            if (typeof step.signature === "string" && step.signature) signature = step.signature;
            const text = thoughtText(step);
            if (text) push(streamChunk(model, { content: null, reasoning_content: text }));
          } else if (step.type === "model_output") {
            emitSignature();
            for (const block of Array.isArray(step.content) ? step.content : []) {
              const text = textOf(block);
              if (text) push(streamChunk(model, { content: text }));
            }
          } else if (step.type === "function_call") {
            entry.index = toolCalls;
            entry.id = typeof step.id === "string" && step.id ? step.id : `call_${toolCalls}`;
            entry.name = typeof step.name === "string" ? step.name : "";
            toolCalls += 1;
            const args =
              step.arguments &&
              typeof step.arguments === "object" &&
              Object.keys(step.arguments).length > 0
                ? JSON.stringify(step.arguments)
                : "";
            entry.sent = Boolean(args);
            toolDelta(entry, args, true);
          }
          return;
        }
        if (type === "step.delta") {
          const entry = steps.get(offset + (Number(event.index) || 0));
          const delta = record(event.delta);
          if (!entry) return;
          if (delta.type === "text" && typeof delta.text === "string" && delta.text) {
            const key = entry.type === "thought" ? "reasoning_content" : "content";
            push(streamChunk(model, { content: null, [key]: delta.text }));
          } else if (delta.type === "thought_summary") {
            const text = textOf(delta.content);
            if (text) push(streamChunk(model, { content: null, reasoning_content: text }));
          } else if (
            delta.type === "thought_signature" &&
            typeof delta.signature === "string" &&
            delta.signature
          ) {
            signature = delta.signature;
            if (entry.type === "model_output") emitSignature();
          } else if (
            delta.type === "arguments_delta" &&
            entry.type === "function_call" &&
            delta.arguments
          ) {
            entry.sent = true;
            toolDelta(entry, String(delta.arguments), false);
          }
          return;
        }
        if (type === "step.stop") {
          const entry = steps.get(offset + (Number(event.index) || 0));
          if (entry?.type === "function_call" && !entry.sent) {
            entry.sent = true;
            toolDelta(entry, "{}", false);
          }
          return;
        }
        if (type === "interaction.completed") {
          completed = true;
          const interaction = record(event.interaction);
          const status = typeof interaction.status === "string" ? interaction.status : "completed";
          if (status === "failed") {
            const first = record(
              Array.isArray(interaction.errors) ? interaction.errors[0] : interaction.errors
            );
            push(
              `data: ${JSON.stringify({ error: { message: String(first.message ?? "Gemini interaction failed"), type: "upstream_error" } })}\n\n`
            );
            done();
            return;
          }
          steps.clear();
          const finish = finishReason(status, toolCalls > 0);
          push(streamChunk(model, { content: null }, finish, usageOf(interaction.usage)));
          done();
        }
      };
      try {
        if (!upstream.body) throw new Error("empty upstream stream");
        const reader = upstream.body.getReader();
        let buffer = "";
        for (;;) {
          const { done: eof, value } = await reader.read();
          if (eof) break;
          buffer += decoder.decode(value, { stream: true });
          let newline = buffer.indexOf("\n");
          while (newline >= 0) {
            const line = buffer.slice(0, newline).trimEnd();
            buffer = buffer.slice(newline + 1);
            if (line.startsWith("data: ")) {
              const payload = line.slice(6);
              if (payload === "[DONE]") break;
              const event = parseUpstreamEvent(payload);
              if (event) handle(event);
            }
            newline = buffer.indexOf("\n");
          }
        }
        if (!completed) push(streamChunk(model, { content: null }, "stop"));
        done();
      } catch (error) {
        push(
          `data: ${JSON.stringify({ error: { message: sanitizeErrorMessage(error instanceof Error ? error.message : String(error)), type: "stream_error" } })}\n\n`
        );
        try {
          done();
        } catch {
          /* already closed */
        }
      }
    },
  });
  return new Response(stream, {
    status: 200,
    headers: { "content-type": "text/event-stream", "cache-control": "no-cache" },
  });
}

async function upstreamError(response: Response): Promise<Response> {
  const text = await response.text().catch(() => "");
  let message = text;
  try {
    const parsed = record(JSON.parse(text));
    const error = record(parsed.error ?? parsed[0]);
    if (typeof error.message === "string" && error.message) message = error.message;
  } catch {
    /* keep the raw body */
  }
  return errorResponse(response.status, `Google AI Ultra: ${sanitizeErrorMessage(message)}`);
}

export class GoogleAiUltraExecutor extends BaseExecutor {
  constructor() {
    super("google-ai-ultra-hermes", {
      id: "google-ai-ultra-hermes",
      baseUrl: INTERACTIONS_URL,
      format: FORMATS.OPENAI,
      timeoutMs: 3_600_000,
    });
  }

  async refreshCredentials(
    credentials: Parameters<BaseExecutor["refreshCredentials"]>[0],
    log: Parameters<BaseExecutor["refreshCredentials"]>[1]
  ) {
    return getAccessToken("google-ai-ultra-hermes", credentials, log);
  }

  /**
   * @executorRecovery native
   * @executorRecoveryReason Speaks the proprietary Google AI Ultra Interactions wire format instead of standard OpenAI/Gemini chat payloads, so BaseExecutor reasoning/budget recovery rewrites are inapplicable and retries/errors are handled per interaction step.
   * @executorRecoveryTest tests/unit/google-ai-ultra-executor.test.ts
   */
  override async execute(input: ExecuteInput): Promise<ExecutorExecuteResult> {
    let credentials = input.credentials;
    if (this.needsRefresh(credentials)) {
      try {
        const updated = await runWithOnPersist(
          input.onCredentialsRefreshed
            ? async (patch) => {
                await input.onCredentialsRefreshed!(patch);
              }
            : null,
          () => this.refreshCredentials(credentials, input.log || null)
        );
        if (updated && "accessToken" in updated && updated.accessToken) {
          credentials = { ...credentials, ...updated };
        }
      } catch (error) {
        input.log?.warn?.(
          "TOKEN",
          `google-ai-ultra-hermes proactive refresh failed: ${error instanceof Error ? error.message : String(error)}`
        );
      }
    }
    const token = credentials.accessToken;
    if (!token)
      return errorResponse(401, "Google AI Ultra connection has no access token. Sign in again.");

    let body: Json;
    try {
      body = buildRequest({ ...input, credentials });
    } catch (error) {
      return errorResponse(
        400,
        sanitizeErrorMessage(error instanceof Error ? error.message : String(error))
      );
    }

    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": USER_AGENT,
      ...(input.stream ? { Accept: "text/event-stream" } : { Accept: "application/json" }),
      ...(input.upstreamExtraHeaders ?? {}),
    };
    let response: Response;
    try {
      response = await this.dispatchRequest(
        INTERACTIONS_URL,
        {
          method: "POST",
          headers,
          body: JSON.stringify({ ...body, stream: input.stream }),
          signal: input.signal ?? undefined,
        },
        credentials
      );
    } catch (error) {
      return errorResponse(
        502,
        `Google AI Ultra connection failed: ${sanitizeErrorMessage(error instanceof Error ? error.message : String(error))}`
      );
    }
    if (!response.ok) return upstreamError(response);
    if (!input.stream) {
      const interaction = record(await response.json().catch(() => ({})));
      return completionResponse(input.model, interaction);
    }
    return sseResponse(response, input.model);
  }
}

export const googleAiUltraExecutor = new GoogleAiUltraExecutor();
