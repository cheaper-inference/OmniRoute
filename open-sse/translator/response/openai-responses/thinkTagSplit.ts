// Split a content delta around <think> tags for the Chat to Responses stream. A tag that is cut
// between two deltas is held until it is whole (the parser of the Claude stream). `finishing`
// releases what the parser still holds. Reasoning is returned apart from the visible text.
import {
  containsOrMayEndWithThinkOpenTag,
  flushThinkBuffer,
  processStreamingThinkDelta,
} from "../../../utils/thinkTagParser.ts";

type ThinkCtx = { insideThink: boolean; buffer: string; active: boolean };
type ThinkTagState = { thinkTags?: ThinkCtx };

export type ThinkSplit = {
  text: string;
  reasoning: string;
  /** The delta is, or was, inside a think block: a reasoning item must be open. */
  opened: boolean;
  /** The think block ended in this delta: the reasoning item must be closed. */
  closed: boolean;
  insideThink: boolean;
};

// Length of the longest end of `buffer` that is a proper start of `tag`.
function tagPrefixLength(buffer: string, tag: string): number {
  for (let n = Math.min(buffer.length, tag.length - 1); n > 0; n--) {
    if (tag.startsWith(buffer.slice(-n))) return n;
  }
  return 0;
}

export function holdsThinkTail(state: ThinkTagState): boolean {
  return Boolean(state.thinkTags?.buffer);
}

/** What is still held when the stream ends without a finish_reason. */
export function takeThinkTail(state: ThinkTagState): ReturnType<typeof flushThinkBuffer> {
  return flushThinkBuffer(state.thinkTags ?? { insideThink: false, buffer: "" });
}

// Chat templates such as QwQ's put `<think>` in the prompt, so only the closing tag arrives.
// What comes before it in the delta is the end of that block.
function enterUnopenedBlock(ctx: ThinkCtx, content: string): void {
  const pending = ctx.buffer + content;
  const close = pending.indexOf("</think>");
  if (ctx.insideThink || close < 0) return;
  const open = pending.indexOf("<think>");
  if (open >= 0 && open < close) return;
  ctx.active = true;
  ctx.insideThink = true;
}

// The parser holds the last 6 characters of every delta. Only a tail that can still become the
// tag we look for has to wait; the rest goes out now, as it did before the parser was used.
function releaseSafeTail(ctx: ThinkCtx): { reasoning: string; text: string } {
  const keep = tagPrefixLength(ctx.buffer, ctx.insideThink ? "</think>" : "<think>");
  const early = ctx.buffer.slice(0, ctx.buffer.length - keep);
  ctx.buffer = ctx.buffer.slice(ctx.buffer.length - keep);
  return ctx.insideThink ? { reasoning: early, text: "" } : { reasoning: "", text: early };
}

export function splitThinkDelta(
  state: ThinkTagState,
  content: string,
  finishing: boolean
): ThinkSplit | null {
  const ctx = (state.thinkTags ??= { insideThink: false, buffer: "", active: false });
  const wasInside = ctx.insideThink;
  enterUnopenedBlock(ctx, content);
  if (!ctx.active && !containsOrMayEndWithThinkOpenTag(content)) return null;
  ctx.active = true;
  const parsed = processStreamingThinkDelta(content, ctx);
  const early = releaseSafeTail(ctx);
  const rest = finishing ? flushThinkBuffer(ctx) : null;
  const reasoning = (parsed.reasoningDelta ?? "") + early.reasoning + (rest?.reasoningDelta ?? "");
  const text = (parsed.contentDelta ?? "") + early.text + (rest?.contentDelta ?? "");
  const opened = wasInside || ctx.insideThink || Boolean(reasoning);
  return {
    text,
    reasoning,
    opened,
    closed: opened && !ctx.insideThink,
    insideThink: ctx.insideThink,
  };
}
