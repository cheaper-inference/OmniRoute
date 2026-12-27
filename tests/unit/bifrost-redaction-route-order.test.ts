// The sidecar answers before handleChat(), which runs the redaction guardrails. With a
// redaction switch on, the request must take the normal path.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("bifrost-redaction-order");
const { buildOpenAIResponse, resetStorage, seedConnection, settingsDb } = harness;
const chat = await import("../../src/app/api/v1/chat/completions/handler.ts");
const messages = await import("../../src/app/api/v1/messages/handler.ts");
const { resetBifrostCooldowns } =
  await import("../../src/shared/services/bifrost/bifrostRouting.ts");

const SIDECAR = "http://127.0.0.1:8080";
const ADDRESS = "someone@example.com";
const ENV = ["PII_REDACTION_ENABLED", "PII_RESPONSE_SANITIZATION", "CREDENTIAL_REDACTION_ENABLED"];
const ROUTES = [
  { path: "/v1/chat/completions", post: chat.POST },
  { path: "/v1/messages", post: messages.POST },
];

async function send({ path, post }: (typeof ROUTES)[number]) {
  await seedConnection("openai");
  const sent: Array<{ sidecar: boolean; body: string }> = [];
  globalThis.fetch = async (url, init) => {
    if (typeof init?.body === "string" && init.body.includes("synthetic turn")) {
      sent.push({ sidecar: String(url).startsWith(SIDECAR), body: init.body });
    }
    return buildOpenAIResponse();
  };
  const response = await post(
    new Request(`http://localhost${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        max_tokens: 16,
        messages: [{ role: "user", content: `synthetic turn for ${ADDRESS}` }],
      }),
    }),
    undefined as never
  );
  assert.equal(response.status, 200);
  assert.ok(sent.length > 0, "the request reached an upstream");
  return sent;
}

test.beforeEach(async () => {
  await resetStorage();
  resetBifrostCooldowns();
  for (const name of ENV) delete process.env[name];
  Object.assign(process.env, {
    BIFROST_BASE_URL: SIDECAR,
    BIFROST_ENABLED: "1",
    OMNIROUTE_RELAY_BACKEND: "bifrost",
  });
});
test.after(harness.cleanup);

for (const route of ROUTES) {
  test(`${route.path}: with redaction off the sidecar serves the request`, async () => {
    assert.ok((await send(route)).every((call) => call.sidecar));
  });

  test(`${route.path}: with request redaction on the provider gets the masked text`, async () => {
    process.env.PII_REDACTION_ENABLED = "true";
    const sent = await send(route);
    assert.equal(sent.filter((call) => call.sidecar).length, 0);
    assert.ok(sent.every((call) => !call.body.includes(ADDRESS)));
  });

  for (const name of ["PII_RESPONSE_SANITIZATION", "CREDENTIAL_REDACTION_ENABLED"]) {
    test(`${route.path}: ${name} keeps the request on the normal path`, async () => {
      process.env[name] = "true";
      assert.equal((await send(route)).filter((call) => call.sidecar).length, 0);
    });
  }

  test(`${route.path}: the credential redaction setting keeps the normal path`, async () => {
    await settingsDb.updateSettings({ credentialRedactionEnabled: true });
    assert.equal((await send(route)).filter((call) => call.sidecar).length, 0);
  });
}
