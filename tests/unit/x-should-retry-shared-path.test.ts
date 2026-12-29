import assert from "node:assert/strict";
import test from "node:test";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { BaseExecutor } from "../../open-sse/executors/base.ts";
import { checkFallbackError } from "../../open-sse/services/accountFallback.ts";

// An upstream that answers `x-should-retry: false` says a second identical request cannot
// succeed. The shared executor loop must not repeat the request against the same target.

const originalFetch = globalThis.fetch;
const originalDelay = BaseExecutor.RETRY_CONFIG.delayMs;
test.beforeEach(() => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
});
test.afterEach(() => {
  globalThis.fetch = originalFetch;
  BaseExecutor.RETRY_CONFIG.delayMs = originalDelay;
});

async function run(provider: string, status: number, headers: Record<string, string>) {
  let calls = 0;
  globalThis.fetch = (async () => {
    calls++;
    return new Response(JSON.stringify({ error: { message: "upstream said no" } }), {
      status,
      headers: { "Content-Type": "application/json", ...headers },
    });
  }) as typeof fetch;
  const result = await new DefaultExecutor(provider).execute({
    model: "m",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: { apiKey: "fixture-key" },
  } as Parameters<DefaultExecutor["execute"]>[0]);
  const response = result instanceof Response ? result : result.response;
  return { calls, status: response.status, header: response.headers.get("x-should-retry") };
}

test("a 429 with x-should-retry false is not retried against the same target", async () => {
  for (const provider of ["openai", "xai", "groq"]) {
    const out = await run(provider, 429, { "x-should-retry": "false" });
    assert.equal(out.calls, 1, provider);
    assert.equal(out.status, 429, provider);
    assert.equal(out.header, "false", `${provider}: the header stays on the response`);
  }
});

test("false is read case-insensitively and 0 counts as false", async () => {
  for (const value of ["FALSE", " False ", "0"]) {
    const out = await run("openai", 429, { "x-should-retry": value });
    assert.equal(out.calls, 1, JSON.stringify(value));
  }
});

test("a 429 with no header, or with x-should-retry true, is retried as before", async () => {
  const bare = await run("openai", 429, {});
  assert.equal(bare.calls, BaseExecutor.RETRY_CONFIG.maxAttempts + 1);
  const yes = await run("openai", 429, { "x-should-retry": "true" });
  assert.equal(yes.calls, BaseExecutor.RETRY_CONFIG.maxAttempts + 1);
});

test("x-should-retry false does not make the next account or combo target unreachable", () => {
  // The executor stops its own repeat; whether the caller rotates is still decided by the status.
  const rate = checkFallbackError(429, "slow down", 0, "m", "openai", {
    "x-should-retry": "false",
  });
  assert.equal(rate.shouldFallback, true);
  const server = checkFallbackError(503, "busy", 0, "m", "openai", { "x-should-retry": "false" });
  assert.equal(server.shouldFallback, true);
});
