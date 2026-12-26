import { after, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { makeManagementSessionRequest } from "../../helpers/managementSession.ts";
import {
  canonicalizePinEntries,
  formatCacheEpoch,
} from "../../../open-sse/services/historyCompaction/canonicalizer.ts";
import { inspectItems } from "../../../open-sse/services/historyCompaction/adapters/index.ts";
import { validateHistoryConfig } from "../../../open-sse/services/historyCompaction/config.ts";
import { validateToolPairs } from "../../../open-sse/services/historyCompaction/toolPairs.ts";
import { deepScanGroups } from "../../../open-sse/services/historyCompaction/deepScan.ts";
import { planHistoryCompaction } from "../../../open-sse/services/historyCompaction/planner.ts";
import {
  computeGroupPinReasons,
  windowPinEntries,
} from "../../../open-sse/services/historyCompaction/pins.ts";
import { buildShallowGroups } from "../../../open-sse/services/historyCompaction/shallow.ts";
import type {
  HistoryPinReason,
  HistoryProtocol,
} from "../../../open-sse/services/historyCompaction/types.ts";
import { selectOmissions } from "../../../open-sse/services/historyCompaction/window.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-hb-review-r1-"));
const originalDataDir = process.env.DATA_DIR;
const originalJwtSecret = process.env.JWT_SECRET;

process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../../src/lib/db/core.ts");
const settingsDb = await import("../../../src/lib/db/settings.ts");
const previewRoute = await import("../../../src/app/api/compression/preview/route.ts");

async function postPreview(payload: Record<string, unknown>) {
  const request = await makeManagementSessionRequest("http://localhost/api/compression/preview", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return previewRoute.POST(request);
}

beforeEach(async () => {
  process.env.DATA_DIR = TEST_DATA_DIR;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  await settingsDb.updateSettings({
    requireLogin: true,
    setupComplete: true,
    password: "test-password-hash",
  });
});

after(() => {
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  if (originalJwtSecret === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = originalJwtSecret;
  core.closeDbInstance();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const chatMsg = (role: string, content: unknown = "x") => ({ role, content });
const rMsg = (content = "x", id?: string) => ({
  type: "message",
  role: "assistant",
  content,
  ...(id ? { id } : {}),
});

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

describe("review round 1: atomic tool exchange grouping and specialFirst", () => {
  it("Claude call container plus immediately following result container is one original group", () => {
    const u = chatMsg("user", "u");
    const a = chatMsg("assistant", "a");
    const C = { role: "assistant", content: [{ type: "tool_use", id: "x", name: "f" }] };
    const T = { role: "user", content: [{ type: "tool_result", tool_use_id: "x", content: "ok" }] };
    const shallow = runPlan("claude_messages", [u, C, T, a], 3);
    assert.equal(shallow.originalGroups, 3);
    assert.equal(shallow.outcome, "shallow");
    assert.equal(shallow.predictedOmittedGroups, null);

    const unpairedIds = runPlan(
      "claude_messages",
      [
        { role: "user", content: "u" },
        C,
        { role: "user", content: [{ type: "tool_result", tool_use_id: "other", content: "ok" }] },
      ],
      5
    );
    assert.equal(unpairedIds.originalGroups, 2);
  });

  it("Gemini call Content plus immediately following functionResponse Content is one group", () => {
    const a = { role: "model", parts: [{ text: "a" }] };
    const C = { role: "model", parts: [{ functionCall: { name: "f", args: {} } }] };
    const T = { role: "user", parts: [{ functionResponse: { name: "f", response: {} } }] };
    const shallow = runPlan("gemini_generate", [a, C, T, a], 3);
    assert.equal(shallow.originalGroups, 3);
    assert.equal(shallow.outcome, "shallow");
  });

  it("Claude and Gemini pin specialFirst and skip it when computing window start B", () => {
    const claude = [
      chatMsg("user", "u1"),
      chatMsg("assistant", "a1"),
      chatMsg("user", "u2"),
      chatMsg("assistant", "a2"),
    ];
    const pc = runPlan("claude_messages", claude, 3, 1);
    assert.equal(pc.originalGroups, 4);
    assert.equal(pc.outcome, "plan");
    assert.equal(pc.windowStart, 2);
    assert.equal(pc.windowEnd, 3);
    assert.deepEqual(pc.pinEntries, [["latestUser", 3]]);
    assert.equal(pc.predictedOmittedGroups, 1);
    assert.equal(pc.emittedGroups, 3);
    assert.equal(pc.pinReasonCounts?.specialFirst, 1);
    assert.equal(pc.pinReasonCounts?.latestUser, 1);
    assert.equal(pc.pinReasonCounts?.lastGroup, 1);
    assert.equal(pc.pinnedGroups, 3);

    const gemini = [
      { role: "user", parts: [{ text: "routing instruction" }] },
      { role: "model", parts: [{ text: "a1" }] },
      { role: "user", parts: [{ text: "u2" }] },
      { role: "model", parts: [{ text: "a2" }] },
    ];
    const pg = runPlan("gemini_generate", gemini, 3, 1);
    assert.equal(pg.windowStart, 2);
    assert.equal(pg.windowEnd, 3);
    assert.deepEqual(pg.pinEntries, [["latestUser", 3]]);
    assert.equal(pg.predictedOmittedGroups, 1);
    assert.equal(pg.emittedGroups, 3);
    assert.equal(pg.pinReasonCounts?.specialFirst, 1);
    assert.equal(pg.pinnedGroups, 3);
  });
});

describe("review round 1: AC-03 N<=maxGroups shallow exit is never overridden by deep relation errors", () => {
  const cases: Array<[string, HistoryProtocol, unknown[]]> = [
    [
      "Chat orphan tool result",
      "chat_completions",
      [chatMsg("user", "q"), { role: "tool", tool_call_id: "absent", content: "r" }],
    ],
    [
      "Chat non-tail unclosed call",
      "chat_completions",
      [
        { role: "assistant", tool_calls: [{ id: "u1" }], content: null },
        chatMsg("user", "interrupt"),
        chatMsg("assistant", "tail"),
      ],
    ],
    [
      "Chat cross-group result",
      "chat_completions",
      [
        { role: "assistant", tool_calls: [{ id: "x1" }], content: "" },
        chatMsg("user", "break"),
        { role: "tool", tool_call_id: "x1", content: "late" },
      ],
    ],
    [
      "Responses duplicate call IDs in separate groups",
      "responses_inline",
      [
        { type: "function_call", call_id: "dup", name: "f" },
        { type: "message", role: "user", content: "middle" },
        { type: "function_call", call_id: "dup", name: "f" },
      ],
    ],
    [
      "Gemini ambiguous parallel same-name call",
      "gemini_generate",
      [
        { role: "user", parts: [{ text: "q" }] },
        {
          role: "model",
          parts: [{ functionCall: { name: "f" } }, { functionCall: { name: "f" } }],
        },
        { role: "user", parts: [{ functionResponse: { name: "f", response: {} } }] },
      ],
    ],
  ];

  for (const [label, protocol, items] of cases) {
    it(`returns shallow with null predictions for ${label}`, () => {
      const p = runPlan(protocol, items, 10, 8);
      assert.equal(p.outcome, "shallow");
      assert.ok(p.originalGroups !== null && p.originalGroups <= 10);
      assert.equal(p.pinEntries, null);
      assert.equal(p.predictedOmittedGroups, null);
      assert.equal(p.budgetEpoch, null);
      assert.equal(p.wouldCompact, null);
      assert.equal(p.wouldUnsatisfiableShadow, null);
      assert.equal(p.wouldReject, null);
    });
  }
});

describe("review round 1: group-scoped pairing and Gemini local shapes", () => {
  it("Gemini result after an intervening assistant text group is invalid_input 422", () => {
    const u = { role: "user", parts: [{ text: "q" }] };
    const a = { role: "model", parts: [{ text: "a" }] };
    const C = { role: "model", parts: [{ functionCall: { name: "f", args: {} } }] };
    const T = { role: "user", parts: [{ functionResponse: { name: "f", response: {} } }] };
    const p = runPlan("gemini_generate", [u, C, a, T, u], 3, 1);
    assert.equal(p.outcome, "invalid_input");
    assert.deepEqual(p.wouldReject, { status: 422, code: "history_compaction_invalid_input" });
    assert.equal(p.wouldCompact, null);
    assert.equal(p.wouldUnsatisfiableShadow, null);
    assert.equal(p.predictedOmittedGroups, null);
  });

  it("Responses result after an intervening message group is invalid_input 422, never pairProtected", () => {
    const F = { type: "function_call", call_id: "x", name: "f" };
    const O = { type: "function_call_output", call_id: "x", output: "ok" };
    const p = runPlan("responses_inline", [F, rMsg("a"), O, rMsg("tail")], 3, 1);
    assert.equal(p.outcome, "invalid_input");
    assert.equal(p.wouldReject?.status, 422);
  });

  it("a single Gemini part carrying both text and functionCall (or functionResponse) fails local shape", () => {
    const items = [
      { role: "user", parts: [{ text: "u" }] },
      { role: "model", parts: [{ text: "call", functionCall: { name: "f", args: {} } }] },
      { role: "user", parts: [{ text: "ok", functionResponse: { name: "f", response: {} } }] },
      { role: "model", parts: [{ text: "a" }] },
    ];
    const p = runPlan("gemini_generate", items, 3, 1);
    assert.equal(p.outcome, "invalid_input");
    assert.deepEqual(p.wouldReject, { status: 422, code: "history_compaction_invalid_input" });
  });

  it("reasoning after an orphan result does not grant the orphan group power to absorb following calls", () => {
    const a = { type: "message", role: "assistant", content: "a" };
    const items = [
      a,
      a,
      { type: "function_call_output", call_id: "x", output: "orphan" },
      { type: "reasoning", summary: [] },
      { type: "function_call", call_id: "x", name: "f" },
    ];
    const { groups } = buildShallowGroups(items, "responses_inline");
    assert.deepEqual(
      groups.map((g) => g.itemIndices),
      [[0], [1], [2, 3], [4]]
    );
    const p = runPlan("responses_inline", items, 3, 1);
    assert.equal(p.outcome, "invalid_input");
    assert.equal(p.wouldReject?.status, 422);
  });

  it("accepts role-less Gemini user text as latestUser and role function result without unknownKind", () => {
    const items = [
      { role: "user", parts: [{ text: "q1" }] },
      { role: "model", parts: [{ text: "a1" }] },
      { parts: [{ text: "latest question" }] },
      { role: "model", parts: [{ text: "a2" }] },
      { role: "model", parts: [{ text: "a3" }] },
    ];
    const { groups } = buildShallowGroups(items, "gemini_generate");
    const pinMap = computeGroupPinReasons(groups, []);
    assert.equal(pinMap.get(1)?.has("latestUser"), false);
    assert.equal(pinMap.get(3)?.has("latestUser"), true);

    const pair = buildShallowGroups(
      [
        { role: "model", parts: [{ functionCall: { name: "f", args: {} } }] },
        { role: "function", parts: [{ functionResponse: { name: "f", response: {} } }] },
      ],
      "gemini_generate"
    );
    assert.equal(pair.groups.length, 1);
    assert.equal(pair.groups[0].hasUnknownKind, false);
  });
});

describe("review round 1: extension closure, native/control item IDs, local value types", () => {
  it("unproven dependency from unknown extension fields yields 413 unsatisfiable (not 422, not plan)", () => {
    const target = { type: "message", id: "msg-1", role: "assistant", content: "target" };
    const input = [
      target,
      rMsg("a"),
      { type: "message", role: "user", content: "u" },
      { ...rMsg("a2"), extension: { type: "item_reference", id: "msg-1" } },
    ];
    const p = runPlan("responses_inline", input, 3, 1);
    assert.equal(p.outcome, "unsatisfiable");
    assert.deepEqual(p.wouldReject, { status: 413, code: "history_budget_unsatisfiable" });
    assert.equal(p.wouldCompact, null);
    assert.equal(p.wouldUnsatisfiableShadow, true);
    assert.equal(p.predictedOmittedGroups, null);
  });

  it("unknown part type inside a Chat tool result content array is unproven closure on deep scan", () => {
    const history = [
      { role: "user", content: "u" },
      { role: "assistant", tool_calls: [{ id: "c1" }], content: "" },
      { role: "tool", tool_call_id: "c1", content: [{ type: "future_part" }] },
      chatMsg("assistant", "a1"),
      chatMsg("assistant", "a2"),
    ];
    const p = runPlan("chat_completions", history, 3, 1);
    assert.equal(p.outcome, "unsatisfiable");
    assert.equal(p.wouldUnsatisfiableShadow, true);
  });

  it("standard Responses protocol fields (status, namespace, arguments) are not misclassified as extensions", () => {
    const input = [
      {
        type: "function_call",
        call_id: "c1",
        name: "f",
        arguments: "{}",
        status: "completed",
        namespace: "fns",
        id: "fc1",
      },
      { type: "function_call_output", call_id: "c1", output: "ok", status: "completed" },
      rMsg("a"),
      rMsg("b"),
      rMsg("c"),
    ];
    const p = runPlan("responses_inline", input, 3, 1);
    assert.equal(p.originalGroups, 4);
    assert.equal(p.windowStart, 1);
    assert.equal(p.windowEnd, 2);
    assert.equal(p.outcome, "plan");
    assert.equal(p.predictedOmittedGroups, 2);
    assert.equal(p.emittedGroups, 2);
  });

  it("indexes id on native compaction and control items for item_reference resolution and ambiguity checks", () => {
    const native = { type: "compaction", id: "n1", encrypted_content: "opaque" };
    const ok = runPlan(
      "responses_inline",
      [{ type: "item_reference", id: "n1" }, native, rMsg("a"), rMsg("b")],
      3,
      1
    );
    assert.equal(ok.outcome, "native_window");

    const ambiguous = runPlan(
      "responses_inline",
      [
        { type: "item_reference", id: "x" },
        { type: "compaction", id: "x", encrypted_content: "b" },
        rMsg("collision", "x"),
        rMsg("d"),
      ],
      3,
      1
    );
    assert.equal(ambiguous.outcome, "invalid_input");
    assert.deepEqual(ambiguous.wouldReject, {
      status: 422,
      code: "history_compaction_invalid_input",
    });

    const cfgTarget = runPlan(
      "responses_inline",
      [
        { type: "item_reference", id: "cu1" },
        { type: "configuration_update", id: "cu1", reasoning: { effort: "high" } },
        rMsg("a"),
        rMsg("b"),
        rMsg("c"),
        rMsg("d"),
      ],
      4,
      2
    );
    assert.equal(cfgTarget.outcome, "plan");
    assert.equal(cfgTarget.originalGroups, 6);
    assert.equal(cfgTarget.windowStart, 1);
    assert.equal(cfgTarget.windowEnd, 4);
    assert.equal(cfgTarget.predictedOmittedGroups, 2);
    assert.equal(cfgTarget.emittedGroups, 4);
    assert.deepEqual(cfgTarget.pinEntries, [
      ["configuration_update", 2],
      ["referenceSource", 1],
      ["reference", 2],
    ]);
  });

  it("locally invalid value types on known fields return shallow invalid_input before native exemption or N/M exit", () => {
    const badTextMsg = {
      type: "message",
      role: "user",
      content: [{ type: "input_text", text: 7 }],
    };
    const shortR = runPlan("responses_inline", [badTextMsg], 10, 8);
    assert.equal(shortR.outcome, "invalid_input");
    assert.equal(shortR.originalGroups, 1);

    const nativeWithBad = runPlan(
      "responses_inline",
      [{ type: "compaction", encrypted_content: "ok" }, rMsg("a"), rMsg("b"), badTextMsg],
      3,
      1
    );
    assert.equal(nativeWithBad.outcome, "invalid_input");

    const badEncrypted = runPlan(
      "responses_inline",
      [rMsg("a"), rMsg("b"), rMsg("c"), { type: "compaction", encrypted_content: 7 }],
      3,
      1
    );
    assert.equal(badEncrypted.outcome, "invalid_input");

    const badChat = runPlan(
      "chat_completions",
      [chatMsg("user", [{ type: "text", text: 4 }])],
      10,
      8
    );
    assert.equal(badChat.outcome, "invalid_input");

    const badGemini = runPlan("gemini_generate", [{ role: "user", parts: [{ text: 4 }] }], 10, 8);
    assert.equal(badGemini.outcome, "invalid_input");
  });

  it("all three native compaction item labels qualify for native_window when validated, with or without payload", () => {
    for (const type of ["compaction", "compaction_summary", "context_compaction"]) {
      for (const item of [{ type }, { type, encrypted_content: "opaque" }]) {
        const p = runPlan("responses_inline", [rMsg("a"), rMsg("b"), rMsg("c"), item], 3, 1);
        assert.equal(p.outcome, "native_window", `${type} ${JSON.stringify(item)}`);
        assert.equal(p.predictedOmittedGroups, 0);
        assert.equal(p.wouldCompact, false);
        assert.equal(p.wouldUnsatisfiableShadow, false);
        assert.equal(p.pinEntries, null);
      }
    }
  });

  it("canonicalizer rejects unknown reasons, non-positive/non-integer indices, and half-null window bounds", () => {
    assert.throws(() => canonicalizePinEntries([["not-a-reason", 1]]));
    assert.throws(() => canonicalizePinEntries([["system", 0]]));
    assert.throws(() => canonicalizePinEntries([["system", -2]]));
    assert.throws(() => canonicalizePinEntries([["system", 1.5]]));
    assert.throws(() => formatCacheEpoch(1, null, 4, "abc"));
    assert.throws(() => formatCacheEpoch(1, 3, null, "abc"));
  });
});

describe("review round 1: AC-05 independent source-pin and target-pin removal", () => {
  it("removing only referenceSource or only reference changes deletability of only that group", () => {
    const items = [
      { type: "message", role: "user", content: "q" },
      { type: "item_reference", id: "t-msg" },
      { type: "message", id: "t-msg", role: "assistant", content: "answer" },
      rMsg("a3"),
      rMsg("a4"),
      rMsg("a5"),
      rMsg("a6"),
      rMsg("a7"),
      rMsg("a8"),
    ];
    const { groups, shallowErrors } = buildShallowGroups(items, "responses_inline");
    const scan = deepScanGroups({
      items,
      groups,
      shallowErrors,
      protocol: "responses_inline",
      body: { input: items },
    });
    assert.equal(scan.ok, true);
    if (scan.ok !== true) return;

    const pinMap = computeGroupPinReasons(groups, scan.referenceEdges);
    const omissionsFor = (map: Map<number, Set<HistoryPinReason>>) =>
      selectOmissions(1, 6, (i) => (map.get(i)?.size ?? 0) > 0);

    assert.deepEqual(omissionsFor(pinMap), [4, 5, 6]);
    assert.deepEqual(windowPinEntries(pinMap, 1, 6), [
      ["latestUser", 1],
      ["referenceSource", 2],
      ["reference", 3],
    ]);

    const noSource = new Map([...pinMap].map(([k, v]) => [k, new Set(v)]));
    noSource.get(2)?.delete("referenceSource");
    assert.deepEqual(omissionsFor(noSource), [2, 4, 5, 6]);
    assert.deepEqual(windowPinEntries(noSource, 1, 6), [
      ["latestUser", 1],
      ["reference", 3],
    ]);

    const noTarget = new Map([...pinMap].map(([k, v]) => [k, new Set(v)]));
    noTarget.get(3)?.delete("reference");
    assert.deepEqual(omissionsFor(noTarget), [3, 4, 5, 6]);
    assert.deepEqual(windowPinEntries(noTarget, 1, 6), [
      ["latestUser", 1],
      ["referenceSource", 2],
    ]);
  });
});

interface RouteBody {
  code?: string;
  historyCompaction: {
    outcome: string;
    originalGroups: number;
    wouldReject: { status: number; code: string } | null;
  };
}

describe("review round 1: config safe integers, prototype keys, and linear part budget", () => {
  it("rejects unsafe integers for maxGroups and targetGroups", () => {
    assert.equal(
      validateHistoryConfig({ mode: "shadow", maxGroups: 2 ** 53 - 1, targetGroups: 10 }).ok,
      true
    );
    assert.equal(
      validateHistoryConfig({ mode: "shadow", maxGroups: 2 ** 53, targetGroups: 10 }).ok,
      false
    );
    assert.equal(
      validateHistoryConfig({ mode: "shadow", maxGroups: 1e20, targetGroups: 1e20 }).ok,
      false
    );
    assert.equal(
      validateHistoryConfig({ mode: "shadow", maxGroups: 10, targetGroups: 2 ** 53 }).ok,
      false
    );
  });

  it("treats prototype-named Responses item types as unknown kinds instead of throwing or crashing", () => {
    for (const badType of ["__proto__", "hasOwnProperty", "valueOf", "toString", "constructor"]) {
      const short = runPlan("responses_inline", [{ type: badType }], 10, 8);
      assert.equal(short.outcome, "shallow", badType);
      const deep = runPlan(
        "responses_inline",
        [{ type: badType }, rMsg("a"), rMsg("b"), rMsg("c")],
        3,
        1
      );
      assert.equal(deep.outcome, "unsatisfiable", badType);
      assert.equal(deep.wouldUnsatisfiableShadow, true);
    }
  });

  it("does not rescan open Gemini calls to find each result", () => {
    const count = 512;
    const names = Array.from({ length: count }, (_, i) => "tool_" + i);
    const items = [
      { role: "model", parts: names.map((name) => ({ functionCall: { name, args: {} } })) },
      {
        role: "user",
        parts: [...names].reverse().map((name) => ({ functionResponse: { name, response: {} } })),
      },
      { role: "model", parts: [{ text: "done" }] },
    ];
    const { groups } = buildShallowGroups(items, "gemini_generate");
    const facts = inspectItems(items, "gemini_generate");
    let reads = 0;
    for (const fact of facts) {
      for (const op of fact.ops) {
        const name = op.name;
        Object.defineProperty(op, "name", {
          get() {
            reads++;
            return name;
          },
        });
      }
    }
    assert.equal(validateToolPairs(facts, groups, "gemini_generate"), true);
    assert.ok(reads >= 2 * count && reads <= 8 * count, "bounded reads per call and result");
  });

  it("keeps 20,000 Gemini calls and results in one atomic group", () => {
    const calls = Array.from({ length: 20000 }, (_, i) => ({
      functionCall: { name: `fn_${i}`, args: {} },
    }));
    const results = Array.from({ length: 20000 }, (_, i) => ({
      functionResponse: { name: `fn_${i}`, response: {} },
    }));
    const contents = [
      { role: "user", parts: [{ text: "instruction" }] },
      { role: "model", parts: calls },
      { role: "user", parts: results },
      { role: "model", parts: [{ text: "after" }] },
      { role: "model", parts: [{ text: "tail" }] },
    ];
    const p = runPlan("gemini_generate", contents, 3, 1);
    assert.equal(p.itemCount, 5);
    assert.equal(p.originalGroups, 4);
    assert.equal(p.outcome, "plan");
    assert.equal(p.predictedOmittedGroups, 2);
    assert.equal(p.emittedGroups, 2);
    assert.deepEqual(p.pinEntries, []);
  });

  it("preview POST returns 200 for prototype item types, 400 for unsafe maxGroups, and keeps tool_calls in default messages", async () => {
    const protoRes = await postPreview({
      messages: [{ role: "user", content: "hi" }],
      mode: "off",
      historyBudget: {
        protocol: "responses_inline",
        config: { mode: "shadow", maxGroups: 10 },
        body: { input: [{ type: "__proto__" }, { type: "hasOwnProperty" }] },
      },
    });
    assert.equal(protoRes.status, 200);
    const protoJson = (await protoRes.json()) as unknown as RouteBody;
    assert.equal(protoJson.historyCompaction.outcome, "shallow");

    const unsafeRes = await postPreview({
      messages: [{ role: "user", content: "hi" }],
      mode: "off",
      historyBudget: {
        protocol: "chat_completions",
        config: { mode: "shadow", maxGroups: 1e20, targetGroups: 1e20 },
      },
    });
    assert.equal(unsafeRes.status, 400);
    const unsafeJson = (await unsafeRes.json()) as unknown as RouteBody;
    assert.equal(unsafeJson.code, "history_compaction_invalid_config");

    const toolsRes = await postPreview({
      messages: [
        { role: "user", content: "u" },
        {
          role: "assistant",
          content: "",
          tool_calls: [{ id: "c1", type: "function", function: { name: "f", arguments: "{}" } }],
        },
        { role: "tool", tool_call_id: "c1", content: "ok" },
      ],
      mode: "off",
      historyBudget: { protocol: "chat_completions", config: { mode: "shadow", maxGroups: 3 } },
    });
    assert.equal(toolsRes.status, 200);
    const toolsJson = (await toolsRes.json()) as unknown as RouteBody;
    assert.equal(toolsJson.historyCompaction.outcome, "shallow");
    assert.equal(toolsJson.historyCompaction.originalGroups, 2);
    assert.equal(toolsJson.historyCompaction.wouldReject, null);
  });
});
