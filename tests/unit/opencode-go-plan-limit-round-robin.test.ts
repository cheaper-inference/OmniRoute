import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("go-plan-limit-round-robin");
const { buildOpenAIResponse, buildRequest, combosDb, handleChat, seedConnection } = harness;
const providersDb = await import("../../src/lib/db/providers.ts");

const planLimitResponse = (window: string) =>
  Response.json(
    { error: { message: `OpenCode Go usage limit reached (${window}). Turn on Use balance.` } },
    { status: 429 }
  );

test.beforeEach(async () => {
  await harness.resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

test("a round-robin step serves one OpenCode Go account while the other waits for its monthly reset", async () => {
  const fiveHour = await seedConnection("opencode-go", {
    name: "go-5-hour",
    apiKey: "key-5-hour",
    priority: 1,
  });
  await seedConnection("opencode-go", { name: "go-monthly", apiKey: "key-monthly", priority: 2 });
  // One step without a pinned account: both accounts share its concurrency gate.
  await combosDb.createCombo({
    name: "go-rr",
    strategy: "round-robin",
    config: { maxRetries: 0, queueTimeoutMs: 200 },
    models: ["opencode-go/glm-5.2"],
  });

  let fiveHourWindowIsOver = false;
  const calls: string[] = [];
  globalThis.fetch = async (input, init) => {
    const { headers } = input instanceof Request ? input : new Request(input, init);
    const isMonthly = [...headers.values()].some((value) => value.includes("key-monthly"));
    calls.push(isMonthly ? "go-monthly" : "go-5-hour");
    if (isMonthly) return planLimitResponse("monthly, resets in 9d 7h");
    if (!fiveHourWindowIsOver) return planLimitResponse("5-hour, resets in 3h 34m");
    return buildOpenAIResponse("served", "glm-5.2");
  };
  const ask = (content: string) =>
    handleChat(
      buildRequest({
        body: { model: "go-rr", stream: false, messages: [{ role: "user", content }] },
      })
    );

  assert.equal((await ask("first question")).status, 429);
  assert.deepEqual(calls.splice(0), ["go-5-hour", "go-monthly"]);

  fiveHourWindowIsOver = true;
  await providersDb.updateProviderConnection(fiveHour.id, {
    rateLimitedUntil: null,
    testStatus: "active",
  });

  const response = await ask("second question");
  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual(calls, ["go-5-hour"]);
});
