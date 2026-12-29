import test from "node:test";
import assert from "node:assert/strict";

import { resolveAnthropicMessagesUrl } from "../../open-sse/config/anthropicMessagesUrl.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";

const STOCK = "https://api.anthropic.com/v1/messages?beta=true";

test("resolveAnthropicMessagesUrl keeps explicit query params and adds beta only when missing", () => {
  assert.equal(
    resolveAnthropicMessagesUrl("https://gateway.example/v1/messages?deployment=blue", STOCK),
    "https://gateway.example/v1/messages?deployment=blue&beta=true"
  );
  assert.equal(
    resolveAnthropicMessagesUrl(
      "https://gateway.example/v1/messages?deployment=blue&beta=false",
      STOCK
    ),
    "https://gateway.example/v1/messages?deployment=blue&beta=false"
  );
  assert.equal(resolveAnthropicMessagesUrl("", STOCK), STOCK);
  assert.throws(() => resolveAnthropicMessagesUrl("not a url", STOCK), /Invalid Anthropic/);
  assert.throws(
    () => resolveAnthropicMessagesUrl("ftp://gateway.example/v1/messages", STOCK),
    /Invalid Anthropic/
  );
});

test("resolveAnthropicMessagesUrl appends beta without re-encoding an encoded query", () => {
  assert.equal(
    resolveAnthropicMessagesUrl("https://gateway.example/v1/messages?sig=a%20b%2Fc&x=1", STOCK),
    "https://gateway.example/v1/messages?sig=a%20b%2Fc&x=1&beta=true"
  );
  assert.equal(
    resolveAnthropicMessagesUrl("https://gateway.example/v1/messages?sig=a%20b&beta=false", STOCK),
    "https://gateway.example/v1/messages?sig=a%20b&beta=false"
  );
  assert.equal(
    resolveAnthropicMessagesUrl("https://gateway.example/v1/messages", STOCK),
    "https://gateway.example/v1/messages?beta=true"
  );
});

test("DefaultExecutor uses the configured Anthropic Messages endpoint and keeps the stock default", () => {
  const executor = new DefaultExecutor("anthropic");
  const credentials = {
    apiKey: "sk-ant-test",
    providerSpecificData: {
      baseUrl: "https://gateway.example/v1/messages?deployment=blue",
    },
  };

  assert.equal(
    executor.buildUrl("claude-opus-5-5", false, 0, credentials),
    "https://gateway.example/v1/messages?deployment=blue&beta=true"
  );
  assert.equal(executor.buildUrl("claude-opus-5-5", false, 0, { apiKey: "sk-ant-test" }), STOCK);
  assert.equal(
    new DefaultExecutor("openai").buildUrl("gpt-4o-mini", false, 0, {
      apiKey: "sk-test",
      providerSpecificData: { baseUrl: "https://gateway.example/v1" },
    }),
    "https://gateway.example/v1/chat/completions"
  );
  assert.throws(
    () =>
      executor.buildUrl("claude-opus-5-5", false, 0, {
        apiKey: "sk-ant-test",
        providerSpecificData: { baseUrl: ":::" },
      }),
    /Invalid Anthropic/
  );
});

test("Claude OAuth credentials keep the stock Messages endpoint; API keys use the configured one", () => {
  const executor = new DefaultExecutor("anthropic");
  const providerSpecificData = {
    baseUrl: "https://gateway.example/v1/messages?deployment=blue",
  };

  assert.equal(
    executor.buildUrl("claude-opus-5-5", false, 0, {
      apiKey: "sk-ant-oat01-test",
      providerSpecificData,
    }),
    STOCK
  );
  assert.equal(
    executor.buildUrl("claude-opus-5-5", false, 0, {
      accessToken: "oauth-access-token",
      providerSpecificData,
    }),
    STOCK
  );
  assert.equal(
    executor.buildUrl("claude-opus-5-5", false, 0, {
      apiKey: "sk-ant-api03-test",
      providerSpecificData,
    }),
    "https://gateway.example/v1/messages?deployment=blue&beta=true"
  );
});

test("Anthropic key validation probes the configured Messages endpoint", async () => {
  const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
  const originalFetch = globalThis.fetch;
  const postUrls: string[] = [];
  globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (String(init?.method || "GET").toUpperCase() === "POST") postUrls.push(url);
    return new Response(JSON.stringify({ id: "msg_test" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };
  try {
    const result = await validateProviderApiKey({
      provider: "anthropic",
      apiKey: "sk-ant-test-key",
      providerSpecificData: {
        baseUrl: "https://gateway.example/v1/messages?deployment=blue&beta=false",
      },
    });
    assert.equal(result.valid, true);
    assert.deepEqual(postUrls, ["https://gateway.example/v1/messages?deployment=blue&beta=false"]);

    postUrls.length = 0;
    await validateProviderApiKey({
      provider: "anthropic",
      apiKey: "sk-ant-test-key",
    });
    assert.deepEqual(postUrls, [STOCK]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
