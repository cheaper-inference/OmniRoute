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
 *
 * The completeness check is strict on purpose. Arguments that are not JSON (a character JSON
 * does not allow outside a string, a malformed number or literal, a mismatched bracket) and
 * arguments with a private-key block still open are never drained early: text that follows them could
 * still belong to the same redaction match, so they stay held until the stop.
 */

type JsonProgress = {
  /** Closing brackets still expected, innermost last. */
  closers: string[];
  inString: boolean;
  escaped: boolean;
  started: boolean;
  done: boolean;
  broken: boolean;
  /** A number or literal being read outside a string. */
  scalar: string;
  /** The last characters fed, to find a private-key marker split across deltas. */
  pemTail: string;
  pemOpen: boolean;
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
const SCALAR_CHAR = /[0-9+\-.eEtrufalsn]/;
const SCALAR = /^(?:true|false|null|-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)$/;
const MAX_SCALAR_LENGTH = 64;
// Deeper than any real tool call nests. It bounds the bracket stack for a stream of open brackets.
const MAX_DEPTH = 256;
// The stop-signal drain redacts everything after a private-key header that has no end marker
// after it (streamingCredentialTransform.ts). The header here is at least as wide as that one
// and the end marker is the same, so a call is never read as closed where that drain would not.
const PEM_DASHES = "-----";
const PEM_BEGIN_HEADER = /-----BEGIN [A-Z ]{0,24}PRIVATE KEY-----/g;
const PEM_END_MARKER = /-----END (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----/g;
const PEM_TAIL_LENGTH = 64;

function newProgress(): JsonProgress {
  return {
    closers: [],
    inString: false,
    escaped: false,
    started: false,
    done: false,
    broken: false,
    scalar: "",
    pemTail: "",
    pemOpen: false,
  };
}

/** Outside a string only a JSON number or literal may stand between structural characters. */
function endScalar(progress: JsonProgress): void {
  if (progress.scalar && !SCALAR.test(progress.scalar)) progress.broken = true;
  progress.scalar = "";
}

function feedScalar(progress: JsonProgress, ch: string): void {
  if (!progress.started || progress.scalar.length >= MAX_SCALAR_LENGTH) progress.broken = true;
  else progress.scalar += ch;
}

/** Nesting past MAX_DEPTH is not followed: the arguments count as not JSON and stay held. */
function openContainer(progress: JsonProgress, ch: string): void {
  if (progress.closers.length >= MAX_DEPTH) {
    progress.broken = true;
    return;
  }
  progress.closers.push(ch === "{" ? "}" : "]");
  progress.started = true;
}

function closeContainer(progress: JsonProgress, ch: string): void {
  if (progress.closers.pop() !== ch) progress.broken = true;
  else if (progress.closers.length === 0) progress.done = true;
}

/** Any character that JSON does not allow outside a string marks the arguments as not JSON. */
function feedStructure(progress: JsonProgress, ch: string): void {
  if (SCALAR_CHAR.test(ch)) {
    feedScalar(progress, ch);
    return;
  }
  endScalar(progress);
  if (WHITESPACE.test(ch)) return;
  if (ch === "{" || ch === "[") {
    openContainer(progress, ch);
  } else if (ch === "}" || ch === "]") {
    closeContainer(progress, ch);
  } else if (!progress.started || (ch !== '"' && ch !== ":" && ch !== ",")) {
    progress.broken = true;
  } else if (ch === '"') {
    progress.inString = true;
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

function lastMatchIndex(pattern: RegExp, text: string): number {
  let last = -1;
  for (const match of text.matchAll(pattern)) last = match.index;
  return last;
}

/** A private-key block with no end marker yet can still be completed by text that follows. */
function trackPem(progress: JsonProgress, text: string): void {
  const recent = progress.pemTail + text;
  if (recent.includes(PEM_DASHES)) {
    const begin = lastMatchIndex(PEM_BEGIN_HEADER, recent);
    const end = lastMatchIndex(PEM_END_MARKER, recent);
    if (begin > end) progress.pemOpen = true;
    else if (end > begin) progress.pemOpen = false;
  }
  progress.pemTail = recent.slice(-PEM_TAIL_LENGTH);
}

function feedJson(progress: JsonProgress, text: string): void {
  // Arguments already marked as not JSON never drain early, so nothing more is tracked for them.
  if (progress.broken) return;
  trackPem(progress, text);
  for (const ch of text) {
    if (progress.broken) return;
    feedChar(progress, ch);
  }
}

const isComplete = (progress: JsonProgress | undefined): boolean =>
  Boolean(progress && progress.done && !progress.broken && !progress.pemOpen);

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
      current = newProgress();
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
