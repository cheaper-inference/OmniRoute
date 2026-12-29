import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-suggestion-combo-24336-"));
process.env.DATA_DIR = dataDir;
process.env.REQUIRE_API_KEY = "false";
process.env.API_KEY_SECRET = "test-suggestion-combo-24336-secret";
process.env.CLAUDE_CODE_LOCAL_SUGGESTION_ENABLED = "true";

const { handleBypassRequest } = await import("../../open-sse/utils/bypassHandler.ts");
const { handleComboChat, validateResponseQuality } =
  await import("../../open-sse/services/combo.ts");
const { hasTrustedEmptyTurn, inheritEmptyTurnPolicy } =
  await import("../../open-sse/utils/emptyTurnPolicy.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const messagesRoute = await import("../../src/app/api/v1/messages/route.ts");

const originalFetch = globalThis.fetch;

test.after(async () => {
  globalThis.fetch = originalFetch;
  await (await import("../../src/lib/usage/callLogs.ts")).closeCallLogSaves(5000);
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const SUGGESTION = "[SUGGESTION MODE: Suggest what the user might naturally type next.]";
const log = { info() {}, warn() {}, debug() {}, error() {} };

function suggestionBody(stream: boolean) {
  return {
    max_tokens: 64,
    system: "You are Claude Code.",
    stream,
    tools: [{ name: "Bash" }],
    messages: [
      { role: "user", content: [{ type: "text", text: "fix the bug" }] },
      { role: "assistant", content: [{ type: "text", text: "done" }] },
      { role: "user", content: [{ type: "text", text: SUGGESTION }] },
    ],
  };
}

function suggestionCombo() {
  return {
    name: "suggestion-combo-24336",
    strategy: "priority",
    models: [{ model: "anthropic/claude-sonnet-4-6" }],
  };
}

test("#24336: the local empty suggestion reply passes combo quality validation for both stream modes", async () => {
  for (const stream of [true, false]) {
    const bypass = handleBypassRequest(suggestionBody(stream), "claude-x", "claude-cli/2.1.89");
    assert.ok(bypass, "suggestion-mode request must be answered locally");
    assert.equal(hasTrustedEmptyTurn(bypass.response), true);

    const verdict = await validateResponseQuality(
      bypass.response.clone(),
      stream,
      log,
      null,
      null,
      () => hasTrustedEmptyTurn(bypass.response)
    );
    assert.equal(verdict.valid, true, `stream=${stream} reason=${verdict.reason}`);
    await verdict.clonedResponse?.body?.cancel().catch(() => {});
  }
});

test("#24336: a combo returns the local empty suggestion reply instead of 502", async () => {
  for (const stream of [true, false]) {
    let dispatched = 0;
    const response = await handleComboChat({
      body: { ...suggestionBody(stream), model: "suggestion-combo-24336" },
      combo: suggestionCombo(),
      handleSingleModel: async (body: Record<string, unknown>) => {
        dispatched++;
        const bypass = handleBypassRequest(body, "claude-x", "claude-cli/2.1.89");
        assert.ok(bypass);
        return bypass.response;
      },
      log,
      settings: {},
      allCombos: [],
    });

    assert.equal(response.status, 200, `stream=${stream} must not be rejected as 502`);
    assert.equal(dispatched, 1);
    const body = await response.text();
    if (stream) {
      assert.match(body, /event: message_start/);
      assert.match(body, /event: message_stop/);
      assert.doesNotMatch(body, /content_block_start/);
    } else {
      const payload = JSON.parse(body) as { content: unknown[]; stop_reason: string };
      assert.deepEqual(payload.content, []);
      assert.equal(payload.stop_reason, "end_turn");
    }
  }
});

test("#24336: response wrappers inherit the synthetic empty-turn trust", async () => {
  const bypass = handleBypassRequest(suggestionBody(true), "claude-x", "claude-cli/2.1.89");
  assert.ok(bypass);
  const wrapped = inheritEmptyTurnPolicy(
    bypass.response,
    new Response(bypass.response.body, {
      status: bypass.response.status,
      statusText: bypass.response.statusText,
      headers: bypass.response.headers,
    })
  );
  assert.equal(hasTrustedEmptyTurn(wrapped), true);
});

test("#24336: POST /v1/messages to a combo serves the local empty suggestion reply with no upstream call", async () => {
  await createProviderConnection({
    provider: "claude",
    authType: "apikey",
    name: "suggestion-combo-claude",
    apiKey: "synthetic-claude-key",
    isActive: true,
    testStatus: "active",
  });
  await createCombo({
    name: "suggestion-messages-combo",
    strategy: "priority",
    models: [{ model: "claude/claude-sonnet-4-6" }],
  });

  let upstreamCalls = 0;
  globalThis.fetch = async () => {
    upstreamCalls++;
    throw new Error("the local suggestion reply must not call a provider");
  };

  const response = await messagesRoute.POST(
    new Request("http://localhost/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "anthropic-version": "2023-06-01",
        "user-agent": "claude-cli/2.1.89",
      },
      body: JSON.stringify({
        ...suggestionBody(true),
        model: "suggestion-messages-combo",
      }),
    })
  );

  assert.equal(response.status, 200);
  assert.equal(upstreamCalls, 0);
  const body = await response.text();
  assert.match(body, /event: message_start/);
  assert.match(body, /event: message_stop/);
  assert.doesNotMatch(body, /content_block_start/);
});

test("#24336: an untrusted empty Claude lifecycle still fails combo quality validation", async () => {
  const events = [
    `event: message_start\ndata: ${JSON.stringify({
      type: "message_start",
      message: { id: "msg_untrusted", type: "message", role: "assistant", content: [] },
    })}`,
    "",
    `event: message_delta\ndata: ${JSON.stringify({
      type: "message_delta",
      delta: { stop_reason: "end_turn" },
    })}`,
    "",
    `event: message_stop\ndata: ${JSON.stringify({ type: "message_stop" })}`,
    "",
  ].join("\n");
  const response = new Response(events, {
    status: 200,
    headers: { "content-type": "text/event-stream" },
  });
  assert.equal(hasTrustedEmptyTurn(response), false);
  const verdict = await validateResponseQuality(response, true, log);
  assert.equal(verdict.valid, false);
  assert.equal(verdict.reason, "streaming empty content block");
});
