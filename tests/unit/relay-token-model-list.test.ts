// A relay token can list the models it may use. The list applies to the model that serves the
// request, whether the request names it in the body or in X-Route-Model, and to the models that the
// body adds for when the first one fails.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("relay-token-model-list");
const { buildOpenAIResponse, resetStorage, seedConnection } = harness;
const relay = await import("../../src/app/api/v1/relay/chat/completions/route.ts");
const { createRelayToken } = await import("../../src/lib/db/relayProxies.ts");

const LISTED = "openai/gpt-4o-mini";
const OTHER = "openai/gpt-4o";
const SIDECAR = "http://127.0.0.1:8080";
const SIDECAR_ENV = ["BIFROST_BASE_URL", "BIFROST_ENABLED", "OMNIROUTE_RELAY_BACKEND"];

type Call = { body?: unknown; header?: string; allowedModels?: string[]; extra?: object };

async function send({ body = LISTED, header, allowedModels = [LISTED], extra }: Call) {
  await seedConnection("openai");
  const served: unknown[] = [];
  globalThis.fetch = async (_url, init) => {
    if (typeof init?.body === "string") served.push(JSON.parse(init.body).model);
    return buildOpenAIResponse();
  };
  const response = await relay.POST(
    new Request("http://localhost/api/v1/relay/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${createRelayToken({ name: "relay-test", allowedModels }).rawToken}`,
        ...(header && { "X-Route-Model": header }),
      },
      body: JSON.stringify({
        model: body,
        messages: [{ role: "user", content: "hello" }],
        ...extra,
      }),
    })
  );
  const answer = await response.json();
  return { status: response.status, served, message: answer.error?.message };
}

test.beforeEach(async () => {
  await resetStorage();
  for (const name of SIDECAR_ENV) delete process.env[name];
});
test.after(harness.cleanup);

const refused: Array<[string, Call]> = [
  ["the body names another model", { body: OTHER }],
  ["X-Route-Model names another model", { header: OTHER }],
  ["X-Route-Model has spaces around the name", { header: `  ${OTHER}  ` }],
  [
    "a rule with a wildcard does not cover the header",
    { allowedModels: ["openai/gpt-4o-*"], header: OTHER },
  ],
  ["the model of the body is not a text", { body: 1, header: OTHER }],
  ["only the header names a listed model", { body: OTHER, header: LISTED }],
  ["`models` adds another model", { extra: { models: ["gpt-4o-mini", "gpt-4o"] } }],
  ["`models` is one text", { extra: { models: "gpt-4o" } }],
  [
    "`models` names a model of another provider",
    { allowedModels: [LISTED, "gpt-4o"], extra: { models: ["gpt-4o"] } },
  ],
  ["`models` has a value that is not a name", { extra: { models: [1] } }],
  ["`fallbacks` adds another model", { extra: { fallbacks: [OTHER] } }],
  ["`fallbacks` adds another model in an object", { extra: { fallbacks: [{ model: OTHER }] } }],
  [
    "`fallbacks` gives the provider apart from the model",
    { allowedModels: ["openai/*"], extra: { fallbacks: [{ provider: "anthropic", model: "x" }] } },
  ],
];

for (const [name, call] of refused) {
  test(`refused: ${name}`, async () => {
    const result = await send(call);
    assert.equal(result.status, 403);
    assert.deepEqual(result.served, []);
    assert.match(result.message, /not allowed by this relay token/);
  });
}

const accepted: Array<[string, Call, string]> = [
  ["the body names a listed model", {}, "gpt-4o-mini"],
  [
    "X-Route-Model names a listed model",
    { allowedModels: [LISTED, OTHER], header: OTHER },
    "gpt-4o",
  ],
  [
    "a rule with a wildcard covers the header",
    { allowedModels: ["openai/*"], header: OTHER },
    "gpt-4o",
  ],
  [
    "`models` and `fallbacks` add listed models",
    { allowedModels: [LISTED, OTHER], extra: { models: ["gpt-4o"], fallbacks: [OTHER] } },
    "gpt-4o-mini",
  ],
  ["`models` and `fallbacks` are empty", { extra: { models: null, fallbacks: [] } }, "gpt-4o-mini"],
  [
    "the token has no list and the body adds a model",
    { allowedModels: [], extra: { models: ["gpt-4o"] } },
    "gpt-4o-mini",
  ],
  ["the token has no list", { allowedModels: [], header: OTHER }, "gpt-4o"],
  ["the list has every model", { allowedModels: ["*"], header: OTHER }, "gpt-4o"],
];

for (const [name, call, model] of accepted) {
  test(`accepted: ${name}`, async () => {
    const result = await send(call);
    assert.equal(result.status, 200);
    assert.deepEqual(result.served, [model]);
  });
}

test("the sidecar gets the model of the body, so a listed header does not replace the check", async () => {
  Object.assign(process.env, {
    BIFROST_BASE_URL: SIDECAR,
    BIFROST_ENABLED: "1",
    OMNIROUTE_RELAY_BACKEND: "bifrost",
  });
  const result = await send({ body: OTHER, header: LISTED });
  assert.equal(result.status, 403);
  assert.deepEqual(result.served, []);
});
