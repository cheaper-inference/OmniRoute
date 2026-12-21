/**
 * Keep Chat Completions tool calls contiguous when a transform holds their arguments back
 * (#19247). The credential transform keeps each call's argument tail in its buffer until the
 * stream stops, so the wire read h0, h1, a0, a1 plus empty argument deltas, and clients that
 * open a new call whenever the index changes (Cursor) rebuilt 2 calls as 4.
 *
 * When a choice switches to another tool_call index, the previous call is drained only if its
 * raw arguments already form one complete JSON value: no valid fragment can follow it, so the
 * drain sees the whole call, exactly like the stop-signal drain. Calls the upstream interleaves
 * before they are complete stay held and drain at the stop, as before.
 */

type JsonProgress = {
  depth: number;
  inString: boolean;
  escaped: boolean;
  started: boolean;
  done: boolean;
  broken: boolean;
};

type ToolCallEntry = Record<string, unknown> & {
  index?: unknown;
  id?: unknown;
  function?: unknown;
};

type ChatChoice = Record<string, unknown> & { index?: unknown; delta?: unknown };

export interface ToolCallDrainPoint {
  choice: ChatChoice;
  before: ToolCallEntry;
  lane: string;
  toolIndex: number;
}

const WHITESPACE = /\s/;

function feedStructure(progress: JsonProgress, ch: string): void {
  if (ch === "{" || ch === "[") {
    progress.depth += 1;
    progress.started = true;
  } else if (ch === "}" || ch === "]") {
    progress.depth -= 1;
    if (progress.depth < 0) progress.broken = true;
    else if (progress.depth === 0) progress.done = true;
  } else if (ch === '"') {
    progress.inString = true;
    if (!progress.started) progress.broken = true;
  } else if (!progress.started && !WHITESPACE.test(ch)) {
    progress.broken = true;
  }
}

function feedChar(progress: JsonProgress, ch: string): void {
  if (progress.done) {
    if (!WHITESPACE.test(ch)) progress.broken = true;
    return;
  }
  if (!progress.inString) {
    feedStructure(progress, ch);
    return;
  }
  if (progress.escaped) progress.escaped = false;
  else if (ch === "\\") progress.escaped = true;
  else if (ch === '"') progress.inString = false;
}

function feedJson(progress: JsonProgress, text: string): void {
  for (const ch of text) {
    if (progress.broken) return;
    feedChar(progress, ch);
  }
}

const isComplete = (progress: JsonProgress | undefined): boolean =>
  Boolean(progress && progress.done && !progress.broken);

function chatChoices(json: unknown): ChatChoice[] {
  const choices = (json as { choices?: unknown } | null)?.choices;
  return Array.isArray(choices) ? (choices as ChatChoice[]) : [];
}

function toolCallsOf(choice: ChatChoice): ToolCallEntry[] | null {
  const delta = choice?.delta as { tool_calls?: unknown } | undefined;
  return Array.isArray(delta?.tool_calls) ? (delta.tool_calls as ToolCallEntry[]) : null;
}

function argumentsOf(call: ToolCallEntry): unknown {
  const fn = call.function;
  return fn && typeof fn === "object" ? (fn as Record<string, unknown>).arguments : undefined;
}

/** An index-only delta with no id, no name and empty arguments carries nothing. */
function isEmptyContinuation(call: ToolCallEntry): boolean {
  if (!call || typeof call !== "object") return false;
  if (Object.keys(call).some((key) => key !== "index" && key !== "type" && key !== "function"))
    return false;
  const fn = call.function;
  if (fn === undefined) return true;
  if (!fn || typeof fn !== "object") return false;
  const keys = Object.keys(fn);
  return keys.every((key) => key === "arguments") && argumentsOf(call) === "";
}

export function createToolCallOrder() {
  const progress = new Map<string, JsonProgress>();
  const lastToolIndex = new Map<number, number>();

  const feed = (lane: string, text: string) => {
    let current = progress.get(lane);
    if (!current) {
      current = {
        depth: 0,
        inString: false,
        escaped: false,
        started: false,
        done: false,
        broken: false,
      };
      progress.set(lane, current);
    }
    feedJson(current, text);
  };

  /** One tool_call entry: record a drain point when it switches away from a completed call. */
  const visitCall = (
    choice: ChatChoice,
    choiceIdx: number,
    call: ToolCallEntry,
    points: ToolCallDrainPoint[]
  ): void => {
    if (!call || typeof call.index !== "number" || !call.function) return;
    const previous = lastToolIndex.get(choiceIdx);
    if (previous !== undefined && previous !== call.index) {
      const previousLane = `${choiceIdx}_${previous}`;
      if (isComplete(progress.get(previousLane))) {
        points.push({ choice, before: call, lane: previousLane, toolIndex: previous });
        progress.delete(previousLane);
      }
    }
    lastToolIndex.set(choiceIdx, call.index);
    const args = argumentsOf(call);
    if (typeof args === "string") feed(`${choiceIdx}_${call.index}`, args);
  };

  /** Read the raw chunk, before masking: where a completed previous call must be drained. */
  const plan = (json: unknown): ToolCallDrainPoint[] => {
    const points: ToolCallDrainPoint[] = [];
    for (const choice of chatChoices(json)) {
      const choiceIdx = typeof choice.index === "number" ? choice.index : 0;
      for (const call of toolCallsOf(choice) ?? []) visitCall(choice, choiceIdx, call, points);
    }
    return points;
  };

  /** After masking: put each drained call before the next one and drop empty deltas. */
  const apply = (
    json: unknown,
    points: ToolCallDrainPoint[],
    drain: (lane: string) => string
  ): void => {
    for (const point of points) {
      const calls = toolCallsOf(point.choice);
      const at = calls ? calls.indexOf(point.before) : -1;
      if (!calls || at < 0) continue;
      const drained = drain(point.lane);
      if (!drained) continue;
      calls.splice(at, 0, { index: point.toolIndex, function: { arguments: drained } });
    }
    for (const choice of chatChoices(json)) {
      const calls = toolCallsOf(choice);
      if (!calls) continue;
      const kept = calls.filter((call) => !isEmptyContinuation(call));
      const delta = choice.delta as Record<string, unknown>;
      if (kept.length === 0) delete delta.tool_calls;
      else if (kept.length !== calls.length) delta.tool_calls = kept;
    }
  };

  return { plan, apply };
}
