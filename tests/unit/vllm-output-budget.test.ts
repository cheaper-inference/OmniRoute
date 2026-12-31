// An Anthropic-compatible node with a small window must get an output limit that fits it.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("vllm-output-budget");
const route = await import("../../src/app/api/v1/chat/completions/route.ts");
const messagesRoute = await import("../../src/app/api/v1/messages/route.ts");
const { createProviderNode } = await import("../../src/lib/db/providers.ts");
const { setModelContextOverride } = await import("../../src/lib/db/modelContextOverrides.ts");
const { _setEgressProbeForTests } = await import("../../src/lib/proxyEgress.ts");
const { requiredOutputHeadroom } =
  await import("../../open-sse/handlers/chatCore/finalOutputBudget.ts");

// Background reads of the chat route can run past a test: the fake fetch stays for the whole file.
type Sent = { max_tokens?: number; thinking?: { budget_tokens?: number } };
let sent: Sent[] = [];
const fakeFetch = (async (_input: string | URL | Request, init?: RequestInit) => {
  const body = typeof init?.body === "string" ? JSON.parse(init.body) : undefined;
  if (!body?.messages) return Response.json({});
  sent.push(body);
  return harness.buildClaudeResponse("ok", body.model);
}) as typeof fetch;
_setEgressProbeForTests(async () => ({ ip: "192.0.2.1", latencyMs: 0 }));

/** The harness puts the real fetch back before its first await: replace it at once. */
async function keepFakeFetch(step: () => Promise<unknown>) {
  const done = step();
  globalThis.fetch = fakeFetch;
  await done;
}

test.beforeEach(() => keepFakeFetch(harness.resetStorage));
test.after(() => keepFakeFetch(harness.cleanup));

const NODE = "anthropic-compatible-test-node";
const MODEL = "local-model";

async function seedNode(window: number | null) {
  const node = { baseUrl: "http://192.0.2.10:8000/v1", prefix: "mynode" };
  await createProviderNode({ id: NODE, type: "anthropic-compatible", name: "node", ...node });
  await harness.seedConnection(NODE, { apiKey: "sk-test-0000", providerSpecificData: node });
  if (window) setModelContextOverride(NODE, MODEL, window, "manual");
}

async function ask(model: string, extra: Record<string, unknown> = {}, messages = false) {
  sent = [];
  const response = await (messages ? messagesRoute : route).POST(
    harness.buildRequest({
      url: `http://localhost/v1/${messages ? "messages" : "chat/completions"}`,
      body: { model, stream: false, messages: [{ role: "user", content: "hi" }], ...extra },
    })
  );
  const text = await response.text();
  return { status: response.status, text, sent: sent[0] };
}

function fits(body: Sent | undefined, window: number) {
  assert.ok(body, "a request goes upstream");
  assert.ok(body.max_tokens! > 0 && body.max_tokens! < window, `max_tokens ${body.max_tokens}`);
  const budget = body.thinking?.budget_tokens;
  if (budget !== undefined) assert.ok(budget >= 1024 && budget < body.max_tokens!, `${budget}`);
}

test("a request without max_tokens goes upstream within the window", async () => {
  await seedNode(8192);
  const answer = await ask(`mynode/${MODEL}`);
  assert.equal(answer.status, 200, answer.text);
  fits(answer.sent, 8192);
});

test("high effort stays within the window", async () => {
  await seedNode(8192);
  const answer = await ask(`mynode/${MODEL}`, { reasoning_effort: "high", max_tokens: 2000 });
  assert.equal(answer.status, 200, answer.text);
  fits(answer.sent, 8192);
});

test("a Messages request with a large thinking budget stays within the window", async () => {
  await seedNode(8192);
  const answer = await ask(
    `mynode/${MODEL}`,
    { max_tokens: 32000, thinking: { type: "enabled", budget_tokens: 16000 } },
    true
  );
  assert.equal(answer.status, 200, answer.text);
  fits(answer.sent, 8192);
});

test("a node without a known window is not changed", async () => {
  await seedNode(null);
  const answer = await ask(`mynode/${MODEL}`);
  assert.equal(answer.status, 200, answer.text);
  assert.equal(answer.sent?.max_tokens, 64000);
});

test("the Anthropic API-key route is not changed", async () => {
  await harness.seedConnection("anthropic", { apiKey: "sk-test-0000" });
  setModelContextOverride("anthropic", "claude-sonnet-5", 8192, "manual");
  const answer = await ask("anthropic/claude-sonnet-5");
  assert.equal(answer.status, 400, answer.text);
  assert.equal(answer.sent, undefined);
});

test("compaction reserves only the least output room for a compatible node", () => {
  const body = { messages: [] };
  assert.equal(requiredOutputHeadroom(body, "openai", "claude", MODEL, NODE), 1024);
  assert.equal(requiredOutputHeadroom(body, "openai", "claude", MODEL, "anthropic"), 64000);
});
