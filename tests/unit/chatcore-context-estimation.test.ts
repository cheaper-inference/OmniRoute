import test from "node:test";
import assert from "node:assert/strict";

import {
  estimateFinalInputTokenBreakdown,
  estimateFinalInputTokens,
  estimateCalibratedFinalInputTokens,
} from "../../open-sse/handlers/chatCore/contextEstimation.ts";
import { estimateTokens } from "../../open-sse/services/contextManager.ts";
import {
  recordEstimatorCalibrationFromUsage,
  resetEstimatorCalibrationForTests,
} from "../../open-sse/services/estimatorCalibration.ts";

test("estimateFinalInputTokens counts nested request contents and auxiliary fields", () => {
  const contents = [{ role: "user", parts: [{ text: "nested Gemini request" }] }];
  const tools = [{ name: "lookup", description: "find a record" }];
  const body = {
    request: { contents },
    tools,
    system: "system prompt",
    instructions: 42,
  };

  assert.equal(
    estimateFinalInputTokens(body),
    estimateTokens(contents) +
      estimateTokens(tools) +
      estimateTokens(body.system) +
      estimateTokens(body.instructions)
  );
});

test("estimateFinalInputTokens ignores a malformed nested request and uses input", () => {
  const input = [{ role: "user", content: "fallback input" }];
  const body = {
    request: "not an object",
    input,
  };

  assert.equal(estimateFinalInputTokens(body), estimateTokens(input));
});

test("estimateFinalInputTokenBreakdown identifies auxiliary input after compression", () => {
  const body = {
    messages: [{ role: "user", content: "compressed message" }],
    tools: [{ name: "lookup", description: "tool schema" }],
    system: "system prompt",
    instructions: "instructions",
  };
  const breakdown = estimateFinalInputTokenBreakdown(body);

  assert.deepEqual(breakdown, {
    messages: estimateTokens(body.messages),
    tools: estimateTokens(body.tools),
    system: estimateTokens(body.system),
    instructions: estimateTokens(body.instructions),
    total:
      estimateTokens(body.messages) +
      estimateTokens(body.tools) +
      estimateTokens(body.system) +
      estimateTokens(body.instructions),
  });
  assert.equal(estimateFinalInputTokens(body), breakdown.total);
});

test("estimateTokens accepts the unknown JSON values it already serializes", () => {
  assert.equal(estimateTokens(true), 1);
  assert.equal(estimateTokens(42), 1);
  assert.equal(estimateTokens(undefined), 0);
});

// ─── precomputed-breakdown snapshot reuse (chatCore single-scan) ────────────

function fullBody() {
  return {
    messages: [{ role: "user", content: "compress me please" }],
    tools: [{ name: "lookup", description: "tool schema" }],
    system: "system prompt",
    instructions: "instructions",
  };
}

test("precomputed breakdown: 4-arg form equals the 3-arg form on cold calibration", () => {
  resetEstimatorCalibrationForTests();
  const body = fullBody();
  const breakdown = estimateFinalInputTokenBreakdown(body);
  assert.equal(
    estimateCalibratedFinalInputTokens(body, "prov", "model", breakdown),
    estimateCalibratedFinalInputTokens(body, "prov", "model"),
    "snapshot reuse must not shift the calibrated estimate"
  );
  // The raw tools component the handler reads as its reserve is the same number
  // the old inline estimateTokens(body.tools) produced.
  assert.equal(breakdown.tools, estimateTokens(body.tools));
});

test("precomputed breakdown: equal once a calibration factor is learned", () => {
  resetEstimatorCalibrationForTests();
  try {
    const body = fullBody();
    const raw = estimateFinalInputTokens(body);
    // The calibration service only accepts observations with estimates ≥1000
    // tokens; the toy body is smaller, so seed the bucket with an explicit pair.
    for (let i = 0; i < 3; i++) {
      recordEstimatorCalibrationFromUsage({
        provider: "prov",
        model: "model",
        estimatedTokens: 200_000,
        usage: { prompt_tokens: 100_000 },
        toolsPresent: true,
      });
    }
    const breakdown = estimateFinalInputTokenBreakdown(body);
    const viaSnapshot = estimateCalibratedFinalInputTokens(body, "prov", "model", breakdown);
    const viaLegacy = estimateCalibratedFinalInputTokens(body, "prov", "model");
    assert.equal(viaSnapshot, viaLegacy);
    assert.ok(viaSnapshot < raw, `learned 0.5 factor must scale the estimate down (raw=${raw})`);
  } finally {
    resetEstimatorCalibrationForTests();
  }
});

test("precomputed breakdown: calibration disabled keeps the raw total", () => {
  const original = process.env.OMNIROUTE_ESTIMATOR_CALIBRATION;
  process.env.OMNIROUTE_ESTIMATOR_CALIBRATION = "off";
  try {
    const body = fullBody();
    const breakdown = estimateFinalInputTokenBreakdown(body);
    assert.equal(
      estimateCalibratedFinalInputTokens(body, "prov", "model", breakdown),
      estimateFinalInputTokens(body)
    );
  } finally {
    if (original === undefined) delete process.env.OMNIROUTE_ESTIMATOR_CALIBRATION;
    else process.env.OMNIROUTE_ESTIMATOR_CALIBRATION = original;
  }
});

test("precomputed breakdown: falsy bodies match the legacy form", () => {
  for (const body of [null, undefined]) {
    const breakdown = estimateFinalInputTokenBreakdown(
      body as Record<string, unknown> | null | undefined
    );
    // Empty/absent messages still carry the [] serialization cost (ceil(2/4)=1);
    // what matters is that both forms agree on the same number.
    assert.equal(
      estimateCalibratedFinalInputTokens(body, "prov", "model", breakdown),
      estimateCalibratedFinalInputTokens(body, "prov", "model")
    );
    assert.equal(breakdown.total, estimateFinalInputTokens(body));
  }
});

test("estimateFinalInputTokenBreakdown accurately counts function_call, custom_tool_call and reasoning in Responses input", () => {
  const longArgs = JSON.stringify({ code: "x".repeat(20_000) });
  const longReasoning = "thinking ".repeat(5_000);
  const body = {
    input: [
      { type: "message", role: "user", content: "hello" },
      { type: "function_call", name: "exec", arguments: longArgs, call_id: "call_1" },
      { type: "function_call_output", call_id: "call_1", output: "ok" },
      { type: "custom_tool_call", name: "edit", arguments: longArgs, call_id: "call_2" },
      { type: "custom_tool_call_output", call_id: "call_2", output: "ok" },
      { type: "reasoning", content: longReasoning },
    ],
  };

  const breakdown = estimateFinalInputTokenBreakdown(body);
  const directInputTokens = estimateTokens(body.input);
  assert.equal(breakdown.messages, directInputTokens);
  assert.ok(
    breakdown.total > 20_000,
    `expected >20k tokens from tool calls and reasoning, got ${breakdown.total}`
  );
});

test("enforceFinalOutputTokenBudget rejects Responses API payload when tool calls and reasoning exceed limit", async () => {
  const { enforceFinalOutputTokenBudget } =
    await import("../../open-sse/handlers/chatCore/finalOutputBudget.ts");
  const longArgs = JSON.stringify({ code: "x".repeat(20_000) });
  const longReasoning = "thinking ".repeat(5_000);
  const body = {
    input: [
      { type: "message", role: "user", content: "hello" },
      { type: "function_call", name: "exec", arguments: longArgs, call_id: "call_1" },
      { type: "function_call_output", call_id: "call_1", output: "ok" },
      { type: "custom_tool_call", name: "edit", arguments: longArgs, call_id: "call_2" },
      { type: "custom_tool_call_output", call_id: "call_2", output: "ok" },
      { type: "reasoning", content: longReasoning },
    ],
  };

  const breakdown = estimateFinalInputTokenBreakdown(body);
  const budget = enforceFinalOutputTokenBudget({
    body,
    finalEstimatedInputTokens: breakdown.total,
    finalContextLimit: 10_000,
    contextWindowChecksDisabled: false,
    modelOutputCap: null,
    effectiveInputCap: null,
    provider: "codex",
    effectiveModel: "gpt-6.1-sol",
    sourceFormat: "openai-responses",
    targetFormat: "openai-responses",
  });

  assert.equal(budget.ok, false);
  assert.match(budget.message, /Input exceeds context window for codex\/gpt-6\.1-sol/);
});

test("Responses API with unmapped function_call factors in unmapped tokens so compaction trims tool output to fit limit", async () => {
  const { adaptBodyForCompression } =
    await import("../../open-sse/services/compression/bodyAdapter.ts");
  const { compressContext } = await import("../../open-sse/services/contextManager.ts");
  const { enforceFinalOutputTokenBudget } =
    await import("../../open-sse/handlers/chatCore/finalOutputBudget.ts");

  const limit = 10_000;
  // 24k chars of args (~6,000 tokens) in function_call (not mapped to messages)
  const longArgs = JSON.stringify({ code: "a".repeat(24_000) });
  // 24k chars of output (~6,000 tokens) in function_call_output (mapped to tool message, compressible)
  const longOutput = "b".repeat(24_000);
  const body = {
    input: [
      { type: "message", role: "user", content: "run this" },
      { type: "function_call", name: "exec", arguments: longArgs, call_id: "call_1" },
      { type: "function_call_output", call_id: "call_1", output: longOutput },
    ],
  };

  const initialBreakdown = estimateFinalInputTokenBreakdown(body);
  assert.ok(
    initialBreakdown.total > limit,
    `initial input (${initialBreakdown.total}) must exceed limit (${limit})`
  );

  // Run compaction factoring in unmapped items:
  const { estimateUnmappedResponsesInputTokens } =
    await import("../../open-sse/handlers/chatCore/contextEstimation.ts");
  const adapter = adaptBodyForCompression(body);
  const unmappedTokens = estimateUnmappedResponsesInputTokens(body, adapter);
  assert.ok(unmappedTokens > 5_000, "unmapped function_call args must be ~6k tokens");

  const target = Math.max(1, limit - unmappedTokens - 1);
  const result = compressContext(adapter.body, {
    provider: "openai",
    model: "gpt-4o",
    maxTokens: target,
    reserveTokens: 0,
  });

  assert.equal(result.compressed, true, "compressible tool output must be compacted");
  const restoredBody = adapter.restore(result.body as Record<string, unknown>, {
    dropMissingMappedItems: true,
  });

  const finalBreakdown = estimateFinalInputTokenBreakdown(restoredBody);
  const budget = enforceFinalOutputTokenBudget({
    body: restoredBody,
    finalEstimatedInputTokens: finalBreakdown.total,
    finalContextLimit: limit,
    contextWindowChecksDisabled: false,
    modelOutputCap: null,
    effectiveInputCap: null,
    provider: "openai",
    effectiveModel: "gpt-4o",
    sourceFormat: "openai-responses",
    targetFormat: "openai-responses",
  });

  assert.equal(budget.ok, true, "restored body must fit within context limit after compaction");
});

test("#20431: a Chat target leaves out the input items the Responses translation drops", () => {
  const big = "A".repeat(40_000);
  const ask = { type: "message", role: "user", content: "make it blue" };
  const tools = [{ type: "function", name: "lookup", parameters: { type: "object" } }];
  const body = {
    input: [
      ask,
      { type: "image_generation_call", id: "ig_1", status: "completed", result: big },
      { type: "web_search_call", id: "ws_1", action: { type: "search", query: big } },
      { type: "tool_search_call", id: "tsc_1", call_id: "ts_1", arguments: { query: big } },
      {
        type: "tool_search_result",
        id: "tsr_1",
        call_id: "ts_1",
        tools: [{ type: "function", name: "found", description: big }],
      },
      { type: "configuration_update", reasoning: { effort: "high" }, note: big },
      {
        type: "agent_message",
        author: "worker",
        content: [{ type: "encrypted_content", encrypted_content: big }],
      },
      { type: "additional_tools", tools },
    ],
  };

  // The additional_tools item adds its tools to the Chat tool list; the rest sends nothing.
  assert.equal(
    estimateFinalInputTokenBreakdown(body, "openai").messages,
    estimateTokens([ask, tools])
  );
  // A Responses target receives every item as is.
  assert.equal(
    estimateFinalInputTokenBreakdown(body, "openai-responses").messages,
    estimateTokens(body.input)
  );
});

test("#20431: a readable agent_message still counts for a Chat target", () => {
  // Normalization turns it into a user message, so it reaches the target.
  const handOff = {
    type: "agent_message",
    author: "planner",
    recipient: "worker",
    content: "x".repeat(4_000),
  };
  assert.equal(
    estimateFinalInputTokenBreakdown({ input: [handOff] }, "openai").messages,
    estimateTokens([handOff])
  );
});

test("#20431: every item type the count leaves out is one the Chat translation drops", async () => {
  const { RESPONSES_ITEM_TYPES_DROPPED_FOR_CHAT } =
    await import("../../open-sse/translator/request/openai-responses/chatDroppedItems.ts");
  const { translateRequest } = await import("../../open-sse/translator/index.ts");
  const ask = { type: "message", role: "user", content: [{ type: "input_text", text: "go on" }] };
  assert.ok(RESPONSES_ITEM_TYPES_DROPPED_FOR_CHAT.size > 0);
  for (const type of RESPONSES_ITEM_TYPES_DROPPED_FOR_CHAT) {
    const result = translateRequest(
      "openai-responses",
      "openai",
      "test-model",
      { input: [ask, { type, id: "x_1", payload: "UNIQUE_DROPPED_PAYLOAD" }], stream: false },
      false
    ) as { messages?: unknown[] };
    assert.equal(result.messages?.length, 1, `${type} must send no Chat message`);
    assert.equal(JSON.stringify(result.messages).includes("UNIQUE_DROPPED_PAYLOAD"), false, type);
  }
});

test("native Responses budgets replayed reasoning by its estimated decoded size", async () => {
  const { enforceFinalOutputTokenBudget } =
    await import("../../open-sse/handlers/chatCore/finalOutputBudget.ts");
  const { estimateFinalInputTokenBreakdownAsync, estimateUnmappedResponsesInputTokens } =
    await import("../../open-sse/handlers/chatCore/contextEstimation.ts");
  const { adaptBodyForCompression } =
    await import("../../open-sse/services/compression/bodyAdapter.ts");
  const reasoning = Object.freeze({
    type: "reasoning",
    encrypted_content: "A".repeat(9000),
    summary: [{ type: "summary_text", text: "keep this summary" }],
  });
  const message = { type: "message", role: "user", content: "x".repeat(1_400_000) };
  const body = { input: [...Array.from({ length: 370 }, () => reasoning), message] };
  const format = "openai-responses";
  const breakdown = estimateFinalInputTokenBreakdown(body, format);
  const warnings: string[] = [];
  const budget = (total: number, request = body) =>
    enforceFinalOutputTokenBudget({
      body: request,
      log: { warn: (_scope: string, text: string) => warnings.push(text), info: () => {} },
      finalEstimatedInputTokens: total,
      finalContextLimit: 1_050_000,
      contextWindowChecksDisabled: false,
      modelOutputCap: null,
      effectiveInputCap: 1_050_000,
      provider: "codex",
      effectiveModel: "gpt-6",
      sourceFormat: format,
      targetFormat: format,
    });
  assert.equal(budget(estimateTokens(body.input)).ok, false);
  assert.equal(budget(breakdown.total).ok, true);
  const oversized = { input: [...body.input, message] };
  const over = estimateFinalInputTokenBreakdown(oversized, format);
  assert.equal(budget(over.total, oversized).ok, false);
  assert.ok(warnings.at(-1)?.includes(`rawTotal=${over.total} guardTotal=${over.total}`));
  assert.deepEqual(await estimateFinalInputTokenBreakdownAsync(body, format), breakdown);
  const adapter = adaptBodyForCompression(body);
  assert.equal(
    estimateUnmappedResponsesInputTokens(body, adapter, format),
    breakdown.messages - estimateTokens(adapter.body.messages)
  );
  assert.ok(body.input.slice(0, -1).every((item) => item === reasoning));
});

test("only top-level native reasoning ciphertext gets a size adjustment", () => {
  const blob = "A".repeat(4_000);
  const reasoning = { type: "reasoning", encrypted_content: blob, content: "visible".repeat(800) };
  const other = [
    { type: "function_call", arguments: JSON.stringify(reasoning) },
    { type: "compaction", encrypted_content: blob },
    { type: "reasoning", encrypted_content: { data: blob } },
  ];
  const short = { type: "reasoning", encrypted_content: "abc" };
  const body = { input: [reasoning, short, ...other] };
  const native = estimateFinalInputTokenBreakdown(body, "openai-responses");
  assert.equal(
    native.messages,
    estimateTokens([
      { ...reasoning, encrypted_content: "A".repeat(2_350) },
      { ...short, encrypted_content: "" },
      ...other,
    ])
  );
  assert.equal(estimateFinalInputTokens(body), estimateTokens(body.input));
  assert.equal(reasoning.encrypted_content, blob);
});
