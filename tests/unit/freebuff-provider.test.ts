import test from "node:test";
import assert from "node:assert/strict";

import { FreebuffExecutor } from "../../open-sse/executors/freebuff.ts";
import type { ExecuteInput } from "../../open-sse/executors/base.ts";
import { freebuffProvider } from "../../open-sse/config/providers/registry/freebuff/index.ts";
import { APIKEY_PROVIDERS_GATEWAYS } from "../../src/shared/constants/providers/apikey/gateways.ts";
import { OAUTH_PROVIDERS } from "../../src/shared/constants/providers/oauth.ts";
import { supportsDualAuthProvider } from "../../src/shared/constants/providers.ts";
import { validateFreebuffProvider } from "../../src/lib/providers/validation.ts";

test("FreebuffExecutor: constructor initializes provider name correctly", () => {
  const executor = new FreebuffExecutor();
  assert.equal(executor.getProvider(), "freebuff");
});

test("FreebuffExecutor: returns 401 response when credentials are missing", async () => {
  const executor = new FreebuffExecutor();
  const res = await executor.execute({
    model: "deepseek/deepseek-v4-flash",
    body: { messages: [{ role: "user", content: "hello" }] },
    stream: false,
    credentials: { apiKey: "" },
  } as unknown as ExecuteInput);

  assert.equal(res.response.status, 401);
  const data = (await res.response.json()) as { error: { message: string } };
  assert.match(data.error.message, /Freebuff Auth Token required/i);
});

test("FreebuffExecutor: chat completions carry the current SDK User-Agent and gzip recovery header", async () => {
  const originalFetch = globalThis.fetch;
  const calls: Array<{ url: string; headers: Record<string, string> }> = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init: RequestInit = {}) => {
    const url = String(input instanceof Request ? input.url : input);
    const headers: Record<string, string> = {};
    new Headers((init.headers as HeadersInit) || undefined).forEach((value, key) => {
      headers[key.toLowerCase()] = value;
    });
    calls.push({ url, headers });
    if (url.endsWith("/freebuff/session")) {
      return new Response(JSON.stringify({ instanceId: "inst-1" }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    if (url.endsWith("/agent-runs")) {
      return new Response(JSON.stringify({ runId: "run-1" }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    if (url.endsWith("/chat/completions") && headers["x-freebuff-sse-gzip-recovery"] !== "1") {
      return new Response(
        JSON.stringify({
          error: "freebuff_update_required",
          message: "This version of Freebuff is out of date.",
        }),
        { status: 410, headers: { "content-type": "application/json" } }
      );
    }
    return new Response("{}", { status: 200, headers: { "content-type": "application/json" } });
  }) as typeof fetch;
  try {
    const executor = new FreebuffExecutor();
    const { response } = await executor.execute({
      model: "deepseek/deepseek-v4-flash",
      body: { messages: [{ role: "user", content: "hello" }] },
      stream: false,
      credentials: { apiKey: "fb-token" },
    } as unknown as ExecuteInput);
    assert.equal(response.status, 200);
    const completion = calls.find((call) => call.url.endsWith("/chat/completions"));
    assert.ok(completion, "chat completion must be dispatched");
    assert.equal(
      completion.headers["user-agent"],
      "ai-sdk/openai-compatible/0.0.0-test/codebuff ai-sdk/provider-utils/3.0.25 runtime/browser"
    );
    assert.equal(completion.headers["x-freebuff-sse-gzip-recovery"], "1");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("freebuffProvider: registry entry has valid structure and catalog", () => {
  assert.equal(freebuffProvider.id, "freebuff");
  assert.equal(freebuffProvider.format, "openai");
  assert.equal(freebuffProvider.executor, "freebuff");
  assert.equal(freebuffProvider.baseUrl, "https://www.codebuff.com/api/v1");
  assert.ok(Array.isArray(freebuffProvider.models));
  assert.ok(freebuffProvider.models.length >= 8);

  const flash = freebuffProvider.models.find((m) => m.id === "deepseek/deepseek-v4-flash");
  assert.ok(flash, "deepseek/deepseek-v4-flash must exist in freebuff models");
  assert.equal(flash?.supportsReasoning, true);

  const minimax = freebuffProvider.models.find((m) => m.id === "minimax/minimax-m3");
  assert.ok(minimax, "minimax/minimax-m3 must exist in freebuff models");
  assert.equal(minimax?.supportsVision, true);
});

test("OAUTH_PROVIDERS: freebuff is a dual-auth card (browser login + pasted token)", () => {
  const fb = OAUTH_PROVIDERS.freebuff;
  assert.ok(fb, "freebuff must be in OAUTH_PROVIDERS");
  assert.equal(fb.id, "freebuff");
  assert.equal(fb.name, "Freebuff");
  assert.equal(fb.color, "#10B981");
  assert.equal(fb.hasFree, true);
  assert.equal(supportsDualAuthProvider("freebuff"), true);
  assert.equal(
    (APIKEY_PROVIDERS_GATEWAYS as Record<string, unknown>).freebuff,
    undefined,
    "freebuff must live in exactly one catalog"
  );
});

test("validateFreebuffProvider: returns invalid when apiKey is empty", async () => {
  const res = await validateFreebuffProvider({ apiKey: "" });
  assert.equal(res.valid, false);
  assert.match(res.error || "", /Freebuff Auth Token required/i);
});
