// #24339 — long native Codex conversations were rejected locally with a false
// 400 because Responses `encrypted_content` blobs were priced at chars/4 and the
// estimator calibration shared one bucket between tool-bearing Codex turns
// (tools sent as an `additional_tools` input item) and tool-less traffic.
import test from "node:test";
import assert from "node:assert/strict";

import {
  estimateCalibratedFinalInputTokens,
  estimateFinalInputTokenBreakdown,
  estimateFinalInputTokens,
  estimateUnmappedResponsesInputTokens,
  recordFinalInputCalibration,
} from "../../open-sse/handlers/chatCore/contextEstimation.ts";
import { enforceFinalOutputTokenBudget } from "../../open-sse/handlers/chatCore/finalOutputBudget.ts";
import { adaptBodyForCompression } from "../../open-sse/services/compression/bodyAdapter.ts";
import { estimateTokens } from "../../open-sse/services/contextManager.ts";
import {
  getEstimatorCalibrationFactor,
  resetEstimatorCalibrationForTests,
} from "../../open-sse/services/estimatorCalibration.ts";

const RESPONSES = "openai-responses";
const CHAT = "openai";

function codexReasoningChars(length: number): number {
  return Math.max(0, Math.floor((length * 3) / 4) - 650);
}

function codexCompactionChars(length: number): number {
  return Math.ceil(length / 3);
}

function codexContentItemChars(length: number): number {
  return Math.floor((length * 9) / 16);
}

test("native Responses encrypted reasoning is priced with the Codex history estimator", () => {
  const encrypted = "A".repeat(40_000);
  const reasoning = {
    type: "reasoning",
    id: "rs_1",
    summary: [{ type: "summary_text", text: "planning" }],
    encrypted_content: encrypted,
  };
  const body = {
    input: [
      { type: "message", role: "user", content: "continue" },
      reasoning,
      { type: "message", role: "assistant", content: "done" },
    ],
  };

  const breakdown = estimateFinalInputTokenBreakdown(body, RESPONSES);
  const expectedInput = body.input.map((item) =>
    item === reasoning
      ? { ...item, encrypted_content: encrypted.slice(0, codexReasoningChars(encrypted.length)) }
      : item
  );

  assert.equal(breakdown.messages, estimateTokens(expectedInput));
  assert.ok(
    breakdown.messages < estimateTokens(body.input),
    `expected the encrypted blob to price below chars/4: ${breakdown.messages} vs ${estimateTokens(body.input)}`
  );
  // Measurement only: the request body keeps its ciphertext.
  assert.equal(reasoning.encrypted_content, encrypted);
  // Unknown targets and Chat targets keep their existing measurement rules.
  assert.equal(estimateFinalInputTokens(body), estimateTokens(body.input));
  assert.ok(
    estimateFinalInputTokenBreakdown(body, CHAT).messages < breakdown.messages,
    "the Chat translation drops the encrypted reasoning item"
  );
});

test("native Responses encrypted compaction and content-block items use the Codex estimator", () => {
  const reasoningBlob = "R".repeat(4_000);
  const compactionBlob = "C".repeat(12_000);
  const contextCompactionBlob = "K".repeat(12_000);
  const agentBlob = "G".repeat(16_000);
  const toolOutputBlob = "T".repeat(16_000);
  const input = [
    { type: "reasoning", id: "rs_1", encrypted_content: reasoningBlob },
    { type: "compaction", id: "cm_1", encrypted_content: compactionBlob },
    { type: "context_compaction", id: "cc_1", encrypted_content: contextCompactionBlob },
    {
      type: "agent_message",
      author: "worker",
      recipient: "lead",
      content: [{ type: "encrypted_content", encrypted_content: agentBlob }],
    },
    {
      type: "function_call_output",
      call_id: "call_1",
      output: [{ type: "encrypted_content", encrypted_content: toolOutputBlob }],
    },
    {
      type: "custom_tool_call_output",
      call_id: "call_2",
      output: { type: "encrypted_content", encrypted_content: agentBlob },
    },
  ];
  const expectedInput = [
    {
      type: "reasoning",
      id: "rs_1",
      encrypted_content: reasoningBlob.slice(0, codexReasoningChars(reasoningBlob.length)),
    },
    {
      type: "compaction",
      id: "cm_1",
      encrypted_content: compactionBlob.slice(0, codexCompactionChars(compactionBlob.length)),
    },
    {
      type: "context_compaction",
      id: "cc_1",
      encrypted_content: contextCompactionBlob.slice(
        0,
        codexCompactionChars(contextCompactionBlob.length)
      ),
    },
    {
      type: "agent_message",
      author: "worker",
      recipient: "lead",
      content: [
        {
          type: "encrypted_content",
          encrypted_content: agentBlob.slice(0, codexContentItemChars(agentBlob.length)),
        },
      ],
    },
    {
      type: "function_call_output",
      call_id: "call_1",
      output: [
        {
          type: "encrypted_content",
          encrypted_content: toolOutputBlob.slice(0, codexContentItemChars(toolOutputBlob.length)),
        },
      ],
    },
    // A single content block is not an array; leave malformed shapes untouched.
    {
      type: "custom_tool_call_output",
      call_id: "call_2",
      output: { type: "encrypted_content", encrypted_content: agentBlob },
    },
  ];

  const breakdown = estimateFinalInputTokenBreakdown({ input }, RESPONSES);
  assert.equal(breakdown.messages, estimateTokens(expectedInput));
  assert.equal(input[0].encrypted_content, reasoningBlob);
  assert.equal(input[1].encrypted_content, compactionBlob);
});

test("long native Responses history fits the inferred window while real overflow still rejects", () => {
  const CAP = 1_050_000;
  const reasoning = Object.freeze({
    type: "reasoning",
    encrypted_content: "A".repeat(9_000),
    summary: [{ type: "summary_text", text: "keep this summary" }],
  });
  const message = { type: "message", role: "user", content: "x".repeat(1_400_000) };
  const body = { input: [...Array.from({ length: 370 }, () => reasoning), message] };

  const raw = estimateFinalInputTokens(body);
  const adjusted = estimateFinalInputTokenBreakdown(body, RESPONSES);
  assert.ok(raw > CAP, `raw chars/4 estimate (${raw}) must exceed the window to reproduce the bug`);
  assert.ok(
    adjusted.total < CAP,
    `Codex history estimator (${adjusted.total}) must fit the inferred window`
  );

  const warnings: string[] = [];
  const check = (candidate: unknown, total: number) =>
    enforceFinalOutputTokenBudget({
      body: candidate as Record<string, unknown>,
      finalEstimatedInputTokens: total,
      finalContextLimit: CAP,
      contextWindowChecksDisabled: false,
      modelOutputCap: null,
      effectiveInputCap: null,
      provider: "codex",
      effectiveModel: "gpt-6.3-astra",
      sourceFormat: RESPONSES,
      targetFormat: RESPONSES,
      log: { warn: (_scope: string, text: string) => warnings.push(text), info: () => {} },
    });

  assert.equal(check(body, raw).ok, false, "the raw estimate rejects this history");
  assert.equal(check(body, adjusted.total).ok, true, "the corrected estimate fits");

  // Genuine overflow is still rejected, with a diagnostic breakdown on the same basis.
  const oversized = { input: [...body.input, message] };
  const over = estimateFinalInputTokenBreakdown(oversized, RESPONSES);
  assert.ok(over.total > CAP, `expected genuine overflow, got ${over.total}`);
  const rejected = check(oversized, over.total);
  assert.equal(rejected.ok, false);
  assert.match(
    rejected.ok === false ? rejected.message : "",
    /Input exceeds context window for codex\/gpt-6\.3-astra/
  );
  assert.ok(
    warnings.at(-1)?.includes(`rawTotal=${over.total} guardTotal=${over.total}`),
    `rejection diagnostics must use the target-aware breakdown; got: ${warnings.at(-1)}`
  );

  // The unmapped-item reserve reads the same corrected input basis.
  const adapter = adaptBodyForCompression(body);
  assert.equal(
    estimateUnmappedResponsesInputTokens(body, adapter, RESPONSES),
    adjusted.messages - estimateTokens(adapter.body.messages)
  );
});

test("async final estimate uses the same Codex encrypted-content pricing", async () => {
  const { estimateFinalInputTokenBreakdownAsync } =
    await import("../../open-sse/handlers/chatCore/contextEstimation.ts");
  const body = {
    input: [
      { type: "message", role: "user", content: "x".repeat(200_000) },
      { type: "reasoning", id: "rs_1", encrypted_content: "A".repeat(200_000) },
    ],
  };
  assert.deepEqual(
    await estimateFinalInputTokenBreakdownAsync(body, RESPONSES),
    estimateFinalInputTokenBreakdown(body, RESPONSES)
  );
});

test("additional_tools input items isolate the tools-present calibration bucket", () => {
  resetEstimatorCalibrationForTests();
  try {
    const provider = "codex-cal-24339";
    const model = "gpt-6.3-astra-cal";
    const mainBody = {
      input: [
        {
          type: "additional_tools",
          tools: [{ type: "function", name: "exec", parameters: { type: "object" } }],
        },
        { type: "message", role: "user", content: "run the long task" },
      ],
    };
    const mainBreakdown = estimateFinalInputTokenBreakdown(mainBody, RESPONSES);

    // Three main-turn observations report a much smaller actual prompt than raw chars/4.
    for (let i = 0; i < 3; i++) {
      recordFinalInputCalibration(mainBody, provider, model, 100_000, {
        prompt_tokens: 60_000,
      });
    }
    assert.ok(
      Math.abs(getEstimatorCalibrationFactor(provider, model, true) - 0.6) < 0.01,
      "additional_tools must train the tools-present bucket"
    );
    assert.equal(
      getEstimatorCalibrationFactor(provider, model, false),
      1,
      "main Codex turns must not train the tools-absent bucket"
    );

    // Tool-less sub-agent traffic has its own factor and cannot pull the main bucket up.
    const guardianBody = {
      input: [{ type: "message", role: "user", content: "guardian check" }],
    };
    for (let i = 0; i < 3; i++) {
      recordFinalInputCalibration(guardianBody, provider, model, 100_000, {
        prompt_tokens: 130_000,
      });
    }
    assert.ok(Math.abs(getEstimatorCalibrationFactor(provider, model, true) - 0.6) < 0.01);
    assert.ok(Math.abs(getEstimatorCalibrationFactor(provider, model, false) - 1.3) < 0.01);

    assert.equal(
      estimateCalibratedFinalInputTokens(mainBody, provider, model, mainBreakdown),
      Math.max(1, Math.round(mainBreakdown.total * 0.6))
    );
    const guardianBreakdown = estimateFinalInputTokenBreakdown(guardianBody, RESPONSES);
    assert.equal(
      estimateCalibratedFinalInputTokens(guardianBody, provider, model, guardianBreakdown),
      Math.max(1, Math.round(guardianBreakdown.total * 1.3))
    );
  } finally {
    resetEstimatorCalibrationForTests();
  }
});
