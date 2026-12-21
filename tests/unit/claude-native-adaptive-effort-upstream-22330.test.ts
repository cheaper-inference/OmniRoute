// The body the executor sends upstream for a native /v1/messages request with adaptive thinking
// and a Claude effort-suffixed model (#22330): the suffix is stripped from the model and carried as
// output_config.effort, and an explicit output_config.effort reaches upstream unchanged.

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-22330-effort-upstream-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const originalFetch = globalThis.fetch;

test.after(async () => {
  globalThis.fetch = originalFetch;
  await closeCallLogSaves();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

const noopLog = { debug() {}, info() {}, warn() {}, error() {} };
const SSE = [
  "event: message_start",
  'data: {"type":"message_start","message":{"id":"m","type":"message","role":"assistant","model":"x","content":[],"usage":{"input_tokens":1,"output_tokens":0}}}',
  "",
  "event: message_stop",
  'data: {"type":"message_stop"}',
  "",
].join("\n");

const OAUTH = { accessToken: "sk-ant-oat-test-token" };
const API_KEY = { apiKey: "sk-ant-api-test" };

async function upstreamBody(
  provider: string,
  credentials: Record<string, unknown>,
  extra: Record<string, unknown>
): Promise<Record<string, unknown>> {
  let sent: Record<string, unknown> | undefined;
  globalThis.fetch = (async (url: unknown, init: { body?: unknown } = {}) => {
    if (String(url).includes("/v1/messages")) sent = JSON.parse(String(init.body ?? "{}"));
    return new Response(SSE, { status: 200, headers: { "Content-Type": "text/event-stream" } });
  }) as typeof globalThis.fetch;
  const body = {
    model: "claude-opus-5-5-medium",
    max_tokens: 1024,
    stream: true,
    thinking: { type: "adaptive" },
    messages: [{ role: "user", content: "hi" }],
    ...extra,
  };
  const result = await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider, model: body.model, extendedContext: false },
    credentials: { ...credentials, providerSpecificData: {} },
    log: noopLog,
    clientRawRequest: {
      endpoint: "/v1/messages",
      body: structuredClone(body),
      headers: new Headers(),
    },
  } as never);
  await (result as { response: Response }).response.text();
  assert.ok(sent, "expected an upstream /v1/messages request");
  return sent;
}

function sentEffort(sent: Record<string, unknown>): unknown {
  return (sent.output_config as Record<string, unknown> | undefined)?.effort;
}

for (const [provider, credentials] of [
  ["claude", OAUTH],
  ["anthropic", API_KEY],
] as const) {
  test(`${provider}: the suffix effort reaches the upstream body as output_config.effort`, async () => {
    const sent = await upstreamBody(provider, credentials, {});
    assert.equal(sent.model, "claude-opus-5-5");
    assert.equal(sentEffort(sent), "medium");
  });

  test(`${provider}: an explicit output_config.effort next to a blank reasoning_effort reaches upstream unchanged`, async () => {
    const sent = await upstreamBody(provider, credentials, {
      reasoning_effort: "",
      output_config: { effort: "low" },
    });
    assert.equal(sent.model, "claude-opus-5-5");
    assert.equal(sentEffort(sent), "low");
  });
}
