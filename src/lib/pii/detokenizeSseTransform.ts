/**
 * Streaming half of the reversible PII vault: restores surrogate tokens in an SSE body.
 *
 * The swap runs per field on the parsed SSE (via `createSseTextTransform`), not on raw bytes.
 * A model emits a token in pieces, one `data:` event per piece, and the bytes between two
 * pieces are JSON framing, so a byte-level regex never sees the whole token. Each
 * (choice x field) keeps a rolling buffer that holds back only a suffix that could still grow
 * into a token (at most `MAX_TOKEN_LENGTH` characters); everything else is released at once,
 * so the first event goes out without waiting and `a < b` or `<<EOF` are never delayed.
 *
 * With private reply handling, only assistant text enters the restoration buffers.
 * Otherwise escaping follows the layer: `content` / `reasoning` values are plain strings that the
 * re-serialization escapes, while `arguments` / `partial_json` are JSON fragments inside a
 * string, so the restored value is JSON-escaped first. Snapshot events (`*.done`,
 * `response.completed`) are restored as standalone strings so their text is not duplicated.
 * A held-back tail is drained on the stop signal, on `[DONE]` and at the end of the stream,
 * with the same per-format frames as the credential transform. A Chat Completions
 * `finish_reason` is not a stop here: the rest of a token can still follow it (#23281).
 */

import { createSseTextTransform } from "../sseTextTransform";
import type { BufferedField } from "../sseTextBuffers";
import { flushRemainingByShape, type ChoiceBufferStore } from "../streamingCredentialTransform";
import type { RequestTokenVault } from "./tokenVault";
import { createDetokenizeProcessor, type DetokenizeCounters } from "./detokenizeProcessor";
export { createDetokenizeCounters, type DetokenizeCounters } from "./detokenizeProcessor";

function hasHeldText(store: ChoiceBufferStore): boolean {
  for (const [, entry] of store.takeAll()) {
    if (Object.values(entry).some((value) => value.length > 0)) return true;
  }
  return false;
}

export function createDetokenizeSseTransform(
  vault: RequestTokenVault,
  options: { counters?: DetokenizeCounters; maxBufferedChoices?: number } = {}
): TransformStream {
  const { processor, store, modeFor } = createDetokenizeProcessor(vault, {
    ...options,
    separateDetailLanes: true,
  });

  const onFlush = (lastJson: unknown, isJsonStream = false, lastContentJson: unknown = null) => {
    if (!hasHeldText(store)) return null;
    // A held tail is a token prefix that never completed, so this is normally a no-op swap.
    for (const [, entry] of store.takeAll()) {
      for (const field of Object.keys(entry) as BufferedField[]) {
        if (entry[field]) {
          entry[field] = vault.replaceTokens(
            entry[field],
            modeFor(field),
            vault.replyTextOnly && field === "content"
          );
        }
      }
    }
    if (!lastJson) {
      const tail = store.get("0_0").content;
      store.clearAll();
      if (!tail) return null;
      return isJsonStream ? { choices: [{ delta: { content: tail } }] } : tail;
    }
    return flushRemainingByShape(store, lastJson, lastContentJson);
  };

  // A Chat `finish_reason` can precede the rest of a surrogate (#23281): drain at [DONE] / EOF.
  return createSseTextTransform(processor, onFlush, undefined, {
    processToolArgs: true,
    deferChatFinishDrain: true,
    replyTextOnly: vault.replyTextOnly,
  });
}
