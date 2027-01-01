import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { buildShallowGroups } from "../../../open-sse/services/historyCompaction/shallow.ts";
import { deepScanGroups } from "../../../open-sse/services/historyCompaction/deepScan.ts";
import { computeReferenceClosurePins } from "../../../open-sse/services/historyCompaction/referenceClosure.ts";
import { selectOmissions } from "../../../open-sse/services/historyCompaction/window.ts";

function ids(groups: Array<{ itemIndices: number[] }>): number[][] {
  return groups.map((group) => group.itemIndices);
}

describe("shallow group automaton (no cross-item ID logic)", () => {
  it("Chat: tool call container and following results form one group for equal or unequal IDs", () => {
    for (const mismatched of [false, true]) {
      const items = [
        { role: "user", content: "one" },
        { role: "user", content: "two" },
        { role: "assistant", tool_calls: [{ id: "a" }, { id: "b" }] },
        { role: "tool", tool_call_id: mismatched ? "x" : "a", content: "r1" },
        { role: "tool", tool_call_id: mismatched ? "y" : "b", content: "r2" },
      ];
      const { groups, shallowErrors } = buildShallowGroups(items, "chat_completions");
      assert.equal(shallowErrors.length, 0);
      assert.equal(groups.length, 3);
      assert.deepEqual(ids(groups), [[0], [1], [2, 3, 4]]);
    }
  });

  it("Chat: an orphan result with no open group keeps its own group; text closes a tool group", () => {
    const items = [
      { role: "tool", tool_call_id: "orphan", content: "r" },
      { role: "assistant", tool_calls: [{ id: "c1" }] },
      { role: "user", content: "next" },
      { role: "tool", tool_call_id: "c1", content: "late result" },
    ];
    const { groups } = buildShallowGroups(items, "chat_completions");
    assert.equal(groups.length, 4);
    assert.deepEqual(ids(groups), [[0], [1], [2], [3]]);
  });

  it("Responses: consecutive calls, reasoning between call and result, and outputs share one open group", () => {
    const items = [
      { type: "message", role: "user", content: "go" },
      { type: "function_call", call_id: "c1", name: "f" },
      { type: "function_call", call_id: "c2", name: "g" },
      { type: "reasoning", summary: [] },
      { type: "function_call_output", call_id: "c1", output: "o1" },
      { type: "function_call_output", call_id: "other", output: "o2" },
      { type: "message", role: "assistant", content: "done" },
    ];
    const { groups } = buildShallowGroups(items, "responses_inline");
    assert.equal(groups.length, 3);
    assert.deepEqual(ids(groups), [[0], [1, 2, 3, 4, 5], [6]]);
  });

  it("Responses: a leading standalone reasoning item forms its own reasoning group", () => {
    const items = [
      { type: "reasoning", summary: [] },
      { type: "message", role: "user", content: "hi" },
    ];
    const { groups } = buildShallowGroups(items, "responses_inline");
    assert.equal(groups.length, 2);
    assert.equal(groups[0].isStandaloneReasoning, true);
    assert.equal(groups[1].isStandaloneReasoning, false);
  });

  it("Responses: reasoning after a user message is NOT compatible with a user group and opens its own group", () => {
    const items = [
      { type: "message", role: "user", content: "question" },
      { type: "reasoning", summary: [] },
      { type: "message", role: "user", content: "follow-up" },
    ];
    const { groups } = buildShallowGroups(items, "responses_inline");
    assert.equal(groups.length, 3);
    assert.equal(groups[1].isStandaloneReasoning, true);
    assert.deepEqual(ids(groups), [[0], [1], [2]]);

    const assistantThenReasoning = [
      { type: "message", role: "assistant", content: "draft" },
      { type: "reasoning", summary: [] },
      { type: "message", role: "user", content: "next" },
    ];
    const compatible = buildShallowGroups(assistantThenReasoning, "responses_inline").groups;
    assert.equal(compatible.length, 2);
    assert.deepEqual(ids(compatible), [[0, 1], [2]]);
  });

  it("Claude: tool_result and text inside one user message stay one atomic group", () => {
    const items = [
      { role: "user", content: [{ type: "text", text: "start" }] },
      { role: "assistant", content: [{ type: "tool_use", id: "t1", name: "f" }] },
      {
        role: "user",
        content: [
          { type: "tool_result", tool_use_id: "t1", content: "ok" },
          { type: "text", text: "follow-up question" },
        ],
      },
    ];
    const { groups } = buildShallowGroups(items, "claude_messages");
    assert.equal(groups.length, 2);
    assert.deepEqual(ids(groups), [[0], [1, 2]]);
    assert.equal(groups[1].isRealUser, true);

    const pureToolResult = [
      { role: "user", content: [{ type: "text", text: "start" }] },
      { role: "assistant", content: [{ type: "tool_use", id: "t1", name: "f" }] },
      { role: "user", content: [{ type: "tool_result", tool_use_id: "t1", content: "ok" }] },
    ];
    const pureGroups = buildShallowGroups(pureToolResult, "claude_messages").groups;
    assert.equal(pureGroups.length, 2);
    assert.deepEqual(ids(pureGroups), [[0], [1, 2]]);
    assert.equal(pureGroups[1].isRealUser, false);
    assert.equal(pureGroups[0].isRealUser, true);
  });

  it("Claude thinking and redacted_thinking blocks stay inside their assistant group", () => {
    const items = [
      { role: "user", content: "q" },
      {
        role: "assistant",
        content: [
          { type: "thinking", thinking: "t" },
          { type: "redacted_thinking", data: "x" },
          { type: "text", text: "a" },
        ],
      },
    ];
    const { groups, shallowErrors } = buildShallowGroups(items, "claude_messages");
    assert.equal(shallowErrors.length, 0);
    assert.equal(groups.length, 2);
    assert.equal(groups[1].hasUnknownKind, false);
  });

  it("Gemini: functionResponse and text inside one Content stay one group", () => {
    const items = [
      { role: "model", parts: [{ functionCall: { name: "f", args: {} } }] },
      {
        role: "user",
        parts: [{ functionResponse: { name: "f", response: {} } }, { text: "thanks" }],
      },
    ];
    const { groups, shallowErrors } = buildShallowGroups(items, "gemini_generate");
    assert.equal(shallowErrors.length, 0);
    assert.equal(groups.length, 1);
    assert.deepEqual(ids(groups), [[0, 1]]);
    assert.equal(groups[0].isRealUser, true);
  });

  it("local shallow shape errors are reported regardless of item count", () => {
    const chat = buildShallowGroups(
      [{ role: "user", content: "ok" }, null, { role: "tool", content: "missing id" }],
      "chat_completions"
    );
    assert.equal(chat.shallowErrors.length, 2);

    const responses = buildShallowGroups(
      [{ type: "function_call", name: "f" }],
      "responses_inline"
    );
    assert.equal(responses.shallowErrors.length, 1);

    const claude = buildShallowGroups(
      [{ role: "assistant", content: [{ type: "tool_use", name: "f" }] }],
      "claude_messages"
    );
    assert.equal(claude.shallowErrors.length, 1);

    const gemini = buildShallowGroups([{ role: "user" }], "gemini_generate");
    assert.equal(gemini.shallowErrors.length, 1);

    const unknownType = buildShallowGroups(
      [{ type: "mystery_extension", foo: 1 }],
      "responses_inline"
    );
    assert.equal(unknownType.shallowErrors.length, 0);
    assert.equal(unknownType.groups[0].hasUnknownKind, true);
  });
});

describe("reference closure graph helper and window omission selection", () => {
  it("deduplicates edges, pins sources and targets distinctly, and handles cycles without recursion", () => {
    const { sourcePins, targetPins } = computeReferenceClosurePins([
      ["A", "B"],
      ["A", "B"],
      ["C", "B"],
      ["B", "A"],
    ]);
    assert.deepEqual([...sourcePins].sort(), ["A", "B", "C"]);
    assert.deepEqual([...targetPins].sort(), ["A", "B"]);

    const onlyEdge = computeReferenceClosurePins([["A", "B"]]);
    assert.deepEqual([...onlyEdge.sourcePins], ["A"]);
    assert.deepEqual([...onlyEdge.targetPins], ["B"]);
  });

  it("selectOmissions removes only unpinned groups inside [windowStart, windowEnd] and skips empty windows", () => {
    const pinned = new Set([1, 3, 6]);
    const omitted = selectOmissions(1, 6, (i) => pinned.has(i));
    assert.deepEqual(omitted, [2, 4, 5]);
    assert.deepEqual(
      selectOmissions(null, null, () => false),
      []
    );
    assert.deepEqual(
      selectOmissions(6, 5, () => false),
      []
    );
  });
});

describe("deep scan ordering and counterfactual terminals", () => {
  function runDeep(
    items: unknown[],
    protocol = "responses_inline" as const,
    bodyExtra: Record<string, unknown> = {}
  ) {
    const { groups, shallowErrors } = buildShallowGroups(items, protocol);
    return deepScanGroups({
      items,
      groups,
      shallowErrors,
      protocol,
      body: { input: items, ...bodyExtra },
    });
  }

  it("shallow errors win over the 10,000-item structure limit; N>0 over-limit without shallow errors stops", () => {
    const items: unknown[] = Array.from({ length: 10001 }, () => ({ role: "user", content: "x" }));
    items[500] = null;
    const r = runDeep(items, "chat_completions");
    assert.equal(r.ok, false);
    if (r.ok) return;
    assert.equal(r.kind, "invalid_input");
    assert.equal(r.status, 422);
    assert.equal(r.code, "history_compaction_invalid_input");

    const cleanResponses = runDeep(
      Array.from({ length: 10001 }, () => ({ type: "message", role: "user", content: "x" }))
    );
    assert.equal(cleanResponses.ok, false);
    if (!cleanResponses.ok) {
      assert.equal(cleanResponses.kind, "structure_limit");
      assert.equal(cleanResponses.status, 413);
      assert.equal(cleanResponses.code, "history_compaction_structure_limit");
    }
  });

  it("tool ID pairing rejects orphan results, duplicate calls, and non-tail unclosed calls", () => {
    const basePrefix = Array.from({ length: 12 }, (_, i) => ({
      role: "user",
      content: `u${i}`,
    }));

    const orphan = runDeep(
      [...basePrefix, { role: "tool", tool_call_id: "never", content: "x" }],
      "chat_completions"
    );
    assert.equal(orphan.ok, false);
    if (!orphan.ok) assert.equal(orphan.code, "history_compaction_invalid_input");

    const dupCall = runDeep(
      [
        ...basePrefix,
        { role: "assistant", tool_calls: [{ id: "dup" }] },
        { role: "tool", tool_call_id: "dup", content: "r1" },
        { role: "assistant", tool_calls: [{ id: "dup" }] },
        { role: "tool", tool_call_id: "dup", content: "r2" },
      ],
      "chat_completions"
    );
    assert.equal(dupCall.ok, false);

    const nonTailUnclosed = runDeep(
      [
        ...basePrefix,
        { role: "assistant", tool_calls: [{ id: "open1" }] },
        { role: "user", content: "interrupts before result" },
      ],
      "chat_completions"
    );
    assert.equal(nonTailUnclosed.ok, false);

    const tailUnclosed = runDeep(
      [...basePrefix, { role: "assistant", tool_calls: [{ id: "tail" }] }],
      "chat_completions"
    );
    assert.equal(tailUnclosed.ok, true);
  });

  it("Claude cross-group tool pairs validate by tool_use id and orphan user results fail deep scan", () => {
    const prefix = Array.from({ length: 12 }, (_, i) => ({ role: "user", content: `q${i}` }));
    const good = runDeep(
      [
        ...prefix,
        { role: "assistant", content: [{ type: "tool_use", id: "tu1", name: "f" }] },
        { role: "user", content: [{ type: "tool_result", tool_use_id: "tu1", content: "ok" }] },
      ],
      "claude_messages"
    );
    assert.equal(good.ok, true);

    const bad = runDeep(
      [
        ...prefix,
        { role: "user", content: [{ type: "tool_result", tool_use_id: "missing", content: "?" }] },
      ],
      "claude_messages"
    );
    assert.equal(bad.ok, false);
  });

  it("Gemini refuses ambiguous parallel same-name pairing without guessing", () => {
    const prefix = Array.from({ length: 12 }, (_, i) => ({
      role: "user",
      parts: [{ text: `q${i}` }],
    }));
    const ambiguous = runDeep(
      [
        ...prefix,
        {
          role: "model",
          parts: [{ functionCall: { name: "f" } }, { functionCall: { name: "f" } }],
        },
        { role: "user", parts: [{ functionResponse: { name: "f", response: {} } }] },
      ],
      "gemini_generate"
    );
    assert.equal(ambiguous.ok, false);
    if (!ambiguous.ok) assert.equal(ambiguous.status, 422);

    const unique = runDeep(
      [
        ...prefix,
        {
          role: "model",
          parts: [{ functionCall: { name: "f" } }, { functionCall: { name: "g" } }],
        },
        {
          role: "user",
          parts: [
            { functionResponse: { name: "f", response: {} } },
            { functionResponse: { name: "g", response: {} } },
          ],
        },
      ],
      "gemini_generate"
    );
    assert.equal(unique.ok, true);
  });

  it("item_reference pins source and target groups when resolvable inline, and orders errors per step 7", () => {
    const prefix = Array.from({ length: 20 }, (_, i) => ({
      type: "message",
      role: "user",
      content: `turn ${i}`,
    }));
    const source = { type: "item_reference", id: "msg-target" };
    const target = { type: "message", id: "msg-target", role: "assistant", content: "answer" };
    const ok = runDeep([...prefix, source, target]);
    assert.equal(ok.ok, true);
    if (ok.ok) {
      assert.deepEqual(ok.referenceEdges, [
        { sourceGroup: 21, targetGroup: 22, targetId: "msg-target" },
      ]);
    }

    const missingIdField = runDeep([...prefix, { type: "item_reference" }]);
    assert.equal(missingIdField.ok, false);
    if (!missingIdField.ok) assert.equal(missingIdField.code, "history_compaction_invalid_input");

    const duplicateRefId = runDeep([
      ...prefix,
      source,
      target,
      { type: "item_reference", id: "msg-target" },
    ]);
    assert.equal(duplicateRefId.ok, false);
    if (!duplicateRefId.ok) assert.equal(duplicateRefId.code, "history_compaction_invalid_input");

    const ambiguousTarget = runDeep([
      ...prefix,
      { ...target, content: "a" },
      { ...target, content: "b" },
      source,
    ]);
    assert.equal(ambiguousTarget.ok, false);
    if (!ambiguousTarget.ok) assert.equal(ambiguousTarget.code, "history_compaction_invalid_input");

    // Well-formed reference to an item held only upstream is a provider-owned unresolved reference.
    const providerOwned = runDeep([
      ...prefix,
      { type: "item_reference", id: "not-in-inline-history" },
      { type: "mystery_extension" },
    ]);
    assert.equal(providerOwned.ok, false);
    if (!providerOwned.ok) {
      assert.equal(providerOwned.kind, "unsupported");
      assert.equal(providerOwned.status, 422);
      assert.equal(providerOwned.code, "history_compaction_unsupported");
    }

    // Unknown extension with no upstream-held unresolved reference -> unproven closure 413 veto.
    const unproven = runDeep([...prefix, { type: "mystery_extension" }]);
    assert.equal(unproven.ok, false);
    if (!unproven.ok) {
      assert.equal(unproven.kind, "unsatisfiable");
      assert.equal(unproven.status, 413);
      assert.equal(unproven.code, "history_budget_unsatisfiable");
    }
  });
});
