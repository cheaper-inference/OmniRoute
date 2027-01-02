import assert from "node:assert/strict";
import test from "node:test";
import { extractThinkingFromContent } from "../../open-sse/handlers/responseSanitizer/reasoning.ts";

test("collects attributed and multiline reasoning blocks in order", () => {
  const input = '<THINK stage="a"> first\nline </think><thought> second </thought>Answer';
  assert.deepEqual(extractThinkingFromContent(input), {
    content: "Answer",
    thinking: "first\nline\n\nsecond",
  });
});

test("empty reasoning captures leave no separator or visible tags", () => {
  assert.deepEqual(
    extractThinkingFromContent("a<thinking></thinking><internal_thought>  </internal_thought>b"),
    {
      content: "ab",
      thinking: null,
    }
  );
});
