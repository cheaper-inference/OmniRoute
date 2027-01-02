import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// Ant Ling answers 428 when its moderation blocks a prompt
// (https://developer.ant-ling.com/en/docs/api-reference/api-guide/error-code/). The prompt is the
// cause, so no other account may get it and no connection may pause.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ant-ling-blocked-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/route.ts");
const messagesRoute = await import("../../src/app/api/v1/messages/route.ts");

const COMBO_STOP_FLAG = "CONTENT_POLICY_REFUSAL_COMBO_STOP_ENABLED";
const originalFetch = globalThis.fetch;
const connectionIds: string[] = [];

/** Ant Ling answers `status`; every other host answers a normal completion. */
function mockUpstream(status: number, message: string): string[] {
  const hosts: string[] = [];
  globalThis.fetch = async (input: string | URL | Request) => {
    const { hostname } = new URL(String(input instanceof Request ? input.url : input));
    hosts.push(hostname);
    if (hostname === "api.ant-ling.com") {
      return Response.json({ error: { code: status, message } }, { status });
    }
    return Response.json({
      id: "chatcmpl-fallback",
      choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
    });
  };
  return hosts;
}

const postChat = (model: string, stream: boolean) =>
  chatRoute.POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-OmniRoute-No-Cache": "true" },
      body: JSON.stringify({ model, messages: [{ role: "user", content: "hello" }], stream }),
    })
  );

/** What Claude Code sends: the Messages route with streaming. */
const postMessages = (model: string) =>
  messagesRoute.POST(
    new Request("http://localhost/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-OmniRoute-No-Cache": "true",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model,
        max_tokens: 64,
        messages: [{ role: "user", content: "hello" }],
        stream: true,
      }),
    })
  );

const pausedConnections = async () => {
  const rows = await providersDb.getProviderConnections({ provider: "ant-ling" });
  return rows.filter((row: { rateLimitedUntil?: unknown }) => row.rateLimitedUntil).length;
};

test.before(async () => {
  for (const [provider, name] of [
    ["ant-ling", "first"],
    ["ant-ling", "second"],
    ["openai", "other"],
  ]) {
    const row = (await providersDb.createProviderConnection({
      provider,
      authType: "apikey",
      name,
      apiKey: `sk-${name}-fixture`,
      isActive: true,
      testStatus: "active",
    })) as { id: string };
    if (provider === "ant-ling") connectionIds.push(row.id);
  }
});

test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  delete process.env[COMBO_STOP_FLAG];
  for (const id of connectionIds) {
    await providersDb.updateProviderConnection(id, {
      rateLimitedUntil: null,
      testStatus: "active",
      backoffLevel: 0,
    });
  }
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

for (const stream of [false, true]) {
  test(`a blocked prompt is sent once and pauses nothing (stream: ${stream})`, async () => {
    const hosts = mockUpstream(428, "Beyond my scope as an AI, Try another question");
    const response = await postChat("ant-ling/Ling-3.3-flash", stream);
    await response.text();
    assert.equal(response.status, 428);
    assert.deepEqual(hosts, ["api.ant-ling.com"]);
    assert.equal(await pausedConnections(), 0);
  });
}

test("a rate limit still moves on to the second account", async () => {
  const hosts = mockUpstream(429, "Rate limit reached for requests");
  await (await postChat("ant-ling/Ling-3.3-flash", false)).text();
  assert.ok(hosts.length >= 2, `calls: ${hosts.length}`);
});

const CLIENTS = {
  "a Chat request": (model: string) => postChat(model, false),
  "a streaming Messages request": postMessages,
};

for (const [client, post] of Object.entries(CLIENTS)) {
  test(`${client}: a combo stops on a blocked prompt when the operator asked for that`, async () => {
    const name = "ling-then-openai";
    await combosDb.createCombo({
      name,
      strategy: "priority",
      models: [
        { provider: "ant-ling", model: "Ling-3.3-flash" },
        { provider: "openai", model: "gpt-4o" },
      ],
    });
    try {
      process.env[COMBO_STOP_FLAG] = "true";
      const stopped = mockUpstream(428, "Beyond my scope as an AI, Try another question");
      await (await post(name)).text();
      assert.equal(stopped.includes("api.openai.com"), false);

      process.env[COMBO_STOP_FLAG] = "false";
      const moved = mockUpstream(428, "Beyond my scope as an AI, Try another question");
      await (await post(name)).text();
      assert.equal(moved.includes("api.openai.com"), true);
    } finally {
      await combosDb.deleteComboByName(name);
    }
  });
}
