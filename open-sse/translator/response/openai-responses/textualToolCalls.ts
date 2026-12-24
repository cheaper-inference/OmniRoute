/**
 * Textual tool calls on the Chat -> Responses stream lane (#23658).
 *
 * Some models write their tool calls into `delta.content` as markup
 * (`<invoke name="…">`, `<atem:invoke …>`, `<invoke …>`, `<minimax:invoke …>`, optionally
 * wrapped in a `<…:function_calls>` envelope, or `<tool_call>` / `TOOL_CALL name:`) instead
 * of structured `tool_calls`. The body of `<tool_call>` is JSON or a `<function=…>` block.
 * The Claude lanes already convert that markup with extractXmlInvokeBlocks; these helpers do
 * the same for the Responses translator: strip the markup from the visible text, queue the
 * calls, and decide at the end of the turn which calls become `function_call` items and which
 * go back to the client as text.
 */
import { extractXmlInvokeBlocks } from "../../helpers/xmlToolCalls.ts";
import { chargeRetained } from "../../../utils/streamRetainedBudget.ts";

type TextualToolCall = ReturnType<typeof extractXmlInvokeBlocks>["toolCalls"][number] & {
  /** Visible text between this call and the next one, held until the end of the turn. */
  textAfter?: string;
};

export type TextualToolCallState = {
  _xmlInvokeBuffer?: string;
  _xmlEnvelopeOpen?: boolean;
  _pendingTextualToolCalls?: TextualToolCall[];
  _holdTextAfterCalls?: boolean;
  _textualToolCallSeq?: number;
  /** Structured calls that another call replaced at their index. */
  _replacedToolCalls?: Array<{ name: unknown; args: unknown }>;
  funcNames?: Record<string, unknown>;
  funcArgsBuf?: Record<string, unknown>;
};

/** A Chat Completions `tool_calls` delta entry, the shape the translator's emitToolCall reads. */
export type ChatToolCallDelta = {
  index: number;
  id: string;
  type: "function";
  function: { name: string; arguments: string };
};

/** What to do with the queued textual calls at the end of a turn. */
export type TextualToolCallPlan = {
  /** Calls to emit as function_call items. */
  promote: ChatToolCallDelta[];
  /** Markup of the calls that are not promoted, to deliver as ordinary text. */
  releaseText: string;
};

/**
 * Remove textual tool-call markup from one chunk of visible text and queue the calls it held.
 * A tag cut by the chunk boundary stays in `state._xmlInvokeBuffer` until the next chunk. Growth
 * of the held text and of the queue is charged to the stream's retained-state budget; once the
 * budget refuses it the stream driver aborts the stream.
 *
 * Text after a queued `<function=…>` call is held as well: whether the call runs or stays text is
 * known only at the end of the turn, and as text it belongs before what follows it.
 *
 * @param state - The Responses translator stream state.
 * @param text - Visible text of this chunk (after reasoning has been split off).
 * @param isDeclared - Whether a tool name belongs to the request's tools; a `<function=…>`
 *   call to any other name stays in the text.
 * @returns The text to send now, with every complete tool call removed.
 */
export function extractTextualToolCalls(
  state: TextualToolCallState,
  text: string,
  isDeclared: (name: string) => boolean
): string {
  const heldBefore = state._xmlInvokeBuffer?.length ?? 0;
  const { cleaned, toolCalls } = extractXmlInvokeBlocks(text, state, isDeclared);
  const queued = toolCalls.reduce(
    (sum, call) => sum + JSON.stringify(call.args ?? {}).length + (call.source?.length ?? 0),
    0
  );
  const visible = queueTextualToolCalls(state, cleaned, toolCalls);
  const held = cleaned.length - visible.length;
  const growth = Math.max(0, (state._xmlInvokeBuffer?.length ?? 0) - heldBefore) + queued + held;
  if (!chargeRetained(state, growth)) {
    state._xmlInvokeBuffer = "";
    state._pendingTextualToolCalls = [];
  }
  return visible;
}

/**
 * Queue the calls of one chunk and, from the first `<function=…>` call on, the text after them.
 *
 * @param state - The Responses translator stream state.
 * @param cleaned - The text of the chunk without its calls.
 * @param calls - The calls, in order, each with its position in `cleaned`.
 * @returns The text before the first held part.
 */
function queueTextualToolCalls(
  state: TextualToolCallState,
  cleaned: string,
  calls: TextualToolCall[]
): string {
  const pending = (state._pendingTextualToolCalls ??= []);
  let visible = "";
  let from = 0;
  const takeUntil = (end: number) => {
    const text = cleaned.slice(from, end);
    from = end;
    const last = pending[pending.length - 1];
    if (state._holdTextAfterCalls && last) last.textAfter = (last.textAfter ?? "") + text;
    else visible += text;
  };
  for (const call of calls) {
    takeUntil(call.offset ?? from);
    pending.push(call);
    if (call.source) state._holdTextAfterCalls = true;
  }
  takeUntil(cleaned.length);
  return visible;
}

/**
 * Take the text still held for a possibly-cut tag. No further chunk can complete it once the
 * turn ends, so it was prose and must reach the client.
 *
 * @param state - The Responses translator stream state.
 * @returns The held text ("" when nothing is held); the buffer is cleared.
 */
export function takeHeldTextualToolCallText(state: TextualToolCallState): string {
  const held = state._xmlInvokeBuffer ?? "";
  state._xmlInvokeBuffer = "";
  return held;
}

/**
 * Normalize one argument value for comparison: textual markup carries every scalar as a
 * string, so `5` and `"5"` compare equal.
 *
 * @param value - An argument value.
 * @returns A comparable string.
 */
function comparableArg(value: unknown): string {
  return value !== null && typeof value === "object" ? JSON.stringify(value) : String(value);
}

/**
 * Whether two argument objects carry the same keys and values.
 *
 * @param a - Arguments of the textual call.
 * @param b - Parsed arguments of the structured call.
 * @returns True when every key and value matches.
 */
function sameArgs(a: Record<string, unknown>, b: Record<string, unknown>): boolean {
  const keys = Object.keys(a);
  if (keys.length !== Object.keys(b).length) return false;
  return keys.every((key) => key in b && comparableArg(a[key]) === comparableArg(b[key]));
}

type StructuredMatch = "copy" | "uncomparable" | "distinct";

/**
 * Parse the buffered arguments of a structured call.
 *
 * @param raw - The buffered argument JSON.
 * @returns The arguments object, or null when they are not a JSON object.
 */
function parseStructuredArgs(raw: unknown): Record<string, unknown> | null {
  try {
    const parsed = JSON.parse(String(raw || "{}"));
    return parsed !== null && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Compare a textual call with the structured calls the upstream already sent this turn.
 * "copy" means a structured call has the same name and arguments. "uncomparable" means a
 * structured call has the same name but arguments that are not a JSON object, so it cannot be
 * told apart: such a call is delivered as text, never run a second time and never lost.
 *
 * @param state - The Responses translator stream state.
 * @param call - The textual call.
 * @param toolKey - Maps every spelling of a tool name to one key.
 * @returns How the textual call relates to the structured calls.
 */
function matchStructuredCall(
  state: TextualToolCallState,
  call: TextualToolCall,
  toolKey: (name: string) => string
): StructuredMatch {
  let match: StructuredMatch = "distinct";
  const callKey = toolKey(call.name);
  const current = Object.keys(state.funcNames ?? {}).map((idx) => ({
    name: state.funcNames?.[idx],
    args: state.funcArgsBuf?.[idx],
  }));
  for (const structured of [...(state._replacedToolCalls ?? []), ...current]) {
    if (toolKey(String(structured.name ?? "")) !== callKey) continue;
    const args = parseStructuredArgs(structured.args);
    if (!args) match = "uncomparable";
    else if (sameArgs(call.args ?? {}, args)) return "copy";
  }
  return match;
}

/**
 * Write a call back as markup, for a call that is delivered as text: the model's own markup
 * when it was kept, an `<invoke>` block otherwise.
 *
 * @param call - The textual call.
 * @returns The markup.
 */
function renderTextualToolCall(call: TextualToolCall): string {
  if (call.source) return call.source;
  const params = Object.entries(call.args ?? {}).map(
    ([key, value]) =>
      `<parameter name="${key}">${typeof value === "string" ? value : JSON.stringify(value)}</parameter>\n`
  );
  return `<invoke name="${call.name}">\n${params.join("")}</invoke>\n`;
}

/**
 * The first tool-call index no structured call of this turn uses.
 *
 * @param state - The Responses translator stream state.
 * @returns A free index.
 */
function nextFreeToolCallIndex(state: TextualToolCallState): number {
  const used = Object.keys(state.funcNames ?? {})
    .map(Number)
    .filter(Number.isFinite);
  return used.length > 0 ? Math.max(...used) + 1 : 0;
}

/**
 * Decide, at the end of a turn, what happens to each queued textual call:
 * - a copy of a structured call from the same turn is dropped, so it never runs twice;
 * - a call is promoted to a function_call only when the turn finished normally, the name is
 *   one of the request's tools, and it is distinct from every structured call;
 * - any other call (including one a structured call with unreadable arguments cannot be told
 *   apart from) goes back to the client as text at the end of the turn (renderTextualToolCall).
 * Promoted calls get a stream-unique id and an unused tool-call index. Text held after a call
 * is released in its place.
 *
 * @param state - The Responses translator stream state.
 * @param completed - True when the upstream ended the turn normally (stop or tool_calls).
 * @param isDeclared - Whether a tool name belongs to the request's tools.
 * @param toolKey - Maps every spelling of a tool name to one key.
 * @returns The calls to promote and the text to release; the queue is cleared.
 */
export function planTextualToolCalls(
  state: TextualToolCallState,
  completed: boolean,
  isDeclared: (name: string) => boolean,
  toolKey: (name: string) => string
): TextualToolCallPlan {
  const pending = state._pendingTextualToolCalls ?? [];
  state._pendingTextualToolCalls = [];
  state._holdTextAfterCalls = false;
  const plan: TextualToolCallPlan = { promote: [], releaseText: "" };
  let index = nextFreeToolCallIndex(state);
  for (const call of pending) {
    const match = matchStructuredCall(state, call, toolKey);
    if (
      match === "uncomparable" ||
      (match === "distinct" && !(completed && isDeclared(call.name)))
    ) {
      plan.releaseText += renderTextualToolCall(call);
    } else if (match === "distinct") {
      state._textualToolCallSeq = (state._textualToolCallSeq ?? 0) + 1;
      plan.promote.push({
        index: index++,
        id: `${call.id}_${state._textualToolCallSeq}`,
        type: "function",
        function: { name: call.name, arguments: JSON.stringify(call.args ?? {}) },
      });
    }
    plan.releaseText += call.textAfter ?? "";
  }
  return plan;
}
