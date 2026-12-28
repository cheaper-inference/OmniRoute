import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

process.env.PII_REDACTION_ENABLED = "true";
process.env.PII_REVERSIBLE_VAULT_ENABLED = "true";
const harness = await createChatPipelineHarness("hardware-chat");
const { configureHardwarePrivacy } = await import("../../src/lib/guardrails/registry.ts");
const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
const { closeCallLogArtifactWriter } = await import("../../src/lib/usage/callLogArtifactWriter.ts");
const model = "gpt-4.1";
const spec = "ZX9000 REG_MODE 0x1FAB MODE[7:0]";

test.after(async () => {
  configureHardwarePrivacy(null);
  flushProxyLogsSync();
  await harness.callLogsDb.waitForCallLogSaves(10000);
  await closeCallLogArtifactWriter();
  await harness.cleanup();
});

test("full chat path masks upstream, restores text and does not reuse or retain request bodies", async (t) => {
  configureHardwarePrivacy({ skus: ["ZX9000"], references: [] });
  await harness.settingsDb.updateSettings({
    requestRetry: 0,
    maxRetryIntervalSec: 0,
    semanticCacheEnabled: true,
  });
  await harness.seedConnection("openai");
  // This case needs no account identity or asynchronous account rewards.
  let count = 0;
  t.mock.method(globalThis, "fetch", async (_url: unknown, init?: RequestInit) => {
    const body = JSON.parse(String(init?.body));
    count++;
    const value = body.messages.at(-1).content;
    assert.ok(!JSON.stringify(body).includes("ZX9000"));
    assert.ok(value.includes("PII_HW_SPEC"));
    return harness.buildOpenAIResponse(value, model);
  });
  for (let i = 0; i < 2; i++) {
    const response = await harness.handleChat(
      harness.buildRequest({
        headers: { "x-opencode-session": "synthetic-one" },
        body: {
          model: "openai/" + model,
          stream: false,
          temperature: 0,
          messages: [{ role: "user", content: spec }],
        },
      })
    );
    assert.equal(response.status, 200);
    assert.equal((await response.json()).choices[0].message.content, spec);
  }
  assert.equal(count, 2);
  const cache = harness.semanticCacheModule.getCacheStats();
  assert.equal(cache.memoryEntries, 0);
  assert.equal(cache.dbEntries, 0);
  assert.ok(await harness.callLogsDb.waitForCallLogSaves(10000));
  const rows = harness.core
    .getDbInstance()
    .prepare("SELECT * FROM call_logs WHERE status = 200")
    .all() as Record<string, unknown>[];
  assert.ok(rows.length >= 2);
  for (const row of rows) {
    assert.equal(row.detail_state, "none");
    assert.ok(!JSON.stringify(row).includes("ZX9000"));
  }
});

test("a streamed combo restores exact reply text but not copied tool arguments", async (t) => {
  configureHardwarePrivacy({ skus: ["ZX9000"], references: [] });
  await harness.combosDb.createCombo({
    name: "private-stream",
    strategy: "priority",
    models: ["openai/" + model],
  });
  let marker = "";
  let sends = 0;
  t.mock.method(globalThis, "fetch", async (_url: unknown, init?: RequestInit) => {
    sends++;
    const body = JSON.parse(String(init?.body));
    marker = body.messages.at(-1).content;
    assert.match(marker, /^<<PII_HW_SPEC_[A-Z0-9_]+>>$/);
    assert.equal(body.stream, true);
    const chunk = (delta: object, finish: string | null = null) =>
      "data: " +
      JSON.stringify({
        id: "chatcmpl-private",
        model,
        object: "chat.completion.chunk",
        choices: [{ index: 0, delta, finish_reason: finish }],
      }) +
      "\n\n";
    const stream =
      chunk({ role: "assistant", content: "answer: " + marker.slice(0, 11) }) +
      chunk({ content: marker.slice(11) }) +
      chunk({
        tool_calls: [
          {
            index: 0,
            id: "call_a",
            type: "function",
            function: {
              name: "preview",
              arguments: JSON.stringify({ text: marker }),
            },
          },
        ],
      }) +
      chunk({}, "tool_calls") +
      "data: [DONE]\n\n";
    return new Response(stream, { headers: { "content-type": "text/event-stream" } });
  });
  const response = await harness.handleChat(
    harness.buildRequest({
      headers: { "x-opencode-session": "synthetic-stream" },
      body: {
        model: "private-stream",
        stream: true,
        messages: [{ role: "user", content: spec }],
        tools: [
          {
            type: "function",
            function: {
              name: "preview",
              parameters: {
                type: "object",
                properties: { text: { type: "string" } },
              },
            },
          },
        ],
      },
    })
  );
  const data = await response.text();
  assert.equal(response.status, 200);
  assert.equal(sends, 1);
  assert.match(data, /data: \[DONE\]/);
  const chunks = data
    .split(/\r?\n/)
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)).choices?.[0])
    .filter(Boolean);
  assert.equal(chunks.map((c) => c.delta?.content ?? "").join(""), "answer: " + spec);
  assert.equal(chunks.at(-1).finish_reason, "tool_calls");
  const args = chunks.map((c) => c.delta?.tool_calls?.[0]?.function?.arguments ?? "").join("");
  assert.deepEqual(JSON.parse(args), { text: marker });
});

for (const loseScope of [false, true])
  for (const fail of [false, true]) {
    test(`stream completion privacy after handoff, detached=${loseScope} failure=${fail}`, async (t) => {
      const flags = await import("../../src/lib/db/featureFlags.ts");
      const { currentHardwareScope } = await import("../../open-sse/utils/hardwareScope.ts");
      type AsyncLocalStorage<T> = import("node:async_hooks").AsyncLocalStorage<T>;
      const store = (globalThis as unknown as Record<symbol, AsyncLocalStorage<unknown>>)[
        Symbol.for("omniroute.hardware.request.v1")
      ];
      assert.ok(store);
      flags.setFeatureFlagOverride("AGENT_SESSION_MESSAGES_ENABLED", "true");
      t.after(() => {
        flags.removeFeatureFlagOverride("AGENT_SESSION_MESSAGES_ENABLED");
      });
      configureHardwarePrivacy({ skus: ["ZX9000"], references: [] });
      const label = `demo-${Number(loseScope)}-${Number(fail)}`;
      // A prior failed stream can have put its connection in cooldown.
      const connection = await harness.seedConnection("openai", { name: label });
      assert.ok(connection);
      const key = await harness.seedApiKey({ name: label, allowedConnections: [connection.id] });
      const id = key.id;
      const prompt = "synthetic turn " + label;
      const body = { model, stream: true, messages: [{ role: "user", content: prompt }] };
      const shape = (delta: object, finish: string | null = null) => ({
        id: "chatcmpl-" + label,
        model,
        object: "chat.completion.chunk",
        choices: [{ index: 0, delta, finish_reason: finish }],
      });
      const events = [
        shape({ role: "assistant", content: "test response" }),
        ...(fail
          ? [
              {
                error: {
                  message: "synthetic final error",
                  type: "api_error",
                  code: "server_error",
                },
              },
            ]
          : [
              shape({}, "stop"),
              {
                ...shape({}),
                choices: [],
                usage: { prompt_tokens: 5, completion_tokens: 3, total_tokens: 8 },
              },
            ]),
      ];
      let sent = false;
      // Simulate a stream callback that runs after the originating context is gone.
      const read = store.getStore.bind(store);
      if (loseScope) t.mock.method(store, "getStore", () => (sent ? undefined : read()));
      t.mock.method(globalThis, "fetch", async () => {
        assert.ok(currentHardwareScope());
        sent = true;
        return new Response(
          events.map((v) => "data: " + JSON.stringify(v) + "\n\n").join("") + "data: [DONE]\n\n",
          { headers: { "Content-Type": "text/event-stream" } }
        );
      });
      const db = harness.core.getDbInstance();
      const result = await harness.handleChat(
        harness.buildRequest({
          body: { ...body, model: "openai/" + model },
          authKey: key.key,
          headers: { "x-opencode-session": label },
        })
      );
      assert.ok(sent);
      assert.equal(result.status, 200);
      await result.text();
      for (let i = 0; i < 10; i++) await new Promise<void>((resolve) => setImmediate(resolve));
      assert.ok(await harness.callLogsDb.waitForCallLogSaves(5000));
      const rows = db
        .prepare(
          "SELECT status,error_summary IS NOT NULL AS retained,detail_state FROM call_logs WHERE api_key_id=?"
        )
        .all(id) as Array<{ status: number; retained: number; detail_state: string }>;
      const turns = db
        .prepare("SELECT count(*) AS n FROM agent_session_messages WHERE api_key_id=?")
        .get(id) as { n: number };
      const usage = db
        .prepare("SELECT count(*) AS n FROM usage_history WHERE api_key_id=?")
        .get(id) as { n: number };
      assert.equal(usage.n, 1, "one accounting row");
      assert.ok(rows.every((r) => r.detail_state === "none"));
      assert.ok(
        rows.some((r) => (fail ? r.status >= 400 : r.status === 200)),
        "status precondition"
      );

      if (fail) {
        const lastError = await harness.waitFor(() => {
          const row = db
            .prepare("SELECT last_error FROM provider_connections WHERE id = ?")
            .get(connection.id) as { last_error: string | null };
          return row.last_error;
        });
        assert.equal(lastError, "Provider request failed");
      }
      assert.equal(turns.n, 0, "turn retained");
      assert.ok(
        rows.every((r) => !r.retained),
        "error retained"
      );
    });
  }
