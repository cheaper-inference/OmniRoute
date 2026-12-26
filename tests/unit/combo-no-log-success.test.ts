// A combo with Logging off keeps the request and response text out of call_logs when the request
// succeeds, streaming or not. The setting is read off the combo that served the request, so a
// combo that merely shares a provider's name does not silence direct calls to that provider.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("combo-no-log-success");
const {
  BaseExecutor,
  buildClaudeResponse,
  buildOpenAIResponse,
  buildRequest,
  combosDb,
  handleChat,
  resetStorage,
  seedConnection,
} = harness;
const callLogs = await import("../../src/lib/usage/callLogs.ts");
const { SELF_HOP_HEADER, ownListenerSelfHopToken } =
  await import("../../open-sse/utils/selfHop.ts");

const config = (noLog: boolean) => ({ maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0, noLog });

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await resetStorage();
});
test.after(async () => {
  await harness.cleanup();
});

type LogDetail = { status?: number; comboName?: string | null };

function streamedReply(text: string): Response {
  const chunk = (delta: Record<string, unknown>, finishReason: string | null) =>
    `data: ${JSON.stringify({
      id: "chatcmpl_stream",
      object: "chat.completion.chunk",
      created: 1,
      model: "gpt-4o-mini",
      choices: [{ index: 0, delta, finish_reason: finishReason }],
    })}\n\n`;
  return new Response(
    chunk({ role: "assistant", content: text }, null) + chunk({}, "stop") + "data: [DONE]\n\n",
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
}

/** Sends one chat request and returns every stored call_logs row once the 200 is recorded. */
async function logsOfSuccess(
  model: string,
  prompt: string,
  { stream = false, headers = {} }: { stream?: boolean; headers?: Record<string, string> } = {}
): Promise<LogDetail[]> {
  const response = await handleChat(
    buildRequest({
      headers,
      body: { model, stream, messages: [{ role: "user", content: prompt }] },
    })
  );
  const text = await response.text();
  assert.equal(response.status, 200, text);

  const logs = await harness.waitFor(async () => {
    await callLogs.waitForCallLogSaves(5_000);
    const rows = (await callLogs.getCallLogs({ limit: 20 })) as Array<{ id: string }>;
    const details = (await Promise.all(
      rows.map(({ id }) => callLogs.getCallLogById(id))
    )) as LogDetail[];
    return details.some((log) => log.status === 200) ? details : null;
  }, 10_000);
  assert.ok(logs, "the successful request is recorded");
  return logs;
}

for (const stream of [false, true]) {
  const mode = stream ? "streaming" : "non-streaming";

  for (const noLog of [true, false]) {
    const state = noLog ? "off" : "on";

    test(`${mode}: a successful request through a combo with Logging ${state}`, async () => {
      const prompt = `combo-prompt-${mode}-${state}`;
      const answer = `combo-answer-${mode}-${state}`;
      await seedConnection("openai");
      await combosDb.createCombo({
        name: "served-combo",
        strategy: "priority",
        config: config(noLog),
        models: ["openai/gpt-4o-mini"],
      });
      globalThis.fetch = async () => (stream ? streamedReply(answer) : buildOpenAIResponse(answer));

      const logs = await logsOfSuccess("served-combo", prompt, { stream });

      assert.ok(logs.some((log) => log.comboName === "served-combo" && log.status === 200));
      const stored = JSON.stringify(logs);
      assert.equal(stored.includes(prompt), !noLog, "request text");
      assert.equal(stored.includes(answer), !noLog, "response text");
    });
  }
}

for (const noLog of [true, false]) {
  const state = noLog ? "off" : "on";

  test(`an auto/ target follows a combo with Logging ${state}`, async () => {
    const prompt = `auto-target-prompt-${state}`;
    const answer = `auto-target-answer-${state}`;
    await seedConnection("openai");
    // The outer combo hands "auto/fast" to handleSingleModelChat, which runs it as a combo of its
    // own that has no Logging setting (same setup as chat-safetynet-reqid-6097.test.ts).
    await combosDb.createCombo({
      name: "outer-combo",
      strategy: "priority",
      config: config(noLog),
      models: [{ provider: "auto", model: "fast" }],
    });
    globalThis.fetch = async () => buildOpenAIResponse(answer);

    const logs = await logsOfSuccess("outer-combo", prompt, {
      // The live-test mark skips the availability check, so the target is always attempted.
      headers: {
        "X-Internal-Test": "combo-health-check",
        [SELF_HOP_HEADER]: ownListenerSelfHopToken(),
      },
    });

    assert.ok(
      logs.some((log) => log.status === 200 && /^auto\b/i.test(log.comboName ?? "")),
      "the auto route served the request"
    );
    const stored = JSON.stringify(logs);
    assert.equal(stored.includes(prompt), !noLog, "request text");
    assert.equal(stored.includes(answer), !noLog, "response text");
  });
}

test("a combo named like a provider does not silence direct calls to that provider", async () => {
  const prompt = "direct-provider-prompt";
  await seedConnection("openai");
  await combosDb.createCombo({
    name: "openai",
    strategy: "priority",
    config: config(true),
    models: ["openai/gpt-4o-mini"],
  });
  globalThis.fetch = async () => buildOpenAIResponse("direct-provider-answer");

  const logs = await logsOfSuccess("openai/gpt-4o-mini", prompt);

  assert.ok(JSON.stringify(logs).includes(prompt), "a direct call is logged as usual");
});

test("a combo renamed while its request runs keeps its own Logging setting", async () => {
  const prompt = "renamed-combo-prompt";
  await seedConnection("openai");
  await seedConnection("claude");
  const combo = await combosDb.createCombo({
    name: "before-rename",
    strategy: "priority",
    config: config(true),
    models: ["openai/gpt-4o-mini", "claude/claude-sonnet-4-6"],
  });
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    if (calls > 1) return buildClaudeResponse("renamed-combo-answer");
    await combosDb.updateCombo(String(combo.id), { name: "after-rename" });
    return Response.json({ error: { message: "first target down" } }, { status: 503 });
  };

  const logs = await logsOfSuccess("before-rename", prompt);

  assert.equal(calls, 2, "the second target serves the request after the rename");
  assert.equal(JSON.stringify(logs).includes(prompt), false);
});
