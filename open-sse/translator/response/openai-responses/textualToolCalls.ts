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

/** A piece of the turn that waits for its end, in the order the model wrote it. */
type HeldPart = { type: "text" | "reasoning"; text: string };

type TextualToolCall = ReturnType<typeof extractXmlInvokeBlocks>["toolCalls"][number] & {
  /** Text and reasoning between this call and the next one, held until the end of the turn. */
  heldAfter?: HeldPart[];
};

export type TextualToolCallState = {
  _xmlInvokeBuffer?: string;
  _xmlEnvelopeOpen?: boolean;
  _pendingTextualToolCalls?: TextualToolCall[];
  _holdTextAfterCalls?: boolean;
  _textEnded?: boolean;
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
  /** The held text and reasoning, and the markup of the calls that are not promoted, in order. */
  release: HeldPart[];
};

/**
 * Remove textual tool-call markup from one chunk of visible text and queue the calls it held.
 * A tag cut by the chunk boundary stays in `state._xmlInvokeBuffer` until the next chunk. Growth
 * of the held text and of the queue is charged to the stream's retained-state budget; once the
 * budget refuses it the stream driver aborts the stream.
 *
 * Text after a queued `<function=…>` call is held as well: whether the call runs or stays text is
 * known only at the end of the turn, and as text it belongs before what follows it. Reasoning
 * after such a call waits for the same reason (holdReasoning).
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
 * Read the held text once more at the end of the turn. A `<function=…>` call that is still open
 * can no longer be completed: it stays text, and the calls after it are queued like any other.
 *
 * @param state - The Responses translator stream state.
 * @param isDeclared - Whether a tool name belongs to the request's tools.
 * @returns The text to send now.
 */
export function finishTextualToolCalls(
  state: TextualToolCallState,
  isDeclared: (name: string) => boolean
): string {
  if (!state._xmlInvokeBuffer) return "";
  state._textEnded = true;
  return extractTextualToolCalls(state, "", isDeclared);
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
    if (state._holdTextAfterCalls && last) appendPart((last.heldAfter ??= []), "text", text);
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
 * Add text to an ordered list of parts. Text of the same type as the last part extends it.
 *
 * @param parts - The list to extend.
 * @param type - Whether the text is visible text or reasoning.
 * @param text - The text; nothing is added when it is empty.
 */
function appendPart(parts: HeldPart[], type: HeldPart["type"], text: string): void {
  if (!text) return;
  const last = parts[parts.length - 1];
  if (last?.type === type) last.text += text;
  else parts.push({ type, text });
}

/**
 * Whether reasoning has to wait for the end of the turn: a `<function=…>` call is queued, and
 * the call and the text after it come before that reasoning.
 *
 * @param state - The Responses translator stream state.
 * @returns True while such a call is queued.
 */
export function holdsReasoning(state: TextualToolCallState): boolean {
  return !!state._holdTextAfterCalls && !!state._pendingTextualToolCalls?.length;
}

/**
 * Hold reasoning that follows a queued `<function=…>` call, and charge it to the stream's
 * retained-state budget. Once the budget refuses it the stream driver aborts the stream.
 *
 * @param state - The Responses translator stream state.
 * @param text - The reasoning text.
 * @returns False when nothing is queued and the reasoning can be sent now.
 */
export function holdReasoning(state: TextualToolCallState, text: string): boolean {
  if (!holdsReasoning(state)) return false;
  const last = state._pendingTextualToolCalls?.at(-1);
  if (last && chargeRetained(state, text.length)) {
    appendPart((last.heldAfter ??= []), "reasoning", text);
  }
  return true;
}

/**
 * Take the held reasoning out of the queue, for output that cannot wait for the end of the turn
 * and belongs after that reasoning. The held text stays.
 *
 * @param state - The Responses translator stream state.
 * @returns The reasoning, one entry for each block that text or a call had separated.
 */
export function takeHeldReasoning(state: TextualToolCallState): string[] {
  const taken: string[] = [];
  for (const call of state._pendingTextualToolCalls ?? []) {
    const parts = call.heldAfter ?? [];
    call.heldAfter = [];
    for (const { type, text } of parts) {
      if (type === "reasoning") taken.push(text);
      else appendPart(call.heldAfter, type, text);
    }
  }
  return taken;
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

/** What the client receives for a call: one key per tool, and the arguments after repair. */
type PublishedCall = (name: string, rawArgs: string) => { tool: string; args: string };

const isScalar = (value: unknown): boolean => value === null || typeof value !== "object";

/**
 * Whether two JSON values have the same content. The order of object keys does not matter. It
 * does not recurse, so arguments nested thousands of levels deep cannot overflow the stack.
 *
 * @param a - A JSON value.
 * @param b - A JSON value.
 * @returns True when they are equal.
 */
function sameJson(a: unknown, b: unknown): boolean {
  const open: Array<[unknown, unknown]> = [[a, b]];
  for (let pair = open.pop(); pair; pair = open.pop()) {
    const [x, y] = pair;
    if (x === y) continue;
    if (isScalar(x) || isScalar(y) || Array.isArray(x) !== Array.isArray(y)) return false;
    const entries = Object.entries(x as object);
    if (entries.length !== Object.keys(y as object).length) return false;
    for (const [key, value] of entries) {
      if (!Object.hasOwn(y as object, key)) return false;
      open.push([value, (y as Record<string, unknown>)[key]]);
    }
  }
  return true;
}

/** Whether `text` is a string that holds the JSON of `value`. */
function holdsJsonOf(text: unknown, value: unknown): boolean {
  if (typeof text !== "string") return false;
  try {
    return sameJson(JSON.parse(text), value);
  } catch {
    return false;
  }
}

/**
 * Whether two argument values are the same apart from their type, so `5` and `"5"` match, and so
 * do an object and the string that holds it. Markup carries every value as a string, so for a
 * call without types `1` and `"1.0"` match as well.
 *
 * @param textual - A value of the textual call.
 * @param structured - The value of the structured call.
 * @param isTyped - Whether the textual call was JSON, where a string is meant as a string.
 * @returns True when the string form of one is the other.
 */
function sameValueUntyped(textual: unknown, structured: unknown, isTyped: boolean): boolean {
  if (sameJson(textual, structured)) return true;
  if (!isScalar(structured)) return holdsJsonOf(textual, structured);
  if (!isScalar(textual)) return holdsJsonOf(structured, textual);
  if (String(textual) === String(structured)) return true;
  return !isTyped && typeof structured !== "string" && holdsJsonOf(textual, structured);
}

/**
 * Compare two argument objects.
 *
 * @param a - Arguments of the textual call.
 * @param b - Arguments of the structured call.
 * @param isTyped - Whether the textual call was JSON.
 * @returns "same", "untyped" when they differ only in the type of a value, or "different".
 */
function compareArgs(
  a: Record<string, unknown>,
  b: Record<string, unknown>,
  isTyped: boolean
): "same" | "untyped" | "different" {
  if (sameJson(a, b)) return "same";
  const keys = Object.keys(a);
  const isUntypedCopy =
    keys.length === Object.keys(b).length &&
    keys.every((key) => Object.hasOwn(b, key) && sameValueUntyped(a[key], b[key], isTyped));
  return isUntypedCopy ? "untyped" : "different";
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
 * Compare a textual call with the structured calls the upstream already sent this turn, by what
 * the client receives for each. "copy" means a structured call has the same tool and arguments.
 * "uncomparable" means a structured call has the same tool but cannot be told apart: its
 * arguments are not a JSON object, or they differ from a JSON call only in the type of a value.
 * Such a call is delivered as text, never run a second time and never lost.
 *
 * @param state - The Responses translator stream state.
 * @param call - The textual call.
 * @param publish - What the client receives for a call.
 * @returns How the textual call relates to the structured calls.
 */
function matchStructuredCall(
  state: TextualToolCallState,
  call: TextualToolCall,
  publish: PublishedCall
): StructuredMatch {
  let match: StructuredMatch = "distinct";
  const textual = publish(call.name, JSON.stringify(call.args ?? {}));
  const textualArgs = parseStructuredArgs(textual.args) ?? {};
  const current = Object.keys(state.funcNames ?? {}).map((idx) => ({
    name: state.funcNames?.[idx],
    args: state.funcArgsBuf?.[idx],
  }));
  for (const { name, args: rawArgs } of [...(state._replacedToolCalls ?? []), ...current]) {
    const structured = publish(String(name ?? ""), String(rawArgs || "{}"));
    if (structured.tool !== textual.tool) continue;
    const args = parseStructuredArgs(structured.args);
    const result = args ? compareArgs(textualArgs, args, !!call.typedArgs) : "untyped";
    if (result === "same" || (args && result === "untyped" && !call.typedArgs)) return "copy";
    if (result === "untyped") match = "uncomparable";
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
 * Promoted calls get a stream-unique id and an unused tool-call index. Text and reasoning held
 * after a call are released in their place.
 *
 * @param state - The Responses translator stream state.
 * @param completed - True when the upstream ended the turn normally (stop or tool_calls).
 * @param isDeclared - Whether a tool name belongs to the request's tools.
 * @param publish - What the client receives for a call.
 * @returns The calls to promote and the parts to release; the queue is cleared.
 */
export function planTextualToolCalls(
  state: TextualToolCallState,
  completed: boolean,
  isDeclared: (name: string) => boolean,
  publish: PublishedCall
): TextualToolCallPlan {
  const pending = state._pendingTextualToolCalls ?? [];
  state._pendingTextualToolCalls = [];
  state._holdTextAfterCalls = false;
  const plan: TextualToolCallPlan = { promote: [], release: [] };
  let index = nextFreeToolCallIndex(state);
  for (const call of pending) {
    const match = matchStructuredCall(state, call, publish);
    if (
      match === "uncomparable" ||
      (match === "distinct" && !(completed && isDeclared(call.name)))
    ) {
      appendPart(plan.release, "text", renderTextualToolCall(call));
    } else if (match === "distinct") {
      state._textualToolCallSeq = (state._textualToolCallSeq ?? 0) + 1;
      plan.promote.push({
        index: index++,
        id: `${call.id}_${state._textualToolCallSeq}`,
        type: "function",
        function: { name: call.name, arguments: JSON.stringify(call.args ?? {}) },
      });
    }
    for (const { type, text } of call.heldAfter ?? []) appendPart(plan.release, type, text);
  }
  return plan;
}
