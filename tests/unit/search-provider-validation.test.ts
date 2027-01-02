import test from "node:test";
import assert from "node:assert/strict";

const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");

test("serper validation accepts authenticated non-auth upstream errors", async () => {
  const originalFetch = globalThis.fetch;

  globalThis.fetch = async () =>
    new Response(JSON.stringify({ error: "credits_exhausted" }), {
      status: 402,
      headers: { "content-type": "application/json" },
    });

  try {
    const result = await validateProviderApiKey({
      provider: "serper-search",
      apiKey: "valid-serper-key",
    });

    assert.equal(result.valid, true);
    assert.equal(result.error, null);
    assert.equal(result.unsupported, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("serper validation still rejects unauthorized keys", async () => {
  const originalFetch = globalThis.fetch;

  globalThis.fetch = async () =>
    new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 403,
      headers: { "content-type": "application/json" },
    });

  try {
    const result = await validateProviderApiKey({
      provider: "serper-search",
      apiKey: "bad-serper-key",
    });

    assert.equal(result.valid, false);
    assert.equal(result.error, "Invalid API key");
    assert.equal(result.unsupported, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Kimi Code API-key validation uses the messages endpoint for both provider ids", async () => {
  const originalFetch = globalThis.fetch;
  let calls = [];

  globalThis.fetch = async (url, init = {}) => {
    calls.push({
      url: String(url),
      method: init.method || "GET",
      headers: init.headers || {},
    });

    return new Response(JSON.stringify({ ok: true }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  };

  try {
    for (const provider of ["kimi-coding", "kimi-coding-apikey"]) {
      calls = [];
      const result = await validateProviderApiKey({
        provider,
        apiKey: "sk-kimi-test",
      });

      assert.equal(result.valid, true);
      assert.equal(result.error, null);
      // The Anthropic-like validator first probes /models then falls back to the messages endpoint.
      assert.equal(calls.length, 2);

      // calls[0] is the models probe; calls[1] is the POST to the messages endpoint.
      assert.equal(calls[1].url, "https://api.kimi.com/coding/v1/messages?beta=true");
      assert.equal(calls[1].method, "POST");
      assert.equal(calls[1].headers["x-api-key"], "sk-kimi-test");
      assert.equal(calls[1].headers["Anthropic-Version"], "2023-06-01");

      for (const call of calls) {
        assert.equal(call.url.includes("?beta=true/messages"), false);
        assert.equal(call.url.includes("?beta=true/models"), false);
      }
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("qwen-cloud-token-plan validation accepts 400 as valid auth path", async () => {
  const originalFetch = globalThis.fetch;

  globalThis.fetch = async () =>
    new Response(JSON.stringify({ error: "invalid request" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });

  try {
    const result = await validateProviderApiKey({
      provider: "qwen-cloud-token-plan",
      apiKey: "valid-bailian-key",
    });

    assert.equal(result.valid, true);
    assert.equal(result.error, null);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("qwen-cloud-token-plan validation rejects 401 as invalid key", async () => {
  const originalFetch = globalThis.fetch;

  globalThis.fetch = async () =>
    new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "content-type": "application/json" },
    });

  try {
    const result = await validateProviderApiKey({
      provider: "qwen-cloud-token-plan",
      apiKey: "bad-bailian-key",
    });

    assert.equal(result.valid, false);
    // Prefix match: the message now also names an expired Token Plan subscription,
    // which yields the identical upstream 401/403.
    assert.match(String(result.error), /^Invalid API key/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("qwen-cloud-token-plan validation rejects 403 as invalid key", async () => {
  const originalFetch = globalThis.fetch;

  globalThis.fetch = async () =>
    new Response(JSON.stringify({ error: "Forbidden" }), {
      status: 403,
      headers: { "content-type": "application/json" },
    });

  try {
    const result = await validateProviderApiKey({
      provider: "qwen-cloud-token-plan",
      apiKey: "bad-bailian-key",
    });

    assert.equal(result.valid, false);
    // Prefix match: the message now also names an expired Token Plan subscription,
    // which yields the identical upstream 401/403.
    assert.match(String(result.error), /^Invalid API key/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

/** The result of a Token Plan key check, with the request that it sent. */
async function checkTokenPlanKey(
  providerSpecificData: Record<string, unknown>,
  answer: (request: { url: string; headers: Headers }) => number
) {
  const originalFetch = globalThis.fetch;
  const sent: Array<{ url: string; headers: Headers; body: Record<string, unknown> }> = [];
  globalThis.fetch = (async (url: string | URL | Request, init: RequestInit = {}) => {
    const request = {
      url: String(url),
      headers: new Headers(init.headers),
      body: JSON.parse(String(init.body)) as Record<string, unknown>,
    };
    sent.push(request);
    const status = answer(request);
    return Response.json({ message: status === 200 ? "ok" : "Not Found" }, { status });
  }) as typeof fetch;
  try {
    const result = await validateProviderApiKey({
      provider: "qwen-cloud-token-plan",
      apiKey: "plan-key",
      providerSpecificData,
    });
    return { result, ...sent[0] };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("qwen-cloud-token-plan validation does not accept a key at an address that does not exist", async () => {
  for (const status of [404, 405]) {
    const { result } = await checkTokenPlanKey(
      { baseUrl: "https://gateway.example/wrong" },
      () => status
    );
    assert.equal(result.valid, false, String(status));
  }
});

test("qwen-cloud-token-plan validation asks the address that requests go to", async () => {
  const workspace = "https://ws-1.ap-southeast-1.maas.aliyuncs.com";
  const cases = [
    [{}, "https://token-plan.maas.qwencloudapi.com/compatible-mode/v1/chat/completions"],
    // The key of the plan is the same for every protocol.
    [
      { targetFormat: "claude" },
      "https://token-plan.maas.qwencloudapi.com/compatible-mode/v1/chat/completions",
    ],
    [{ baseUrl: "https://gateway.example" }, "https://gateway.example/v1/chat/completions"],
    [
      { baseUrl: `${workspace}/compatible-mode/v1`, targetFormat: "claude" },
      `${workspace}/apps/anthropic/v1/messages`,
    ],
    [
      { baseUrl: "https://gateway.example/v1", targetFormat: "openai-responses" },
      "https://gateway.example/v1/responses",
    ],
  ] as const;
  for (const [data, url] of cases) {
    const sent = await checkTokenPlanKey(data, () => 200);
    assert.equal(sent.url, url);
    assert.equal(sent.result.valid, true);
    assert.equal("input" in sent.body, url.endsWith("/responses"), url);
  }
});
