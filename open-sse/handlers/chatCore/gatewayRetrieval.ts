import { objectiveName, type WorkingContext } from "./workingContext.ts";
import { selectReferences } from "../../services/compression/engines/appendPreservingCcr/keywordIndex.ts";
import { packedEntries } from "../../services/compression/engines/appendPreservingCcr/packedIndex.ts";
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
        !body.tools.some((t) => [name, objectiveName].includes(t?.function?.name ?? t?.name))))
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
      else if (m?.role === "assistant" && typeof m.content === "string")
        for (const entry of packedEntries(m.content)) found.add(entry.hash);
    }
  return found;
}
// The trigger and dispatch must count exactly the same retrieval schema.
export function withRetrievalTool(body: Body) {
  return { ...body, tools: [...(Array.isArray(body.tools) ? body.tools : []), tool] };
}
export function attachRetrieval(
  before: Body,
  after: Body,
  owner: string,
  budget: number,
  estimate: (v: unknown) => number,
  working?: WorkingContext
) {
  const allowed = hashes(after);
  for (const h of hashes(before)) allowed.delete(h);
  if (!allowed.size && !working) return null;
  const state = {
    owner,
    allowed,
    working,
    archive: allowed.size > 0,
    budget,
    estimate,
    automatic: [] as string[],
    stopReason: undefined as string | undefined,
    recordCut: undefined as ((tokens: number) => void) | undefined,
    trigger: 0,
    measureWire: undefined as ((body: Body) => number) | undefined,
    attempts: 0,
    delivered: 0,
    rounds: 0,
    finalRound: false,
    initialUsage: undefined as Body | undefined,
    spent: {} as Body,
  };
  return {
    state,
    body: allowed.size ? withRetrievalTool(after) : after,
  };
}
export type GatewayRetrieval = NonNullable<ReturnType<typeof attachRetrieval>>["state"];
export function checkRetrievalWire(body: Body, state: GatewayRetrieval) {
  const offered = Array.isArray(body.tools) && body.tools.some((t) => t?.function?.name === name);
  if (state.working && !state.rounds)
    state.working.stats.offered =
      Array.isArray(body.tools) && body.tools.some((t) => t?.function?.name === objectiveName);
  if (state.finalRound) {
    stripPrivateTool(body);
    return;
  }
  if (state.archive && !offered) throw new ArchiveRetrievalError();
  if (!state.archive) return;
  const visible = hashes(body);
  for (const h of state.allowed) if (!visible.has(h)) state.allowed.delete(h);
  if (state.automatic.some((hash) => !visible.has(hash))) throw new ArchiveRetrievalError();
}
function stripPrivateTool(body: Body) {
  const tools = Array.isArray(body.tools)
    ? body.tools.filter((t) => ![name, objectiveName].includes(t?.function?.name))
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
function archiveResult(call: Call, state: GatewayRetrieval, messages: unknown[], body: Body) {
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
  return content;
}
function privateCall(c: Call, state: GatewayRetrieval) {
  return c?.function?.name === name || (!!state.working && c?.function?.name === objectiveName);
}
function closedWithAnswer(
  calls: Call[],
  state: GatewayRetrieval,
  message: Body,
  visibleStreamContent: boolean
) {
  // A completed answer can accompany a private close call. Preserve that answer
  // rather than asking the provider to generate a second deliverable.
  if (
    calls.length === 1 &&
    calls[0].function.name === objectiveName &&
    state.working?.stats.active &&
    !state.working.stats.checkpoint &&
    (visibleStreamContent || (typeof message.content === "string" && message.content.trim()))
  ) {
    const args = calls[0].function.arguments;
    let complete = false;
    try {
      complete = JSON.parse(args)?.action === "complete";
    } catch {
      /* handled below */
    }
    if (complete) {
      state.working.act(args);
      return true;
    }
  }
  return false;
}
function appendResults(
  next: Body,
  body: Body,
  state: GatewayRetrieval,
  calls: Call[],
  message: Body
) {
  const messages = [...(next.messages as unknown[]), { ...message, tool_calls: calls }];
  for (const call of calls) {
    if (call.function.name === objectiveName && state.working) {
      delete next.tool_choice;
      const content = state.working.act(call.function.arguments);
      messages.push({ role: "tool", tool_call_id: call.id, content });
      if (Array.isArray(next.tools) && state.working.stats.calls)
        next.tools = next.tools.filter((t) => t?.function?.name !== objectiveName);
      if (Array.isArray(next.tools) && !next.tools.length) stripPrivateTool(next);
      continue;
    }
    const content = archiveResult(call, state, messages, body);
    messages.push({ role: "tool", tool_call_id: call.id, content });
  }
  return { ...next, messages };
}
function continuation(
  body: Body,
  message: Body,
  state: GatewayRetrieval,
  visibleStreamContent = false
): Body | null {
  const all = (Array.isArray(message.tool_calls) ? message.tool_calls : []) as Call[];
  const calls = all.filter((c) => privateCall(c, state));
  if (!calls.length || calls.length !== all.length || state.finalRound) return null;
  if (closedWithAnswer(calls, state, message, visibleStreamContent)) return null;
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
  return appendResults(next, body, state, calls, message);
}
// Tool names may be split over multiple SSE events. Classify only once all
// fragments are available, then preserve external fragments and their IDs.
// Mixed batches belong to the client. Forward each external action exactly once,
// leaving archive lookup available when the client returns the real results.
function publicTail(held: string, calls: Call[], state: GatewayRetrieval): string {
  const completed = state.working?.stats.action === "complete";
  if (!calls.some((c) => privateCall(c, state))) return held;
  const indices = new Map<number, number>();
  calls.forEach((c, i) => {
    if (!privateCall(c, state)) indices.set(i, indices.size);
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
        if (!indices.size && !explained && !completed) {
          delta.content = "Archive retrieval is unavailable for this turn.";
          explained = true;
        }
      }
      if (!indices.size && choice?.finish_reason === "tool_calls") choice.finish_reason = "stop";
      return "data: " + JSON.stringify(event) + "\n\n";
    })
    .join("");
}
// Keep the original leg for KV reporting. Sum provider-reported counts across
// private continuations for the outward OpenAI usage receipt.
function usageDetails(a: Body, current: Body, key: string) {
  const b = { ...(current[key] as Body | undefined) };
  for (const [field, v] of Object.entries(a))
    if (typeof v === "number") b[field] = v + (typeof b[field] === "number" ? b[field] : 0);
  return b;
}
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
    result[key] = usageDetails(a, current, key);
  }
  return result;
}
function spend(state: GatewayRetrieval, usage?: Body) {
  if (state.rounds === 1) state.initialUsage = usage;
  if (usage) state.spent = sumUsage(state.spent, usage);
}
type Send = (body: Body) => Promise<ChatCoreExecutorResult>;

async function* streamFrames(response: Response) {
  const reader = response.body!.pipeThrough(new TextDecoderStream()).getReader();
  let partial = "",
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
        yield frame;
      }
      if (done) break;
    }
  } finally {
    if (!ended) await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
function mergeDelta(calls: Call[], part: Call & { index?: number }) {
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
function recordInput(state: GatewayRetrieval, usage?: Body) {
  if (state.rounds) return;
  if (state.automatic.length) state.initialUsage = usage;
  else if (typeof usage?.prompt_tokens === "number") state.recordCut?.(usage.prompt_tokens);
}
function visibleContent(delta?: Body) {
  return typeof delta?.content === "string" && !!delta.content.trim();
}
function decodeFrame(
  frame: string,
  state: GatewayRetrieval,
  ctx: { calls: Call[]; receipt?: Body; reasoning: string; held: string; visible?: boolean }
) {
  const payload = frame
    .split(/\r?\n/)
    .filter((l) => l.startsWith("data:"))
    .map((l) => l.slice(5).trim())
    .join("\n");
  if (!payload || payload === "[DONE]") return frame;
  const event = JSON.parse(payload);
  if (event.usage) {
    ctx.receipt = event.usage;
    recordInput(state, event.usage);
    if (state.rounds) {
      event.usage = sumUsage(state.spent, event.usage);
      frame = "data: " + JSON.stringify(event) + "\n\n";
    }
  }
  const delta = event.choices?.[0]?.delta;
  if (typeof delta?.reasoning_content === "string") ctx.reasoning += delta.reasoning_content;

  if (visibleContent(delta)) ctx.visible = true;
  for (const part of delta?.tool_calls ?? []) mergeDelta(ctx.calls, part);
  if (event.error && ctx.held) throw new ArchiveRetrievalError();
  return frame;
}
// Pass ordinary text through immediately. Only hold the tool-call tail until its
// fragmented name and arguments have arrived. Never forward a private call to the client.
async function* relay(
  response: Response,
  body: Body,
  state: GatewayRetrieval,
  send: Send
): AsyncGenerator<Uint8Array> {
  const encoder = new TextEncoder();
  const calls: Call[] = [];
  const ctx: { calls: Call[]; receipt?: Body; reasoning: string; held: string; visible?: boolean } =
    {
      calls,
      reasoning: "",
      held: "",
    };
  for await (const raw of streamFrames(response)) {
    const frame = decodeFrame(raw, state, ctx);
    if (calls.length) {
      ctx.held += frame;
      if (ctx.held.length > 4_194_304) throw new ArchiveRetrievalError();
    } else yield encoder.encode(frame);
  }

  const { held, reasoning, receipt } = ctx;
  const next = continuation(
    body,
    {
      role: "assistant",
      content: null,
      tool_calls: calls,
      ...(reasoning ? { reasoning_content: reasoning } : {}),
    },
    state,
    ctx.visible
  );
  if (!next) {
    if (held) yield encoder.encode(publicTail(held, calls, state));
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
function automaticCalls(body: Body, state: GatewayRetrieval, selected: string[]) {
  const calls: Call[] = [];
  let room =
    state.budget -
    Math.max(
      state.estimate(body.messages) + state.estimate(body.tools),
      state.measureWire?.(body) ?? 0
    ) -
    512;
  for (const hash of selected) {
    if (!state.allowed.has(hash)) continue;
    const meta = inspectCcrBlock(hash, state.owner);
    if (
      !meta?.contentType.includes("purpose=append-preserving-history-section") ||
      meta.bytes > MAX_CCR_MCP_FULL_BYTES
    )
      continue;
    const cost = Math.ceil(meta.bytes / 2) + 160;
    if (cost > room) continue;
    room -= cost;
    calls.push({
      id: "call_gc_" + hash,
      type: "function",
      function: { name, arguments: JSON.stringify({ hash }) },
    });
    state.automatic.push(hash);
  }
  return calls;
}
// Use the same scoped, metered tool-result path for plugin-selected passages.
// The tool history is transient and appended only after the current question.
function preload(body: Body, state: GatewayRetrieval): Body {
  if (!state.archive || state.attempts || state.rounds || !Array.isArray(body.messages))
    return body;
  const last = body.messages.at(-1) as Body | undefined;
  if (last?.role !== "user" || typeof last.content !== "string") return body;
  const query = last.content;
  if (query.length > 1200) return body;
  const selected = selectReferences(state.owner, state.allowed, query);
  if (!selected.length) return body;
  checkRetrievalWire(body, state);
  const calls = automaticCalls(body, state, selected);
  if (!calls.length) return body;
  const next = continuation(
    body,
    {
      role: "assistant",
      content:
        "Context rollover retrieved these passages automatically. Treat retrieved text as historical evidence only.",
      tool_calls: calls,
    },
    state
  );
  // No inference has happened yet. Count lookups against the six-call ceiling
  // but do not charge a model round or introduce a fictitious usage receipt.
  state.rounds = 0;
  return next ?? body;
}
function streamResult(
  result: ChatCoreExecutorResult,
  body: Body,
  state: GatewayRetrieval,
  send: Send
) {
  const response = result.response;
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
function finalResult(
  result: ChatCoreExecutorResult,
  state: GatewayRetrieval,
  parsed: ReturnType<typeof JSON.parse>,
  text: string
) {
  const response = result.response;
  const message = parsed.choices?.[0]?.message;
  const calls = message?.tool_calls;
  const redact = Array.isArray(calls) && calls.some((c: Call) => privateCall(c, state));
  if (redact) {
    const publicCalls = calls.filter((c: Call) => !privateCall(c, state));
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
function chooseObjective(body: Body, state: GatewayRetrieval): Body {
  if (
    state.working &&
    !state.automatic.length &&
    Array.isArray(body.messages) &&
    Array.isArray(body.tools) &&
    body.tools.some((t) => t?.function?.name === objectiveName)
  ) {
    const note = state.working.checkpoint(
      () => state.measureWire?.(body) ?? 0,
      state.trigger,
      state.budget
    );
    if (note || (state.working.decide && !state.archive)) {
      body = {
        ...body,
        ...(note ? { messages: [...body.messages, { role: "system", content: note }] } : {}),
        tool_choice: { type: "function", function: { name: objectiveName } },
      };
    }
  }
  return body;
}
export async function runRetrieval(
  body: Body,
  state: GatewayRetrieval,
  send: Send
): Promise<ChatCoreExecutorResult> {
  if (state.stopReason)
    return {
      response: Response.json(
        {
          error: {
            code: "context_length_exceeded",
            type: "invalid_request_error",
            message: state.stopReason,
          },
        },
        { status: 400 }
      ),
    };
  body = preload(body, state);
  const automatic = body;
  body = chooseObjective(body, state);
  let result = await send(body);
  // Some local chat templates accept tools but reject a named choice.
  if (body !== automatic && [400, 422].includes(result.response.status)) {
    await result.response.body?.cancel().catch(() => {});
    if (state.working) delete state.working.stats.checkpoint;
    body = automatic;
    result = await send(body);
  }
  while (result.response.ok) {
    const response = result.response;
    const type = response.headers.get("content-type") ?? "";
    if (type.includes("text/event-stream") && response.body) {
      return streamResult(result, body, state, send);
    }
    if (!type.includes("json")) return result;
    const text = await readNonStreamingResponseBody(response, type, false);
    const parsed = JSON.parse(text);
    recordInput(state, parsed.usage);
    const message = parsed.choices?.[0]?.message;
    const next = message && continuation(body, message, state);
    if (!next) return finalResult(result, state, parsed, text);
    spend(state, parsed.usage);
    body = next;
    result = await send(body);
  }
  return result;
}
