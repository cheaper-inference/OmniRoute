/**
 * #18374: Combo Live Studio shows which account served a target. The id has to survive the whole
 * live path: combo loop -> EventBus payload -> WS frame mapping -> reducer (covered in
 * tests/unit/ui/comboFlowModel.test.ts) -> node (tests/unit/ui/providerCascadeNode.test.tsx).
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-18374-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const rrState = await import("../../open-sse/services/combo/rrState.ts");
const dbCore = await import("../../src/lib/db/core.ts");
const eventBus = await import("../../src/lib/events/eventBus.ts");
const { toLiveComboEvent } = await import("../../src/hooks/useLiveDashboard.ts");

const log = { info() {}, warn() {}, debug() {}, error() {} };
const OK_BODY = {
  choices: [{ message: { role: "assistant", content: "served" }, finish_reason: "stop" }],
};

function json(status: number, body: unknown, selected?: string) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
      ...(selected ? { "X-OmniRoute-Selected-Connection-Id": selected } : {}),
    },
  });
}

function comboOf(strategy: string, connectionId?: string) {
  const name = `live-18374-${strategy}-${Math.random().toString(16).slice(2)}`;
  return {
    name,
    strategy,
    config: { maxRetries: 0, disableSessionStickiness: true },
    models: [
      {
        kind: "model",
        provider: "codex",
        providerId: "codex",
        model: "m-a",
        ...(connectionId ? { connectionId } : {}),
        id: `${name}-0`,
      },
    ],
  };
}

async function runAndCapture(
  combo: unknown,
  response: (modelStr?: string, call?: number) => Response,
  body?: Record<string, unknown>
) {
  const seen: Record<string, Array<{ connectionId?: string; error?: string }>> = {};
  const offs = (["attempt", "succeeded", "failed", "cancelled"] as const).map((kind) =>
    eventBus.on(`combo.target.${kind}`, (payload: { connectionId?: string; error?: string }) => {
      (seen[kind] ??= []).push(payload);
    })
  );
  let calls = 0;
  try {
    const result = await handleComboChat({
      body: body ?? { model: "x", messages: [{ role: "user", content: "hi" }] },
      combo,
      handleSingleModel: async (_body: unknown, modelStr: string) => {
        calls++;
        return response(modelStr, calls);
      },
      isModelAvailable: async () => true,
      log,
      settings: {},
      allCombos: null,
    } as never);
    await result.body?.cancel();
  } finally {
    offs.forEach((off) => off());
  }
  return seen;
}

test.beforeEach(() => {
  rrState.rrCounters.clear();
  rrState.rrStickyTargets.clear();
});

test.after(() => {
  dbCore.resetDbInstance?.();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

for (const strategy of ["priority", "round-robin"]) {
  test(`${strategy}: attempt and success carry a pinned target's account`, async () => {
    const seen = await runAndCapture(comboOf(strategy, "conn-pinned"), () => json(200, OK_BODY));
    assert.equal(seen.attempt?.[0]?.connectionId, "conn-pinned");
    assert.equal(seen.succeeded?.[0]?.connectionId, "conn-pinned");
  });

  test(`${strategy}: a pooled target's success carries the account that served it`, async () => {
    const seen = await runAndCapture(comboOf(strategy), () =>
      json(200, OK_BODY, "conn-from-header")
    );
    assert.equal(seen.attempt?.[0]?.connectionId, undefined);
    assert.equal(seen.succeeded?.[0]?.connectionId, "conn-from-header");
  });
}

test("round-robin: a failed attempt carries the account that failed", async () => {
  const seen = await runAndCapture(comboOf("round-robin"), () =>
    json(500, { error: { message: "boom" } }, "conn-failing")
  );
  assert.equal(seen.failed?.[0]?.connectionId, "conn-failing");
});

test("priority: a failed attempt carries the account that failed", async () => {
  const seen = await runAndCapture(comboOf("priority"), () =>
    json(500, { error: { message: "boom" } }, "conn-failing")
  );
  assert.equal(seen.failed?.length, 1, "the priority loop must emit combo.target.failed");
  assert.equal(seen.failed?.[0]?.connectionId, "conn-failing");
});

const STALL_FLAG = "OMNIROUTE_AGENTIC_STALL_FAILOVER";
const STALL_TOOL_TAIL_BODY = {
  model: "x",
  tools: [{ type: "function", function: { name: "read_file" } }],
  messages: [
    { role: "user", content: "fix the bug" },
    { role: "assistant", content: null, tool_calls: [{ id: "c1" }] },
    { role: "tool", tool_call_id: "c1", content: "file contents" },
  ],
};

function stalledJsonAnswer(selected?: string) {
  return json(
    200,
    {
      id: "stall",
      object: "chat.completion",
      choices: [
        {
          index: 0,
          message: { role: "assistant", content: "Silent retry succeeded" },
          finish_reason: "stop",
        },
      ],
    },
    selected
  );
}

function toolCallJsonAnswer() {
  return json(200, {
    id: "tool",
    object: "chat.completion",
    choices: [
      {
        index: 0,
        message: {
          role: "assistant",
          content: null,
          tool_calls: [{ id: "c2", function: { name: "read_file", arguments: "{}" } }],
        },
        finish_reason: "tool_calls",
      },
    ],
  });
}

function twoTargetComboOf(strategy: string) {
  const name = `live-18374-stall-${strategy}-${Math.random().toString(16).slice(2)}`;
  return {
    name,
    strategy,
    config: { maxRetries: 0, retryDelayMs: 0, disableSessionStickiness: true },
    models: [
      { kind: "model", provider: "codex", providerId: "codex", model: "m-a", id: `${name}-0` },
      { kind: "model", provider: "codex", providerId: "codex", model: "m-b", id: `${name}-1` },
    ],
  };
}

test("round-robin: an agentic-stall failure carries the account that stalled", async () => {
  const previousFlag = process.env[STALL_FLAG];
  process.env[STALL_FLAG] = "1";
  try {
    const seen = await runAndCapture(
      twoTargetComboOf("round-robin"),
      (_model, call) => (call === 1 ? stalledJsonAnswer("conn-stalled") : toolCallJsonAnswer()),
      STALL_TOOL_TAIL_BODY
    );
    const stallFailure = seen.failed?.find((event) => event.error?.includes("narration"));
    assert.ok(stallFailure, "the stall must surface as a combo.target.failed event");
    assert.equal(stallFailure.connectionId, "conn-stalled");
  } finally {
    if (previousFlag === undefined) delete process.env[STALL_FLAG];
    else process.env[STALL_FLAG] = previousFlag;
  }
});

test("priority: a hedge-cancelled attempt settles as cancelled, never as failed", async () => {
  // A hedge loser superseded by a sibling is not a failure (#599 sentinel): the live
  // graph must settle the target as cancelled/skipped, not paint it as an error.
  const combo = comboOf("priority", "conn-hedged");
  const seen = await runAndCapture(combo, () =>
    json(599, { error: { code: "hedge_cancelled", message: "superseded by a sibling" } })
  );

  assert.equal(
    seen.failed?.length ?? 0,
    0,
    "a hedge-cancelled attempt must never be published as a target failure"
  );
  assert.equal(
    seen.cancelled?.length,
    1,
    "the cancelled target still needs a settlement event so it does not spin forever"
  );
  assert.equal(seen.cancelled?.[0]?.connectionId, "conn-hedged");
});

test("priority: a client disconnect settles as cancelled, never as failed", async () => {
  const seen = await runAndCapture(comboOf("priority", "conn-client-gone"), () =>
    json(499, { error: { message: "Client disconnected" } })
  );
  assert.equal(seen.failed, undefined, "the account did not fail");
  assert.equal(seen.cancelled?.length, 1);
  assert.equal(seen.cancelled?.[0]?.connectionId, "conn-client-gone");
});

test("WS frame mapping keeps connectionId on all four event kinds", () => {
  const data = {
    comboName: "c",
    targetIndex: 0,
    provider: "p",
    model: "m",
    latencyMs: 1,
    error: "e",
    strategy: "priority",
    connectionId: "conn-ws",
  };
  for (const [event, type] of [
    ["combo.target.attempt", "attempt"],
    ["combo.target.succeeded", "succeeded"],
    ["combo.target.failed", "failed"],
    ["combo.target.cancelled", "cancelled"],
  ] as const) {
    const mapped = toLiveComboEvent({ channel: "combo", event, data, timestamp: 7 } as never);
    assert.equal(mapped?.type, type);
    assert.equal(mapped?.connectionId, "conn-ws");
    assert.equal(mapped?.timestamp, 7);
  }
  assert.equal(
    toLiveComboEvent({ channel: "combo", event: "other", data, timestamp: 7 } as never),
    null
  );
});
