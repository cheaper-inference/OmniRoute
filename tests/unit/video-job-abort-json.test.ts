import assert from "node:assert/strict";
import test from "node:test";

import { POLL_ABORTED, pollJsonAfter } from "../../open-sse/handlers/videoGeneration/abort.ts";

const url = "https://video.example.invalid/status";

test("a cancelled wait never starts a video status request", async (t) => {
  const fetchStatus = t.mock.method(globalThis, "fetch", async () => Response.json({}));
  const controller = new AbortController();
  const pending = pollJsonAfter(0, url, {}, controller.signal);
  controller.abort();
  assert.equal(await pending, POLL_ABORTED);
  assert.equal(fetchStatus.mock.callCount(), 0);
});

test("a poll without a signal forwards the headers and parses the status once", async (t) => {
  const headers = { Accept: "application/json" };
  const status = { state: "processing", progress: 25 };
  const fetchStatus = t.mock.method(globalThis, "fetch", async () => Response.json(status));
  assert.deepEqual(await pollJsonAfter(0, url, headers, null), status);
  assert.deepEqual(
    fetchStatus.mock.calls.map((call) => call.arguments),
    [[url, { headers }]]
  );
});

test("invalid status JSON remains a parse error when the caller is still waiting", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response("{"));
  await assert.rejects(pollJsonAfter(0, url, {}, new AbortController().signal), SyntaxError);
});

test("a transport failure propagates unchanged without cancellation", async (t) => {
  const failure = new Error("status unavailable");
  t.mock.method(globalThis, "fetch", async () => {
    throw failure;
  });
  await assert.rejects(pollJsonAfter(0, url, {}, null), (error: unknown) => error === failure);
});

test("an abort during response decoding takes precedence over a body read error", async (t) => {
  const controller = new AbortController();
  const response = new Response();
  t.mock.method(response, "json", async () => {
    controller.abort();
    throw new Error("body interrupted");
  });
  t.mock.method(globalThis, "fetch", async () => response);
  assert.equal(await pollJsonAfter(0, url, {}, controller.signal), POLL_ABORTED);
});
