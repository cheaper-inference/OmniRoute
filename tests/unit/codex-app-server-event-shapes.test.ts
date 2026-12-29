import assert from "node:assert/strict";
import test from "node:test";

import {
  dynamicToolWireName,
  mapUsage,
  translateNotification,
  translateToolCall,
} from "../../open-sse/executors/codex/appServerEvents.ts";

test("mapUsage: invalid counters are ignored while zero cache reads remain explicit", () => {
  assert.deepEqual(
    mapUsage({
      input_tokens: "10",
      output_tokens: Infinity,
      cached_input_tokens: 0,
      reasoning_output_tokens: NaN,
    }),
    { inputTokens: 0, outputTokens: 0, cachedInputTokens: 0, cacheReadInputTokens: 0 }
  );
});

test("translateNotification: alternate usage fields and top-level usage complete the turn", () => {
  const usage = { input_tokens: 7, output_tokens: 3 };
  for (const params of [
    { turn: { tokenUsage: usage } },
    { turn: { usage: null, token_usage: usage } },
    { usage },
  ]) {
    const events: unknown[] = [];
    assert.equal(
      translateNotification("turn/completed", params, (event) => events.push(event)),
      true
    );
    assert.deepEqual(events, [
      { type: "done", usage: { inputTokens: 7, outputTokens: 3 }, endTurn: true },
    ]);
  }
});

test("translateNotification: empty deltas, unknown methods and retry notices leave the turn open", () => {
  const events: unknown[] = [];
  for (const [method, params] of [
    ["item/agentMessage/delta", null],
    ["item/reasoning/textDelta", { delta: "" }],
    ["item/other", { delta: "ignored" }],
    ["error", { willRetry: true }],
  ] as const) {
    assert.equal(
      translateNotification(method, params, (event) => events.push(event)),
      false
    );
  }
  assert.deepEqual(events, []);
});

test("translateToolCall: missing IDs get a generated ID and unusable arguments become an empty object", (t) => {
  t.mock.method(Math, "random", () => 0.5);
  const cyclic: Record<string, unknown> = {};
  cyclic.self = cyclic;
  for (const args of [null, "", cyclic]) {
    const events: unknown[] = [];
    translateToolCall({ tool: "lookup", arguments: args }, (event) => events.push(event));
    assert.deepEqual(events, [
      { type: "tool_call_start", id: "call_i", name: "lookup" },
      { type: "tool_call_delta", arguments: "{}" },
      { type: "tool_call_end" },
    ]);
  }
});

test("translateToolCall: serialized arguments pass through without double encoding", () => {
  const events: unknown[] = [];
  const args = '{"page": 2}';
  translateToolCall({ callId: "page", tool: "lookup", arguments: args }, (event) =>
    events.push(event)
  );
  assert.deepEqual(events[1], { type: "tool_call_delta", arguments: args });
});

test("dynamicToolWireName: invalid names are not coerced into tool identifiers", () => {
  assert.equal(dynamicToolWireName(null, { name: "lookup" }), "");
});

test("mapUsage: preserves an explicit total even without a breakdown", () => {
  assert.deepEqual(mapUsage({ total_tokens: 9 }), {
    inputTokens: 0,
    outputTokens: 0,
    totalTokens: 9,
  });
});

test("translateNotification: terminal failures use the transport reason or the best available message", () => {
  for (const [method, params, message] of [
    ["__transport_closed__", { reason: "Connection closed" }, "Connection closed"],
    ["error", { error: { message: "" }, message: "Turn failed" }, "Turn failed"],
    ["error", {}, "Codex app-server reported an error"],
  ] as const) {
    const events: unknown[] = [];
    assert.equal(
      translateNotification(method, params, (event) => events.push(event)),
      true
    );
    assert.deepEqual(events, [
      {
        type: "error",
        status: 502,
        message,
        errorType: "provider_error",
        code: "codex_app_server_turn_failed",
      },
    ]);
  }
});
