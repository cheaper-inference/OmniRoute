import assert from "node:assert/strict";
import http from "node:http";
import net from "node:net";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// Companion to custom-provider-no-replay.test.ts: a custom OpenAI-compatible node only
// withholds replay for AMBIGUOUS outcomes. A failure the upstream clearly did not accept
// (429, 4xx, 5xx with an error body, connect error before sending) keeps the normal
// sibling-connection and combo-target fallback.

const harness = await createChatPipelineHarness("custom-provider-no-replay-fallback");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");

type UpstreamReply = (request: http.IncomingMessage, response: http.ServerResponse) => void;
type Upstream = { baseUrl: string; posts: string[]; close: () => Promise<void> };

const MODEL = "fixture-model";
const PRIMARY_KEY = "sk-primary-fixture";
const SIBLING_KEY = "sk-sibling-fixture";

test.beforeEach(async () => {
  await harness.resetStorage();
  await harness.settingsDb.updateSettings({ requestRetry: 0, maxRetryIntervalSec: 0 });
});

test.afterEach(async () => {
  await harness.resetStorage();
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
  model: MODEL,
  choices: [
    {
      index: 0,
      message: { role: "assistant", content: "fixture response" },
      finish_reason: "stop",
    },
  ],
});

const destroySocket: UpstreamReply = (request) => request.socket.destroy();

// The node read the request, then the connection dropped before any response header.
const resetAfterRequestBody: UpstreamReply = (request) => {
  setTimeout(() => request.socket.destroy(), 20);
};

// A gateway 502 with no usable answer: no body and no error frame.
const emptyBody502: UpstreamReply = (_request, response) => {
  response.writeHead(502, { "content-type": "application/json" });
  response.end();
};

// A bare 500 with no usable answer, like emptyBody502 but records no model cooldown.
const emptyBody500: UpstreamReply = (_request, response) => {
  response.writeHead(500, { "content-type": "application/json" });
  response.end();
};

// A 200 stream with only the finish frame: the empty-turn retry sees a mute turn.
const muteSse200: UpstreamReply = (_request, response) => {
  response.writeHead(200, { "content-type": "text/event-stream" });
  response.end(
    `data: ${JSON.stringify({
      id: "chatcmpl_mute",
      choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
    })}\n\ndata: [DONE]\n\n`
  );
};

// The node answered 200 and started a JSON body, then the connection broke mid-body.
const cutMidBody200: UpstreamReply = (_request, response) => {
  response.writeHead(200, { "content-type": "application/json", "content-length": "512" });
  response.write('{"id":"chatcmpl_cut","choices":[');
  setTimeout(() => response.destroy(), 20);
};

// The node answered an error and started its body, then the connection dropped. Written to the
// socket because a "Connection: close" header would surface as a length mismatch instead.
const cutErrorBody =
  (status: number): UpstreamReply =>
  (request) => {
    request.socket.write(
      `HTTP/1.1 ${status} Fixture\r\ncontent-type: application/json\r\n` +
        'content-length: 512\r\n\r\n{"error":{"message":"'
    );
    setTimeout(() => request.socket.destroy(), 20);
  };

// A gateway timeout: with the gateway's HTML error page, or with no body at all.
const GATEWAY_ERROR_PAGE = "<html><body>Origin is unreachable</body></html>";
const gatewayTimeout =
  (status: number, body?: string): UpstreamReply =>
  (_request, response) => {
    response.writeHead(status, { "content-type": "text/html" });
    response.end(body);
  };

// The node answered 200, then closed the SSE before a useful frame.
const earlyEofSse: UpstreamReply = (_request, response) => {
  response.writeHead(200, { "content-type": "text/event-stream" });
  response.end();
};

const malformed2xx: UpstreamReply = (_request, response) => {
  response.writeHead(200, { "content-type": "application/json" });
  response.end("{bad-json");
};

/** Loopback upstream that answers per API key and records every POST it received. */
async function startUpstream(byKey: Record<string, UpstreamReply>): Promise<Upstream> {
  const posts: string[] = [];
  const server = http.createServer((request, response) => {
    const key = String(request.headers.authorization || "").replace(/^Bearer\s+/i, "");
    posts.push(key);
    request.resume();
    request.on("end", () =>
      (byKey[key] ?? json(500, { error: { message: "unknown key" } }))(request, response)
    );
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as net.AddressInfo;
  return {
    baseUrl: `http://127.0.0.1:${port}/v1`,
    posts,
    close: async () => {
      const closed = new Promise<void>((resolve) => server.close(() => resolve()));
      server.closeAllConnections();
      await closed;
    },
  };
}

async function closedPortBaseUrl(): Promise<string> {
  const probe = net.createServer();
  await new Promise<void>((resolve) => probe.listen(0, "127.0.0.1", resolve));
  const { port } = probe.address() as net.AddressInfo;
  await new Promise<void>((resolve) => probe.close(() => resolve()));
  return `http://127.0.0.1:${port}/v1`;
}

async function seedNode(id: string, prefix: string, baseUrl: string) {
  await providersDb.createProviderNode({
    id,
    type: "openai-compatible",
    apiType: "chat",
    name: `${prefix} fixture`,
    prefix,
    baseUrl,
  });
  await modelsDb.addCustomModel(id, MODEL, "Fixture model", "manual", "chat-completions", ["chat"]);
}

async function seedKeyConnection(
  provider: string,
  apiKey: string,
  priority: number,
  baseUrl: string
) {
  return harness.seedConnection(provider, {
    name: `${provider}-${apiKey}`,
    apiKey,
    priority,
    providerSpecificData: { apiType: "chat", baseUrl },
  });
}

async function chat(model: string, stream = false) {
  const response = await harness.handleChat(
    harness.buildRequest({
      body: {
        model,
        messages: [{ role: "user", content: "one controlled request" }],
        stream,
      },
    })
  );
  const text = await response.text();
  return { status: response.status, text };
}

/** One custom node with a primary and a sibling connection on the same loopback upstream. */
async function runWithSibling(primary: UpstreamReply, options: { primaryBaseUrl?: string } = {}) {
  const upstream = await startUpstream({ [PRIMARY_KEY]: primary, [SIBLING_KEY]: ok });
  try {
    const provider = "openai-compatible-chat-sibling";
    await seedNode(provider, "custom-sibling", upstream.baseUrl);
    await seedKeyConnection(provider, PRIMARY_KEY, 1, options.primaryBaseUrl ?? upstream.baseUrl);
    await seedKeyConnection(provider, SIBLING_KEY, 2, upstream.baseUrl);
    const result = await chat(`custom-sibling/${MODEL}`);
    return { ...result, posts: [...upstream.posts] };
  } finally {
    await upstream.close();
  }
}

/** A priority combo over two custom nodes: target A first, then target B. */
async function runCombo(
  targetA: UpstreamReply,
  stream = false,
  comboConfig: {
    maxRetries?: number;
    maxSetRetries?: number;
    targetB?: UpstreamReply;
    strategy?: string;
    models?: unknown[];
  } = {}
) {
  const upstream = await startUpstream({
    "sk-target-a": targetA,
    "sk-target-b": comboConfig.targetB ?? ok,
  });
  try {
    await seedNode("openai-compatible-chat-target-a", "custom-a", upstream.baseUrl);
    await seedNode("openai-compatible-chat-target-b", "custom-b", upstream.baseUrl);
    await seedKeyConnection("openai-compatible-chat-target-a", "sk-target-a", 1, upstream.baseUrl);
    await seedKeyConnection("openai-compatible-chat-target-b", "sk-target-b", 1, upstream.baseUrl);
    await harness.combosDb.createCombo({
      name: "custom-node-combo",
      strategy: comboConfig.strategy ?? "priority",
      config: {
        maxRetries: comboConfig.maxRetries ?? 0,
        maxSetRetries: comboConfig.maxSetRetries ?? 0,
        retryDelayMs: 0,
        fallbackDelayMs: 0,
      },
      models: comboConfig.models ?? [`custom-a/${MODEL}`, `custom-b/${MODEL}`],
    });
    const result = await chat("custom-node-combo", stream);
    return { ...result, posts: [...upstream.posts] };
  } finally {
    await upstream.close();
  }
}

const count = (posts: string[], key: string) => posts.filter((posted) => posted === key).length;

test("custom node 429 falls back to a sibling connection", async () => {
  const result = await runWithSibling(
    json(429, { error: { message: "fixture rate limit" } }, { "retry-after": "30" })
  );
  assert.ok(count(result.posts, PRIMARY_KEY) >= 1, `primary was never tried: ${result.posts}`);
  assert.equal(count(result.posts, SIBLING_KEY), 1, `sibling must serve the 429: ${result.posts}`);
  assert.equal(result.status, 200, result.text);
});

test("custom node definite 4xx (403) falls back to a sibling connection", async () => {
  const result = await runWithSibling(json(403, { error: { message: "fixture forbidden" } }));
  assert.ok(count(result.posts, PRIMARY_KEY) >= 1, `primary was never tried: ${result.posts}`);
  assert.equal(count(result.posts, SIBLING_KEY), 1, `sibling must serve the 403: ${result.posts}`);
  assert.equal(result.status, 200, result.text);
});

const GUARDRAIL_REFUSAL = json(403, {
  error: {
    code: 403,
    message: "Request blocked: prompt injection patterns detected",
    metadata: { patterns: ["synthetic-provider-only-detail"] },
  },
});
const ALTERNATE_KEY = "sk-alternate-fixture";
const GUARDRAIL_COMBO = "guardrail-fixture";

// Primary target refuses with the OpenRouter guardrail while isRejecting() is true; a sibling key
// on the same node and a second combo target both answer 200.
async function seedGuardrailCombo(isRejecting: () => boolean) {
  const upstream = await startUpstream({
    [PRIMARY_KEY]: (request, response) =>
      (isRejecting() ? GUARDRAIL_REFUSAL : ok)(request, response),
    [SIBLING_KEY]: ok,
    [ALTERNATE_KEY]: ok,
  });
  const primary = "openai-compatible-chat-guardrail";
  const alternate = "openai-compatible-chat-other";
  await seedNode(primary, "fixture-router", upstream.baseUrl);
  await seedNode(alternate, "fixture-other", upstream.baseUrl);
  const connection = await seedKeyConnection(primary, PRIMARY_KEY, 1, upstream.baseUrl);
  await seedKeyConnection(primary, SIBLING_KEY, 2, upstream.baseUrl);
  await seedKeyConnection(alternate, ALTERNATE_KEY, 1, upstream.baseUrl);
  await harness.combosDb.createCombo({
    name: GUARDRAIL_COMBO,
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
    models: [`fixture-router/${MODEL}`, `fixture-other/${MODEL}`],
  });
  return { upstream, connection };
}

async function withSafetyStopsFlag(value: string | undefined, run: () => Promise<void>) {
  const previous = process.env.PROVIDER_SAFETY_STOPS_TERMINAL;
  if (value === undefined) delete process.env.PROVIDER_SAFETY_STOPS_TERMINAL;
  else process.env.PROVIDER_SAFETY_STOPS_TERMINAL = value;
  try {
    await run();
  } finally {
    if (previous === undefined) delete process.env.PROVIDER_SAFETY_STOPS_TERMINAL;
    else process.env.PROVIDER_SAFETY_STOPS_TERMINAL = previous;
  }
}

for (const stream of [false, true]) {
  test(`OpenRouter guardrail HTTP 403 stops only that request (stream=${stream})`, () =>
    withSafetyStopsFlag("true", async () => {
      let reject = true;
      const { upstream, connection } = await seedGuardrailCombo(() => reject);
      const combo = GUARDRAIL_COMBO;
      try {
        const before = await providersDb.getProviderConnectionById(connection.id);
        const blocked = await chat(combo, stream);
        assert.equal(blocked.status, 403, blocked.text);
        assert.match(blocked.text, /openrouter_prompt_injection_block/);
        assert.doesNotMatch(blocked.text, /synthetic-provider-only-detail/);
        assert.deepEqual(
          upstream.posts,
          [PRIMARY_KEY],
          "do not retry or use another key or target"
        );
        const after = await providersDb.getProviderConnectionById(connection.id);
        assert.equal(after?.testStatus, before?.testStatus);
        assert.equal(after?.rateLimitedUntil, before?.rateLimitedUntil);
        assert.equal(after?.backoffLevel, before?.backoffLevel);

        reject = false;
        const next = await chat(combo);
        assert.equal(next.status, 200, next.text);
        assert.deepEqual(
          upstream.posts,
          [PRIMARY_KEY, PRIMARY_KEY],
          "the same model and key remain available"
        );
      } finally {
        await upstream.close();
      }
    }));

  test(`with PROVIDER_SAFETY_STOPS_TERMINAL off, an OpenRouter guardrail 403 moves to the next combo target (stream=${stream})`, () =>
    withSafetyStopsFlag(undefined, async () => {
      const { upstream, connection } = await seedGuardrailCombo(() => true);
      try {
        const before = await providersDb.getProviderConnectionById(connection.id);
        const result = await chat(GUARDRAIL_COMBO, stream);
        assert.equal(result.status, 200, result.text);
        assert.deepEqual(
          upstream.posts,
          [PRIMARY_KEY, ALTERNATE_KEY],
          "the combo moves on; the refused key's sibling is not tried"
        );
        assert.doesNotMatch(result.text, /openrouter_prompt_injection_block/);
        assert.doesNotMatch(result.text, /synthetic-provider-only-detail/);
        const after = await providersDb.getProviderConnectionById(connection.id);
        assert.equal(after?.testStatus, before?.testStatus);
        assert.equal(after?.rateLimitedUntil, before?.rateLimitedUntil);
        assert.equal(after?.backoffLevel, before?.backoffLevel);

        // Alone, the refusal reaches the client without the flag-gated public code.
        const direct = await chat(`fixture-router/${MODEL}`, stream);
        assert.equal(direct.status, 403, direct.text);
        assert.doesNotMatch(direct.text, /openrouter_prompt_injection_block/);
        assert.doesNotMatch(direct.text, /synthetic-provider-only-detail/);
        assert.deepEqual(upstream.posts, [PRIMARY_KEY, ALTERNATE_KEY, PRIMARY_KEY]);
      } finally {
        await upstream.close();
      }
    }));
}

test("custom node connect error before sending falls back to a sibling connection", async () => {
  const result = await runWithSibling(ok, { primaryBaseUrl: await closedPortBaseUrl() });
  assert.deepEqual(result.posts, [SIBLING_KEY], "only the sibling can have received a POST");
  assert.equal(result.status, 200, result.text);
});

// Simulate the OS error of a powered-off LAN host at the fetch boundary; the fallback
// remains a real loopback server and the real combo handler must dispatch to it.
for (const stream of [false, true]) {
  test(`combo: an unreachable custom host falls over to a healthy target (stream=${stream})`, async () => {
    const originalFetch = globalThis.fetch;
    let offlineAttempts = 0;
    globalThis.fetch = async (input, init) => {
      const headers = new Headers(
        init?.headers ?? (input instanceof Request ? input.headers : undefined)
      );
      if (headers.get("authorization") === "Bearer sk-target-a") {
        offlineAttempts++;
        throw new TypeError("fetch failed", {
          cause: Object.assign(new Error("connect EHOSTUNREACH 192.0.2.1:8080"), {
            code: "EHOSTUNREACH",
            syscall: "connect",
          }),
        });
      }
      return originalFetch(input, init);
    };
    try {
      const result = await runCombo(ok, stream);
      assert.ok(offlineAttempts > 0, "offline target was never attempted");
      assert.deepEqual(result.posts, ["sk-target-b"], "only the healthy target receives a request");
      assert.equal(result.status, 200, result.text);
      assert.match(result.text, /fixture response/);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
}

test("custom node socket reset fails over to a sibling connection", async () => {
  const result = await runWithSibling(resetAfterRequestBody);
  assert.deepEqual(
    result.posts,
    [PRIMARY_KEY, SIBLING_KEY],
    `a socket reset with no answer must fail over: ${result.posts}`
  );
  assert.equal(result.status, 200, result.text);
});

test("custom node immediate socket destroy fails over to a sibling connection", async () => {
  const result = await runWithSibling(destroySocket);
  assert.deepEqual(
    result.posts,
    [PRIMARY_KEY, SIBLING_KEY],
    `a socket reset with no answer must fail over: ${result.posts}`
  );
  assert.equal(result.status, 200, result.text);
});

test("custom node 429 on its only connection keeps the normal same-node retry", async () => {
  let attempts = 0;
  const upstream = await startUpstream({
    [PRIMARY_KEY]: (request, response) => {
      attempts += 1;
      const reply =
        attempts === 1
          ? json(429, { error: { message: "fixture rate limit" } }, { "retry-after": "1" })
          : ok;
      reply(request, response);
    },
  });
  try {
    const provider = "openai-compatible-chat-single";
    await seedNode(provider, "custom-single", upstream.baseUrl);
    await seedKeyConnection(provider, PRIMARY_KEY, 1, upstream.baseUrl);
    const result = await chat(`custom-single/${MODEL}`);
    assert.equal(upstream.posts.length, 2, "a 429 was not accepted, so it is retried");
    assert.equal(result.status, 200, result.text);
  } finally {
    await upstream.close();
  }
});

test("combo: custom target 429 fails over to the next target", async () => {
  const result = await runCombo(json(429, { error: { message: "fixture rate limit" } }));
  assert.ok(count(result.posts, "sk-target-a") >= 1);
  assert.equal(count(result.posts, "sk-target-b"), 1, `next target must serve: ${result.posts}`);
  assert.equal(result.status, 200, result.text);
});

test("combo: a custom target 5xx with an error body fails over to the next target", async () => {
  const result = await runCombo(json(503, { error: { message: "fixture overloaded" } }));
  assert.ok(count(result.posts, "sk-target-a") >= 1);
  assert.equal(count(result.posts, "sk-target-b"), 1, `next target must serve: ${result.posts}`);
  assert.equal(result.status, 200, result.text);
});

test("combo: a custom target non-stream 522 with an error body fails over to the next target", async () => {
  const result = await runCombo(json(522, { error: { message: "origin down" } }), false);
  assert.ok(count(result.posts, "sk-target-a") >= 1, `target A was never tried: ${result.posts}`);
  assert.equal(count(result.posts, "sk-target-b"), 1, `next target must serve: ${result.posts}`);
  assert.equal(result.status, 200, result.text);
});

test("combo: a custom target socket reset moves to the next target", async () => {
  const result = await runCombo(resetAfterRequestBody);
  assert.deepEqual(
    result.posts,
    ["sk-target-a", "sk-target-b"],
    `a socket reset with no answer must fail over: ${result.posts}`
  );
  assert.equal(result.status, 200, result.text);
});

test("combo: an immediate custom target socket destroy moves to the next target", async () => {
  const result = await runCombo(destroySocket, true);
  assert.deepEqual(
    result.posts,
    ["sk-target-a", "sk-target-b"],
    `a socket reset with no answer must fail over: ${result.posts}`
  );
  assert.equal(result.status, 200, result.text);
});

for (const stream of [false, true]) {
  test(`combo: a custom target empty-body 502 fails over to the next target (stream=${stream})`, async () => {
    const result = await runCombo(emptyBody502, stream);
    assert.deepEqual(
      result.posts,
      ["sk-target-a", "sk-target-b"],
      `an empty-body 502 must fail over: ${result.posts}`
    );
    assert.equal(result.status, 200, result.text);
  });
}

test("combo: a custom target empty-body 502 does not retry the failed target with default retries", async () => {
  const result = await runCombo(emptyBody502, true, { maxRetries: 1 });
  assert.deepEqual(
    result.posts,
    ["sk-target-a", "sk-target-b"],
    `the failed target must not be dialed again: ${result.posts}`
  );
  assert.equal(result.status, 200, result.text);
});

test("combo: a custom target socket reset does not retry the failed target with default retries", async () => {
  const result = await runCombo(destroySocket, true, { maxRetries: 1 });
  assert.deepEqual(
    result.posts,
    ["sk-target-a", "sk-target-b"],
    `the failed target must not be dialed again: ${result.posts}`
  );
  assert.equal(result.status, 200, result.text);
});

test("combo: a failover-only custom target failure does not replay the set", async () => {
  const result = await runCombo(emptyBody502, true, {
    maxRetries: 1,
    maxSetRetries: 1,
    targetB: emptyBody502,
  });
  assert.deepEqual(
    result.posts,
    ["sk-target-a", "sk-target-b"],
    `a set retry must not re-dial the connections: ${result.posts}`
  );
  assert.equal(result.status, 502);
});

test("combo: a custom target that closes its SSE early is not resent", async () => {
  const result = await runCombo(earlyEofSse, true);
  assert.deepEqual(
    result.posts,
    ["sk-target-a"],
    `an answered-but-empty stream must not replay: ${result.posts}`
  );
  assert.ok(result.status >= 500, "an unusable stream must not become success");
});

test("round-robin: a failover-only custom target is not retried", async () => {
  const result = await runCombo(emptyBody502, true, { maxRetries: 1, strategy: "round-robin" });
  assert.deepEqual(
    result.posts,
    ["sk-target-a", "sk-target-b"],
    `the failed round-robin target must not be dialed again: ${result.posts}`
  );
  assert.equal(result.status, 200, result.text);
});

test("combo: an empty 500 target is not retried with default retries", async () => {
  const result = await runCombo(emptyBody500, true, { maxRetries: 1 });
  assert.deepEqual(
    result.posts,
    ["sk-target-a", "sk-target-b"],
    `the failed target must not be dialed again: ${result.posts}`
  );
  assert.equal(result.status, 200, result.text);
});

test("combo: an empty 500 pair does not replay the set", async () => {
  const result = await runCombo(emptyBody500, true, {
    maxRetries: 1,
    maxSetRetries: 1,
    targetB: emptyBody500,
  });
  assert.deepEqual(
    result.posts,
    ["sk-target-a", "sk-target-b"],
    `a set retry must not re-dial the connections: ${result.posts}`
  );
  assert.equal(result.status, 500);
});

test("round-robin: an empty 500 target is not retried", async () => {
  // Both targets fail so the cursor start cannot make the test pass by success alone.
  const result = await runCombo(emptyBody500, true, {
    maxRetries: 1,
    strategy: "round-robin",
    targetB: emptyBody500,
  });
  assert.equal(result.posts.length, 2, `each target must be dialed once: ${result.posts}`);
  assert.equal(count(result.posts, "sk-target-a"), 1, `target A was re-dialed: ${result.posts}`);
  assert.equal(count(result.posts, "sk-target-b"), 1, `target B was re-dialed: ${result.posts}`);
  assert.equal(result.status, 500);
});

test("combo: empty 500 with stream=false keeps its normal same-target retry", async () => {
  // Non-streaming answers attach `upstreamHeaders`, so an empty 5xx stays a definite
  // rejection and keeps normal retries; only streaming empty 5xx are failover-only (#23766).
  const result = await runCombo(emptyBody500, false, { maxRetries: 1 });
  assert.deepEqual(
    result.posts,
    ["sk-target-a", "sk-target-a", "sk-target-b"],
    `stream=false keeps its normal retry: ${result.posts}`
  );
  assert.equal(result.status, 200, result.text);
});

test("combo: a failover-only empty 500 does not wait for a sibling cooldown and restart", async () => {
  const result = await runCombo(emptyBody500, true, {
    maxRetries: 0,
    maxSetRetries: 0,
    targetB: json(429, { error: { message: "fixture rate limit" } }, { "retry-after": "1" }),
  });
  assert.deepEqual(
    result.posts,
    ["sk-target-a", "sk-target-b"],
    `the cooldown wait must not restart the combo onto target A: ${result.posts}`
  );
  assert.ok(result.status >= 400, "the failed combo must not become success");
});

/** Answers each call with the next reply; the last one repeats. */
function inTurn(...replies: UpstreamReply[]): UpstreamReply {
  let calls = 0;
  return (request, response) => replies[Math.min(calls++, replies.length - 1)](request, response);
}

test("combo: a failover-only failure in the extra round leaves the slower target its turn", async () => {
  const rateLimited = json(
    429,
    { error: { message: "fixture rate limit" } },
    { "retry-after": "1" }
  );
  const result = await runCombo(inTurn(rateLimited, emptyBody500), true, {
    // A lock lasts at least 3 s. B refuses after A's ran out, so the combo tries A again first.
    targetB: inTurn(
      (request, response) => setTimeout(() => rateLimited(request, response), 3500),
      ok
    ),
    // The shape the dashboard saves. The combo looks a lock up by the node's id, not its prefix.
    models: ["a", "b"].map((name) => ({
      model: `custom-${name}/${MODEL}`,
      providerId: `openai-compatible-chat-target-${name}`,
    })),
  });
  assert.equal(result.status, 200, `${result.text} ${result.posts}`);
  // A is not dialed again after its empty 500: that request may already have been processed.
  assert.deepEqual(result.posts, ["sk-target-a", "sk-target-b", "sk-target-a", "sk-target-b"]);
});

test("combo: a later key's ordinary failure does not re-dial an earlier failover-only key", async () => {
  const upstream = await startUpstream({
    "sk-key-one": emptyBody500,
    "sk-key-two": json(500, { error: { message: "fixture key two refused" } }),
    "sk-target-b": ok,
  });
  try {
    const provider = "openai-compatible-chat-two-keys";
    await seedNode(provider, "custom-two-keys", upstream.baseUrl);
    await seedKeyConnection(provider, "sk-key-one", 1, upstream.baseUrl);
    await seedKeyConnection(provider, "sk-key-two", 2, upstream.baseUrl);
    await seedNode("openai-compatible-chat-target-b-two", "custom-b-two", upstream.baseUrl);
    await seedKeyConnection(
      "openai-compatible-chat-target-b-two",
      "sk-target-b",
      1,
      upstream.baseUrl
    );
    await harness.combosDb.createCombo({
      name: "custom-node-two-key-combo",
      strategy: "priority",
      config: { maxRetries: 1, maxSetRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
      models: [`custom-two-keys/${MODEL}`, `custom-b-two/${MODEL}`],
    });
    const result = await chat("custom-node-two-key-combo", true);
    assert.equal(result.status, 200, result.text);
    assert.equal(
      count(upstream.posts, "sk-key-one"),
      1,
      `the failover-only key must not be replayed: ${upstream.posts}`
    );
    assert.equal(
      count(upstream.posts, "sk-key-two"),
      2,
      `the definite 500 key keeps its normal retry: ${upstream.posts}`
    );
    assert.equal(
      count(upstream.posts, "sk-target-b"),
      1,
      `next target must serve: ${upstream.posts}`
    );
  } finally {
    await upstream.close();
  }
});

test("post-tool empty-turn retry does not return to a key that already failed failover-only", async () => {
  const upstream = await startUpstream({
    "sk-empty-retry-a": emptyBody500,
    "sk-empty-retry-b": muteSse200,
  });
  try {
    const provider = "openai-compatible-chat-empty-retry";
    await seedNode(provider, "custom-empty-retry", upstream.baseUrl);
    await seedKeyConnection(provider, "sk-empty-retry-a", 1, upstream.baseUrl);
    await seedKeyConnection(provider, "sk-empty-retry-b", 2, upstream.baseUrl);
    const response = await harness.handleChat(
      harness.buildRequest({
        body: {
          model: `${provider}/${MODEL}`,
          messages: [
            { role: "user", content: "check the weather" },
            {
              role: "assistant",
              content: null,
              tool_calls: [
                {
                  id: "call_1",
                  type: "function",
                  function: { name: "get_weather", arguments: "{}" },
                },
              ],
            },
            { role: "tool", tool_call_id: "call_1", content: "sunny" },
          ],
          stream: true,
        },
      })
    );
    const text = await response.text();
    assert.equal(
      count(upstream.posts, "sk-empty-retry-a"),
      1,
      `the failover-only key must not be replayed by the empty-turn retry: ${upstream.posts}`
    );
    assert.ok(
      count(upstream.posts, "sk-empty-retry-b") >= 2,
      `the empty turn must retry on the remaining key: ${upstream.posts}`
    );
    assert.equal(response.status, 200, text);
  } finally {
    await upstream.close();
  }
});

test("single target: a handler cooldown restart does not re-dial a failover-only key", async () => {
  const upstream = await startUpstream({
    "sk-key-one": emptyBody500,
    "sk-key-two": json(429, { error: { message: "fixture rate limit" } }, { "retry-after": "1" }),
  });
  try {
    const provider = "openai-compatible-chat-restart";
    await seedNode(provider, "custom-restart", upstream.baseUrl);
    await seedKeyConnection(provider, "sk-key-one", 1, upstream.baseUrl);
    await seedKeyConnection(provider, "sk-key-two", 2, upstream.baseUrl);
    await harness.settingsDb.updateSettings({ requestRetry: 1, maxRetryIntervalSec: 3 });
    const result = await chat(`custom-restart/${MODEL}`, true);
    assert.ok(result.status >= 400, "the failed request must not become success");
    assert.equal(
      count(upstream.posts, "sk-key-one"),
      1,
      `the failover-only key must not be re-dialed by the cooldown restart: ${upstream.posts}`
    );
    assert.ok(
      count(upstream.posts, "sk-key-two") > 1,
      `the cooled key is retried after its cooldown: ${upstream.posts}`
    );
  } finally {
    await upstream.close();
  }
});

test("combo: a non-streaming reply cut after a 200 stays on one upstream request", async () => {
  const result = await runCombo(cutMidBody200, false);
  assert.deepEqual(
    result.posts,
    ["sk-target-a"],
    `a reply cut after a 2xx must stay final: ${result.posts}`
  );
  assert.ok(result.status >= 400, "a cut reply must not become success");
});

for (const status of [408, 504]) {
  test(`combo: a non-streaming ${status} cut mid-body stays on one upstream request`, async () => {
    const result = await runCombo(cutErrorBody(status), false);
    assert.deepEqual(result.posts, ["sk-target-a"], `must not be resent: ${result.posts}`);
    assert.ok(result.status >= 400, "a cut timeout must not become success");
  });
}

test("combo: a non-streaming 524 cut mid-body moves on like a whole one", async () => {
  const result = await runCombo(cutErrorBody(524), false);
  assert.deepEqual(result.posts, ["sk-target-a", "sk-target-b"]);
  assert.equal(result.status, 200, result.text);
});

test("combo: a streamed 524 with an error page moves to the next target", async () => {
  const result = await runCombo(gatewayTimeout(524, GATEWAY_ERROR_PAGE), true);
  assert.deepEqual(result.posts, ["sk-target-a", "sk-target-b"]);
  assert.equal(result.status, 200, result.text);
});

test("combo: an empty streamed 524 stays final", async () => {
  const result = await runCombo(gatewayTimeout(524), true);
  assert.deepEqual(result.posts, ["sk-target-a"], `must not be resent: ${result.posts}`);
  assert.equal(result.status, 524, result.text);
});

test("combo: a streamed 504 with an error page stays final", async () => {
  const result = await runCombo(gatewayTimeout(504, GATEWAY_ERROR_PAGE), true);
  assert.deepEqual(result.posts, ["sk-target-a"], `must not be resent: ${result.posts}`);
  assert.equal(result.status, 504, result.text);
});

test("combo: a custom target 504 whose message matches a wreq pre-send stage is not resent", async () => {
  const result = await runCombo(json(504, { error: { message: "client error (Connect)" } }));
  assert.deepEqual(
    result.posts,
    ["sk-target-a"],
    `an upstream timeout message must not be treated as pre-send: ${result.posts}`
  );
  assert.equal(result.status, 504, result.text);
});

test("combo: a malformed 2xx from a custom target is not resent to the next target", async () => {
  const result = await runCombo(malformed2xx);
  assert.deepEqual(result.posts, ["sk-target-a"], `one uncertain dispatch only: ${result.posts}`);
  assert.ok(result.status >= 400, "a malformed reply must not become success");
});

test("non-custom provider: a 429 keeps its normal retry", async () => {
  await harness.seedConnection("openai", { apiKey: "sk-openai-retry" });
  let attempts = 0;
  globalThis.fetch = async () => {
    attempts += 1;
    if (attempts === 1) {
      return new Response(JSON.stringify({ error: { message: "fixture rate limit" } }), {
        status: 429,
        headers: { "content-type": "application/json", "retry-after": "1" },
      });
    }
    return new Response(
      JSON.stringify({
        id: "chatcmpl_openai",
        object: "chat.completion",
        model: "gpt-4o-mini",
        choices: [
          { index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" },
        ],
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };
  const result = await chat("openai/gpt-4o-mini");
  assert.equal(attempts, 2);
  assert.equal(result.status, 200, result.text);
});

test("preferred-account failover does not hop a slow custom node to its sibling", async () => {
  // The preferred-connection response-start deadline (#19259) ends in one sibling hop, which
  // resends the request. A custom node withholds replay, so it waits for its own answer.
  const PREFERRED_HEADERS_DELAY_MS = 2_500;
  const upstream = await startUpstream({
    [PRIMARY_KEY]: (request, response) => {
      setTimeout(() => ok(request, response), PREFERRED_HEADERS_DELAY_MS);
    },
    [SIBLING_KEY]: ok,
  });
  try {
    const provider = "openai-compatible-chat-preferred";
    await seedNode(provider, "custom-preferred", upstream.baseUrl);
    const primary = (await seedKeyConnection(provider, PRIMARY_KEY, 1, upstream.baseUrl)) as {
      id: string;
    };
    await seedKeyConnection(provider, SIBLING_KEY, 2, upstream.baseUrl);
    await harness.settingsDb.updateSettings({
      resilienceSettings: {
        preferredAccountFailover: {
          enabled: true,
          defaultTimeoutMs: 500,
          providerTimeoutsMs: {},
          modelTimeoutsMs: {},
        },
      },
    });
    const key = (await harness.apiKeysDb.createApiKey("custom preferred", "machine-test", [], {
      preferredConnections: [primary.id],
    })) as { key: string };

    const response = await harness.handleChat(
      harness.buildRequest({
        authKey: key.key,
        body: {
          model: `custom-preferred/${MODEL}`,
          messages: [{ role: "user", content: "one controlled request" }],
          stream: false,
        },
      })
    );
    const text = await response.text();
    assert.deepEqual(upstream.posts, [PRIMARY_KEY], `no sibling hop: ${upstream.posts}`);
    assert.equal(response.status, 200, text);
  } finally {
    await upstream.close();
  }
});
