import { collectDeclaredToolNames } from "../translator/response/openai-responses/declaredToolName.ts";
import { FORMATS } from "../translator/formats.ts";
import type { DsmlToolCall } from "./dsmlToolCalls.ts";
import type { SSEJsonPayload } from "./streamHelpers.ts";

const MARK = String.raw`<[ \t]*[|｜]{1,2}[ \t]*DSML[ \t]*[|｜]{1,2}[ \t]*`;
const END_MARK = String.raw`<[ \t]*(?:/[ \t]*)?[|｜]{1,2}[ \t]*DSML[ \t]*[|｜]{1,2}[ \t]*`;
const NAME = String.raw`name\s*=\s*(?:"([^"<>]+)"|'([^'<>]+)')`;
const CALLS = new RegExp(`^${MARK}calls\\s*>`, "i");
const CALLS_END = new RegExp(`${END_MARK}calls\\s*>\\s*$`, "i");
const INVOKE = new RegExp(`${MARK}invoke\\s+${NAME}\\s*>`, "iy");
const INVOKE_END = new RegExp(`${END_MARK}invoke\\s*>`, "ig");
const PARAMETER = new RegExp(
  `${MARK}parameter\\s+${NAME}(?:\\s+string\\s*=\\s*(?:"(true|false)"|'(true|false)'))?\\s*>`,
  "iy"
);
const PARAMETER_END = new RegExp(`${END_MARK}parameter\\s*>`, "ig");
const PREFIX = new RegExp(`^${MARK}(?:calls|invoke)(?=\\s|>)`, "i");
const PARTIAL_PREFIX =
  /^<[ \t]*(?:[|｜]{1,2}[ \t]*([a-z]*)([ \t]*)(?:[|｜]{1,2}[ \t]*([a-z]*))?)?$/i;
const FENCE = /^ {0,3}(`{3,}|~{3,})(.*)$/;
const MAX_CANDIDATE_CHARS = 64 * 1024;
const MAX_LINE_PREFIX_CHARS = 128;

type Choice = NonNullable<SSEJsonPayload["choices"]>[number];
type Delta = Record<string, unknown>;

function skipWhitespace(text: string, offset: number): number {
  while (offset < text.length && /\s/.test(text[offset])) offset++;
  return offset;
}

function decodeValue(value: string, stringFlag?: string): unknown {
  if (stringFlag?.toLowerCase() === "true") return value;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

function parseParameters(body: string): Record<string, unknown> | null {
  const parameters = new Map<string, unknown>();
  let offset = skipWhitespace(body, 0);
  while (offset < body.length) {
    PARAMETER.lastIndex = offset;
    const open = PARAMETER.exec(body);
    if (!open) return null;
    const start = PARAMETER.lastIndex;
    PARAMETER_END.lastIndex = start;
    const close = PARAMETER_END.exec(body);
    if (!close) return null;
    const name = open[1] ?? open[2];
    if (parameters.has(name)) return null;
    parameters.set(name, decodeValue(body.slice(start, close.index), open[3] ?? open[4]));
    offset = skipWhitespace(body, PARAMETER_END.lastIndex);
  }
  return Object.fromEntries(parameters);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return isRecord(value) ? value : null;
}

function isToolCallList(value: unknown): value is readonly unknown[] {
  return Array.isArray(value);
}

function parseArguments(body: string): Record<string, unknown> | null {
  if (!body.trimStart().startsWith("{")) return parseParameters(body);
  try {
    return asRecord(JSON.parse(body));
  } catch {
    return null;
  }
}

function unwrapCalls(candidate: string): string | null {
  const open = CALLS.exec(candidate);
  if (!open) return candidate;
  const close = CALLS_END.exec(candidate.slice(open[0].length));
  return close ? candidate.slice(open[0].length, open[0].length + close.index) : null;
}

function readInvokes(body: string) {
  const calls: { name: string; args: Record<string, unknown>; raw: string }[] = [];
  let offset = skipWhitespace(body, 0);
  while (offset < body.length) {
    INVOKE.lastIndex = offset;
    const open = INVOKE.exec(body);
    if (!open) return [];
    const start = INVOKE.lastIndex;
    INVOKE_END.lastIndex = start;
    const close = INVOKE_END.exec(body);
    if (!close) return [];
    const args = parseArguments(body.slice(start, close.index));
    if (!args) return [];
    const end = INVOKE_END.lastIndex;
    calls.push({ name: open[1] ?? open[2], args, raw: body.slice(offset, end) });
    offset = skipWhitespace(body, end);
  }
  return calls;
}

function convertCalls(candidate: string, tools: ReadonlySet<string>) {
  const body = unwrapCalls(candidate);
  if (body === null) return null;
  const calls: (DsmlToolCall & { index: number })[] = [];
  const rejected: string[] = [];
  for (const { name, args, raw } of readInvokes(body)) {
    if (!tools.has(name)) {
      rejected.push(raw);
      continue;
    }
    try {
      calls.push({
        index: calls.length,
        id: `call_dsml_${crypto.randomUUID()}`,
        type: "function",
        function: { name, arguments: JSON.stringify(args) },
      });
    } catch {
      return null;
    }
  }
  return calls.length ? { calls, content: rejected.join("\n") } : null;
}

function couldStartCall(text: string): boolean {
  if (PREFIX.test(text)) return true;
  if (text.length > MAX_LINE_PREFIX_CHARS) return false;
  const match = PARTIAL_PREFIX.exec(text);
  if (!match) return false;
  const marker = match[1]?.toUpperCase() ?? "";
  if (match[3] === undefined) return match[2] ? marker === "DSML" : "DSML".startsWith(marker);
  const tag = match[3].toLowerCase();
  return marker === "DSML" && ("calls".startsWith(tag) || "invoke".startsWith(tag));
}

// Hold only a potential unquoted suffix. An entire fenced or indented example stays prose,
// even when the opening fence and every DSML tag arrive a character at a time.
class DsmlSuffix {
  pending = "";
  private linePrefix = "";
  private lineTruncated = false;
  private fence = "";
  private disabled = false;

  private observeLine(line: string) {
    const length = this.linePrefix.length + line.length;
    this.lineTruncated ||= length > MAX_LINE_PREFIX_CHARS;
    this.linePrefix += line.slice(0, MAX_LINE_PREFIX_CHARS - this.linePrefix.length);
    if (!line.endsWith("\n")) return;
    const match = FENCE.exec(this.linePrefix.trimEnd());
    if (match && !this.fence) this.fence = match[1];
    else if (match && !this.lineTruncated && !match[2] && match[1].startsWith(this.fence))
      this.fence = "";
    this.linePrefix = "";
    this.lineTruncated = false;
  }

  push(content: string): string {
    if (this.disabled) return content;
    if (this.pending && PREFIX.test(this.pending)) return this.extend(content);
    const text = this.take() + content;
    let offset = 0;
    for (const line of text.split(/(?<=\n)/)) {
      if (!this.linePrefix && !this.fence && line.startsWith("<") && couldStartCall(line)) {
        return text.slice(0, offset) + this.extend(text.slice(offset));
      }
      this.observeLine(line);
      offset += line.length;
    }
    return text;
  }

  private extend(content: string): string {
    if (this.pending.length + content.length > MAX_CANDIDATE_CHARS) {
      this.disabled = true;
      return this.take() + content;
    }
    this.pending += content;
    return "";
  }

  take(): string {
    const text = this.pending;
    this.pending = "";
    return text;
  }
}

function allowedTools(body: unknown): Set<string> | null {
  const tools = collectDeclaredToolNames(body);
  const choice = asRecord(body)?.tool_choice;
  if (!tools || choice === "none" || asRecord(choice)?.type === "none") return null;
  const forced = asRecord(asRecord(choice)?.function)?.name ?? asRecord(choice)?.name;
  if (typeof forced !== "string") return tools;
  return tools.has(forced) ? new Set([forced]) : null;
}

function deltaFrame(payload: SSEJsonPayload, index: unknown, delta: Delta): SSEJsonPayload {
  const { id, object, created, model } = payload;
  return {
    id,
    object,
    created,
    model,
    choices: [{ index, delta, finish_reason: null }],
  };
}

function getSingleChoice(payload: SSEJsonPayload) {
  if (payload.error || !Array.isArray(payload.choices) || payload.choices.length !== 1) {
    return undefined;
  }
  const choice = payload.choices[0];
  return choice?.index == null || choice.index === 0 ? choice : undefined;
}

function finishDsmlChoice(
  payload: SSEJsonPayload,
  choice: Choice,
  visible: string,
  candidate: string,
  tools: ReadonlySet<string>
): SSEJsonPayload[] {
  const completed = choice.finish_reason === "stop" || choice.finish_reason === "tool_calls";
  const converted = completed ? convertCalls(candidate, tools) : null;
  const delta = asRecord(choice.delta) ?? {};
  delete delta.content;
  choice.delta = delta;
  if (!converted) {
    return [deltaFrame(payload, choice.index, { content: visible + candidate }), payload];
  }

  choice.finish_reason = "tool_calls";
  const content = visible + converted.content;
  const frames = content ? [deltaFrame(payload, choice.index, { content })] : [];
  frames.push(deltaFrame(payload, choice.index, { tool_calls: converted.calls }));
  return [...frames, payload];
}

export function createDeepSeekDsmlNormalizer(
  format: string | null | undefined,
  provider: string | null,
  model: string | null,
  body: unknown
) {
  // The route already knows the selected combo member. SSE model names may be aliases.
  if (format !== FORMATS.OPENAI || provider === "deepseek-web") return undefined;
  if (provider !== "deepseek" && !/(?:^|\/)deepseek(?:[-/]|$)/i.test(model ?? "")) return undefined;
  const tools = allowedTools(body);
  if (!tools) return undefined;

  const suffix = new DsmlSuffix();
  let template: SSEJsonPayload | undefined;
  let nativeToolCalls = false;

  function normalizeChoice(
    payload: SSEJsonPayload,
    choice: Choice,
    delta: Delta
  ): SSEJsonPayload[] {
    if ((isToolCallList(delta.tool_calls) && delta.tool_calls.length > 0) || delta.function_call) {
      nativeToolCalls = true;
      const content = suffix.take();
      return content ? [deltaFrame(payload, choice.index, { content }), payload] : [payload];
    }
    const visible = typeof delta.content === "string" ? suffix.push(delta.content) : undefined;
    if (visible !== undefined) delta.content = visible;
    if (suffix.pending) template ??= deltaFrame(payload, choice.index, {});
    // Wait for a successful finish before promoting text into executable calls.
    // A later native call or prose closing a quoted example can disambiguate the suffix.
    if (!choice.finish_reason) return [payload];

    const candidate = suffix.take();
    return candidate
      ? finishDsmlChoice(payload, choice, visible ?? "", candidate, tools)
      : [payload];
  }

  return (payload: SSEJsonPayload | null): SSEJsonPayload[] => {
    if (!payload || payload.done) {
      const content = suffix.take();
      const frames = content && template ? [deltaFrame(template, 0, { content })] : [];
      return payload ? [...frames, payload] : frames;
    }
    const choice = getSingleChoice(payload);
    if (!choice || nativeToolCalls) return [payload];
    return normalizeChoice(payload, choice, asRecord(choice.delta) ?? {});
  };
}
