import { after, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { makeManagementSessionRequest } from "../../helpers/managementSession.ts";
import { planHistoryCompaction } from "../../../open-sse/services/historyCompaction/planner.ts";
import type { HistoryProtocol } from "../../../open-sse/services/historyCompaction/types.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-hb-review-r3-"));
const originalDataDir = process.env.DATA_DIR;
const originalJwtSecret = process.env.JWT_SECRET;

process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../../src/lib/db/core.ts");
const settingsDb = await import("../../../src/lib/db/settings.ts");
const previewRoute = await import("../../../src/app/api/compression/preview/route.ts");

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

interface RouteBody {
  historyCompaction: {
    outcome: string;
    originalGroups: number;
    wouldCompact: boolean | null;
    wouldUnsatisfiableShadow: boolean | null;
    wouldReject: { status: number; code: string } | null;
  };
}

async function postPlan(protocol: HistoryProtocol, history: unknown[], maxGroups = 3) {
  const field =
    protocol === "responses_inline"
      ? "input"
      : protocol === "gemini_generate"
        ? "contents"
        : "messages";
  const req = await makeManagementSessionRequest("http://localhost/api/compression/preview", {
    method: "POST",
    body: JSON.stringify({
      mode: "off",
      messages: [{ role: "user", content: "outer" }],
      historyBudget: {
        protocol,
        config: { mode: "shadow", maxGroups, targetGroups: 1 },
        body: { [field]: history },
      },
    }),
  });
  const res = await previewRoute.POST(req);
  const json = (await res.json()) as RouteBody;
  return { status: res.status, plan: json.historyCompaction };
}

describe("round 3 review gaps: reasoning block closure and Chat item keys independent of content", () => {
  const ref = { type: "item_reference", id: "x" };

  it("inspects reasoning summary and content blocks for unknown keys and block types (unproven 413, never native exemption)", () => {
    const rPrefix = [
      { type: "message", id: "x", role: "assistant", content: "a0" },
      { type: "message", role: "assistant", content: "a1" },
      { type: "message", role: "user", content: "u" },
      { type: "message", role: "assistant", content: "a2" },
    ];
    const cases: unknown[] = [
      {
        type: "reasoning",
        id: "rs_1",
        summary: [{ type: "summary_text", text: "ok", extension: ref }],
      },
      {
        type: "reasoning",
        id: "rs_1",
        summary: [],
        content: [{ type: "reasoning_text", text: "r", extension: ref }],
      },
      { type: "reasoning", id: "rs_1", summary: [{ type: "future_block" }] },
    ];
    for (const reasoning of cases) {
      const p = runPlan("responses_inline", [...rPrefix, reasoning]);
      assert.equal(p.outcome, "unsatisfiable", JSON.stringify(reasoning));
      assert.equal(p.originalGroups, 4);
      assert.deepEqual(p.wouldReject, { status: 413, code: "history_budget_unsatisfiable" });
      assert.equal(p.wouldCompact, null);
      assert.equal(p.wouldUnsatisfiableShadow, true);

      // Via real route POST as well:
    }

    const nativePrefix = [
      { type: "compaction", id: "c1", encrypted_content: "opaque" },
      { type: "message", role: "assistant", content: "a1" },
      { type: "message", role: "user", content: "u" },
      { type: "message", role: "assistant", content: "a2" },
    ];
    for (const reasoning of [
      ...cases,
      { type: "reasoning", summary: [], content: [{ type: "future" }] },
    ]) {
      const p = runPlan("responses_inline", [...nativePrefix, reasoning]);
      assert.equal(p.outcome, "unsatisfiable", `native prefix + ${JSON.stringify(reasoning)}`);
      assert.equal(p.wouldUnsatisfiableShadow, true);
    }
  });

  it("rejects non-string reasoning text values and non-array summary/content locally and before native exemption", () => {
    const badValues: Array<Record<string, unknown>> = [
      { summary: [{ type: "summary_text", text: 7 }] },
      { content: [{ type: "reasoning_text", text: 7 }] },
      { summary: 7 },
      { content: 7 },
    ];
    const nativePrefix = [
      { type: "compaction", id: "c1", encrypted_content: "opaque" },
      { type: "message", role: "assistant", content: "a1" },
      { type: "message", role: "user", content: "u" },
      { type: "message", role: "assistant", content: "a2" },
    ];
    for (const extra of badValues) {
      const single = runPlan(
        "responses_inline",
        [{ type: "reasoning", id: "rs_1", ...extra }],
        10,
        8
      );
      assert.equal(single.outcome, "invalid_input", JSON.stringify(extra));
      assert.equal(single.originalGroups, 1);
      assert.deepEqual(single.wouldReject, {
        status: 422,
        code: "history_compaction_invalid_input",
      });
      assert.equal(single.wouldCompact, null);
      assert.equal(single.wouldUnsatisfiableShadow, null);

      const withNative = runPlan(
        "responses_inline",
        [...nativePrefix, { type: "reasoning", id: "rs_1", summary: [], ...extra }],
        3,
        1
      );
      assert.equal(withNative.outcome, "invalid_input", `native + ${JSON.stringify(extra)}`);
      assert.equal(withNative.wouldReject?.status, 422);
      assert.equal(withNative.wouldCompact, null);
    }
  });

  it("scopes reasoning vs input_text vs output_text block keys to each OpenAI block type", () => {
    const target = { type: "message", id: "x", role: "assistant", content: "x" };
    const a = { type: "message", role: "assistant", content: "x" };
    const u = { type: "message", role: "user", content: "x" };
    const native = { type: "compaction", id: "n1", encrypted_content: "opaque" };
    const refBlock = { type: "item_reference", id: "x" };

    const scopeCases: Array<[string, Record<string, unknown>]> = [
      [
        "summary annotations",
        { summary: [{ type: "summary_text", text: "ok", annotations: [refBlock] }] },
      ],
      [
        "summary logprobs",
        { summary: [{ type: "summary_text", text: "ok", logprobs: [refBlock] }] },
      ],
      [
        "content annotations",
        { summary: [], content: [{ type: "reasoning_text", text: "ok", annotations: [refBlock] }] },
      ],
      [
        "content logprobs",
        { summary: [], content: [{ type: "reasoning_text", text: "ok", logprobs: [refBlock] }] },
      ],
    ];

    for (const [label, extra] of scopeCases) {
      const r = { type: "reasoning", id: "rs_1", summary: [], ...extra };
      const short = runPlan("responses_inline", [r], 10, 8);
      assert.equal(short.outcome, "shallow", `${label} short`);

      const deep = runPlan("responses_inline", [target, a, u, a, r], 3, 1);
      assert.equal(deep.outcome, "unsatisfiable", `${label} deep`);
      assert.equal(deep.originalGroups, 4);
      assert.deepEqual(deep.wouldReject, { status: 413, code: "history_budget_unsatisfiable" });
      assert.equal(deep.wouldCompact, null);
      assert.equal(deep.wouldUnsatisfiableShadow, true);

      const nat = runPlan("responses_inline", [native, a, u, a, r], 3, 1);
      assert.equal(nat.outcome, "unsatisfiable", `${label} native`);
      assert.equal(nat.wouldCompact, null);
      assert.equal(nat.wouldUnsatisfiableShadow, true);
    }

    // Positive controls: clean summary_text plan, output_text with annotations/logprobs plan,
    // input_text with prompt_cache_breakpoint plan; input_text with output-only annotations is unproven.
    const cleanR = { type: "reasoning", summary: [{ type: "summary_text", text: "ok" }] };
    assert.equal(runPlan("responses_inline", [target, a, u, a, cleanR], 3, 1).outcome, "plan");

    const outMsg = {
      type: "message",
      role: "assistant",
      content: [{ type: "output_text", text: "", annotations: [], logprobs: [] }],
    };
    assert.equal(runPlan("responses_inline", [outMsg], 10, 8).outcome, "shallow");
    assert.equal(runPlan("responses_inline", [target, a, u, outMsg], 3, 1).outcome, "plan");

    const inOk = {
      type: "message",
      role: "user",
      content: [
        { type: "input_text", text: "hello", prompt_cache_breakpoint: { mode: "explicit" } },
      ],
    };
    assert.equal(runPlan("responses_inline", [target, a, inOk, a], 3, 1).outcome, "plan");

    const inBad = {
      type: "message",
      role: "user",
      content: [{ type: "input_text", text: "hello", annotations: [refBlock] }],
    };
    const badIn = runPlan("responses_inline", [target, a, inBad, a], 3, 1);
    assert.equal(badIn.outcome, "unsatisfiable");
    assert.equal(badIn.wouldCompact, null);
    assert.equal(badIn.wouldUnsatisfiableShadow, true);
  });

  it("checks Chat item-level unknown keys even when assistant tool_calls content is null or omitted (route + planner)", async () => {
    const H = (extra: Record<string, unknown>, withNullContent = true) => ({
      role: "assistant",
      ...(withNullContent ? { content: null } : {}),
      tool_calls: [{ id: "x", type: "function", function: { name: "f", arguments: "{}" } }],
      ...extra,
    });
    const toolX = { role: "tool", tool_call_id: "x", content: "ok" };
    for (const withNull of [true, false]) {
      const history = [
        { role: "user", content: "u" },
        { role: "assistant", content: "a" },
        { role: "assistant", content: "a" },
        H({ extension: ref }, withNull),
        toolX,
      ];
      const p = runPlan("chat_completions", history, 3);
      assert.equal(p.originalGroups, 4);
      assert.equal(p.outcome, "unsatisfiable", `withNull=${withNull}`);
      assert.equal(p.wouldCompact, null);
      assert.equal(p.wouldUnsatisfiableShadow, true);

      const { status, plan } = await postPlan("chat_completions", history, 3);
      assert.equal(status, 200);
      assert.equal(plan.outcome, "unsatisfiable");
      assert.equal(plan.wouldUnsatisfiableShadow, true);
    }
  });
});

describe("round 3 review gaps: Gemini ID sentinel, explicit ID uniqueness, and local value types", () => {
  it("does not conflate absent/empty Gemini ID with explicit U+0000 id, while matching identical U+0000 ids", () => {
    const gu = { role: "user", parts: [{ text: "q" }] };
    const ga = { role: "model", parts: [{ text: "a" }] };
    const noIdCall = { role: "model", parts: [{ functionCall: { name: "f", args: {} } }] };
    const emptyIdCall = {
      role: "model",
      parts: [{ functionCall: { name: "f", id: "", args: {} } }],
    };
    const u0000Result = {
      role: "user",
      parts: [{ functionResponse: { name: "f", id: "\u0000", response: {} } }],
    };

    for (const callItem of [noIdCall, emptyIdCall]) {
      const p = runPlan("gemini_generate", [gu, callItem, u0000Result, ga, ga], 3, 1);
      assert.equal(p.outcome, "invalid_input");
      assert.equal(p.originalGroups, 4);
      assert.equal(p.wouldReject?.status, 422);
    }

    const u0000Call = {
      role: "model",
      parts: [{ functionCall: { name: "f", id: "\u0000", args: {} } }],
    };
    const bothU0000 = runPlan("gemini_generate", [gu, u0000Call, u0000Result, ga, ga], 3, 1);
    assert.equal(bothU0000.outcome, "plan");
    assert.equal(bothU0000.originalGroups, 4);
  });

  it("rejects duplicate non-empty explicit Gemini call IDs across groups and inside lastGroup on deep scan", () => {
    const gu = { role: "user", parts: [{ text: "q" }] };
    const ga = { role: "model", parts: [{ text: "a" }] };
    const c = (id: string) => ({
      role: "model",
      parts: [{ functionCall: { name: "f", id, args: {} } }],
    });
    const r = (id: string) => ({
      role: "user",
      parts: [{ functionResponse: { name: "f", id, response: {} } }],
    });

    const acrossGroups = runPlan("gemini_generate", [gu, c("x"), r("x"), ga, c("x"), r("x")], 3, 1);
    assert.equal(acrossGroups.outcome, "invalid_input");
    assert.equal(acrossGroups.originalGroups, 4);
    assert.equal(acrossGroups.wouldReject?.status, 422);
    assert.equal(acrossGroups.wouldCompact, null);
    assert.equal(acrossGroups.wouldUnsatisfiableShadow, null);

    // Duplicate explicit IDs inside one lastGroup Content must also be rejected on deep scan.
    const inTail = runPlan(
      "gemini_generate",
      [
        gu,
        ga,
        ga,
        {
          role: "model",
          parts: [
            { functionCall: { name: "f", id: "x", args: {} } },
            { functionCall: { name: "f", id: "x", args: {} } },
          ],
        },
      ],
      3,
      1
    );
    assert.equal(inTail.outcome, "invalid_input");
    assert.equal(inTail.originalGroups, 4);

    // Distinct explicit IDs and id-less exchanges remain legal.
    const okDistinct = runPlan("gemini_generate", [gu, c("x"), r("x"), ga, c("y"), r("y")], 3, 1);
    assert.equal(okDistinct.outcome, "plan");
  });

  it("rejects malformed Chat function.arguments / function.name and Claude is_error values locally", () => {
    const badArgH = [
      {
        role: "assistant",
        content: "a",
        tool_calls: [{ id: "x", type: "function", function: { name: "f", arguments: 7 } }],
      },
    ];
    assert.equal(runPlan("chat_completions", badArgH, 10, 8).outcome, "invalid_input");

    const badNameH = [
      {
        role: "assistant",
        content: "a",
        tool_calls: [{ id: "x", type: "function", function: { name: 7, arguments: "{}" } }],
      },
    ];
    assert.equal(runPlan("chat_completions", badNameH, 10, 8).outcome, "invalid_input");

    const C = { role: "assistant", content: [{ type: "tool_use", id: "x", name: "f" }] };
    const badIsError = {
      role: "user",
      content: [{ type: "tool_result", tool_use_id: "x", content: "ok", is_error: 7 }],
    };
    assert.equal(runPlan("claude_messages", [C, badIsError], 10, 8).outcome, "invalid_input");
    const deep = runPlan(
      "claude_messages",
      [
        { role: "user", content: "u" },
        C,
        badIsError,
        { role: "assistant", content: "a" },
        { role: "assistant", content: "b" },
      ],
      3,
      1
    );
    assert.equal(deep.outcome, "invalid_input");
    assert.equal(deep.wouldReject?.status, 422);
  });

  it("accepts SDK-optional tool_result.content absence and nullable reasoning.encrypted_content", () => {
    const C = { role: "assistant", content: [{ type: "tool_use", id: "x", name: "f" }] };
    const Topt = { role: "user", content: [{ type: "tool_result", tool_use_id: "x" }] };
    const short = runPlan("claude_messages", [C, Topt], 10, 8);
    assert.equal(short.outcome, "shallow");
    assert.equal(short.originalGroups, 1);

    const deep = runPlan(
      "claude_messages",
      [
        { role: "user", content: "u" },
        C,
        Topt,
        { role: "assistant", content: "a" },
        { role: "assistant", content: "b" },
      ],
      3,
      1
    );
    assert.equal(deep.outcome, "plan");
    assert.equal(deep.originalGroups, 4);
    assert.equal(deep.predictedOmittedGroups, 2);
    assert.equal(deep.emittedGroups, 2);

    const rShort = runPlan(
      "responses_inline",
      [{ type: "reasoning", id: "rs_1", summary: [], encrypted_content: null }],
      10,
      8
    );
    assert.equal(rShort.outcome, "shallow");
    assert.equal(rShort.originalGroups, 1);

    const nativeDeep = runPlan(
      "responses_inline",
      [
        { type: "compaction", encrypted_content: "ok" },
        { type: "message", role: "assistant", content: "a" },
        { type: "message", role: "user", content: "u" },
        { type: "message", role: "assistant", content: "a" },
        { type: "reasoning", id: "rs_1", summary: [], encrypted_content: null },
      ],
      3,
      1
    );
    assert.equal(nativeDeep.outcome, "native_window");
    assert.equal(nativeDeep.predictedOmittedGroups, 0);
  });

  it("rejects Chat tool_calls on non-assistant roles and tool_call_id on non-tool roles locally", () => {
    const badUser = { role: "user", content: "hi", tool_calls: [{ id: "x" }] };
    assert.equal(runPlan("chat_completions", [badUser], 10, 8).outcome, "invalid_input");
    const badAssistant = { role: "assistant", content: "hi", tool_call_id: "x" };
    assert.equal(runPlan("chat_completions", [badAssistant], 10, 8).outcome, "invalid_input");

    const H = {
      role: "assistant",
      content: "",
      tool_calls: [{ id: "x", function: { name: "f", arguments: "{}" } }],
    };
    const dualTool = { role: "tool", tool_call_id: "x", content: "ok", tool_calls: [{ id: "y" }] };
    const deep = runPlan(
      "chat_completions",
      [
        H,
        { role: "tool", tool_call_id: "x", content: "ok" },
        badAssistant,
        dualTool,
        { role: "assistant", content: "tail" },
      ],
      3,
      1
    );
    assert.equal(deep.outcome, "invalid_input");

    const clean = runPlan(
      "chat_completions",
      [
        { role: "user", content: "u" },
        H,
        { role: "tool", tool_call_id: "x", content: "ok" },
        { role: "assistant", content: "a" },
        { role: "assistant", content: "b" },
      ],
      3,
      1
    );
    assert.equal(clean.outcome, "plan");
  });

  it("keeps diagnostic originalGroups stable when only a value type or role type changes on a result/call item", () => {
    const gu = { role: "user", parts: [{ text: "q" }] };
    const ga = { role: "model", parts: [{ text: "a" }] };
    const mkGemini = (id: unknown) => [
      gu,
      { role: "model", parts: [{ functionCall: { name: "h", args: {} } }] },
      { role: "user", parts: [{ functionResponse: { name: "h", response: {} } }] },
      {
        role: "model",
        parts: [
          { functionCall: { name: "f", id, args: {} } },
          { functionResponse: { name: "f", id: "y", response: {} } },
        ],
      },
      ga,
    ];
    const validMismatch = runPlan("gemini_generate", mkGemini("z") as unknown[], 3, 1);
    assert.equal(validMismatch.outcome, "invalid_input");
    assert.equal(validMismatch.originalGroups, 4);

    const badType = runPlan("gemini_generate", mkGemini(7) as unknown[], 3, 1);
    assert.equal(badType.outcome, "invalid_input");
    assert.equal(badType.originalGroups, 4);

    const C = { role: "assistant", content: [{ type: "tool_use", id: "x", name: "f" }] };
    const goodT = {
      role: "user",
      content: [{ type: "tool_result", tool_use_id: "x", content: "ok" }],
    };
    const a = { role: "assistant", content: "a" };
    const cBase = runPlan(
      "claude_messages",
      [{ role: "user", content: "u" }, C, goodT, a, a],
      10,
      8
    );
    const cBadRole = runPlan(
      "claude_messages",
      [{ role: "user", content: "u" }, C, { ...goodT, role: 7 }, a, a],
      10,
      8
    );
    assert.equal(cBase.outcome, "shallow");
    assert.equal(cBadRole.outcome, "invalid_input");
    assert.equal(cBadRole.originalGroups, cBase.originalGroups);
  });
});
