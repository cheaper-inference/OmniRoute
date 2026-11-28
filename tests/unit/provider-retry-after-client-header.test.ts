// B12: the per-provider Retry-After ceiling bounds only the INTERNAL wait. The Retry-After the
// client receives on a 429 stays what the base sends (then subject only to
// CLIENT_RETRY_AFTER_MAX_SECONDS), with or without a ceiling configured, streaming or not.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-retry-after-client-"));
process.env.DATA_DIR = path.join(TEST_ROOT, "data");
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
fs.mkdirSync(process.env.DATA_DIR, { recursive: true });

const core = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

const originalFetch = globalThis.fetch;
const log = { debug() {}, info() {}, warn() {}, error() {} };

test.after(async () => {
  globalThis.fetch = originalFetch;
  await waitForCallLogSaves(60_000).catch(() => {});
  core.resetDbInstance();
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function clientRetryAfter(opts: { stream: boolean; capSeconds?: number }) {
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ error: { message: "slow down", type: "rate_limit_error" } }), {
      status: 429,
      headers: { "content-type": "application/json", "retry-after": "3600" },
    })) as typeof fetch;
  const body = {
    model: "gpt-4o-mini",
    stream: opts.stream,
    messages: [{ role: "user", content: "hi" }],
  };
  const cachedSettings =
    opts.capSeconds === undefined
      ? {}
      : {
          resilienceSettings: {
            providerQuotaOverrides: { openai: { retryAfterHeaderMaxSeconds: opts.capSeconds } },
          },
        };
  try {
    const result = (await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "openai", model: "gpt-4o-mini", extendedContext: false },
      credentials: { apiKey: "sk-test", connectionId: "conn-retry-after-client" },
      log,
      cachedSettings,
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: structuredClone(body),
        headers: new Headers({ accept: opts.stream ? "text/event-stream" : "application/json" }),
      },
      connectionId: "conn-retry-after-client",
      userAgent: "unit-test",
    } as Parameters<typeof handleChatCore>[0])) as { response: Response; status?: number };
    await result.response.text();
    return { status: result.response.status, header: result.response.headers.get("retry-after") };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

for (const stream of [true, false]) {
  const mode = stream ? "streaming" : "non-streaming";

  test(`${mode}: a 60 s ceiling does not change the Retry-After sent to the client`, async () => {
    const withCap = await clientRetryAfter({ stream, capSeconds: 60 });
    assert.equal(withCap.status, 429);
    assert.equal(withCap.header, "3600");
  });

  test(`${mode}: the client Retry-After is identical with and without a ceiling`, async () => {
    const without = await clientRetryAfter({ stream });
    const withCap = await clientRetryAfter({ stream, capSeconds: 60 });
    assert.equal(without.status, 429);
    assert.equal(withCap.header, without.header);
  });
}
