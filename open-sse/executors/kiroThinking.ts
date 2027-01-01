/**
 * Inline `<thinking>` splitter for Claude on Kiro.
 *
 * Background:
 *   When `<thinking_mode>enabled</thinking_mode>` is in the system prompt,
 *   Claude on Kiro emits its reasoning **inline** as `<thinking>…</thinking>`
 *   blocks inside `assistantResponseEvent.content`, rather than as separate
 *   `reasoningContentEvent` frames. To match the OpenAI streaming shape that
 *   downstream translators (Anthropic /thinking_blocks, Claude SSE, etc.)
 *   expect, we split that inline reasoning back out and route it to the
 *   `delta.reasoning_content` channel instead of `delta.content`.
 *
 * The implementation is split into pure functions so it can be unit-tested
 * without dragging in the rest of the executor stack (proxy-agent, AWS
 * EventStream parser, etc.). The KiroExecutor wires these helpers into its
 * TransformStream by passing controller-bound emit callbacks.
 *
 * Ported from decolua/9router#1273 (kiroThinking.js) by Amin Fathullah.
 */

/** Mutable state carried across `splitInlineThinking` calls. */
export type KiroThinkingState = {
  /** True while the cursor is inside a `<thinking>` block. */
  thinkingMode: boolean;
  /**
   * Characters held back because they might be the start of a tag we'll
   * complete on the next slice (e.g. `<thi`).
   */
  pendingTag: string;
};

// A complete tag was already ruled out. Keep the longest suffix that
// could become the target tag when the next frame arrives.
function partialTagStart(text: string, target: string): number {
  for (let i = Math.max(0, text.length - target.length + 1); i < text.length; i++) {
    if (target.startsWith(text.slice(i))) return i;
  }
  return text.length;
}

/**
 * Stream-safe splitter. Walks one slice of upstream content at a time and
 * routes characters to either the content channel or the reasoning channel
 * based on the current `<thinking>` state.
 *
 * State is mutated on `state` so a tag split between frames (e.g. `…</think`
 * followed by `ing>foo`) is still recognised.
 *
 * @param state   Mutable state carried across calls. Initialise with
 *                `{ thinkingMode: false, pendingTag: "" }`.
 * @param raw     Next slice from `assistantResponseEvent.content`. May be empty
 *                or null/undefined (no-op).
 * @param onContent   Called with text that should land in `delta.content`.
 * @param onReasoning Called with text that should land in `delta.reasoning_content`.
 */
export function splitInlineThinking(
  state: KiroThinkingState,
  raw: string | null | undefined,
  onContent: (s: string) => void,
  onReasoning: (s: string) => void
): void {
  let text = (state.pendingTag || "") + (raw || "");
  state.pendingTag = "";

  while (text.length > 0) {
    const target = state.thinkingMode ? "</thinking>" : "<thinking>";
    const emit = state.thinkingMode ? onReasoning : onContent;
    const idx = text.indexOf(target);
    const end = idx === -1 ? partialTagStart(text, target) : idx;
    if (end > 0) emit(text.slice(0, end));

    if (idx === -1) {
      state.pendingTag = text.slice(end);
      return;
    }

    state.thinkingMode = !state.thinkingMode;
    text = text.slice(idx + target.length);
  }
}

/**
 * Drain whatever is left in `state.pendingTag` at end-of-stream. Routes the
 * leftover characters to whichever channel matches the current
 * `state.thinkingMode` so we don't silently lose data when the stream ends
 * mid-tag (e.g. `<thi`).
 *
 * @param state       Mutable state shared with `splitInlineThinking`.
 * @param onContent   Called with text that should land in `delta.content`.
 * @param onReasoning Called with text that should land in `delta.reasoning_content`.
 */
export function flushPendingThinking(
  state: KiroThinkingState,
  onContent: (s: string) => void,
  onReasoning: (s: string) => void
): void {
  if (!state.pendingTag) return;
  const leftover = state.pendingTag;
  state.pendingTag = "";
  if (state.thinkingMode) onReasoning(leftover);
  else onContent(leftover);
}
