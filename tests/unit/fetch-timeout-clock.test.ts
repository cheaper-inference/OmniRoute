import assert from "node:assert/strict";
import test from "node:test";

test("the default deadline aborts a pending fetch exactly at the configured limit", async (t) => {
  const originalEnv = process.env;
  t.after(() => {
    process.env = originalEnv;
  });
  process.env = {
    ...process.env,
    FETCH_TIMEOUT_MS: "",
    OMNIROUTE_DEFAULT_FETCH_TIMEOUT_MS: "25",
  };
  const modulePath = "../../open-sse/utils/fetchTimeout.ts?clock";
  const {
    fetchWithTimeout,
    FetchTimeoutError,
  }: typeof import("../../open-sse/utils/fetchTimeout.ts") = await import(modulePath);
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const signals: AbortSignal[] = [];
  const url = new URL("https://example.test/slow");
  const pending = fetchWithTimeout(url, {
    fetchFn: async (_url, init) => {
      const signal = init?.signal;
      assert.ok(signal);
      signals.push(signal);
      return new Promise<Response>((_, reject) => {
        signal.addEventListener("abort", () => reject(signal.reason), { once: true });
      });
    },
  });
  const check = assert.rejects(pending, (error: unknown) => {
    assert.ok(error instanceof FetchTimeoutError);
    assert.equal(error.timeoutMs, 25);
    assert.equal(error.url, url.href);
    return true;
  });
  t.mock.timers.tick(24);
  assert.equal(signals[0].aborted, false);
  t.mock.timers.tick(1);
  assert.equal(signals[0].aborted, true);
  await check;
});

test("settled requests clear their deadlines on both success and failure", async (t) => {
  const modulePath = "../../open-sse/utils/fetchTimeout.ts?clock-cleanup";
  const { fetchWithTimeout }: typeof import("../../open-sse/utils/fetchTimeout.ts") = await import(
    modulePath
  );
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const signals: AbortSignal[] = [];
  const response = new Response(null, { status: 204 });
  const failure = new Error("offline");
  const request = (fail: boolean) =>
    fetchWithTimeout("https://example.test/fast", {
      timeoutMs: 10,
      fetchFn: async (_url, init) => {
        assert.ok(init?.signal);
        signals.push(init.signal);
        if (fail) throw failure;
        return response;
      },
    });
  assert.equal(await request(false), response);
  await assert.rejects(request(true), (error: unknown) => error === failure);
  t.mock.timers.tick(20);
  assert.deepEqual(
    signals.map((signal) => signal.aborted),
    [false, false]
  );
});
