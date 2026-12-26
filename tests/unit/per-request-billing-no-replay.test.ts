import assert from "node:assert/strict";
import http from "node:http";
import net from "node:net";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// getnadir, dify and bailian-coding-plan charge per request. When a request may already have
// reached one of them, sending it again on the same account can be charged again. The upstream is
// a loopback server, so resends made inside the transport are counted too.

const harness = await createChatPipelineHarness("per-request-billing-no-replay");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { REGISTRY } = await import("../../open-sse/config/providerRegistry.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");

type UpstreamReply = (request: http.IncomingMessage, response: http.ServerResponse) => void;

const MODELS: Record<string, string> = {
  getnadir: "gpt-4o-mini",
  dify: "auto",
  "bailian-coding-plan": "qwen3.7-max",
  openai: "gpt-4o-mini",
};
const BILLED = ["bailian-coding-plan", "dify", "getnadir"];
const KEY_A = "sk-account-a";
const KEY_B = "sk-account-b";

const restoreConfigs: Array<() => void> = [];

test.beforeEach(async () => {
  await harness.resetStorage();
});

test.afterEach(() => {
  for (const restore of restoreConfigs.splice(0).reverse()) restore();
});

test.after(async () => {
  await harness.cleanup();
});

function json(status: number, body: unknown, headers: Record<string, string> = {}): UpstreamReply {
  return (_request, response) => {
    response.writeHead(status, { "content-type": "application/json", ...headers });
    response.end(JSON.stringify(body));
  };
}

const ok = json(200, {
  id: "chatcmpl_fixture",
  object: "chat.completion",
  model: "fixture",
  choices: [{ index: 0, message: { role: "assistant", content: "served" }, finish_reason: "stop" }],
});

/** The upstream read the whole request, then the connection dropped with no answer. */
const dropAfterRequest: UpstreamReply = (request) => {
  setTimeout(() => request.socket.destroy(), 20);
};

/** Answered 200 and started the body, then the connection dropped. */
const cutAnswer: UpstreamReply = (_request, response) => {
  response.writeHead(200, { "content-type": "application/json", "content-length": "512" });
  response.write('{"id":"chatcmpl_cut","choices":[');
  setTimeout(() => response.destroy(), 20);
};

/** Never answers: the wait for response headers has to end on our side. */
const silent: UpstreamReply = () => {};

/** Answers the first request with `first` and every later one with a completion. */
function failOnce(first: UpstreamReply): UpstreamReply {
  let answered = false;
  return (request, response) => {
    const reply = answered ? ok : first;
    answered = true;
    reply(request, response);
  };
}

/** Loopback upstream that answers per API key and records the key of every POST it received. */
async function withUpstream(
  byKey: Record<string, UpstreamReply>,
  run: (baseUrl: string, posts: string[]) => Promise<void>
) {
  const posts: string[] = [];
  const server = http.createServer((request, response) => {
    if (request.method !== "POST") {
      response.writeHead(404).end();
      return;
    }
    const key = String(request.headers["x-api-key"] || request.headers.authorization || "");
    const account = key.replace(/^Bearer\s+/i, "");
    posts.push(account);
    request.resume();
    request.on("end", () =>
      (byKey[account] ?? json(500, { error: { message: "unknown key" } }))(request, response)
    );
  });
  await new Promise<void>((resolve) => server.listen(0, "0.0.0.0", resolve));
  const { port } = server.address() as net.AddressInfo;
  try {
    // The transport skips its own resend for loopback hosts; 0.0.0.0 reaches the same server
    // through the path a real provider host takes.
    await run(`http://0.0.0.0:${port}`, posts);
  } finally {
    const closed = new Promise<void>((resolve) => server.close(() => resolve()));
    server.closeAllConnections();
    await closed;
  }
}

/**
 * Points the provider's stock address at the loopback upstream. A per-connection base URL would
 * take the guarded transport, which does not resend, and hide some of the sends this file counts.
 * bailian-coding-plan builds its stock address from the region, so it is the one that needs it.
 */
async function account(
  provider: string,
  apiKey: string,
  upstream: string,
  providerSpecificData: Record<string, unknown> = {}
) {
  const executor = await getExecutor(provider);
  const { config } = executor;
  executor.config = { ...config, baseUrl: upstream + new URL(String(config.baseUrl)).pathname };
  restoreConfigs.push(() => {
    executor.config = config;
  });
  return harness.seedConnection(provider, {
    name: `${provider}-${apiKey}`,
    apiKey,
    priority: apiKey === KEY_A ? 1 : 2,
    providerSpecificData:
      provider === "bailian-coding-plan"
        ? { ...providerSpecificData, baseUrl: `${upstream}/v1` }
        : providerSpecificData,
  });
}

async function send(model: string, stream = false) {
  const response = await POST(
    harness.buildRequest({
      body: { model, messages: [{ role: "user", content: "one billed request" }], stream },
    })
  );
  return { status: response.status, text: await response.text() };
}

function combo(name: string, targets: string[]) {
  return harness.combosDb.createCombo({ name, strategy: "priority", models: targets });
}

function skipCooldownWait() {
  return harness.settingsDb.updateSettings({
    resilienceSettings: { waitForCooldown: { enabled: false } },
  });
}

const modelOf = (provider: string) => `${provider}/${MODELS[provider]}`;

test("only the three providers known to charge per request carry the flag", () => {
  const flagged = Object.values(REGISTRY)
    .filter((entry) => entry.billsPerRequest === true)
    .map((entry) => entry.id);
  assert.deepEqual([...new Set(flagged)].sort(), BILLED);
});

for (const provider of BILLED) {
  for (const stream of [false, true]) {
    test(`${provider}: a connection dropped after the send is not sent again (stream=${stream})`, () =>
      withUpstream({ [KEY_A]: dropAfterRequest }, async (baseUrl, posts) => {
        await account(provider, KEY_A, baseUrl);
        const result = await send(modelOf(provider), stream);
        assert.equal(posts.length, 1, `sent ${posts.length} times`);
        assert.match(result.text, /error/i);
      }));

    test(`${provider}: our own response-start timeout is not sent again (stream=${stream})`, () =>
      withUpstream({ [KEY_A]: silent }, async (baseUrl, posts) => {
        await account(provider, KEY_A, baseUrl, { timeoutMs: 400 });
        const result = await send(modelOf(provider), stream);
        assert.equal(posts.length, 1, `sent ${posts.length} times`);
        assert.match(result.text, /error/i);
      }));
  }
}

for (const stream of [false, true]) {
  test(`a combo with one billed target sends once (stream=${stream})`, () =>
    withUpstream({ [KEY_A]: dropAfterRequest }, async (baseUrl, posts) => {
      await account("getnadir", KEY_A, baseUrl);
      await combo("billed-single", [modelOf("getnadir")]);
      const result = await send("billed-single", stream);
      assert.equal(posts.length, 1, `sent ${posts.length} times`);
      assert.match(result.text, /error/i);
    }));

  test(`a combo moves on to its next target after one send (stream=${stream})`, () =>
    withUpstream({ [KEY_A]: dropAfterRequest, [KEY_B]: ok }, async (baseUrl, posts) => {
      await account("getnadir", KEY_A, baseUrl);
      await account("dify", KEY_B, baseUrl);
      await combo("billed-pair", [modelOf("getnadir"), modelOf("dify")]);
      const result = await send("billed-pair", stream);
      assert.deepEqual(posts, [KEY_A, KEY_B]);
      assert.equal(result.status, 200, result.text);
      assert.match(result.text, /served/);
    }));
}

test("a combo does not send to the same account under another model", () =>
  withUpstream({ [KEY_A]: dropAfterRequest }, async (baseUrl, posts) => {
    await account("getnadir", KEY_A, baseUrl);
    await combo("billed-same-account", ["getnadir/gpt-4o-mini", "getnadir/gpt-4o"]);
    const result = await send("billed-same-account");
    assert.equal(posts.length, 1, `sent ${posts.length} times`);
    assert.match(result.text, /error/i);
  }));

test("an answer cut in the middle is not sent again", () =>
  withUpstream({ [KEY_A]: cutAnswer }, async (baseUrl, posts) => {
    await account("getnadir", KEY_A, baseUrl);
    const result = await send(modelOf("getnadir"));
    assert.equal(posts.length, 1, `sent ${posts.length} times`);
    assert.match(result.text, /error/i);
  }));

test("another account of the same provider may still serve the request", () =>
  withUpstream({ [KEY_A]: dropAfterRequest, [KEY_B]: ok }, async (baseUrl, posts) => {
    await account("getnadir", KEY_A, baseUrl);
    await account("getnadir", KEY_B, baseUrl);
    const result = await send(modelOf("getnadir"));
    assert.deepEqual(posts, [KEY_A, KEY_B]);
    assert.equal(result.status, 200, result.text);
  }));

test("a failure before the send is still retried on the same account", async () => {
  await skipCooldownWait();
  await account("getnadir", KEY_A, "http://127.0.0.1:9");
  let attempts = 0;
  globalThis.fetch = (async () => {
    attempts += 1;
    if (attempts === 1) {
      const refused = Object.assign(new Error("connect refused"), { code: "ECONNREFUSED" });
      throw new TypeError("fetch failed", { cause: refused });
    }
    return harness.buildOpenAIResponse("served");
  }) as typeof fetch;
  const result = await send(modelOf("getnadir"));
  assert.equal(attempts, 2);
  assert.equal(result.status, 200, result.text);
});

for (const [name, first] of [
  ["a 429", json(429, { error: { message: "slow down" } })],
  ["a 503 with an error body", json(503, { error: { message: "overloaded" } })],
] as const) {
  test(`${name} is still retried on the same account`, () =>
    withUpstream({ [KEY_A]: failOnce(first) }, async (baseUrl, posts) => {
      await skipCooldownWait();
      await account("getnadir", KEY_A, baseUrl);
      const result = await send(modelOf("getnadir"));
      assert.deepEqual(posts, [KEY_A, KEY_A]);
      assert.equal(result.status, 200, result.text);
    }));
}

test("a provider without the flag keeps retrying a dropped connection", () =>
  withUpstream({ [KEY_A]: failOnce(dropAfterRequest) }, async (baseUrl, posts) => {
    await skipCooldownWait();
    await account("openai", KEY_A, baseUrl);
    const result = await send(modelOf("openai"));
    assert.deepEqual(posts, [KEY_A, KEY_A]);
    assert.equal(result.status, 200, result.text);
  }));
