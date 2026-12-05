import assert from "node:assert/strict";
import test from "node:test";
import { createNativeClaudeUsageTracker } from "../../open-sse/utils/nativeClaudeUsage.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

test("message_start with provisional output_tokens without message_delta estimates completion when content is present", () => {
  const tracker = createNativeClaudeUsageTracker({
    messages: [{ role: "user", content: "hello" }],
  });

  tracker.observe({
    type: "message_start",
    message: {
      id: "msg_1",
      role: "assistant",
      usage: {
        input_tokens: 5,
        output_tokens: 1,
      },
    },
  });

  assert.equal(tracker.hasFinalUsage(), false);
  // With 6 characters of content and no message_delta, provisional 1 is ignored and completion is estimated
  const usage = tracker.getUsage(6);
  assert.ok(usage);
  assert.equal(usage.prompt_tokens, 5);
  assert.equal(usage.completion_tokens, 2);
  assert.equal(usage.usage_evidence?.output?.source, "estimated");
  assert.equal(usage.estimated, true);
});

test("message_start with provisional output_tokens without message_delta leaves completion 0 and unknown when content is 0", () => {
  const tracker = createNativeClaudeUsageTracker({
    messages: [{ role: "user", content: "hello" }],
  });

  tracker.observe({
    type: "message_start",
    message: {
      id: "msg_2",
      role: "assistant",
      usage: {
        input_tokens: 10,
        output_tokens: 1,
      },
    },
  });

  assert.equal(tracker.hasFinalUsage(), false);
  const usage = tracker.getUsage(0);
  assert.ok(usage);
  assert.equal(usage.prompt_tokens, 10);
  assert.equal(usage.completion_tokens, 0);
  assert.equal(usage.usage_evidence?.output?.source, "unknown");
});

test("message_start followed by message_delta reports final output tokens with reported evidence", () => {
  const tracker = createNativeClaudeUsageTracker({
    messages: [{ role: "user", content: "hello" }],
  });

  tracker.observe({
    type: "message_start",
    message: {
      id: "msg_3",
      role: "assistant",
      usage: {
        input_tokens: 12,
        output_tokens: 1,
      },
    },
  });

  tracker.observe({
    type: "message_delta",
    delta: { stop_reason: "end_turn" },
    usage: {
      output_tokens: 42,
    },
  });

  assert.equal(tracker.hasFinalUsage(), true);
  const usage = tracker.getUsage(100);
  assert.ok(usage);
  assert.equal(usage.prompt_tokens, 12);
  assert.equal(usage.completion_tokens, 42);
  assert.equal(usage.usage_evidence?.output?.source, "reported");
  assert.equal(usage.estimated, undefined);
});
