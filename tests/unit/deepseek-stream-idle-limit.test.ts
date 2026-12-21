import assert from "node:assert/strict";
import test from "node:test";
import {
  DEEPSEEK_STREAM_IDLE_TIMEOUT_MS,
  resolveStreamIdleTimeoutMs,
} from "../../open-sse/utils/streamIdleTimeout.ts";
import { STREAM_IDLE_TIMEOUT_MS } from "../../open-sse/config/constants.ts";

// DeepSeek asks clients to allow at least 15 minutes of silence between chunks while a request
// waits in its queue. The global idle limit is 10 minutes; only DeepSeek targets get more.
// These tests cover the idle watchdog alone. With the default settings the HTTP body timeout
// (FETCH_BODY_TIMEOUT_MS, 10 minutes) ends a silent stream before the watchdog's 15 minutes.

const FIFTEEN_MIN = 15 * 60_000;

test("DeepSeek targets get at least 15 minutes, other providers keep the global limit", () => {
  assert.ok(DEEPSEEK_STREAM_IDLE_TIMEOUT_MS >= FIFTEEN_MIN);
  assert.ok(
    STREAM_IDLE_TIMEOUT_MS < FIFTEEN_MIN,
    "the global default stays below the DeepSeek ask"
  );
  for (const provider of ["deepseek", "deepseek-web"]) {
    assert.ok(resolveStreamIdleTimeoutMs(provider) >= FIFTEEN_MIN, provider);
  }
  for (const provider of [
    "openai",
    "claude",
    "gemini",
    "xai",
    "groq",
    "ollama-cloud",
    "glm",
    null,
    "",
  ]) {
    assert.equal(resolveStreamIdleTimeoutMs(provider), STREAM_IDLE_TIMEOUT_MS, String(provider));
  }
});

test("an operator limit above 15 minutes, or 0 (disabled), still wins for DeepSeek", () => {
  assert.equal(resolveStreamIdleTimeoutMs("deepseek", 3_600_000), 3_600_000);
  assert.equal(resolveStreamIdleTimeoutMs("deepseek", 0), 0);
  assert.equal(resolveStreamIdleTimeoutMs("openai", 3_600_000), 3_600_000);
  assert.equal(resolveStreamIdleTimeoutMs("openai", 0), 0);
});

test("the idle watchdog keeps a DeepSeek stream open for 11 silent minutes and closes it after its limit", async (t) => {
  const { createPassthroughStreamWithLogger } = await import("../../open-sse/utils/stream.ts");
  const warn = t.mock.method(console, "warn", () => {});
  const idleClosed = (provider: string, silentMs: number) => {
    let tick: (() => void) | undefined;
    const start = Date.now();
    const setInterval = t.mock.method(globalThis, "setInterval", ((cb: () => void, ms?: number) => {
      if (ms === 10_000) tick = cb;
      return 0 as unknown as ReturnType<typeof globalThis.setInterval>;
    }) as typeof globalThis.setInterval);
    t.mock.method(globalThis, "clearInterval", (() => {}) as typeof clearInterval);
    createPassthroughStreamWithLogger(provider, null, null, "m");
    assert.ok(tick, `${provider}: the idle watchdog registered`);
    const now = t.mock.method(Date, "now", () => start + silentMs);
    warn.mock.resetCalls();
    tick();
    const closed = warn.mock.calls.some((call) =>
      String(call.arguments[0]).includes("Idle timeout")
    );
    now.mock.restore();
    setInterval.mock.restore();
    return closed;
  };
  assert.equal(idleClosed("openai", 11 * 60_000), true, "openai closes after 11 minutes");
  assert.equal(idleClosed("deepseek", 11 * 60_000), false, "deepseek stays open after 11 minutes");
  assert.equal(
    idleClosed("deepseek", DEEPSEEK_STREAM_IDLE_TIMEOUT_MS + 60_000),
    true,
    "deepseek closes past its own limit"
  );
});
