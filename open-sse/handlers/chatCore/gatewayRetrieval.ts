import {
  handleCcrRetrieve,
  inspectCcrBlock,
  MAX_CCR_MCP_FULL_BYTES,
} from "../../services/compression/engines/ccr/index.ts";
import { ArchiveRetrievalError } from "./archiveRetrievalError.ts";
import { readNonStreamingResponseBody } from "./nonStreamingResponseBody.ts";
import type { ChatCoreExecutorResult } from "./executeProviderRequest.ts";

type Body = Record<string, unknown>;
type Call = { id: string; type: "function"; function: { name: string; arguments: string } };
const name = "context_archive_retrieve";
const tool = {
  type: "function",
  function: {
    name,
    description:
      "Read one archived conversation block. Copy its exact hash from a CCR reference only when needed. Call separately from other tools.",
    parameters: {
      type: "object",
      properties: { hash: { type: "string", description: "Exact 24-character reference hash" } },
      required: ["hash"],
      additionalProperties: false,
    },
  },
};
export function eligibleChat(body: Body, owner: unknown) {
  return (
    !!owner &&
    Array.isArray(body.messages) &&
    (body.n == null || body.n === 1) &&
    (!body.tool_choice || body.tool_choice === "auto") &&
    !body.functions &&
    !body.function_call &&
    (!body.tools ||
      (Array.isArray(body.tools) &&
        !body.tools.some((t) => (t?.function?.name ?? t?.name) === name)))
  );
}
function hashes(body: Body) {
  const found = new Set<string>();
  if (Array.isArray(body.messages))
    for (const m of body.messages) {
      const hash =
        m?.role === "assistant" &&
        typeof m.content === "string" &&
        /^\[CCR retrieve hash=([a-f0-9]{24}) chars=\d+\]/.exec(m.content)?.[1];
      if (hash) found.add(hash);
    }
  return found;
}
export function attachRetrieval(
  before: Body,
  after: Body,
  owner: string,
  budget: number,
  estimate: (v: unknown) => number
) {
  const allowed = hashes(after);
  for (const h of hashes(before)) allowed.delete(h);
  if (!allowed.size) return null;
  const state = {
    owner,
    allowed,
    budget,
    estimate,
    attempts: 0,
    delivered: 0,
    rounds: 0,
    finalRound: false,
    spent: {} as Body,
  };
  return {
    state,
    body: { ...after, tools: [...(Array.isArray(after.tools) ? after.tools : []), tool] },
  };
}
export type GatewayRetrieval = NonNullable<ReturnType<typeof attachRetrieval>>["state"];
export function checkRetrievalWire(body: Body, state: GatewayRetrieval) {
  const offered = Array.isArray(body.tools) && body.tools.some((t) => t?.function?.name === name);
  if (state.finalRound) {
    if (offered) stripPrivateTool(body);
    return;
  }
  if (!offered) throw new ArchiveRetrievalError();
  const visible = hashes(body);
  for (const h of state.allowed) if (!visible.has(h)) state.allowed.delete(h);
}
function stripPrivateTool(body: Body) {
  const tools = Array.isArray(body.tools)
    ? body.tools.filter((t) => t?.function?.name !== name)
    : [];
  if (tools.length) body.tools = tools;
  else {
    delete body.tools;
    delete body.tool_choice;
    delete body.parallel_tool_calls;
  }
}
const exhausted =
  "Archive retrieval limit reached. Answer with the available evidence and identify any missing information.";
function continuation(body: Body, message: Body, state: GatewayRetrieval): Body | null {
  const all = (Array.isArray(message.tool_calls) ? message.tool_calls : []) as Call[];
  const calls = all.filter((c) => c?.function?.name === name);
  if (!calls.length || calls.length !== all.length || state.finalRound) return null;
  state.rounds++;
  const overBatch = calls.length > 4 || state.attempts + calls.length > 6;
  state.finalRound = overBatch || state.rounds >= 3 || state.attempts + calls.length >= 6;
  const next = { ...body };
  if (state.finalRound) {
    stripPrivateTool(next);
    next.messages = (body.messages as Body[]).map((m) =>
      m.role === "system" &&
      typeof m.content === "string" &&
      m.content.startsWith("[CCR context rollover]")
        ? { ...m, content: exhausted }
        : m
    );
  }
  if (overBatch) {
    // Do not forward a partial assistant tool batch with missing tool results.
    return next;
  }
  const messages = [...(next.messages as unknown[]), { ...message, tool_calls: calls }];
  for (const call of calls) {
    state.attempts++;
    let hash = "";
    try {
      hash = JSON.parse(call.function.arguments)?.hash;
    } catch {
      /* invalid tool arguments */
    }
    let content = "Archive unavailable. Do not infer its contents.";
    if (typeof hash === "string" && state.allowed.has(hash)) {
      const meta = inspectCcrBlock(hash, state.owner);
      if (
        meta &&
        meta.bytes <= MAX_CCR_MCP_FULL_BYTES &&
        meta.contentType.includes("purpose=append-preserving-")
      ) {
        const result = handleCcrRetrieve({ hash }, state.owner);
        if ("content" in result) {
          if (
            state.estimate(messages) +
              state.estimate(result.content) +
              state.estimate(body.tools) +
              128 <
            state.budget
          ) {
            content = result.content;
            state.delivered++;
          } else content = "Block exceeds the remaining context budget. Do not retry this block.";
        }
      }
    }
    messages.push({ role: "tool", tool_call_id: call.id, content });
  }
  return { ...next, messages };
}
// Tool names may be split over multiple SSE events. Classify only once all
// fragments are available, then preserve external fragments and their IDs.
// Mixed batches belong to the client. Forward each external action exactly once,
// leaving archive lookup available when the client returns the real results.
function publicTail(held: string, calls: Call[]): string {
  if (!calls.some((c) => c?.function?.name === name)) return held;
  const indices = new Map<number, number>();
  calls.forEach((c, i) => {
    if (c.function.name !== name) indices.set(i, indices.size);
  });
  let explained = false;
  return held
    .split(/\r?\n\r?\n/)
    .map((frame) => {
      if (!frame) return "";
      const payload = frame
        .split(/\r?\n/)
        .filter((l) => l.startsWith("data:"))
        .map((l) => l.slice(5).trim())
        .join("\n");
      if (!payload || payload === "[DONE]") return frame + "\n\n";
      const event = JSON.parse(payload);
      const choice = event.choices?.[0],
        delta = choice?.delta;
      if (Array.isArray(delta?.tool_calls)) {
        const visible = delta.tool_calls.filter((part: Body) =>
          indices.has(Number(part.index ?? 0))
        );
        if (visible.length)
          delta.tool_calls = visible.map((part: Body) => ({
            ...part,
            index: indices.get(Number(part.index ?? 0)),
          }));
        else delete delta.tool_calls;
        if (!indices.size && !explained) {
          delta.content = "Archive retrieval is unavailable for this turn.";
          explained = true;
        }
      }
      if (!indices.size && choice?.finish_reason === "tool_calls") choice.finish_reason = "stop";
      return "data: " + JSON.stringify(event) + "\n\n";
    })
    .join("");
}
// Sum provider-reported counts across
// private continuations for the outward OpenAI usage receipt.
function sumUsage(previous: Body, current: Body): Body {
  const result = { ...current };
  for (const key of [
    "prompt_tokens",
    "completion_tokens",
    "total_tokens",
    "cached_tokens",
    "cache_read_input_tokens",
  ]) {
    if (typeof previous[key] === "number")
      result[key] = previous[key] + (typeof current[key] === "number" ? current[key] : 0);
  }
  for (const key of ["prompt_tokens_details", "completion_tokens_details"]) {
    const a = previous[key] as Body | undefined;
    if (!a) continue;
    const b = { ...(current[key] as Body | undefined) };
    for (const [field, v] of Object.entries(a))
      if (typeof v === "number") b[field] = v + (typeof b[field] === "number" ? b[field] : 0);
    result[key] = b;
  }
  return result;
}
function spend(state: GatewayRetrieval, usage?: Body) {
  if (usage) state.spent = sumUsage(state.spent, usage);
}
type Send = (body: Body) => Promise<ChatCoreExecutorResult>;

// Pass ordinary text through immediately. Only hold the tool-call tail until its
// fragmented name and arguments have arrived. Never forward a private call to the client.
async function* relay(
  response: Response,
  body: Body,
  state: GatewayRetrieval,
  send: Send
): AsyncGenerator<Uint8Array> {
  const encoder = new TextEncoder();
  const reader = response.body!.pipeThrough(new TextDecoderStream()).getReader();
  const calls: Call[] = [];
  let receipt: Body | undefined;
  let partial = "",
    held = "",
    reasoning = "",
    ended = false;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) ended = true;
      partial += value ?? "";
      if (done && partial) partial += "\n\n";
      if (partial.length > 4_194_304) throw new ArchiveRetrievalError();
      let boundary;
      while ((boundary = /\r?\n\r?\n/.exec(partial))) {
        let frame = partial.slice(0, boundary.index + boundary[0].length);
        partial = partial.slice(frame.length);
        const payload = frame
          .split(/\r?\n/)
          .filter((l) => l.startsWith("data:"))
          .map((l) => l.slice(5).trim())
          .join("\n");
        if (payload && payload !== "[DONE]") {
          const event = JSON.parse(payload);
          if (event.usage) {
            receipt = event.usage;
            if (state.rounds) {
              event.usage = sumUsage(state.spent, event.usage);
              frame = "data: " + JSON.stringify(event) + "\n\n";
            }
          }
          const delta = event.choices?.[0]?.delta;
          if (typeof delta?.reasoning_content === "string") reasoning += delta.reasoning_content;
          for (const part of delta?.tool_calls ?? []) {
            const i = part.index ?? 0;
            if (!Number.isInteger(i) || i < 0 || i >= 128) throw new ArchiveRetrievalError();
            const c = (calls[i] ??= {
              id: "",
              type: "function",
              function: { name: "", arguments: "" },
            });
            c.id += part.id ?? "";
            c.function.name += part.function?.name ?? "";
            c.function.arguments += part.function?.arguments ?? "";
          }
          if (event.error && held) throw new ArchiveRetrievalError();
        }
        if (calls.length) {
          held += frame;
          if (held.length > 4_194_304) throw new ArchiveRetrievalError();
        } else yield encoder.encode(frame);
      }
      if (done) break;
    }
  } finally {
    if (!ended) await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
  const next = continuation(
    body,
    {
      role: "assistant",
      content: null,
      tool_calls: calls,
      ...(reasoning ? { reasoning_content: reasoning } : {}),
    },
    state
  );
  if (!next) {
    if (held || partial) yield encoder.encode(publicTail(held, calls) + partial);
    return;
  }
  spend(state, receipt);
  const result = await send(next);
  if (
    !result.response.ok ||
    !result.response.body ||
    !result.response.headers.get("content-type")?.includes("text/event-stream")
  ) {
    await result.response.body?.cancel();
    if (result.response.ok) throw new ArchiveRetrievalError();
    throw Error("Archive continuation failed");
  }
  yield* relay(result.response, next, state, send);
}
export async function runRetrieval(
  body: Body,
  state: GatewayRetrieval,
  send: Send
): Promise<ChatCoreExecutorResult> {
  let result = await send(body);
  while (result.response.ok) {
    const response = result.response;
    const type = response.headers.get("content-type") ?? "";
    if (type.includes("text/event-stream") && response.body) {
      const iter = relay(response, body, state, send);
      const stream = new ReadableStream<Uint8Array>({
        async pull(controller) {
          const item = await iter.next();
          if (item.done) controller.close();
          else controller.enqueue(item.value);
        },
        async cancel() {
          await iter.return(undefined);
        },
      });
      return {
        ...result,
        response: new Response(stream, { status: response.status, headers: response.headers }),
      };
    }
    if (!type.includes("json")) return result;
    const text = await readNonStreamingResponseBody(response, type, false);
    const parsed = JSON.parse(text);
    const message = parsed.choices?.[0]?.message;
    const next = message && continuation(body, message, state);
    if (!next) {
      const calls = message?.tool_calls;
      const redact = Array.isArray(calls) && calls.some((c: Call) => c?.function?.name === name);
      if (redact) {
        const publicCalls = calls.filter((c: Call) => c?.function?.name !== name);
        if (publicCalls.length) message.tool_calls = publicCalls;
        else {
          delete message.tool_calls;
          message.content ||= "Archive retrieval is unavailable for this turn.";
          parsed.choices[0].finish_reason = "stop";
        }
      }
      const headers = new Headers(response.headers);
      headers.delete("content-length");
      if (state.rounds && parsed.usage) parsed.usage = sumUsage(state.spent, parsed.usage);
      return {
        ...result,
        response: new Response(state.rounds || redact ? JSON.stringify(parsed) : text, {
          status: response.status,
          headers,
        }),
      };
    }
    spend(state, parsed.usage);
    body = next;
    result = await send(body);
  }
  return result;
}
