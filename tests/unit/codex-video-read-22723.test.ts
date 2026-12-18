import test from "node:test";
import assert from "node:assert/strict";

const { normalizeCodexTools } = await import("../../open-sse/executors/codex/tools.ts");
const { sanitizeCodexResponsesInput, sanitizeResponsesInputItems } =
  await import("../../open-sse/services/responsesInputSanitizer.ts");
const { applyReasoningInputPolicy } =
  await import("../../open-sse/services/reasoningInputPolicy.ts");
const { CodexExecutor } = await import("../../open-sse/executors/codex.ts");

test("normalizeCodexTools preserves explicit video_read tools with client or server execution (#22723)", () => {
  for (const preserveCustomTools of [true, false]) {
    const body = {
      tools: [
        { type: "video_read", execution: "client" },
        { type: "video_read", execution: "server" },
        { type: "video_read", execution: "invalid" },
        { type: "video_read", name: "bad" },
      ],
    };
    normalizeCodexTools(body, { preserveCustomTools });
    assert.deepEqual(body.tools, [
      { type: "video_read", execution: "client" },
      { type: "video_read", execution: "server" },
    ]);
  }
});

test("sanitizeCodexResponsesInput preserves valid vrc_ IDs on video_read_call while stripping invalid ones (#22723)", () => {
  const body = {
    input: [
      { type: "message", role: "user", id: "vrc_bad", content: "hello" },
      { type: "message", role: "user", id: "msg_valid", content: "world" },
      { type: "video_read_call", id: "vrc_123", call_id: "call_1", execution: "client" },
      { type: "video_read_call", id: "fc_wrong", call_id: "call_2", execution: "client" },
      { type: "video_read_call", id: 123, call_id: "call_3", execution: "client" },
    ],
  };
  sanitizeCodexResponsesInput(body, true);
  assert.deepEqual(body.input, [
    { type: "message", role: "user", content: "hello" },
    { type: "message", role: "user", id: "msg_valid", content: "world" },
    { type: "video_read_call", id: "vrc_123", call_id: "call_1", execution: "client" },
    { type: "video_read_call", call_id: "call_2", execution: "client" },
    { type: "video_read_call", call_id: "call_3", execution: "client" },
  ]);
});

test("Codex retains only valid video_read_call IDs through reasoning policy and executor (#22723)", () => {
  for (const nativeCodexPassthrough of [true, false]) {
    const input = [
      {
        type: "video_read_call",
        id: "vrc_valid-123_",
        call_id: "call_1",
        execution: "client",
        video_id: "sample",
        status: "completed",
      },
      { type: "video_read_call", id: "fc_wrong", call_id: "call_2" },
      { type: "video_read_call", id: 123, call_id: "call_3" },
      { type: "video_read_call", id: "vrc_bad!", call_id: "call_4" },
      { type: "video_read_call", id: "vrc_", call_id: "call_5" },
      { type: "video_read_call", id: `vrc_${"x".repeat(61)}`, call_id: "call_6" },
      { type: "other_call", id: "vrc_valid", call_id: "call_7" },
    ];
    const body = { input, _nativeCodexPassthrough: nativeCodexPassthrough };
    applyReasoningInputPolicy(body, "responses", { provider: "codex" });
    const transformed = new CodexExecutor().transformRequest("gpt-6.3-astra", body, true, {
      requestEndpointPath: "/v1/responses",
    });
    const calls = (transformed.input as Record<string, unknown>[]).filter(
      (item) => typeof item.call_id === "string"
    );
    assert.deepEqual(
      calls.map((item) => item.id),
      ["vrc_valid-123_", undefined, undefined, undefined, undefined, undefined, undefined]
    );
    assert.deepEqual(
      calls.map((item) => item.call_id),
      input.map((item) => item.call_id)
    );
  }
});

test("video_read_call IDs remain stripped for other providers and generic sanitizer (#22723)", () => {
  const item = { type: "video_read_call", id: "vrc_valid", call_id: "call_1" };
  const body = { input: [item] };
  applyReasoningInputPolicy(body, "responses", { provider: "openai" });
  assert.deepEqual(body.input, [{ type: "video_read_call", call_id: "call_1" }]);
  assert.deepEqual(sanitizeResponsesInputItems([item]), [
    { type: "video_read_call", call_id: "call_1" },
  ]);
});
