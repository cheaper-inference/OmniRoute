import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { validateHistoryConfig } from "../../../open-sse/services/historyCompaction/config.ts";
import { planHistoryCompaction } from "../../../open-sse/services/historyCompaction/planner.ts";
import type { HistoryProtocol } from "../../../open-sse/services/historyCompaction/types.ts";

function runPlan(protocol: HistoryProtocol, history: unknown[], maxGroups = 3, targetGroups = 1) {
  const field =
    protocol === "responses_inline"
      ? "input"
      : protocol === "gemini_generate"
        ? "contents"
        : "messages";
  return planHistoryCompaction({
    protocol,
    body: { [field]: history },
    config: { mode: "shadow", maxGroups, targetGroups },
  });
}

const invalid422 = (n: number) => ({
  outcome: "invalid_input",
  originalGroups: n,
  status: 422,
  code: "history_compaction_invalid_input",
  wouldCompact: null,
  wouldUnsatisfiableShadow: null,
});
const veto413 = (n: number) => ({
  outcome: "unsatisfiable",
  originalGroups: n,
  status: 413,
  code: "history_budget_unsatisfiable",
  wouldCompact: null,
  wouldUnsatisfiableShadow: true,
});

function summary(p: ReturnType<typeof runPlan>) {
  return {
    outcome: p.outcome,
    originalGroups: p.originalGroups,
    status: p.wouldReject?.status ?? null,
    code: p.wouldReject?.code ?? null,
    wouldCompact: p.wouldCompact,
    wouldUnsatisfiableShadow: p.wouldUnsatisfiableShadow,
  };
}

describe("round 2 review gaps: Gemini explicit IDs and pairing semantics", () => {
  const call = (id: string) => ({
    role: "model",
    parts: [{ functionCall: { name: "f", id, args: {} } }],
  });
  const reply = (id: string) => ({
    role: "user",
    parts: [{ functionResponse: { name: "f", response: { result: "ok" }, id } }],
  });
  const gu = { role: "user", parts: [{ text: "q" }] };
  const ga = { role: "model", parts: [{ text: "a" }] };

  it("rejects crossed explicit Gemini IDs that would split call x from result x", () => {
    const crossed = [gu, call("x"), reply("y"), ga, call("y"), reply("x")];
    assert.deepEqual(summary(runPlan("gemini_generate", crossed)), invalid422(4));
  });

  it("accepts matched explicit IDs and disambiguates same-name parallel calls by explicit ID", () => {
    const aligned = [gu, call("x"), reply("x"), ga, call("y"), reply("y")];
    const pa = runPlan("gemini_generate", aligned);
    assert.equal(pa.outcome, "plan");
    assert.equal(pa.originalGroups, 4);
    assert.equal(pa.predictedOmittedGroups, 2);

    const sameNameReversed = [
      gu,
      {
        role: "model",
        parts: [...call("x").parts, ...call("y").parts],
      },
      {
        role: "user",
        parts: [...reply("y").parts, ...reply("x").parts],
      },
      ga,
      ga,
    ];
    const ps = runPlan("gemini_generate", sameNameReversed);
    assert.equal(ps.outcome, "plan");
    assert.equal(ps.originalGroups, 4);
    assert.equal(ps.predictedOmittedGroups, 2);
  });

  it("still rejects id-less result when multiple same-name calls are open, and bad function id/name types", () => {
    const ambiguous = [
      gu,
      {
        role: "model",
        parts: [
          { functionCall: { name: "f", args: {} } },
          { functionCall: { name: "f", args: {} } },
        ],
      },
      { role: "user", parts: [{ functionResponse: { name: "f", response: {} } }] },
    ];
    assert.deepEqual(summary(runPlan("gemini_generate", ambiguous, 10, 8)), {
      outcome: "shallow",
      originalGroups: 2,
      status: null,
      code: null,
      wouldCompact: null,
      wouldUnsatisfiableShadow: null,
    });
    const badId = runPlan("gemini_generate", [
      { role: "model", parts: [{ functionCall: { name: "f", id: 7, args: {} } }] },
    ]);
    assert.equal(badId.outcome, "invalid_input");
    const badPartKeys = runPlan(
      "gemini_generate",
      [
        { ...ga, parts: [{ text: "ok", extension: { type: "item_reference", id: "x" } }] },
        ga,
        gu,
        ga,
      ],
      3,
      1
    );
    assert.equal(badPartKeys.outcome, "unsatisfiable");
    assert.equal(badPartKeys.wouldUnsatisfiableShadow, true);
  });

  it("treats result-before-call inside one Gemini Content as local shallow invalid_input", () => {
    const single = [
      {
        parts: [
          { functionResponse: { name: "f", response: {} } },
          { functionCall: { name: "f", args: {} } },
        ],
      },
    ];
    assert.deepEqual(summary(runPlan("gemini_generate", single, 10, 8)), invalid422(1));
    const inDeep = [
      { role: "user", parts: [{ text: "q" }] },
      single[0],
      { role: "model", parts: [{ text: "a1" }] },
      { role: "model", parts: [{ text: "a2" }] },
    ];
    assert.deepEqual(summary(runPlan("gemini_generate", inDeep, 3, 1)), invalid422(4));
  });
});

describe("round 2 review gaps: block-level extensions vs known field value types", () => {
  it("flags unknown keys on content blocks/parts as unproven dependency 413 on deep path", () => {
    const refObj = { type: "item_reference", id: "x" };
    const rInput = [
      { type: "message", id: "x", role: "assistant", content: "old" },
      { type: "message", role: "assistant", content: "a" },
      { type: "message", role: "user", content: "u" },
      {
        type: "message",
        role: "assistant",
        content: [{ type: "output_text", text: "ok", extension: refObj }],
      },
    ];
    assert.deepEqual(summary(runPlan("responses_inline", rInput)), veto413(4));

    const hInput = [
      { role: "assistant", content: "a" },
      { role: "assistant", content: "a" },
      { role: "user", content: "u" },
      { role: "assistant", content: [{ type: "text", text: "ok", extension: refObj }] },
    ];
    assert.deepEqual(summary(runPlan("chat_completions", hInput)), veto413(4));

    const cInput = [
      { role: "assistant", content: "a" },
      { role: "assistant", content: "a" },
      { role: "user", content: "u" },
      { role: "assistant", content: [{ type: "text", text: "ok", extension: refObj }] },
    ];
    assert.deepEqual(summary(runPlan("claude_messages", cInput)), veto413(4));
  });

  it("allows standard protocol fields (annotations, cache_control, thoughtSignature) on known blocks", () => {
    const rInput = [
      {
        type: "message",
        id: "x",
        role: "assistant",
        content: [{ type: "output_text", text: "old", annotations: [] }],
      },
      { type: "message", role: "assistant", content: "a" },
      { type: "message", role: "assistant", content: "a" },
      { type: "message", role: "user", content: [{ type: "input_text", text: "ok" }] },
    ];
    const pr = runPlan("responses_inline", rInput);
    assert.equal(pr.outcome, "plan");
    assert.equal(pr.originalGroups, 4);
    assert.equal(pr.predictedOmittedGroups, 2);

    const cInput = [
      {
        role: "assistant",
        content: [
          { type: "thinking", thinking: "r", signature: "sig" },
          { type: "tool_use", id: "x", name: "f", input: {}, cache_control: { type: "ephemeral" } },
        ],
      },
      {
        role: "user",
        content: [
          {
            type: "tool_result",
            tool_use_id: "x",
            content: "ok",
            cache_control: { type: "ephemeral" },
          },
        ],
      },
      { role: "assistant", content: "a" },
      { role: "user", content: "u" },
    ];
    const pc = runPlan("claude_messages", cInput);
    assert.equal(pc.outcome, "shallow");
    assert.equal(pc.originalGroups, 3);

    const gInput = [
      {
        role: "model",
        parts: [{ functionCall: { name: "f", args: {} }, thoughtSignature: "sig" }],
      },
      { role: "user", parts: [{ functionResponse: { name: "f", response: {} } }] },
      { role: "model", parts: [{ text: "a", thoughtSignature: "sig2" }] },
    ];
    const pg = runPlan("gemini_generate", gInput);
    assert.equal(pg.outcome, "shallow");
    assert.equal(pg.originalGroups, 2);
  });

  it("separates bad value types in output/tool_result/reasoning/arguments (422) from unknown block types (413)", () => {
    const F = { type: "function_call", call_id: "x", name: "f", arguments: "{}" };
    for (const bad of [7, null, {}, false, [{ type: "input_text", text: 7 }]]) {
      const single = runPlan(
        "responses_inline",
        [F, { type: "function_call_output", call_id: "x", output: bad }],
        10,
        8
      );
      assert.equal(single.outcome, "invalid_input", `output ${JSON.stringify(bad)} should be 422`);
      const nativeWithBad = runPlan(
        "responses_inline",
        [
          { type: "compaction", encrypted_content: "e" },
          { type: "message", role: "assistant", content: "a" },
          { type: "message", role: "assistant", content: "b" },
          F,
          { type: "function_call_output", call_id: "x", output: bad },
        ],
        3,
        1
      );
      assert.equal(
        nativeWithBad.outcome,
        "invalid_input",
        `native+bad output ${JSON.stringify(bad)} should not get native_window`
      );
    }

    const goodArrayOutput = runPlan(
      "responses_inline",
      [
        F,
        {
          type: "function_call_output",
          call_id: "x",
          output: [{ type: "output_text", text: "ok" }],
        },
      ],
      10,
      8
    );
    assert.equal(goodArrayOutput.outcome, "shallow");

    const futureOutput = runPlan(
      "responses_inline",
      [
        { type: "message", role: "assistant", content: "target", id: "x" },
        { type: "message", role: "assistant", content: "a" },
        { type: "message", role: "user", content: "u" },
        F,
        { type: "function_call_output", call_id: "x", output: [{ type: "future_block" }] },
      ],
      3,
      1
    );
    assert.equal(futureOutput.outcome, "unsatisfiable");
    assert.equal(futureOutput.wouldUnsatisfiableShadow, true);

    const badToolResult = runPlan(
      "claude_messages",
      [
        { role: "assistant", content: [{ type: "tool_use", id: "x", name: "f" }] },
        { role: "user", content: [{ type: "tool_result", tool_use_id: "x", content: 7 }] },
        { role: "assistant", content: "a" },
        { role: "assistant", content: "a" },
        { role: "assistant", content: "b" },
      ],
      3,
      1
    );
    assert.equal(badToolResult.outcome, "invalid_input");
    assert.equal(badToolResult.originalGroups, 4);
    assert.equal(badToolResult.wouldReject?.status, 422);
    assert.equal(badToolResult.wouldCompact, null);

    const badReasoningEnc = runPlan(
      "responses_inline",
      [{ type: "reasoning", summary: [], encrypted_content: 7 }],
      10,
      8
    );
    assert.equal(badReasoningEnc.outcome, "invalid_input");

    const badArgs = runPlan(
      "responses_inline",
      [{ type: "function_call", call_id: "x", name: "f", arguments: 7 }],
      10,
      8
    );
    assert.equal(badArgs.outcome, "invalid_input");
  });
});

describe("round 2 review gaps: roles, local order, missing content, and Claude specialFirst container", () => {
  it("rejects non-string item.type / item.role / item.id on known items and missing content", () => {
    assert.equal(
      runPlan("responses_inline", [{ type: "message", role: "assistant", content: "x", id: 5 }])
        .outcome,
      "invalid_input"
    );
    const badType = runPlan("responses_inline", [{ type: 7, role: "assistant", content: "x" }]);
    assert.equal(badType.outcome, "invalid_input");

    assert.equal(
      runPlan("gemini_generate", [{ role: 7, parts: [{ text: "q" }] }]).outcome,
      "invalid_input"
    );
    assert.equal(runPlan("chat_completions", [{ role: "user" }]).outcome, "invalid_input");
    assert.equal(
      runPlan("responses_inline", [{ type: "message", role: "user" }]).outcome,
      "invalid_input"
    );
    assert.equal(
      runPlan("chat_completions", [
        { role: "assistant", tool_calls: [{ id: "x" }] },
        { role: "tool", tool_call_id: "x" },
      ]).outcome,
      "invalid_input"
    );
    // Assistant message with tool_calls and omitted/null content is legal OpenAI Chat shape.
    const withTools = runPlan(
      "chat_completions",
      [
        {
          role: "assistant",
          content: null,
          tool_calls: [{ id: "x", type: "function", function: { name: "f", arguments: "{}" } }],
        },
        { role: "tool", tool_call_id: "x", content: "ok" },
      ],
      10,
      8
    );
    assert.equal(withTools.outcome, "shallow");
    assert.equal(withTools.originalGroups, 1);
  });

  it("rejects tool_result in assistant-role Claude container and result-before-call inside one container locally", () => {
    const C = { role: "assistant", content: [{ type: "tool_use", id: "x", name: "f", input: {} }] };
    const tBlock = { type: "tool_result", tool_use_id: "x", content: "ok" };
    const wrongRole = runPlan(
      "claude_messages",
      [
        C,
        { role: "assistant", content: [tBlock] },
        { role: "assistant", content: "a" },
        { role: "assistant", content: "b" },
        { role: "assistant", content: "c" },
      ],
      3,
      1
    );
    assert.equal(wrongRole.outcome, "invalid_input");
    assert.equal(wrongRole.originalGroups, 4);
    assert.equal(wrongRole.wouldReject?.status, 422);
    assert.equal(wrongRole.wouldCompact, null);

    const reversedSingle = runPlan(
      "claude_messages",
      [{ role: "user", content: [tBlock, ...C.content] }],
      10,
      8
    );
    assert.equal(reversedSingle.outcome, "invalid_input");
    assert.equal(reversedSingle.originalGroups, 1);
  });

  it("pins specialFirst on Claude's first user-role container group even when that first group is a tool exchange", () => {
    const C = { role: "assistant", content: [{ type: "tool_use", id: "x", name: "f" }] };
    const T = { role: "user", content: [{ type: "tool_result", tool_use_id: "x", content: "ok" }] };
    const a = { role: "assistant", content: "a" };
    const u = { role: "user", content: "u" };

    // Groups: g1=[C,T] (first user container -> specialFirst), g2=[a], g3=[u] (latestUser), g4=[a].
    // N=4, M=3, T=1: S=2, E=1, N0=3, B=2 (skip g1), window [2,3]. In-window pins: only g3 latestUser.
    // Omitted: g2 only -> A=1, emitted=3.
    // C and T form ONE group, so 5 items -> 4 groups (g1=[C,T], g2=a, g3=u, g4=a): N=4.
    const p1 = runPlan("claude_messages", [C, T, a, u, a], 3, 1);
    assert.equal(p1.originalGroups, 4);
    assert.equal(p1.outcome, "plan");
    assert.equal(p1.windowStart, 2);
    assert.equal(p1.windowEnd, 3);
    assert.deepEqual(p1.pinEntries, [["latestUser", 3]]);
    assert.equal(p1.predictedOmittedGroups, 1);
    assert.equal(p1.emittedGroups, 3);

    // [C, T, a, u, u]: groups g1=[C,T](specialFirst), g2=a, g3=u (middle user, unpinned!), g4=u(latestUser).
    // B=2, window [2,3]. Unpinned in window: g2 and g3 -> omitted groups [2,3] (items [2,3]), A=2, emitted=2.
    const p2 = runPlan("claude_messages", [C, T, a, u, u], 3, 1);
    assert.equal(p2.originalGroups, 4);
    assert.equal(p2.outcome, "plan");
    assert.equal(p2.windowStart, 2);
    assert.equal(p2.windowEnd, 3);
    assert.deepEqual(p2.pinEntries, []);
    assert.equal(p2.predictedOmittedGroups, 2);
    assert.equal(p2.emittedGroups, 2);
    assert.equal(p2.pinReasonCounts?.specialFirst, 1);
  });

  it("computes default targetGroups by exact integer floor even at MAX_SAFE_INTEGER", () => {
    const maxSafe = Number.MAX_SAFE_INTEGER; // 9007199254740991 -> floor(4m/5) = 7205759403792792
    const r = validateHistoryConfig({ mode: "shadow", maxGroups: maxSafe });
    assert.equal(r.ok, true);
    if (r.ok) {
      assert.equal(r.config.targetGroups, 7205759403792792);
      assert.equal(r.config.maxGroups - r.config.targetGroups >= 2, true);
    }
    const regular = validateHistoryConfig({ mode: "shadow", maxGroups: 90 });
    assert.equal(regular.ok && regular.config.targetGroups, 72);
  });
});
