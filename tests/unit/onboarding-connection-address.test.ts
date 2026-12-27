/**
 * The first-run wizard saves the address of a new connection in `providerSpecificData.baseUrl`.
 * Each provider that asks for one must work there: the key is checked and the chat answered at the
 * saved address.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";
import { createComboRoutingHarness } from "../integration/_comboRoutingHarness.ts";

settleConnectionFollowUpsAfterEachTest();

const h = await createComboRoutingHarness("onboarding-connection-address");
const providersRoute = await import("../../src/app/api/providers/route.ts");
const testRoute = await import("../../src/app/api/providers/[id]/test/route.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/handler.ts");

const GATEWAY = "https://gateway.example.com";
const KEY = "sk-test-0000";
const CARDS = [
  { provider: "openai", model: "gpt-4o", address: "/v1" },
  { provider: "anthropic", model: "claude-sonnet-4-5", address: "/v1/messages" },
  { provider: "groq", model: "llama-3.3-70b-versatile", address: "/openai/v1" },
  { provider: "mistral", model: "mistral-large-latest", address: "/v1" },
];

function post(path: string, body: unknown) {
  return new Request(`http://localhost${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

test.beforeEach(async () => {
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.resetStorage();
});

test.after(async () => {
  await h.cleanup();
});

for (const { provider, model, address } of CARDS) {
  test(`a connection of ${provider} works at the address saved for it`, async () => {
    const called = new Set<string>();
    // The key is the gateway's own: the provider's site refuses it.
    globalThis.fetch = async (input: string | URL | Request, init?: RequestInit) => {
      const request = new Request(input, init);
      const { origin, pathname } = new URL(request.url);
      called.add(origin + pathname);
      const key = request.headers.get("x-api-key") ?? request.headers.get("authorization");
      if (origin !== GATEWAY || !key?.endsWith(KEY)) return h.failure(401);
      return provider === "anthropic" ? h.buildClaudeResponse("ok") : h.buildOpenAIResponse("ok");
    };

    // The three calls of the wizard: add, test, and then the first chat.
    const created = await providersRoute.POST(
      post("/api/providers", {
        provider,
        name: provider,
        apiKey: KEY,
        isActive: true,
        providerSpecificData: { baseUrl: GATEWAY + address },
      })
    );
    assert.equal(created.status, 201);
    const { id } = (await created.json()).connection;
    const tested = await testRoute.POST(post(`/api/providers/${id}/test`, {}), {
      params: Promise.resolve({ id }),
    });
    const verdict = await tested.json();
    assert.equal(verdict.valid, true, JSON.stringify(verdict));
    const root = GATEWAY + address.replace("/messages", "");
    const chatUrl = root + (provider === "anthropic" ? "/messages" : "/chat/completions");
    for (const url of called) assert.ok([chatUrl, `${root}/models`].includes(url), url);
    called.clear();

    const answer = await chatRoute.POST(
      post("/api/v1/chat/completions", {
        model: `${provider}/${model}`,
        stream: false,
        messages: [{ role: "user", content: "hi" }],
      })
    );

    assert.equal(answer.status, 200, await answer.text());
    assert.deepEqual([...called], [chatUrl]);
  });
}
