import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

// config.fallbackOnlyOnConfirmedOverload through the whole request: the combo as the dashboard
// saves it, the account choice inside each model, and the dispatch itself.

const h = await createChatPipelineHarness("combo-confirmed-overload");
const { POST } = await import("../../src/app/api/combos/route.ts");
const { PUT } = await import("../../src/app/api/combos/[id]/route.ts");
const { BaseExecutor, buildOpenAIResponse, buildRequest, combosDb, handleChat, seedConnection } = h;

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.resetStorage();
});
test.after(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = h.originalRetryDelayMs;
  await h.cleanup();
});

const step = (model: string) => ({
  kind: "model",
  providerId: "openai",
  model: `openai/${model}`,
});
const models = [step("gpt-4o-mini"), step("gpt-4o")];
const OPTION = { fallbackOnlyOnConfirmedOverload: true };

const overloaded = (typed = true) =>
  Response.json(
    {
      error: {
        code: 503,
        message: "busy",
        ...(typed ? { metadata: { error_type: "provider_overloaded" } } : {}),
      },
    },
    { status: 503 }
  );
const rateLimited = () =>
  Response.json({ error: { message: "Rate limit reached" } }, { status: 429 });

function jsonRequest(method: string, path: string, body: unknown) {
  return new Request(`http://localhost${path}`, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

const QUESTION = [{ role: "user", content: "hello" }];

/** Send one chat request to the combo; `reply` answers each upstream call as "account/model". */
async function ask(reply: (target: string) => Response, messages = QUESTION) {
  const sent: string[] = [];
  const received: unknown[] = [];
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    const account = (new Headers(init.headers).get("authorization") ?? "").replace("Bearer ", "");
    const body = JSON.parse(String(init.body));
    const target = `${account}/${body.model}`;
    sent.push(target);
    received.push(body.messages);
    return reply(target);
  }) as typeof fetch;
  const response = await handleChat(
    buildRequest({
      headers: { "x-session-id": "conversation-1" },
      body: { model: "pair", stream: false, messages },
    })
  );
  const text = await response.text();
  return { status: response.status, text, sent, received };
}

async function seedPair(config: Record<string, unknown>, handoff = false) {
  await seedConnection("openai", { apiKey: "key-a", name: "a", priority: 1 });
  await seedConnection("openai", { apiKey: "key-b", name: "b", priority: 2 });
  await combosDb.createCombo({
    name: "pair",
    strategy: "priority",
    models,
    config,
    // A model switch otherwise asks for a summary in the background, which would be counted.
    universal_handoff: { enabled: handoff },
  });
}

test("a combo saved by the dashboard, which mirrors its chat plan in routes.chat, works", async () => {
  await seedConnection("openai", { apiKey: "key-a" });
  const plan = { models, strategy: "priority", config: OPTION };
  const created = await POST(
    jsonRequest("POST", "/api/combos", { name: "pair", ...plan, routes: { chat: plan } })
  );
  assert.equal(created.status, 201, await created.clone().text());
  const saved = (await combosDb.getComboByName("pair")) as {
    id: string;
    routes?: { chat?: unknown };
  };
  assert.ok(saved.routes?.chat);

  const normal = await ask(() => buildOpenAIResponse("ok"));
  assert.equal(normal.status, 200, normal.text);
  assert.deepEqual(normal.sent, ["key-a/gpt-4o-mini"]);

  const busy = await ask((target) =>
    target.endsWith("mini") ? overloaded() : buildOpenAIResponse("ok")
  );
  assert.equal(busy.status, 200, busy.text);
  assert.deepEqual(busy.sent, ["key-a/gpt-4o-mini", "key-a/gpt-4o"]);

  // The mirror is checked too: an update may send the chat plan only there.
  const refused = await PUT(
    jsonRequest("PUT", `/api/combos/${saved.id}`, {
      routes: { chat: { ...plan, strategy: "weighted" } },
    }),
    { params: Promise.resolve({ id: saved.id }) }
  );
  assert.equal(refused.status, 400, await refused.clone().text());
});

test("a rate-limited account still hands over to the next account of the same model", async () => {
  await seedPair({ maxRetries: 0, ...OPTION });
  const result = await ask((target) =>
    target.startsWith("key-a") ? rateLimited() : buildOpenAIResponse("ok")
  );
  assert.equal(result.status, 200, result.text);
  assert.deepEqual(result.sent, ["key-a/gpt-4o-mini", "key-b/gpt-4o-mini"]);
});

test("an overload on the second account also leads to the second model", async () => {
  await seedPair({ maxRetries: 0, ...OPTION });
  const result = await ask((target) => {
    if (target.endsWith("/gpt-4o")) return buildOpenAIResponse("ok");
    return target.startsWith("key-a") ? rateLimited() : overloaded();
  });
  assert.equal(result.status, 200, result.text);
  assert.deepEqual(result.sent.slice(0, 2), ["key-a/gpt-4o-mini", "key-b/gpt-4o-mini"]);
  assert.match(result.sent[2] ?? "", /\/gpt-4o$/);
  assert.equal(result.sent.length, 3);
});

test("the second model gets the conversation as the client sent it", async () => {
  await seedPair({ maxRetries: 0, ...OPTION }, true);
  const first = await ask(() => buildOpenAIResponse("ok"));
  assert.deepEqual(first.sent, ["key-a/gpt-4o-mini"]);

  // The model that served the last turn is overloaded on the next one.
  const messages = [
    ...QUESTION,
    { role: "assistant", content: "ok" },
    { role: "user", content: "and now?" },
  ];
  const second = await ask(
    (target) => (target.endsWith("mini") ? overloaded() : buildOpenAIResponse("ok")),
    messages
  );
  assert.equal(second.status, 200, second.text);
  assert.match(second.sent[1] ?? "", /\/gpt-4o$/);
  assert.deepEqual(second.received[1], messages);
});

test("with the option off, a typed overload is handled like any other 503", async () => {
  const run = async (typed: boolean) => {
    await h.resetStorage();
    await seedPair({ maxRetries: 0 });
    const { status, sent } = await ask(() => overloaded(typed));
    return { status, sent };
  };
  assert.deepEqual(await run(true), await run(false));
});
