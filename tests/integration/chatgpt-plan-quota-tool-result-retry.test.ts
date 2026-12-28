/**
 * #23854 — A streaming request that carries a tool result, with account A out of plan quota and
 * account B healthy. ChatGPT refuses inside the 200 stream, and the empty-turn retry is on for this
 * request: it has to pause A and send the same turn to B, so that the client gets an answer.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

process.env.STORAGE_ENCRYPTION_KEY ||= "test-chatgpt-tool-result-key-0123456789";
const harness = await createChatPipelineHarness("chatgpt-plan-quota-tool-result-retry");
const { createProviderConnection, getProviderConnectionById } =
  await import("../../src/lib/db/providers.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { CHATGPT_ISSUER, CHATGPT_PLAN_SCOPE } = await import("../../open-sse/config/chatgpt.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");

const MODELS = ["gpt-6.2-sol"];
const REPLY = "served by the other account";
const QUOTA = {
  type: "invalid_request_error",
  code: "subscription_sharing_usage_limit_exceeded",
  message:
    "The ChatGPT user has reached their Subscription Sharing usage limit. Ask the user to try again after their usage limit resets or use an API key instead.",
};

function eventStream(events: Array<Record<string, unknown>>): Response {
  const text = events.map((event) => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`);
  return new Response(text.join(""), { headers: { "content-type": "text/event-stream" } });
}

const RESPONSE = { id: "resp_1", object: "response", output: [] as unknown[] };
const refusal = () =>
  eventStream([
    { type: "response.failed", response: { ...RESPONSE, status: "failed", error: QUOTA } },
  ]);

function answer(): Response {
  const part = { type: "output_text", text: REPLY, annotations: [] };
  const item = { id: "msg_1", type: "message", role: "assistant", content: [part] };
  const at = { item_id: "msg_1", output_index: 0, content_index: 0 };
  const usage = { input_tokens: 5, output_tokens: 5, total_tokens: 10 };
  return eventStream([
    { type: "response.created", response: { ...RESPONSE, status: "in_progress" } },
    { type: "response.output_item.added", output_index: 0, item: { ...item, content: [] } },
    { type: "response.content_part.added", ...at, part: { ...part, text: "" } },
    { type: "response.output_text.delta", ...at, delta: REPLY },
    { type: "response.output_text.done", ...at, text: REPLY },
    { type: "response.output_item.done", output_index: 0, item: { ...item, status: "completed" } },
    {
      type: "response.completed",
      response: { ...RESPONSE, status: "completed", output: [item], usage },
    },
  ]);
}

async function seedAccount(index: number) {
  const connection = await createProviderConnection({
    provider: "chatgpt",
    authType: "oauth",
    name: `account-${index}`,
    email: `account-${index}@example.test`,
    accessToken: `token-${index}`,
    refreshToken: `refresh-${index}`,
    expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
    isActive: true,
    testStatus: "active",
    priority: index,
    providerSpecificData: {
      issuer: CHATGPT_ISSUER,
      subject: `subject-${index}`,
      clientId: "app-test",
      scopes: [CHATGPT_PLAN_SCOPE],
    },
  });
  await replaceSyncedAvailableModelsForConnection(
    "chatgpt",
    String(connection.id),
    MODELS.map((model) => ({ id: model, name: model, source: "imported" }))
  );
  return String(connection.id);
}

const TOOL_TURN = [
  { role: "user", content: "What is the weather?" },
  {
    role: "assistant",
    content: [{ type: "tool_use", id: "call_1", name: "get_weather", input: {} }],
  },
  { role: "user", content: [{ type: "tool_result", tool_use_id: "call_1", content: "sunny" }] },
];

/** Sends one streaming request with a tool result; returns the accounts asked and the answer. */
async function sendToolResult(model: string, accounts: number) {
  await harness.resetStorage();
  clearAllModelLockouts();
  harness.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  const ids: string[] = [];
  for (let index = 1; index <= accounts; index++) ids.push(await seedAccount(index));
  await harness.combosDb.createCombo({
    name: "one-step",
    strategy: "priority",
    config: { retryDelayMs: 0, fallbackDelayMs: 0 },
    models: [`chatgpt/${MODELS[0]}`],
  });
  const asked: string[] = [];
  globalThis.fetch = (async (_url: RequestInfo | URL, init?: RequestInit) => {
    const spent = new Headers(init?.headers).get("authorization") === "Bearer token-1";
    asked.push(spent ? "spent" : "healthy");
    return spent ? refusal() : answer();
  }) as typeof fetch;
  const response: Response = await harness.handleChat(
    harness.buildRequest({
      url: "http://localhost/v1/messages",
      headers: { "anthropic-version": "2023-06-01" },
      body: {
        model,
        max_tokens: 64,
        stream: true,
        tools: [{ name: "get_weather", input_schema: { type: "object", properties: {} } }],
        messages: TOOL_TURN,
      },
    })
  );
  const text = await response.text();
  await new Promise((resolve) => setTimeout(resolve, 200));
  const rows = await Promise.all(ids.map((id) => getProviderConnectionById(id)));
  return { asked, text, paused: rows.map((row) => Boolean(row?.rateLimitedUntil)) };
}

test.after(() => harness.cleanup());

for (const model of [`chatgpt/${MODELS[0]}`, "one-step"]) {
  test(`#23854 ${model}: the other account answers the request that finds the limit`, async () => {
    const result = await sendToolResult(model, 2);
    assert.deepEqual(result.asked, ["spent", "healthy"]);
    assert.ok(result.text.includes(REPLY), result.text.slice(0, 400));
    assert.deepEqual(result.paused, [true, false]);
  });
}

test("#23854 a single spent account is asked once and the client gets the error", async () => {
  const result = await sendToolResult(`chatgpt/${MODELS[0]}`, 1);
  assert.deepEqual(result.asked, ["spent"]);
  assert.match(result.text, /event: error/);
  assert.deepEqual(result.paused, [true]);
});
