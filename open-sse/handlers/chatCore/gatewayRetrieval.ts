import {
  handleCcrRetrieve,
  inspectCcrBlock,
  MAX_CCR_MCP_FULL_BYTES,
} from "../../services/compression/engines/ccr/index.ts";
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
    spent: {} as Body,
  };
  return {
    state,
    body: { ...after, tools: [...(Array.isArray(after.tools) ? after.tools : []), tool] },
  };
}
export type GatewayRetrieval = NonNullable<ReturnType<typeof attachRetrieval>>["state"];
export function checkRetrievalWire(body: Body, state: GatewayRetrieval) {
  if (!Array.isArray(body.tools) || !body.tools.some((t) => t?.function?.name === name))
    throw Error("Gateway retrieval tool removed before dispatch");
  const visible = hashes(body);
  for (const h of state.allowed) if (!visible.has(h)) state.allowed.delete(h);
}
function continuation(body: Body, message: Body, state: GatewayRetrieval): Body | null {
  const calls = Array.isArray(message.tool_calls)
    ? (message.tool_calls.filter((c: Call) => c?.function?.name === name) as Call[])
    : [];
  if (!calls.length) return null;
  // Never manufacture results for unrelated tools, or silently discard client actions.
  if (calls.length !== (message.tool_calls as Call[]).length)
    throw Error("Archive requests must be separate from external tool calls");
  if (++state.rounds > 3 || calls.length > 4 || state.attempts + calls.length > 6)
    throw Error("Archive retrieval limit reached");
  const messages = [...(body.messages as unknown[]), { ...message, tool_calls: calls }];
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
  return { ...body, messages };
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
      if (partial.length > 4_194_304) throw Error("Oversized stream event");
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
            if (!Number.isInteger(i) || i < 0 || i >= 128) throw Error("Invalid tool call index");
            const c = (calls[i] ??= {
              id: "",
              type: "function",
              function: { name: "", arguments: "" },
            });
            c.id += part.id ?? "";
            c.function.name += part.function?.name ?? "";
            c.function.arguments += part.function?.arguments ?? "";
          }
          if (event.error && held) throw Error("Incomplete archive request");
        }
        if (calls.length) {
          held += frame;
          if (held.length > 4_194_304) throw Error("Oversized tool response");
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
    if (held || partial) yield encoder.encode(held + partial);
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
      const headers = new Headers(response.headers);
      headers.delete("content-length");
      if (state.rounds && parsed.usage) parsed.usage = sumUsage(state.spent, parsed.usage);
      return {
        ...result,
        response: new Response(state.rounds ? JSON.stringify(parsed) : text, {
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
