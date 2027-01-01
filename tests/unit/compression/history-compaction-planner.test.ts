import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { HistoryConfigError } from "../../../open-sse/services/historyCompaction/config.ts";
import { planHistoryCompaction } from "../../../open-sse/services/historyCompaction/planner.ts";
import type { HistoryProtocol } from "../../../open-sse/services/historyCompaction/types.ts";

const EMPTY_SHA = "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945";

function chatUsers(count: number): Array<Record<string, unknown>> {
  return Array.from({ length: count }, (_, i) => ({ role: "user", content: `user-${i + 1}` }));
}

function planChat(
  messages: unknown[],
  config: unknown = { mode: "shadow", maxGroups: 90, targetGroups: 72 }
) {
  return planHistoryCompaction({
    protocol: "chat_completions",
    body: { messages },
    config,
  });
}

function planResponses(
  input: unknown[],
  config: unknown = { mode: "shadow", maxGroups: 5, targetGroups: 3 }
) {
  return planHistoryCompaction({
    protocol: "responses_inline",
    body: { input },
    config,
  });
}

describe("history budget planner: baseline exits and bypasses", () => {
  it("mode off returns baseline outcome without touching body history at all", () => {
    const body = new Proxy({} as Record<string, unknown>, {
      get() {
        throw new Error("planner read body in off mode");
      },
    });
    const p = planHistoryCompaction({
      protocol: "chat_completions",
      body,
      config: { mode: "off", maxGroups: 10 },
    });
    assert.equal(p.outcome, "off");
    assert.equal(p.eligible, false);
    assert.equal(p.applied, false);
    assert.equal(p.wouldCompact, null);
    assert.equal(p.wouldUnsatisfiableShadow, null);
    assert.equal(p.originalGroups, null);
    assert.equal(p.budgetEpoch, null);
  });

  it("invalid config throws a typed 400 config error even when mode is off", () => {
    assert.throws(
      () =>
        planHistoryCompaction({
          protocol: "chat_completions",
          body: { messages: chatUsers(3) },
          config: { mode: "off", maxGroups: 1 },
        }),
      (err: unknown) => {
        assert.ok(err instanceof HistoryConfigError);
        assert.equal(err.status, 400);
        assert.equal(err.code, "history_compaction_invalid_config");
        return true;
      }
    );
  });

  it("protocol-disabled config skips planning", () => {
    const p = planChat(chatUsers(20), {
      mode: "shadow",
      maxGroups: 5,
      protocols: ["responses_inline"],
    });
    assert.equal(p.outcome, "protocol_disabled");
    assert.equal(p.eligible, false);
    assert.equal(p.wouldCompact, null);
  });

  it("previous_response_id and compaction_trigger take the native bypass before planning", () => {
    const prev = planHistoryCompaction({
      protocol: "responses_inline",
      body: { previous_response_id: "resp_123", input: chatUsers(50) },
      config: { mode: "shadow", maxGroups: 5 },
    });
    assert.equal(prev.outcome, "bypass");
    assert.equal(prev.bypassReason, "previous_response_id");
    assert.equal(prev.predictedOmittedGroups, null);

    const trig = planResponses([
      ...Array.from({ length: 8 }, () => ({ type: "message", role: "user", content: "x" })),
      { type: "compaction_trigger" },
    ]);
    assert.equal(trig.outcome, "bypass");
    assert.equal(trig.bypassReason, "compaction_trigger");
    assert.equal(trig.wouldCompact, null);
  });

  it("non-array history field and shallow shape errors are counterfactual invalid_input, never local throws", () => {
    const noArray = planHistoryCompaction({
      protocol: "chat_completions",
      body: { messages: "not-an-array" },
      config: { mode: "shadow", maxGroups: 5 },
    });
    assert.equal(noArray.outcome, "invalid_input");
    assert.deepEqual(noArray.wouldReject, {
      status: 422,
      code: "history_compaction_invalid_input",
    });
    assert.equal(noArray.wouldCompact, null);

    const malformed = planChat(
      [
        { role: "user", content: "ok" },
        { role: "tool", content: "no id" },
      ],
      {
        mode: "shadow",
        maxGroups: 5,
      }
    );
    assert.equal(malformed.outcome, "invalid_input");
    assert.equal(malformed.wouldReject?.code, "history_compaction_invalid_input");
    assert.equal(malformed.wouldUnsatisfiableShadow, null);
  });
});

describe("history budget planner: AC-02 window vectors and tri-state rules", () => {
  it("89 and 90 shallow exits never run the formula and keep null prediction fields", () => {
    for (const n of [89, 90]) {
      const p = planChat(chatUsers(n));
      assert.equal(p.outcome, "shallow");
      assert.equal(p.originalGroups, n);
      assert.equal(p.eligible, false);
      assert.equal(p.wouldCompact, null);
      assert.equal(p.wouldUnsatisfiableShadow, null);
      assert.equal(p.budgetEpoch, null);
      assert.equal(p.predictedOmittedGroups, null);
      assert.equal(p.windowStart, null);
      assert.equal(p.pinEntries, null);
    }
  });

  it("91 and 108 trim to 73 and 72 when the window has no pins", () => {
    const p91 = planChat(chatUsers(91));
    assert.equal(p91.outcome, "plan");
    assert.equal(p91.eligible, true);
    assert.equal(p91.budgetEpoch, 1);
    assert.equal(p91.windowStart, 1);
    assert.equal(p91.windowEnd, 18);
    assert.equal(p91.predictedOmittedGroups, 18);
    assert.equal(p91.emittedGroups, 73);
    assert.equal(p91.wouldCompact, true);
    assert.equal(p91.wouldUnsatisfiableShadow, false);
    assert.deepEqual(p91.pinEntries, []);
    assert.equal(p91.pinSignature, EMPTY_SHA);
    assert.equal(p91.cacheEpoch, `1:1:18:${EMPTY_SHA}`);

    const p108 = planChat(chatUsers(108));
    assert.equal(p108.budgetEpoch, 2);
    assert.equal(p108.windowEnd, 36);
    assert.equal(p108.predictedOmittedGroups, 36);
    assert.equal(p108.emittedGroups, 72);
  });

  it("N=91, B=90 trims the single unpinned window group to emitted=90", () => {
    const messages = [
      ...Array.from({ length: 89 }, (_, i) => ({ role: "system", content: `s${i}` })),
      { role: "user", content: "in-window user" },
      { role: "user", content: "latest user" },
    ];
    const p = planChat(messages);
    assert.equal(p.originalGroups, 91);
    assert.equal(p.windowStart, 90);
    assert.equal(p.windowEnd, 90);
    assert.equal(p.predictedOmittedGroups, 1);
    assert.equal(p.emittedGroups, 90);
    assert.equal(p.wouldCompact, true);
    assert.equal(p.wouldUnsatisfiableShadow, false);
    assert.deepEqual(p.pinEntries, []);
  });

  it("N=91, B=91 produces an empty window, cacheEpoch null-bounds sentinel, and A=0 hard-limit 413", () => {
    const messages = [
      ...Array.from({ length: 90 }, (_, i) => ({ role: "system", content: `s${i}` })),
      { role: "user", content: "only non-system group" },
    ];
    const p = planChat(messages);
    assert.equal(p.windowStart, null);
    assert.equal(p.windowEnd, null);
    assert.deepEqual(p.pinEntries, []);
    assert.equal(p.pinSignature, EMPTY_SHA);
    assert.equal(p.cacheEpoch, `1:null:null:${EMPTY_SHA}`);
    assert.equal(p.budgetEpoch, 1);
    assert.equal(p.predictedOmittedGroups, 0);
    assert.equal(p.emittedGroups, 91);
    assert.equal(p.outcome, "unsatisfiable");
    assert.deepEqual(p.wouldReject, { status: 413, code: "history_budget_unsatisfiable" });
    assert.equal(p.wouldCompact, false);
    assert.equal(p.wouldUnsatisfiableShadow, true);
    assert.equal(p.eligible, false);
  });

  it("window pinEntries only list in-window pins while pinReasonCounts cover full input", () => {
    const messages = [
      { role: "user", content: "the latest user request is group 1" },
      ...Array.from({ length: 90 }, (_, i) => ({ role: "assistant", content: `a${i}` })),
    ];
    const p = planChat(messages);
    assert.deepEqual(p.pinEntries, [["latestUser", 1]]);
    assert.equal(p.pinReasonCounts?.latestUser, 1);
    assert.equal(p.pinReasonCounts?.lastGroup, 1);
    assert.equal(p.pinnedGroups, 2);
    assert.equal(p.predictedOmittedGroups, 17);
    assert.equal(p.emittedGroups, 74);
  });

  it("latestUser pins in the window change pinSignature and omitted count", () => {
    const allAssistant = [
      { role: "assistant", content: "a0" },
      ...Array.from({ length: 90 }, (_, i) => ({ role: "assistant", content: `a${i + 1}` })),
    ];
    const withUser = [
      { role: "assistant", content: "a0" },
      { role: "user", content: "mid-window user" },
      ...Array.from({ length: 89 }, (_, i) => ({ role: "assistant", content: `a${i + 2}` })),
    ];
    const a = planChat(allAssistant);
    const b = planChat(withUser);
    assert.notEqual(a.pinSignature, b.pinSignature);
    assert.notEqual(a.cacheEpoch, b.cacheEpoch);
    assert.equal(a.predictedOmittedGroups, 18);
    assert.equal(b.predictedOmittedGroups, 17);
    assert.deepEqual(b.pinEntries, [["latestUser", 2]]);
  });

  it("counterfactual deep errors never reject in preview but record the exact tri-state predictions", () => {
    const overLimit = planResponses(
      Array.from({ length: 10001 }, () => ({ type: "message", role: "user", content: "x" })),
      { mode: "shadow", maxGroups: 5 }
    );
    assert.equal(overLimit.outcome, "structure_limit");
    assert.equal(overLimit.wouldReject?.status, 413);
    assert.equal(overLimit.wouldReject?.code, "history_compaction_structure_limit");
    assert.equal(overLimit.wouldCompact, null);
    assert.equal(overLimit.wouldUnsatisfiableShadow, null);

    const base = Array.from({ length: 8 }, () => ({ type: "message", role: "user", content: "x" }));
    const unproven = planResponses([...base, { type: "mystery_item" }]);
    assert.equal(unproven.outcome, "unsatisfiable");
    assert.equal(unproven.wouldCompact, null);
    assert.equal(unproven.wouldUnsatisfiableShadow, true);
    assert.equal(unproven.predictedOmittedGroups, null);
    assert.deepEqual(unproven.wouldReject, { status: 413, code: "history_budget_unsatisfiable" });

    const unsupported = planResponses([
      ...base,
      { type: "item_reference", id: "upstream-only" },
      { type: "mystery_item" },
    ]);
    assert.equal(unsupported.outcome, "unsupported");
    assert.equal(unsupported.wouldCompact, null);
    assert.equal(unsupported.wouldUnsatisfiableShadow, null);
    assert.deepEqual(unsupported.wouldReject, {
      status: 422,
      code: "history_compaction_unsupported",
    });
  });
});

describe("history budget planner: native window, references, pair integrity", () => {
  it("validated native compaction item window sends original with A=0, wouldCompact=false, unsatisfiable=false", () => {
    const input = [
      ...Array.from({ length: 4 }, () => ({ type: "message", role: "user", content: "q" })),
      { type: "compaction", encrypted_content: "opaque-blob" },
      ...Array.from({ length: 4 }, () => ({ type: "message", role: "assistant", content: "a" })),
    ];
    const p = planResponses(input);
    assert.equal(p.outcome, "native_window");
    assert.equal(p.eligible, false);
    assert.equal(p.predictedOmittedGroups, 0);
    assert.equal(p.wouldCompact, false);
    assert.equal(p.wouldUnsatisfiableShadow, false);
    assert.equal(p.budgetEpoch, 3);

    const withPrev = planHistoryCompaction({
      protocol: "responses_inline",
      body: { previous_response_id: "resp_prev", input },
      config: { mode: "shadow", maxGroups: 5, targetGroups: 3 },
    });
    assert.equal(withPrev.outcome, "bypass");
  });

  it("item_reference pins source and target groups separately and removing the reference changes output", () => {
    const input: Array<Record<string, unknown>> = [
      { type: "message", role: "user", content: "q" },
      { type: "item_reference", id: "t-msg" },
      { type: "message", id: "t-msg", role: "assistant", content: "answer" },
    ];
    for (let i = 3; i < 9; i += 1) {
      input.push({ type: "message", role: "assistant", content: `a${i}` });
    }
    const cfg = { mode: "shadow", maxGroups: 6, targetGroups: 3 };
    const withRef = planHistoryCompaction({
      protocol: "responses_inline",
      body: { input },
      config: cfg,
    });
    assert.deepEqual(withRef.pinEntries, [
      ["latestUser", 1],
      ["referenceSource", 2],
      ["reference", 3],
    ]);
    assert.equal(withRef.windowStart, 1);
    assert.equal(withRef.windowEnd, 6);
    assert.equal(withRef.predictedOmittedGroups, 3);
    assert.equal(withRef.emittedGroups, 6);
    assert.equal(withRef.outcome, "plan");

    const withoutRefInput = input.map((item, i) =>
      i === 1 ? { type: "message", role: "assistant", content: "plain" } : item
    );
    const withoutRef = planHistoryCompaction({
      protocol: "responses_inline",
      body: { input: withoutRefInput },
      config: cfg,
    });
    assert.notEqual(withRef.pinSignature, withoutRef.pinSignature);
    assert.deepEqual(withoutRef.pinEntries, [["latestUser", 1]]);
    assert.equal(withoutRef.predictedOmittedGroups, 5);
  });

  it("treats a result separated from its call by ordinary text as cross-group invalid_input on deep scan", () => {
    const messages: unknown[] = [
      { role: "user", content: "earlier question" },
      { role: "assistant", content: [{ type: "tool_use", id: "t1", name: "f" }] },
      { role: "assistant", content: "intermediate note" },
      { role: "assistant", content: "outside window note" },
      {
        role: "user",
        content: [
          { type: "tool_result", tool_use_id: "t1", content: "ok" },
          { type: "text", text: "and what next?" },
        ],
      },
      { role: "assistant", content: "tail" },
    ];
    const p = planHistoryCompaction({
      protocol: "claude_messages" as HistoryProtocol,
      body: { messages },
      config: { mode: "shadow", maxGroups: 4, targetGroups: 1 },
    });
    assert.equal(p.outcome, "invalid_input");
    assert.equal(p.originalGroups, 6);
    assert.deepEqual(p.wouldReject, { status: 422, code: "history_compaction_invalid_input" });
    assert.equal(p.wouldCompact, null);
    assert.equal(p.wouldUnsatisfiableShadow, null);
  });
  it("preview output never serializes prompt text or message content", () => {
    const marker = "UNIQUE_SECRET_PROMPT_MARKER_9911";
    const messages = Array.from({ length: 30 }, (_, i) => ({
      role: i === 0 ? "system" : "user",
      content: `${marker}-${i}`,
    }));
    const p = planChat(messages, { mode: "shadow", maxGroups: 5 });
    assert.equal(JSON.stringify(p).includes(marker), false);
  });
});

describe("history budget planner: control pins and provider conversation references", () => {
  it("pins standalone reasoning, configuration_update, and additional_tools with their own labels", () => {
    const input = [
      { type: "message", role: "user", content: "q0" },
      { type: "reasoning", summary: [] },
      { type: "configuration_update", reasoning: { effort: "high" } },
      { type: "additional_tools", tools: [] },
      ...Array.from({ length: 8 }, () => ({ type: "message", role: "assistant", content: "a" })),
    ];
    const p = planResponses(input, { mode: "shadow", maxGroups: 5, targetGroups: 3 });
    assert.equal(p.originalGroups, 12);
    assert.deepEqual(p.pinEntries, [
      ["latestUser", 1],
      ["configuration_update", 3],
      ["additional_tools", 4],
      ["reasoning", 2],
    ]);
  });

  it("top-level Responses conversation id is an upstream-held reference only checked on the deep path", () => {
    const shortInput = Array.from({ length: 4 }, () => ({
      type: "message",
      role: "user",
      content: "x",
    }));
    const shallow = planHistoryCompaction({
      protocol: "responses_inline",
      body: { input: shortInput, conversation: "conv_123" },
      config: { mode: "shadow", maxGroups: 10 },
    });
    assert.equal(shallow.outcome, "shallow");

    const longInput = Array.from({ length: 12 }, () => ({
      type: "message",
      role: "user",
      content: "x",
    }));
    const deep = planHistoryCompaction({
      protocol: "responses_inline",
      body: { input: longInput, conversation: { id: "conv_123" } },
      config: { mode: "shadow", maxGroups: 10, targetGroups: 8 },
    });
    assert.equal(deep.outcome, "unsupported");
    assert.deepEqual(deep.wouldReject, {
      status: 422,
      code: "history_compaction_unsupported",
    });
    assert.equal(deep.wouldUnsatisfiableShadow, null);
  });
});
