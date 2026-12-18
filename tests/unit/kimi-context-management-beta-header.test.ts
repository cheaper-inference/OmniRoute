import test from "node:test";
import assert from "node:assert/strict";

import { KimiExecutor } from "../../open-sse/executors/kimi.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

const BETA = "context-management-2025-06-27";
const THINKING = { supportsThinking: true, supportedThinkingEfforts: ["low", "medium", "high"] };

function credentials(targetFormat: string, thinking: Record<string, unknown> = THINKING) {
  return {
    accessToken: "synthetic-oauth-value",
    providerSpecificData: {
      _omnirouteKimiTargetFormat: targetFormat,
      _omnirouteKimiThinking: thinking,
      deviceId: "123456781234123412341234567890ab",
      deviceName: "test-host",
      deviceModel: "test-model",
      osVersion: "test-os",
    },
  };
}

const withThinking = {
  thinking: { type: "enabled" },
  output_config: { effort: "high" },
  messages: [{ role: "user", content: "hi" }],
};

function betaHeader(headers: Record<string, string>): string | undefined {
  const key = Object.keys(headers).find((name) => name.toLowerCase() === "anthropic-beta");
  return key ? headers[key] : undefined;
}

test("Anthropic protocol with thinking sends the context-management beta as a header", () => {
  const headers = new KimiExecutor().buildHeaders(
    credentials(FORMATS.CLAUDE),
    true,
    null,
    "kimi-for-coding",
    undefined,
    withThinking
  );
  assert.equal(betaHeader(headers), BETA);
});

test("the beta header reaches the upstream request", async () => {
  const originalFetch = globalThis.fetch;
  let sent: Headers | null = null;
  globalThis.fetch = async (_url, init = {}) => {
    sent = new Headers(init.headers);
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };
  try {
    await new KimiExecutor().execute({
      model: "kimi-for-coding",
      body: { model: "kimi-for-coding", max_tokens: 64, ...withThinking },
      stream: false,
      credentials: credentials(FORMATS.CLAUDE),
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.ok(sent, "fetch was not called");
  assert.equal((sent as Headers).get("anthropic-beta"), BETA);
});

test("thinking off sends no anthropic-beta header", () => {
  const headers = new KimiExecutor().buildHeaders(
    credentials(FORMATS.CLAUDE),
    true,
    null,
    "kimi-for-coding",
    undefined,
    { thinking: { type: "disabled" }, messages: [{ role: "user", content: "hi" }] }
  );
  assert.equal(betaHeader(headers), undefined);
});

test("a model without thinking support sends no anthropic-beta header", () => {
  const headers = new KimiExecutor().buildHeaders(
    credentials(FORMATS.CLAUDE, { supportsThinking: false }),
    true,
    null,
    "kimi-for-coding",
    undefined,
    withThinking
  );
  assert.equal(betaHeader(headers), undefined);
});

test("the OpenAI protocol never sends an anthropic-beta header", () => {
  const headers = new KimiExecutor().buildHeaders(
    credentials(FORMATS.OPENAI),
    true,
    null,
    "kimi-for-coding",
    undefined,
    withThinking
  );
  assert.equal(betaHeader(headers), undefined);
});

test("headers built without a request body are unchanged", () => {
  const headers = new KimiExecutor().buildHeaders(credentials(FORMATS.CLAUDE));
  assert.equal(betaHeader(headers), undefined);
  assert.equal(headers["x-api-key"], "synthetic-oauth-value");
});
