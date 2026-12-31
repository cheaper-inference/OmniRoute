import test from "node:test";
import assert from "node:assert/strict";

const {
  hasThinkTags,
  extractThinkTags,
  processStreamingThinkDelta,
  flushThinkBuffer,
  flushThink,
  containsOrMayEndWithThinkOpenTag,
  applyThinkTag,
} = await import("../../open-sse/utils/thinkTagParser.ts");

test("hasThinkTags detects opening tags and ignores empty input", () => {
  assert.equal(hasThinkTags("before <think>plan</think> after"), true);
  assert.equal(hasThinkTags("plain answer"), false);
  assert.equal(hasThinkTags(""), false);
});

test("streaming parser preserves text across every pair of chunk boundaries", () => {
  const text = "before<think>reasoning</think>after";
  for (let first = 0; first <= text.length; first++) {
    for (let second = first; second <= text.length; second++) {
      const ctx = { buffer: "", insideThink: false };
      let content = "";
      let reasoning = "";
      for (const chunk of [text.slice(0, first), text.slice(first, second), text.slice(second)]) {
        const result = processStreamingThinkDelta(chunk, ctx);
        content += result.contentDelta || "";
        reasoning += result.reasoningDelta || "";
      }
      const flushed = flushThinkBuffer(ctx);
      assert.equal(content + (flushed.contentDelta || ""), "beforeafter");
      assert.equal(reasoning + (flushed.reasoningDelta || ""), "reasoning");
    }
  }
});

test("extractThinkTags returns reasoning and cleaned content", () => {
  const result = extractThinkTags("Hello <think>step 1</think> world");

  assert.deepEqual(result, {
    reasoning: "step 1",
    content: "Hello  world",
  });
});

test("extractThinkTags concatenates multiple think blocks and handles unclosed tags", () => {
  assert.deepEqual(extractThinkTags("A <think>first</think> B <think>second</think> C"), {
    reasoning: "first\nsecond",
    content: "A  B  C",
  });

  assert.deepEqual(extractThinkTags("prefix <think>unfinished reasoning"), {
    reasoning: "unfinished reasoning",
    content: "prefix",
  });
});

test("processStreamingThinkDelta extracts content and reasoning across split tags", () => {
  const ctx = { insideThink: false, buffer: "" };

  const first = processStreamingThinkDelta("Hello <thi", ctx);
  const second = processStreamingThinkDelta("nk>plan</th", ctx);
  const third = processStreamingThinkDelta("ink> world", ctx);

  assert.deepEqual(first, {
    reasoningDelta: null,
    contentDelta: "Hell",
  });
  assert.deepEqual(second, {
    reasoningDelta: null,
    contentDelta: "o ",
  });
  assert.deepEqual(third, {
    reasoningDelta: "plan",
    contentDelta: null,
  });
  assert.equal(ctx.insideThink, false);
  assert.equal(ctx.buffer, " world");

  const flushed = flushThinkBuffer(ctx);
  assert.deepEqual(flushed, {
    reasoningDelta: null,
    contentDelta: " world",
  });
});

test("containsOrMayEndWithThinkOpenTag flags a chunk ending on any partial open tag", () => {
  for (const partial of ["<", "<t", "<th", "<thi", "<thin", "<think"]) {
    assert.equal(containsOrMayEndWithThinkOpenTag(`answer ${partial}`), true, partial);
  }
  assert.equal(containsOrMayEndWithThinkOpenTag("plain answer"), false);
});

test("applyThinkTag buffers an open tag split as '<think' + '>' across deltas", () => {
  const ctx = { enabled: true, active: false, insideThink: false, buffer: "" };

  const opening: { content: unknown; reasoning_content?: string } = { content: "<think" };
  assert.equal(applyThinkTag(ctx, opening), true);
  assert.equal(opening.content, "");

  const rest: { content: unknown; reasoning_content?: string } = {
    content: ">plan</think>answer",
  };
  assert.equal(applyThinkTag(ctx, rest), true);
  assert.equal(rest.reasoning_content, "plan");
  assert.equal(rest.content, "");

  assert.deepEqual(flushThinkBuffer(ctx), {
    reasoningDelta: null,
    contentDelta: "answer",
  });
});

test("processStreamingThinkDelta keeps partial closing tags buffered while inside think", () => {
  const ctx = { insideThink: true, buffer: "" };

  const result = processStreamingThinkDelta("reasoning</th", ctx);
  assert.deepEqual(result, {
    reasoningDelta: "reason",
    contentDelta: null,
  });
  assert.equal(ctx.buffer, "ing</th");
});

test("flushThinkBuffer returns remaining content or reasoning based on parser state", () => {
  const contentCtx = { insideThink: false, buffer: "tail" };
  const reasoningCtx = { insideThink: true, buffer: "tail-thought" };

  assert.deepEqual(flushThinkBuffer(contentCtx), {
    reasoningDelta: null,
    contentDelta: "tail",
  });
  assert.deepEqual(flushThinkBuffer(reasoningCtx), {
    reasoningDelta: "tail-thought",
    contentDelta: null,
  });
  assert.deepEqual(flushThinkBuffer({ insideThink: false, buffer: "" }), {
    reasoningDelta: null,
    contentDelta: null,
  });
});

test("flushThink emits a partial closing tag as reasoning only once", () => {
  const ctx = { enabled: true, active: false, insideThink: false, buffer: "", model: "demo" };
  const delta = { content: "<think>plan</think" };
  assert.equal(applyThinkTag(ctx, delta), true);
  assert.deepEqual(delta, { content: "", reasoning_content: "plan" });
  const result = flushThink(ctx, "resp_demo", "plan", "answer");
  assert.ok(result);
  assert.equal(result.reasoning, "plan</think");
  assert.equal(result.content, "answer");
  assert.equal(result.syntheticChunk.model, "demo");
  assert.equal(result.addedLength, 7);
  assert.equal(flushThink(ctx, "resp_demo", result.reasoning, result.content), null);
});
