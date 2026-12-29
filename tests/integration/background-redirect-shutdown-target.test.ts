import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("background-redirect-shutdown");
const { clearAllModelLockouts, getAllModelLockouts } =
  await import("../../open-sse/services/accountFallback.ts");
const { __setModelLifecycleClockForTests } =
  await import("../../open-sse/services/modelLifecycle.ts");
const { PUT } = await import("../../src/app/api/settings/background-degradation/route.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");

let sent: string[] = [];

async function ask(system?: string) {
  sent = [];
  const response = await harness.handleChat(
    harness.buildRequest({
      body: {
        model: "openai/gpt-5.1",
        messages: [
          ...(system ? [{ role: "system", content: system }] : []),
          { role: "user", content: "hi there" },
        ],
        stream: false,
      },
    })
  );
  await response.text();
  return { status: response.status, sent };
}

async function saveInDashboard(degradationMap: Record<string, string>) {
  const response = await PUT(
    new Request("http://localhost/api/settings/background-degradation", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ enabled: true, degradationMap }),
    })
  );
  assert.equal(response.status, 200);
}

test.beforeEach(async () => {
  await harness.resetStorage();
  clearAllModelLockouts();
  __setModelLifecycleClockForTests(() => Date.parse("2026-12-26T12:00:00Z"));
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const { pathname } = new URL(input instanceof Request ? input.url : String(input));
    if (!/completions|responses/.test(pathname)) return new Response(null, { status: 404 });
    const { model } = JSON.parse(String(init?.body));
    sent.push(model);
    return harness.buildOpenAIResponse("ok", model);
  }) as typeof fetch;
  const connection = await harness.seedConnection("openai");
  await replaceSyncedAvailableModelsForConnection(
    "openai",
    connection.id,
    ["gpt-5.1", "gpt-5.4-mini"].map((id) => ({ id, name: id, source: "imported" }))
  );
});

test.after(async () => {
  __setModelLifecycleClockForTests(null);
  await harness.cleanup();
});

test("a title request keeps its own model once OpenAI has shut the cheaper one down", async () => {
  await saveInDashboard({ "gpt-5.1": "gpt-5-mini" });

  assert.deepEqual(await ask("Generate a title for this chat"), { status: 200, sent: ["gpt-5.1"] });
  assert.deepEqual(await ask(), { status: 200, sent: ["gpt-5.1"] }, "chat keeps its model");
  assert.deepEqual(getAllModelLockouts(), []);
});

test("a chat request answers right after a title request", async () => {
  await saveInDashboard({ "gpt-5.1": "gpt-5-mini" });

  await ask("Generate a title for this chat");
  assert.deepEqual(await ask(), { status: 200, sent: ["gpt-5.1"] });
});

test("a title request still goes to a cheaper model that works", async () => {
  await saveInDashboard({ "gpt-5.1": "gpt-5.4-mini" });

  assert.deepEqual(await ask("Generate a title for this chat"), {
    status: 200,
    sent: ["gpt-5.4-mini"],
  });
});
