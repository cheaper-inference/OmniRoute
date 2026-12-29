import assert from "node:assert/strict";
import http from "node:http";
import net from "node:net";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// getnadir and dify charge per request. When a request may already have reached one of them,
// sending it again on the same account can be charged again. The upstream is a loopback server, so
// resends made inside the transport are counted too.

process.env.STREAM_READINESS_TIMEOUT_MS = "1000";
const harness = await createChatPipelineHarness("per-request-billing-no-replay");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { REGISTRY } = await import("../../open-sse/config/providerRegistry.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { markCustomNodeResponsePolicies } =
  await import("../../src/sse/handlers/chat/responsePolicies.ts");
const { isNoSameConnectionReplayResponse, markNoSameConnectionReplayResponse } =
  await import("../../open-sse/utils/noReplayResponse.ts");
const { markLocalRateLimitError, markTrustedLocalRateLimitResponse } =
  await import("../../open-sse/services/rateLimitManager/errors.ts");
const rateLimits = await import("../../open-sse/services/rateLimitManager.ts");
const leases = await import("../../src/lib/db/exclusiveConnectionLeases.ts");

type UpstreamReply = (request: http.IncomingMessage, response: http.ServerResponse) => void;

const MODELS: Record<string, string> = {
  getnadir: "gpt-4o-mini",
  dify: "auto",
  openai: "gpt-4o-mini",
};
const BILLED = ["dify", "getnadir"];
const KEY_A = "sk-account-a";
const KEY_B = "sk-account-b";
const EMPTY_RETRY_FLAG = "FLUSH_EMPTY_RETRY_ENABLED";
const STALL_RETRY_FLAG = "STREAM_READINESS_STALL_RETRY";

const restoreConfigs: Array<() => void> = [];

test.beforeEach(async () => {
  await harness.resetStorage();
});

test.afterEach(() => {
  for (const restore of restoreConfigs.splice(0).reverse()) restore();
  delete process.env[EMPTY_RETRY_FLAG];
  delete process.env[STALL_RETRY_FLAG];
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

function sse(response: http.ServerResponse, frames: unknown[] = []) {
  response.writeHead(200, { "content-type": "text/event-stream" });
  response.flushHeaders();
  for (const frame of frames) response.write(`data: ${JSON.stringify(frame)}\n\n`);
}

const delta = (content: string) => ({
  choices: [{ index: 0, delta: { role: "assistant", content }, finish_reason: null }],
});

/** Streaming 200, then nothing at all. */
const muteStream: UpstreamReply = (_request, response) => sse(response);

/** Streaming 200, closed before any content. */
const closedStream: UpstreamReply = (_request, response) => {
  sse(response);
  response.end();
};

/** A complete streaming turn with no content in it. */
const emptyTurn: UpstreamReply = (_request, response) => {
  sse(response, [{ choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }]);
  response.end("data: [DONE]\n\n");
};

/** Streaming 200 that starts to answer, then the connection drops. */
const droppedStream: UpstreamReply = (_request, response) => {
  sse(response, [delta("partial")]);
  setTimeout(() => response.destroy(), 20);
};

const okStream: UpstreamReply = (_request, response) => {
  sse(response, [delta("served"), { choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }]);
  response.end("data: [DONE]\n\n");
};

/** Answers the first request with `first` and every later one with `then`. */
function failOnce(first: UpstreamReply, then: UpstreamReply = ok): UpstreamReply {
  let answered = false;
  return (request, response) => {
    const reply = answered ? then : first;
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
    const reply =
      Object.entries(byKey).find(([name]) => name === account)?.[1] ??
      json(500, { error: { message: "unknown key" } });
    request.on("end", () => reply(request, response));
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
    providerSpecificData,
  });
}

const ASK = [{ role: "user", content: "one billed request" }];
const GOAL = [{ role: "user", content: "/goal finish the report" }];
const AFTER_TOOL = [
  ...ASK,
  {
    role: "assistant",
    content: null,
    tool_calls: [{ id: "c1", type: "function", function: { name: "read", arguments: "{}" } }],
  },
  { role: "tool", tool_call_id: "c1", content: "42" },
];

async function send(
  model: string,
  stream = false,
  messages: unknown[] = ASK,
  headers: Record<string, string> = {}
) {
  const response = await POST(harness.buildRequest({ body: { model, messages, stream }, headers }));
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

test("the flag is set on getnadir and dify only", () => {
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
        // Long enough for the request to reach the server on a busy machine.
        await account(provider, KEY_A, baseUrl, { timeoutMs: 2000 });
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

for (const [name, reply] of [
  ["stays silent", muteStream],
  ["closes with no content", closedStream],
] as const) {
  for (const provider of BILLED) {
    test(`${provider}: a stream that answers 200 and ${name} is not sent again`, () =>
      withUpstream({ [KEY_A]: reply }, async (baseUrl, posts) => {
        await account(provider, KEY_A, baseUrl);
        const result = await send(modelOf(provider), true);
        assert.equal(posts.length, 1, `sent ${posts.length} times`);
        assert.match(result.text, /error/i);
      }));
  }

  test(`another account serves after a stream that answers 200 and ${name}`, () =>
    withUpstream({ [KEY_A]: reply, [KEY_B]: ok }, async (baseUrl, posts) => {
      await account("getnadir", KEY_A, baseUrl);
      await account("getnadir", KEY_B, baseUrl);
      const result = await send(modelOf("getnadir"), true);
      assert.deepEqual(posts, [KEY_A, KEY_B]);
      assert.match(result.text, /served/);
    }));

  test(`a combo moves on after a stream that answers 200 and ${name}`, () =>
    withUpstream({ [KEY_A]: reply, [KEY_B]: ok }, async (baseUrl, posts) => {
      await account("getnadir", KEY_A, baseUrl);
      await account("dify", KEY_B, baseUrl);
      await combo("billed-stream-pair", [modelOf("getnadir"), modelOf("dify")]);
      const result = await send("billed-stream-pair", true);
      assert.deepEqual(posts, [KEY_A, KEY_B]);
      assert.match(result.text, /served/);
    }));
}

test("an empty turn after a tool result is not sent again", () =>
  withUpstream({ [KEY_A]: emptyTurn }, async (baseUrl, posts) => {
    await account("getnadir", KEY_A, baseUrl);
    await send(modelOf("getnadir"), true, AFTER_TOOL);
    assert.equal(posts.length, 1, `sent ${posts.length} times`);
  }));

test("another account serves after an empty turn that follows a tool result", () =>
  withUpstream({ [KEY_A]: emptyTurn, [KEY_B]: okStream }, async (baseUrl, posts) => {
    await account("getnadir", KEY_A, baseUrl);
    await account("getnadir", KEY_B, baseUrl);
    const result = await send(modelOf("getnadir"), true, AFTER_TOOL);
    assert.deepEqual(posts, [KEY_A, KEY_B]);
    assert.match(result.text, /served/);
  }));

test("each account is asked once when all of them return an empty turn after a tool result", () =>
  withUpstream({ [KEY_A]: emptyTurn, [KEY_B]: emptyTurn }, async (baseUrl, posts) => {
    await account("getnadir", KEY_A, baseUrl);
    await account("getnadir", KEY_B, baseUrl);
    const result = await send(modelOf("getnadir"), true, AFTER_TOOL);
    assert.deepEqual(posts, [KEY_A, KEY_B]);
    assert.match(result.text, /error/i);
  }));

for (const [name, messages] of [
  ["", ASK],
  [" that follows a tool result", AFTER_TOOL],
] as const) {
  // The combo's own retry, on by default. It is not specific to billed providers.
  test(`a combo asks the same target once more after an empty turn${name}`, () =>
    withUpstream({ [KEY_A]: emptyTurn }, async (baseUrl, posts) => {
      await account("getnadir", KEY_A, baseUrl);
      await combo("billed-empty", [modelOf("getnadir")]);
      await send("billed-empty", true, [...messages]);
      assert.deepEqual(posts, [KEY_A, KEY_A]);
    }));
}

test("a request pinned to one account does not leave it after an empty turn", () =>
  withUpstream({ [KEY_A]: emptyTurn, [KEY_B]: okStream }, async (baseUrl, posts) => {
    const { id } = await account("getnadir", KEY_A, baseUrl);
    await account("getnadir", KEY_B, baseUrl);
    await send(modelOf("getnadir"), true, AFTER_TOOL, { "x-omniroute-connection": id });
    assert.deepEqual(posts, [KEY_A]);
  }));

test("a request that holds a lease on one account does not leave it after an empty turn", () =>
  withUpstream({ [KEY_A]: emptyTurn, [KEY_B]: okStream }, async (baseUrl, posts) => {
    const leased = await account("getnadir", KEY_A, baseUrl);
    const other = await account("getnadir", KEY_B, baseUrl);
    const owner = `vlo_${"E".repeat(43)}`;
    const key = await harness.apiKeysDb.createApiKey("leased", "test", ["lease:exclusive"], {
      allowedConnections: [leased.id, other.id],
    });
    const acquired = leases.acquireExclusiveConnectionLease({
      leaseOwnerId: owner,
      apiKeyId: key.id,
      provider: "getnadir",
      connectionId: leased.id,
    });
    assert.ok(acquired.kind === "ACQUIRED", acquired.kind);
    await send(modelOf("getnadir"), true, AFTER_TOOL, {
      Authorization: `Bearer ${key.key}`,
      "X-OmniRoute-Lease-Owner": owner,
      "X-OmniRoute-Lease-Generation": String(acquired.lease.generation),
    });
    assert.deepEqual(posts, [KEY_A]);
  }));

test("an empty turn that the executor marked as final is not asked again on any account", () =>
  withUpstream({ [KEY_A]: emptyTurn, [KEY_B]: okStream }, async (baseUrl, posts) => {
    await account("getnadir", KEY_A, baseUrl);
    await account("getnadir", KEY_B, baseUrl);
    const executor = await getExecutor("getnadir");
    const { execute } = executor;
    restoreConfigs.push(() => {
      executor.execute = execute;
    });
    executor.execute = async (input) => {
      const result = await execute.call(executor, input);
      markNoSameConnectionReplayResponse(result.response);
      return result;
    };
    await send(modelOf("getnadir"), true, AFTER_TOOL);
    assert.deepEqual(posts, [KEY_A]);
  }));

test("an empty turn after a tool result is still retried when the operator turned that on", () =>
  withUpstream({ [KEY_A]: failOnce(emptyTurn) }, async (baseUrl, posts) => {
    process.env[EMPTY_RETRY_FLAG] = "true";
    await account("getnadir", KEY_A, baseUrl);
    const result = await send(modelOf("getnadir"), true, AFTER_TOOL);
    assert.deepEqual(posts, [KEY_A, KEY_A]);
    assert.match(result.text, /served/);
  }));

test("a provider without the flag keeps retrying an empty turn after a tool result", () =>
  withUpstream({ [KEY_A]: failOnce(emptyTurn) }, async (baseUrl, posts) => {
    await account("openai", KEY_A, baseUrl);
    const result = await send(modelOf("openai"), true, AFTER_TOOL);
    assert.deepEqual(posts, [KEY_A, KEY_A]);
    assert.match(result.text, /served/);
  }));

test("a stream dropped in a /goal conversation is not sent again", () =>
  withUpstream({ [KEY_A]: droppedStream }, async (baseUrl, posts) => {
    await account("getnadir", KEY_A, baseUrl);
    await send(modelOf("getnadir"), true, GOAL);
    assert.equal(posts.length, 1, `sent ${posts.length} times`);
  }));

test("a dropped stream is still recovered when the operator turned that on", () =>
  withUpstream({ [KEY_A]: failOnce(droppedStream, okStream) }, async (baseUrl, posts) => {
    await harness.settingsDb.updateSettings({
      resilienceSettings: { streamRecovery: { enabled: true } },
    });
    await account("getnadir", KEY_A, baseUrl);
    const result = await send(modelOf("getnadir"), true, GOAL);
    assert.deepEqual(posts, [KEY_A, KEY_A]);
    assert.match(result.text, /served/);
  }));

test("a stream that stays silent is still sent again when the operator turned that on", () =>
  withUpstream({ [KEY_A]: failOnce(muteStream, okStream) }, async (baseUrl, posts) => {
    process.env[STALL_RETRY_FLAG] = "true";
    await account("getnadir", KEY_A, baseUrl);
    const result = await send(modelOf("getnadir"), true);
    assert.deepEqual(posts, [KEY_A, KEY_A]);
    assert.match(result.text, /served/);
  }));

test("a request that timed out in our own queue is tried again on the same account", () =>
  withUpstream({ [KEY_A]: ok }, async (baseUrl, posts) => {
    const { id } = await account("getnadir", KEY_A, baseUrl);
    await rateLimits.initializeRateLimits();
    rateLimits.enableRateLimitProtection(id);
    rateLimits.refreshConnectionRateLimits(id, { maxConcurrent: 1, maxWaitMs: 1000 });
    const slot = Promise.withResolvers<void>();
    const holding = Promise.withResolvers<void>();
    const model = MODELS.getnadir;
    const holder = rateLimits.withRateLimit("getnadir", id, model, () => {
      holding.resolve();
      return slot.promise;
    });
    await holding.promise;
    const queued = async () =>
      (await rateLimits.__getLimiterStateForTests("getnadir", id, model))?.queued;
    try {
      const pending = send(modelOf("getnadir"));
      assert.ok(await harness.waitFor(async () => (await queued()) === 1, 20_000), "it queued");
      assert.ok(await harness.waitFor(async () => (await queued()) === 0, 20_000), "it timed out");
      assert.equal(posts.length, 0, "nothing was sent while it waited");
      slot.resolve();
      const result = await pending;
      assert.equal(result.status, 200, result.text);
      assert.deepEqual(posts, [KEY_A]);
    } finally {
      slot.resolve();
      await holder;
      rateLimits.disableRateLimitProtection(id);
      rateLimits.refreshConnectionRateLimits(id, null);
    }
  }));

for (const [code, marked] of [
  ["RATE_LIMIT_QUEUE_TIMEOUT", false],
  ["RATE_LIMIT_QUEUE_WEDGED", false],
  ["RATE_LIMIT_EXECUTION_TIMEOUT", true],
] as const) {
  test(`${code} ${marked ? "keeps" : "does not take"} the account out of the request`, () => {
    const error = markLocalRateLimitError(new Error("local limiter"), code);
    const response = new Response(null, { status: error.status });
    markTrustedLocalRateLimitResponse(response, error);
    markCustomNodeResponsePolicies(
      "getnadir",
      { success: false, status: error.status, error: error.message, errorCode: code, response },
      {}
    );
    assert.equal(isNoSameConnectionReplayResponse(response), marked);
  });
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
