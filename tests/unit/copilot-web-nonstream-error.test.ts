// Without streaming, a Copilot turn that fails before any text must be an error. It used to be a
// 200 with "(empty response)", so a combo stopped there instead of using its next model.
import test from "node:test";
import assert from "node:assert/strict";

import { CopilotWebExecutor } from "../../open-sse/executors/copilot-web.ts";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("copilot-web-nonstream-error");
const { buildOpenAIResponse, buildRequest, combosDb, handleChat, seedApiKey, seedConnection } =
  harness;

const realFetch = globalThis.fetch;
const realWebSocket = Object.getOwnPropertyDescriptor(globalThis, "WebSocket")!;
let modelsCalled: string[] = [];

test.beforeEach(async () => {
  await harness.resetStorage();
  modelsCalled = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    if (url.hostname === "copilot.microsoft.com") {
      return Response.json({ id: "c1", currentConversationId: "c1", remainingTurns: 50 });
    }
    modelsCalled.push(JSON.parse(String(init?.body)).model);
    return buildOpenAIResponse("answer from the next model");
  }) as typeof fetch;
});
test.afterEach(() => {
  globalThis.fetch = realFetch;
  Object.defineProperty(globalThis, "WebSocket", realWebSocket);
});
test.after(() => harness.cleanup());

/** Runs one turn without streaming; the fake socket sends `events` and nothing else. */
async function turn(events: unknown[], signal: AbortSignal | null = null) {
  class Socket {
    onmessage?: (event: MessageEvent) => void;
    constructor() {
      queueMicrotask(() => {
        for (const event of events) {
          this.onmessage?.(new MessageEvent("message", { data: JSON.stringify(event) }));
        }
      });
    }
    close() {}
  }
  Object.defineProperty(globalThis, "WebSocket", { configurable: true, value: Socket });
  const { response } = await new CopilotWebExecutor().execute({
    model: "copilot-pro",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: { apiKey: "test" },
    signal,
    log: null,
  } as never);
  return { status: response.status, body: await response.json() };
}

test("an error before any text is returned as an error", async () => {
  const { status, body } = await turn([{ event: "error", error: "turn refused" }]);
  assert.equal(status, 502);
  assert.equal(body.error.message, "turn refused");
});

test("text received before the error is still returned", async () => {
  const { status, body } = await turn([
    { event: "appendText", text: "partial" },
    { event: "error", error: "connection lost" },
  ]);
  assert.equal(status, 200);
  assert.equal(body.choices[0].message.content, "partial");
});

test("a complete turn without text keeps its answer", async () => {
  const { status, body } = await turn([{ event: "done" }]);
  assert.equal(status, 200);
  assert.equal(body.choices[0].message.content, "(empty response)");
});

test("a turn that the client cancels does not count as a provider failure", async () => {
  const controller = new AbortController();
  const pending = turn([], controller.signal);
  setTimeout(() => controller.abort(), 20);
  assert.equal((await pending).status, 200);
});

test("a combo moves to its next model when a relay cannot carry the Copilot turn", async () => {
  const copilot = await seedConnection("copilot-web", { apiKey: "test" });
  await harness.settingsDb.setProxyForLevel("key", copilot.id, {
    type: "vercel",
    host: "relay.invalid",
    relayAuth: "test",
  });
  await seedConnection("openai", { apiKey: "sk-test" });
  await combosDb.createCombo({
    name: "copilot-then-openai",
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: ["copilot-web/copilot-pro", "openai/gpt-4o-mini"],
  });
  const { key } = await seedApiKey();
  const response = await handleChat(
    buildRequest({
      authKey: key,
      body: {
        model: "copilot-then-openai",
        stream: false,
        messages: [{ role: "user", content: "hi" }],
      },
    })
  );
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.choices[0].message.content, "answer from the next model");
  assert.deepEqual(modelsCalled, ["gpt-4o-mini"]);
});
