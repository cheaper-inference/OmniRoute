import test from "node:test";
import assert from "node:assert/strict";

import { isRetainedBudgetExceeded } from "../../open-sse/utils/streamRetainedBudget.ts";
import { appendToolCallArgumentDelta } from "../../open-sse/utils/toolCallArguments.ts";

/**
 * Helper: reduce a list of incremental delta fragments the way the streaming
 * accumulators do (sseParser / responsesTransformer / translators).
 */
function accumulate(fragments: string[]): string {
  return fragments.reduce<string>((acc, frag) => appendToolCallArgumentDelta(acc, frag), "");
}

test("appendToolCallArgumentDelta concatenates incremental fragments verbatim", () => {
  assert.equal(accumulate(['{"q":"hel', 'lo"}']), '{"q":"hello"}');
});

test("appendToolCallArgumentDelta preserves repeated characters across fragment boundaries (#3701 anti-truncation)", () => {
  // The previous fuzzy-dedup heuristic dropped a byte here, turning the buffer's
  // trailing "x" + the next "x" into a single "x". Repeated chars must survive.
  assert.equal(accumulate(['{"a":"', "x", "x", '"}']), '{"a":"xx"}');
  // A shell command with a doubled letter must not be silently truncated
  // (`ls -ll` → `ls -l` was the real-world corruption).
  assert.equal(accumulate(['{"cmd":"l', 'l -l"}']), '{"cmd":"ll -l"}');
  // A doubled letter that straddles a single-char fragment boundary survives.
  assert.equal(accumulate(['{"path":"/a/bb', 'b/c"}']), '{"path":"/a/bbb/c"}');
});

test("appendToolCallArgumentDelta dedups an identical full-snapshot repeat", () => {
  const args = JSON.stringify({ command: "find /tmp -name test.txt" });
  assert.equal(appendToolCallArgumentDelta(args, args), args);
});

test("appendToolCallArgumentDelta replaces a growing full snapshot instead of concatenating", () => {
  assert.equal(appendToolCallArgumentDelta('{"a"', '{"a":1}'), '{"a":1}');
  assert.equal(
    appendToolCallArgumentDelta('{"command":"ec', '{"command":"echo hi"}'),
    '{"command":"echo hi"}'
  );
});

test("appendToolCallArgumentDelta handles empty / non-string inputs", () => {
  assert.equal(appendToolCallArgumentDelta("", "x"), "x");
  assert.equal(appendToolCallArgumentDelta("x", ""), "x");
  assert.equal(appendToolCallArgumentDelta(undefined, "x"), "x");
  assert.equal(appendToolCallArgumentDelta("x", undefined), "x");
  assert.equal(appendToolCallArgumentDelta(null, null), "");
  assert.equal(appendToolCallArgumentDelta(42, "x"), "x");
});

test("structured snapshots complete a JSON prefix and deduplicate repeated arrays", () => {
  const snapshot = { items: [1, false] };
  assert.equal(appendToolCallArgumentDelta('{"items":', snapshot), '{"items":[1,false]}');
  assert.equal(appendToolCallArgumentDelta("[1,false]", snapshot.items), "[1,false]");
});

test("unserializable fragments leave the buffer available for the next valid delta", () => {
  const circular: unknown[] = [];
  circular.push(circular);
  const prefix = '{"ok":';
  for (const fragment of [circular, 123, false]) {
    assert.equal(appendToolCallArgumentDelta(prefix, fragment), prefix);
  }
  assert.equal(appendToolCallArgumentDelta(prefix, "true}"), '{"ok":true}');
});

test("only snapshot growth consumes the stream budget and refused deltas preserve the buffer", () => {
  const previous = process.env.OMNIROUTE_MAX_STREAM_RETAINED_BYTES;
  process.env.OMNIROUTE_MAX_STREAM_RETAINED_BYTES = "4";
  try {
    const state = {};
    const prefix = appendToolCallArgumentDelta("", "[1", state);
    const complete = appendToolCallArgumentDelta(prefix, [12], state);
    assert.equal(complete, "[12]");
    assert.equal(appendToolCallArgumentDelta(complete, [12], state), complete);
    assert.equal(isRetainedBudgetExceeded(state), false);
    assert.equal(appendToolCallArgumentDelta(complete, " ", state), complete);
    assert.equal(isRetainedBudgetExceeded(state), true);
  } finally {
    if (previous === undefined) delete process.env.OMNIROUTE_MAX_STREAM_RETAINED_BYTES;
    else process.env.OMNIROUTE_MAX_STREAM_RETAINED_BYTES = previous;
  }
});
