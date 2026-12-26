// The relay sends a request to the sidecar before handleChat(), which runs the redaction
// guardrails. With a redaction switch on, the request must take the normal path.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("bifrost-relay-redaction-order");
const { buildOpenAIResponse, resetStorage, seedConnection, settingsDb } = harness;
const relay = await import("../../src/app/api/v1/relay/chat/completions/route.ts");
const { createRelayToken } = await import("../../src/lib/db/relayProxies.ts");

const SIDECAR = "http://127.0.0.1:8080";
const ADDRESS = "someone@example.com";
const ENV = ["PII_REDACTION_ENABLED", "PII_RESPONSE_SANITIZATION", "CREDENTIAL_REDACTION_ENABLED"];

async function send() {
  await seedConnection("openai");
  const sent: Array<{ sidecar: boolean; body: string }> = [];
  globalThis.fetch = async (url, init) => {
    if (typeof init?.body === "string" && init.body.includes("synthetic turn")) {
      sent.push({ sidecar: String(url).startsWith(SIDECAR), body: init.body });
    }
    return buildOpenAIResponse();
  };
  const response = await relay.POST(
    new Request("http://localhost/api/v1/relay/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${createRelayToken({ name: "relay-test" }).rawToken}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: [{ role: "user", content: `synthetic turn for ${ADDRESS}` }],
      }),
    })
  );
  assert.equal(response.status, 200);
  assert.ok(sent.length > 0, "the request reached an upstream");
  return sent;
}

test.beforeEach(async () => {
  await resetStorage();
  for (const name of ENV) delete process.env[name];
  Object.assign(process.env, {
    BIFROST_BASE_URL: SIDECAR,
    BIFROST_ENABLED: "1",
    OMNIROUTE_RELAY_BACKEND: "bifrost",
  });
});
test.after(harness.cleanup);

test("relay: with redaction off the sidecar serves the request", async () => {
  assert.ok((await send()).every((call) => call.sidecar));
});

test("relay: with request redaction on the provider gets the masked text", async () => {
  process.env.PII_REDACTION_ENABLED = "true";
  const sent = await send();
  assert.equal(sent.filter((call) => call.sidecar).length, 0);
  assert.ok(sent.every((call) => !call.body.includes(ADDRESS)));
});

for (const name of ["PII_RESPONSE_SANITIZATION", "CREDENTIAL_REDACTION_ENABLED"]) {
  test(`relay: ${name} keeps the request on the normal path`, async () => {
    process.env[name] = "true";
    assert.equal((await send()).filter((call) => call.sidecar).length, 0);
  });
}

test("relay: the credential redaction setting keeps the normal path", async () => {
  await settingsDb.updateSettings({ credentialRedactionEnabled: true });
  assert.equal((await send()).filter((call) => call.sidecar).length, 0);
});
