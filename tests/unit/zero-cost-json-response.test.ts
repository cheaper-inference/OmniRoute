import assert from "node:assert/strict";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { CORS_HEADERS } from "../../open-sse/utils/cors.ts";

const { handleJinaFoundationProxy } = await import("../../open-sse/handlers/jinaFoundation.ts");
const { handleModeration } = await import("../../open-sse/handlers/moderations.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => resetDbInstance());

const credentials = { apiKey: "test" };
const jina = {
  credentials,
  path: "/v1/classify",
  upstreamUrl: "https://jina.invalid/classify",
  body: { input: "text" },
};
const moderation = {
  credentials,
  body: { input: "text", model: "mistral/mistral-moderation-latest" },
};

function checkHeaders(response: Response, provider: string, model: string) {
  assert.equal(response.status, 200);
  const headers = response.headers;
  assert.equal(headers.get("Content-Type"), "application/json");
  for (const [name, value] of Object.entries(CORS_HEADERS)) assert.equal(headers.get(name), value);
  assert.equal(headers.get("X-OmniRoute-Provider"), provider);
  assert.equal(headers.get("X-OmniRoute-Model"), model);
  assert.equal(headers.get("X-OmniRoute-Response-Cost"), "0.0000000000");
  assert.equal(headers.get("X-OmniRoute-Latency-Ms"), "37");
  const id = headers.get("X-OmniRoute-Request-Id");
  assert.ok(id);
  return id;
}

test("JSON success measures each upstream call and uses the handler's resolved model", async (t) => {
  let now = Date.now();
  t.mock.method(Date, "now", () => now);
  t.mock.method(globalThis, "fetch", async () => {
    now += 37;
    return new Response(' { "result" : false } ', { status: 201 });
  });
  const first = await handleJinaFoundationProxy(jina);
  const second = await handleModeration(moderation);
  const jinaId = checkHeaders(first, "jina", "jina-ai");
  const moderationId = checkHeaders(second, "mistral", "mistral-moderation-latest");
  assert.notEqual(jinaId, moderationId);
  for (const response of [first, second]) assert.equal(await response.text(), '{"result":false}');
});

test("Jina preserves an explicit model and serializes an empty success as null", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 204 }));
  const response = await handleJinaFoundationProxy({ ...jina, model: "classifier" });
  assert.equal(response.headers.get("X-OmniRoute-Model"), "classifier");
  assert.equal(await response.text(), "null");
});

test("invalid upstream JSON keeps the distinct Jina and moderation responses", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response("invalid"));
  const first = await handleJinaFoundationProxy(jina);
  assert.equal(first.status, 200);
  assert.equal(await first.text(), '{"error":"invalid"}');
  const second = await handleModeration(moderation);
  assert.equal(second.status, 500);
  assert.equal(second.headers.has("X-OmniRoute-Response-Cost"), false);
});
