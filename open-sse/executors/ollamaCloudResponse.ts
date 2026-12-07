import { randomUUID } from "node:crypto";
import { z } from "zod";
import { buildErrorBody } from "../utils/error.ts";
import {
  getMaxNonStreamingResponseBytes,
  NonStreamingResponseTooLargeError,
} from "../utils/responseBodyCap.ts";
import { extractUsage } from "../utils/usageTracking.ts";

const nativeMessageSchema = z.object({
  content: z.string().nullish(),
  thinking: z.string().nullish(),
  tool_calls: z
    .array(
      z.object({
        function: z.object({
          name: z.string(),
          arguments: z.union([z.string(), z.record(z.string(), z.unknown())]).nullish(),
        }),
      })
    )
    .nullish(),
});

const nativeResponseSchema = z.object({
  model: z.string().optional(),
  message: nativeMessageSchema.nullish(),
  done: z.boolean(),
  done_reason: z.string().optional(),
  prompt_eval_count: z.number().optional().catch(undefined),
  prompt_eval_cached_count: z.number().optional().catch(undefined),
  eval_count: z.number().optional().catch(undefined),
});

const nativeErrorSchema = z.object({ error: z.string() });
type NativeResponse = z.infer<typeof nativeResponseSchema>;
type NativeMessage = z.infer<typeof nativeMessageSchema>;

function parseResponse(line: string) {
  let value: unknown;
  try {
    value = JSON.parse(line);
  } catch {
    throw new Error("Ollama Cloud returned invalid JSON");
  }
  const error = nativeErrorSchema.safeParse(value);
  if (error.success) return buildErrorBody(502, error.data.error);
  const result = nativeResponseSchema.safeParse(value);
  if (!result.success) throw new Error("Ollama Cloud returned an invalid chat response");
  return result.data;
}

function toOpenAIUsage(chunk: NativeResponse) {
  const usage = extractUsage(chunk);
  if (!usage) return undefined;
  const { prompt_tokens, completion_tokens, total_tokens, cached_tokens } = usage;
  const cacheIsSubset = cached_tokens !== undefined && cached_tokens <= (prompt_tokens ?? 0);
  return {
    prompt_tokens,
    completion_tokens,
    total_tokens,
    prompt_tokens_details: cacheIsSubset ? { cached_tokens } : undefined,
  };
}

function toOpenAIToolCalls(message: NativeMessage | null | undefined) {
  return (message?.tool_calls ?? []).map(({ function: { name, arguments: args } }) => ({
    id: `call_${randomUUID().replaceAll("-", "")}`,
    type: "function",
    function: { name, arguments: typeof args === "string" ? args : JSON.stringify(args ?? {}) },
  }));
}

function finishReason(native: NativeResponse, hadTools: boolean): string {
  if (hadTools) return "tool_calls";
  return native.done_reason === "length" ? "length" : "stop";
}

function completionJson(raw: string, model: string) {
  const chunk = parseResponse(raw);
  if ("error" in chunk) return chunk;
  if (!chunk.done || !chunk.message)
    throw new Error("Ollama Cloud returned an incomplete chat response");
  const calls = toOpenAIToolCalls(chunk.message);
  return {
    id: `chatcmpl-${randomUUID()}`,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1000),
    model: chunk.model ?? model,
    choices: [
      {
        index: 0,
        message: {
          role: "assistant",
          content: chunk.message.content || (calls.length ? null : ""),
          reasoning_content: chunk.message.thinking ?? undefined,
          tool_calls: calls.length ? calls : undefined,
        },
        finish_reason: finishReason(chunk, calls.length > 0),
      },
    ],
    usage: toOpenAIUsage(chunk),
  };
}

function createSseFormatter(model: string) {
  const id = `chatcmpl-${randomUUID()}`;
  const created = Math.floor(Date.now() / 1000);
  let nextToolIndex = 0;
  let started = false;
  let done = false;

  function format(line: string): string {
    if (done || !line.trim()) return "";
    const chunk = parseResponse(line);
    if ("error" in chunk) {
      done = true;
      return `data: ${JSON.stringify(chunk)}\n\ndata: [DONE]\n\n`;
    }
    const base = { id, created, object: "chat.completion.chunk", model: chunk.model ?? model };
    const calls = toOpenAIToolCalls(chunk.message).map((call) => ({
      ...call,
      index: nextToolIndex++,
    }));
    const delta = {
      role: started ? undefined : "assistant",
      content: chunk.message?.content ?? undefined,
      reasoning_content: chunk.message?.thinking ?? undefined,
      tool_calls: calls.length ? calls : undefined,
    };
    started = true;
    const finish = chunk.done ? finishReason(chunk, nextToolIndex > 0) : null;
    const output = { ...base, choices: [{ index: 0, delta, finish_reason: finish }] };
    const usage = toOpenAIUsage(chunk);
    const usageFrame = usage ? `data: ${JSON.stringify({ ...base, choices: [], usage })}\n\n` : "";
    done = chunk.done;
    return `data: ${JSON.stringify(output)}\n\n${usageFrame}${done ? "data: [DONE]\n\n" : ""}`;
  }
  return { format, isDone: () => done };
}

function ndjsonToSse(body: ReadableStream<Uint8Array>, model: string) {
  let pending = "";
  const limit = getMaxNonStreamingResponseBytes();
  const { format, isDone } = createSseFormatter(model);
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  return body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(bytes, controller) {
        const text = decoder.decode(bytes, { stream: true });
        const lines = (pending + text).split("\n");
        pending = lines.pop() ?? "";
        if (pending.length > limit)
          throw new Error("Ollama Cloud returned an oversized NDJSON line");
        for (const line of lines) {
          if (line.length > limit)
            throw new Error("Ollama Cloud returned an oversized NDJSON line");
          const event = format(line);
          if (event) controller.enqueue(encoder.encode(event));
        }
      },
      flush(controller) {
        pending += decoder.decode();
        const event = format(pending);
        if (event) controller.enqueue(encoder.encode(event));
        if (!isDone()) throw new Error("Ollama Cloud closed the stream before the final response");
      },
    })
  );
}

function jsonToCompletion(body: ReadableStream<Uint8Array>, model: string) {
  const decoder = new TextDecoder();
  const limit = getMaxNonStreamingResponseBytes();
  let raw = "";
  let bytes = 0;
  return body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk) {
        bytes += chunk.byteLength;
        if (bytes > limit) throw new NonStreamingResponseTooLargeError(bytes, limit);
        raw += decoder.decode(chunk, { stream: true });
      },
      flush(controller) {
        const result = completionJson(raw + decoder.decode(), model);
        controller.enqueue(new TextEncoder().encode(JSON.stringify(result)));
      },
    })
  );
}

export function fromOllamaNativeChat(response: Response, model: string): Response {
  if (!response.body) return response;
  const headers = new Headers(response.headers);
  const isNdjson = headers.get("content-type")?.includes("ndjson");
  const body = isNdjson
    ? ndjsonToSse(response.body, model)
    : jsonToCompletion(response.body, model);
  headers.delete("content-length");
  headers.delete("content-encoding");
  headers.set("content-type", isNdjson ? "text/event-stream" : "application/json");
  return new Response(body, { status: response.status, statusText: response.statusText, headers });
}
