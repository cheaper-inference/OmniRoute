// The relay sends a request to the sidecar before handleChat(), which runs the redaction
// guardrails. With a redaction switch on, the request must take the normal path. The sidecar
// route has no normal path of its own: it names the relay route in `X-Bifrost-Fallback`.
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

function relayRequest(path: string) {
  return new Request(`http://localhost${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${createRelayToken({ name: "relay-test" }).rawToken}`,
    },
    body: JSON.stringify({
      model: "openai/gpt-4o-mini",
      messages: [{ role: "user", content: `synthetic turn for ${ADDRESS}` }],
    }),
  });
}

/** Sends one request to the sidecar route and counts the calls that leave the server. */
async function sendToSidecarRoute() {
  // The route reads BIFROST_BASE_URL when it is loaded, so load it after beforeEach sets it.
  const sidecarRoute = await import("../../src/app/api/v1/relay/chat/completions/bifrost/route.ts");
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return buildOpenAIResponse();
  };
  const response = await sidecarRoute.POST(relayRequest("/api/v1/relay/chat/completions/bifrost"));
  return { response, calls };
}

async function send() {
  await seedConnection("openai");
  const sent: Array<{ sidecar: boolean; body: string }> = [];
  globalThis.fetch = async (url, init) => {
    if (typeof init?.body === "string" && init.body.includes("synthetic turn")) {
      sent.push({ sidecar: String(url).startsWith(SIDECAR), body: init.body });
    }
    return buildOpenAIResponse();
  };
  const response = await relay.POST(relayRequest("/api/v1/relay/chat/completions"));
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

test("relay sidecar route: with redaction off the sidecar serves the request", async () => {
  const { response, calls } = await sendToSidecarRoute();
  assert.equal(response.status, 200);
  assert.equal(calls, 1);
});

const SWITCHES: Array<[string, () => unknown]> = [
  ...ENV.map((name): [string, () => unknown] => [name, () => (process.env[name] = "true")]),
  [
    "the credential redaction setting",
    () => settingsDb.updateSettings({ credentialRedactionEnabled: true }),
  ],
];

for (const [name, turnOn] of SWITCHES) {
  test(`relay sidecar route: ${name} sends the caller to the normal path`, async () => {
    await turnOn();
    const { response, calls } = await sendToSidecarRoute();
    assert.equal(calls, 0);
    assert.equal(response.status, 503);
    assert.equal(response.headers.get("X-Bifrost-Fallback"), "/api/v1/relay/chat/completions");
  });
}
