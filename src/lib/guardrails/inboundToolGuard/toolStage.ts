import type { GuardrailContext, GuardrailToolCall } from "@/lib/guardrails/base";
import { guardrailRegistry } from "@/lib/guardrails/registry";
import { FORMATS } from "@omniroute/open-sse/translator/formats.ts";
import { detectFormatFromUrl } from "@omniroute/open-sse/services/provider.ts";

/**
 * Protocol label for the request's inbound-guard scope, from the request path alone so the scope
 * exists before any body is read.
 */
export function inboundGuardFormat(
  request: { url?: unknown } | null | undefined
): "chat" | "responses" | "anthropic" {
  const url = typeof request?.url === "string" ? request.url : "";
  let detected = "openai";
  try {
    detected = detectFormatFromUrl({}, url);
  } catch {
    // An unparseable URL keeps the chat default; the route itself rejects it later.
  }
  if (detected === FORMATS.OPENAI_RESPONSES) return "responses";
  if (detected === FORMATS.CLAUDE) return "anthropic";
  return "chat";
}

/**
 * A tool's arguments are JSON, and a call whose arguments do not parse is a call the guard cannot
 * read. It stays `json` with the raw text so the malformed branch reports it; labelling it `text`
 * would have the guard judge a truncated payload as if it were a shell command.
 */
function parseArguments(raw: unknown): { input: unknown; encoding: GuardrailToolCall["encoding"] } {
  if (typeof raw !== "string") return { input: raw, encoding: "json" };
  try {
    return { input: JSON.parse(raw), encoding: "json" };
  } catch {
    return { input: raw, encoding: "json" };
  }
}

type Positioned = { call: GuardrailToolCall; position: number };
type Answer = { id: string; position: number };

/**
 * The tool calls a request carries, in every shape a client sends them, together with the position
 * that answers them. A call is answered only by a result that comes *after* it: the same id used
 * twice, an id echoed on a user message, or a result placed above its call do not mean the call ran.
 */
export function collectToolCalls(body: unknown): GuardrailToolCall[] {
  const protocol = detectProtocol(body);
  const messages = toArray((body as { messages?: unknown })?.messages);
  const items = toArray((body as { input?: unknown })?.input);
  const calls = [
    ...messages.flatMap((message, position) => callsInMessage(message, protocol, position)),
    ...items.flatMap((item, position) => callsInItem(item, protocol, position)),
  ];
  const answers = [
    ...messages.flatMap((message, position) => answersInMessage(message, position)),
    ...items.flatMap((item, position) => answersInItem(item, position)),
  ];
  // One result answers one call: with the same id used twice, only the first is covered, and only by
  // a result that comes after it.
  const firstForId = new Map<string, number>();
  calls.forEach(({ call }, index) => {
    const id = (call as { callId?: string }).callId;
    if (id !== undefined && !firstForId.has(id)) firstForId.set(id, index);
  });
  return calls
    .filter(({ call, position }, index) => {
      const id = (call as { callId?: string }).callId;
      if (id === undefined) return true;
      if (firstForId.get(id) !== index) return true;
      return !answers.some((answer) => answer.id === id && answer.position > position);
    })
    .map(({ call }) => call);
}

function toArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function callsInMessage(
  message: unknown,
  protocol: GuardrailToolCall["protocol"],
  position: number
): Positioned[] {
  if (!message || typeof message !== "object") return [];
  const record = message as { tool_calls?: unknown; content?: unknown };
  const out: Positioned[] = [];
  for (const call of toArray(record.tool_calls)) {
    const fn = (call as { function?: { name?: unknown; arguments?: unknown } })?.function;
    if (typeof fn?.name !== "string" || fn.name.length === 0) continue;
    const { input, encoding } = parseArguments(fn.arguments);
    out.push({
      call: shaped(protocol, fn.name, (call as { id?: unknown })?.id, encoding, input),
      position,
    });
  }
  for (const block of toArray(record.content)) {
    const item = block as { type?: unknown; name?: unknown; input?: unknown; id?: unknown };
    if (item?.type !== "tool_use" || typeof item.name !== "string") continue;
    out.push({ call: shaped(protocol, item.name, item.id, "json", item.input), position });
  }
  return out;
}

function callsInItem(
  item: unknown,
  protocol: GuardrailToolCall["protocol"],
  position: number
): Positioned[] {
  const entry = item as {
    type?: unknown;
    name?: unknown;
    arguments?: unknown;
    input?: unknown;
    call_id?: unknown;
    id?: unknown;
  };
  if (typeof entry?.name !== "string" || entry.name.length === 0) return [];
  if (entry.type === "function_call") {
    const { input, encoding } = parseArguments(entry.arguments);
    return [
      { call: shaped(protocol, entry.name, entry.call_id ?? entry.id, encoding, input), position },
    ];
  }
  // A custom tool carries a free-form string, not JSON; it is still a call that will run.
  if (entry.type === "custom_tool_call") {
    return [
      {
        call: shaped(protocol, entry.name, entry.call_id ?? entry.id, "text", entry.input),
        position,
      },
    ];
  }
  return [];
}

function answersInMessage(message: unknown, position: number): Answer[] {
  if (!message || typeof message !== "object") return [];
  const record = message as { role?: unknown; tool_call_id?: unknown; content?: unknown };
  const out: Answer[] = [];
  // Only a tool message carries a result. An id echoed on a user turn is text, not an answer.
  if (record.role === "tool" && record.tool_call_id !== undefined) {
    out.push({ id: String(record.tool_call_id), position });
  }
  for (const block of toArray(record.content)) {
    const item = block as { type?: unknown; tool_use_id?: unknown };
    if (item?.type === "tool_result" && item.tool_use_id !== undefined) {
      out.push({ id: String(item.tool_use_id), position });
    }
  }
  return out;
}

function answersInItem(item: unknown, position: number): Answer[] {
  const entry = item as { type?: unknown; call_id?: unknown };
  // A custom tool's output answers its call the same way a function's does; recognising only the
  // function form refused an honest replay of a custom call.
  if (entry?.type !== "function_call_output" && entry?.type !== "custom_tool_call_output")
    return [];
  if (entry.call_id === undefined) return [];
  return [{ id: String(entry.call_id), position }];
}

function shaped(
  protocol: GuardrailToolCall["protocol"],
  name: string,
  callId: unknown,
  encoding: GuardrailToolCall["encoding"],
  input: unknown
): GuardrailToolCall {
  return {
    protocol,
    name,
    callId: callId === undefined ? undefined : String(callId),
    encoding,
    input,
  };
}

/** Which protocol the body is written in, so a guard can judge a call the way that client sends it. */
export function detectProtocol(body: unknown): GuardrailToolCall["protocol"] {
  const record = body as { input?: unknown; system?: unknown; messages?: unknown };
  if (Array.isArray(record?.input)) return "responses";
  if (record?.system !== undefined) return "anthropic";
  return "chat";
}

export interface ToolStageOutcome {
  readonly blocked: boolean;
  readonly guardrail?: string;
  readonly message?: string;
}

/**
 * Judge the request's tool calls at the tool stage. The whole turn is refused when one is refused:
 * a call the guard refuses is not a call the provider may be asked to plan around.
 */
export async function judgeInboundToolCalls(
  body: unknown,
  context: GuardrailContext
): Promise<ToolStageOutcome> {
  const calls = collectToolCalls(body);
  if (calls.length === 0) return { blocked: false };
  const outcome = await guardrailRegistry.runToolCallHooks(calls, context);
  if (!outcome.blocked) return { blocked: false };
  return {
    blocked: true,
    guardrail: outcome.guardrail,
    message: outcome.message,
  };
}
