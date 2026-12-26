// The VeoAIFree executor reads the homepage (CSRF nonce) and the admin-ajax reply with res.text().
// The 30 s timeout and the caller's abort signal must also bound that body read, not only the
// wait for the response headers: a server that sends headers and then stalls must not pin the call.
import assert from "node:assert/strict";
import test from "node:test";

const originalFetch = globalThis.fetch;
const originalSetTimeout = globalThis.setTimeout;
const { VeoAIFreeWebExecutor } = await import("../../open-sse/executors/veoaifree-web.ts");

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  globalThis.setTimeout = originalSetTimeout;
});

// Headers arrive at once, a few bytes follow, then the body stalls. It honours the fetch signal
// the way undici does: an abort errors the body.
function stalledResponse(signal?: AbortSignal | null): Response {
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode("<html>"));
      signal?.addEventListener("abort", () => {
        try {
          controller.error(signal.reason ?? new Error("aborted"));
        } catch {
          // already closed
        }
      });
    },
  });
  return new Response(body, { status: 200, headers: { "content-type": "text/html" } });
}

const homepage = () => new Response('<html>{"nonce":"abc123ff"}</html>', { status: 200 });

function run(model: string, signal: AbortSignal | null) {
  return new VeoAIFreeWebExecutor().execute({
    model,
    stream: false,
    credentials: { apiKey: "" },
    signal,
    body: { messages: [{ role: "user", content: "a cat" }] },
  } as never);
}

const settledWithin = (promise: Promise<unknown>, ms: number) =>
  Promise.race([
    promise.then(
      () => "settled",
      () => "settled"
    ),
    new Promise((resolve) => originalSetTimeout(() => resolve("HUNG"), ms)),
  ]);

test("a caller abort ends a stalled homepage body (nonce fetch)", async () => {
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) =>
    stalledResponse(init?.signal)) as typeof fetch;
  const caller = new AbortController();
  const pending = run("veoaifree-web/veo", caller.signal);
  originalSetTimeout(() => caller.abort(new Error("client deadline")), 100);
  assert.equal(await settledWithin(pending, 2_500), "settled");
});

test("a caller abort ends a stalled admin-ajax body (generation request)", async () => {
  globalThis.fetch = (async (url: unknown, init?: RequestInit) =>
    String(url).includes("admin-ajax")
      ? stalledResponse(init?.signal)
      : homepage()) as typeof fetch;
  const caller = new AbortController();
  const pending = run("veoaifree-web/image-gen", caller.signal);
  originalSetTimeout(() => caller.abort(new Error("client deadline")), 100);
  assert.equal(await settledWithin(pending, 2_500), "settled");
});

test("the request timeout ends a stalled body when the caller never aborts", async () => {
  globalThis.setTimeout = ((
    callback: (...args: unknown[]) => void,
    ms?: number,
    ...args: unknown[]
  ) =>
    originalSetTimeout(
      callback as TimerHandler,
      ms === 30_000 ? 50 : ms,
      ...args
    )) as typeof setTimeout;
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) =>
    stalledResponse(init?.signal)) as typeof fetch;
  const pending = run("veoaifree-web/veo", null);
  assert.equal(await settledWithin(pending, 2_500), "settled");
  const result = await pending;
  assert.equal(result.response.status, 502);
  assert.match(await result.response.text(), /timed out/i);
});

test("a normal homepage and admin-ajax reply still work", async () => {
  globalThis.fetch = (async (url: unknown) =>
    String(url).includes("admin-ajax")
      ? new Response("https://img.example.com/a.png", { status: 200 })
      : homepage()) as typeof fetch;
  const result = await run("veoaifree-web/image-gen", null);
  assert.equal(result.response.status, 200);
  const json = await result.response.json();
  assert.deepEqual(json.data, [{ url: "https://img.example.com/a.png", type: "image" }]);
});
