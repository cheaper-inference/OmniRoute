import { z } from "zod";

import { sanitizeErrorMessage } from "./errorSanitization.ts";
import { getReadableReasoningValue } from "./reasoningFields.ts";
import { refusalText } from "./refusalText.ts";

type PendingToolCall = {
  id?: string;
  function: {
    name: string;
    arguments: string;
  };
};

type ToolCallDelta = {
  index: number;
  id?: string | number;
  function?: { name?: string; arguments?: string };
};

function appendToolCallDelta(
  tc: ToolCallDelta,
  pending: Record<number, PendingToolCall>,
  completed: PendingToolCall[]
): void {
  const idx = tc.index;
  const toolCallId = tc.id != null ? String(tc.id) : undefined;
  // T37: Prevent merging tool_calls on same index if ID changes.
  if (pending[idx] && toolCallId && pending[idx].id !== toolCallId) {
    completed.push(pending[idx]);
    delete pending[idx];
  }
  if (!pending[idx]) {
    pending[idx] = { id: toolCallId, function: { name: "", arguments: "" } };
  }
  if (tc.function?.name) pending[idx].function.name += tc.function.name;
  if (tc.function?.arguments) pending[idx].function.arguments += tc.function.arguments;
}

type OllamaMessage = {
  role: "assistant";
  content: string;
  thinking?: string;
  tool_calls?: Array<{ function: { name: string; arguments: unknown } }>;
};

// Tool arguments arrive as JSON text. Keep the call even if its arguments are malformed.
function parseToolArguments(raw: string): unknown {
  try {
    return JSON.parse(raw || "{}");
  } catch {
    return {};
  }
}

const toolArgumentsSchema = z.record(z.string(), z.unknown());
const chatCompletionSchema = z.object({
  object: z.literal("chat.completion"),
  model: z.string().optional(),
  created: z.number().optional(),
  choices: z.array(
    z.object({
      finish_reason: z.string().nullish(),
      message: z.looseObject({
        content: z.string().nullish(),
        tool_calls: z
          .array(
            z.object({
              function: z.object({ name: z.string(), arguments: z.string() }),
            })
          )
          .nullish(),
      }),
    })
  ),
  usage: z
    .object({ prompt_tokens: z.number().optional(), completion_tokens: z.number().optional() })
    .nullish(),
});

function buildOllamaCompletionMessage(
  source: z.infer<typeof chatCompletionSchema>["choices"][number]["message"] | undefined
): OllamaMessage {
  const message: OllamaMessage = { role: "assistant", content: source?.content ?? "" };
  const thinking = getReadableReasoningValue(source);
  if (thinking) message.thinking = thinking;
  if (source?.tool_calls?.length) {
    message.tool_calls = source.tool_calls.map(({ function: tool }) => ({
      function: {
        name: tool.name,
        arguments: toolArgumentsSchema.safeParse(parseToolArguments(tool.arguments)).data ?? {},
      },
    }));
  }
  return message;
}

// Ollama reports an error as text, {"error":"<message>"}, and its clients read no other shape.
function readErrorText(error: unknown): string | null {
  const text = typeof error === "object" ? (error as { message?: unknown } | null)?.message : error;
  return typeof text === "string" && text ? sanitizeErrorMessage(text) : null;
}

async function transformOllamaCompletion(response: Response, model: string): Promise<Response> {
  let body: unknown;
  try {
    body = await response.clone().json();
  } catch {
    return response;
  }
  const completion = chatCompletionSchema.safeParse(body);
  if (!completion.success) return response;

  const { data } = completion;
  const choice = data.choices[0];
  const message = buildOllamaCompletionMessage(choice?.message);
  const createdAt = new Date(data.created === undefined ? Date.now() : data.created * 1000);
  const headers = new Headers(response.headers);
  headers.set("Content-Type", "application/json");
  headers.delete("Content-Length");
  return Response.json(
    {
      model: data.model || model,
      created_at: Number.isNaN(createdAt.getTime())
        ? new Date().toISOString()
        : createdAt.toISOString(),
      message,
      done: true,
      done_reason: choice?.finish_reason ?? "stop",
      prompt_eval_count: data.usage?.prompt_tokens ?? 0,
      eval_count: data.usage?.completion_tokens ?? 0,
    },
    { status: response.status, statusText: response.statusText, headers }
  );
}

/** Give an error that came before the answer started the Ollama shape. */
export async function toOllamaErrorResponse(response: Response): Promise<Response> {
  if (response.ok) return response;
  const body = await response
    .clone()
    .json()
    .catch(() => null);
  const error = readErrorText(body?.error);
  if (error === null) return response;
  const headers = new Headers(response.headers);
  headers.delete("Content-Length");
  // The other fields, such as code and reset_at, move next to the text.
  const details = typeof body.error === "object" ? body.error : {};
  return Response.json(
    { ...body, ...details, message: body.message, error },
    { status: response.status, statusText: response.statusText, headers }
  );
}

export async function transformToOllama(response: Response, model: string): Promise<Response> {
  if (!response.ok || !response.body) return response;
  const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
  if (contentType.split(";", 1)[0].trim() === "application/json") {
    return transformOllamaCompletion(response, model);
  }
  if (!contentType.includes("text/event-stream")) return response;

  let buffer = "";
  let pendingToolCalls: Record<number, PendingToolCall> = {};
  const completedToolCalls: PendingToolCall[] = [];
  let doneSent = false;
  // Persistent decoder with { stream: true } carries pending bytes between chunks, so a
  // multi-byte UTF-8 sequence split across network chunks is not corrupted into U+FFFD.
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();

  const emit = (controller, message: OllamaMessage, done: boolean, end = {}) => {
    controller.enqueue(encoder.encode(JSON.stringify({ model, message, done, ...end }) + "\n"));
  };
  const emitText = (controller, text: string) => {
    if (text) emit(controller, { role: "assistant", content: text }, false);
  };

  // Ollama clients read a truncated answer and the token counts from the last message.
  let doneReason: string | undefined;
  let usage: { prompt_tokens?: number; completion_tokens?: number } | undefined;

  // Ollama ends a stream with exactly one done:true message, and that message carries the
  // tool calls when there are any. Emitting more than one (finish_reason, [DONE], flush)
  // leaves a client that keeps the last terminal message holding an empty one.
  const emitDone = (controller, message: OllamaMessage) => {
    if (doneSent) return;
    doneSent = true;
    emit(controller, message, true, {
      done_reason: doneReason,
      prompt_eval_count: usage?.prompt_tokens,
      eval_count: usage?.completion_tokens,
    });
  };

  // A Chat finish_reason ends the choice, but text can still follow it before [DONE] (a PII
  // vault tail held across the finish frame, #23281). Keep the terminal message from the
  // first finish_reason and send it at [DONE] or end of stream, after that text.
  let pendingDone: OllamaMessage | null = null;
  const finishWith = (message: OllamaMessage) => {
    pendingDone ??= message;
  };
  const sendPendingDone = (controller) => {
    emitDone(controller, pendingDone ?? { role: "assistant", content: "" });
  };

  const handleLine = (line: string, controller) => {
    // Nothing follows the terminal message in an Ollama stream (this also keeps the old
    // "stop at [DONE]" behavior for lines that share a chunk with it).
    if (doneSent || !line.startsWith("data:")) return;
    const data = line.slice(5).trim();

    if (data === "[DONE]") {
      sendPendingDone(controller);
      return;
    }

    let parsed;
    try {
      parsed = JSON.parse(data);
    } catch {
      return; // Ignore non-JSON SSE payloads (keep-alives, comments).
    }

    const error = readErrorText(parsed.error);
    if (error !== null) {
      // As in Ollama, the error is the last line: a done:true would say the answer is complete.
      doneSent = true;
      controller.enqueue(encoder.encode(JSON.stringify({ error }) + "\n"));
      return;
    }

    // Usage can arrive in its own chunk after the finish_reason.
    if (parsed.usage) usage = parsed.usage;

    const delta = parsed.choices?.[0]?.delta || {};
    const content = delta.content || "";
    const thinking = getReadableReasoningValue(delta);
    const toolCalls = delta.tool_calls;

    if (toolCalls) {
      for (const tc of toolCalls) {
        appendToolCallDelta(tc, pendingToolCalls, completedToolCalls);
      }
    }

    if (thinking) {
      emit(controller, { role: "assistant", content: "", thinking }, false);
    }

    emitText(controller, content);
    emitText(controller, refusalText(delta));

    const finishReason = parsed.choices?.[0]?.finish_reason;
    if (finishReason) doneReason ??= finishReason;
    if (finishReason === "tool_calls" || finishReason === "stop") {
      const toolCallsArr = [...completedToolCalls, ...Object.values(pendingToolCalls)];
      if (toolCallsArr.length > 0) {
        const formattedCalls = toolCallsArr.map((tc) => ({
          function: {
            name: tc.function.name,
            arguments: parseToolArguments(tc.function.arguments),
          },
        }));
        finishWith({ role: "assistant", content: "", tool_calls: formattedCalls });
        pendingToolCalls = {};
        completedToolCalls.length = 0;
      } else if (finishReason === "stop") {
        finishWith({ role: "assistant", content: "" });
      }
    }
  };

  const transform = new TransformStream(
    {
      transform(chunk, controller) {
        buffer += decoder.decode(chunk, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) handleLine(line, controller);
      },
      flush(controller) {
        // A last line that arrived without its trailing newline is still a line.
        buffer += decoder.decode();
        const tail = buffer.trim();
        buffer = "";
        if (tail) handleLine(tail, controller);
        sendPendingDone(controller);
      },
    },
    { highWaterMark: 16384 },
    { highWaterMark: 16384 }
  );

  return new Response(response.body.pipeThrough(transform), {
    headers: {
      "Content-Type": "application/x-ndjson",
    },
  });
}
