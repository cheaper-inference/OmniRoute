import test from "node:test";
import assert from "node:assert/strict";

import { GrokCliExecutor } from "../../open-sse/executors/grok-cli.ts";
import { XaiExecutor } from "../../open-sse/executors/xai.ts";
import { buildExecutorClientHeaders } from "../../open-sse/handlers/chatCore/executorClientHeaders.ts";

// A Responses client that turned on the server-side doom-loop check sends two opt-in request
// headers. The upstream reports the loop only for requests that carry them, so a proxy that
// drops them silently turns the feature off. The proxy must forward them when the client sent
// them and invent nothing when it did not.

const DOOM = "x-grok-doom-loop-check";
const EXACT = "x-grok-exact-repetition-check";

type Executor = GrokCliExecutor | XaiExecutor;

const executors: Array<[string, () => Executor]> = [
  ["grok-cli", () => new GrokCliExecutor()],
  ["xai", () => new XaiExecutor()],
  ["xai-oauth", () => new XaiExecutor("xai-oauth")],
];

for (const [name, make] of executors) {
  test(`${name}: both client-sent headers reach the upstream header set`, () => {
    const headers = make().buildHeaders(
      { accessToken: "tok" },
      true,
      { [DOOM]: "2048", [EXACT]: "64" },
      "grok-4.6"
    );
    assert.equal(headers[DOOM], "2048");
    assert.equal(headers[EXACT], "64");
  });

  test(`${name}: mixed-case client header names are matched`, () => {
    const headers = make().buildHeaders(
      { accessToken: "tok" },
      true,
      { "X-Grok-Doom-Loop-Check": "1024", "X-GROK-EXACT-REPETITION-CHECK": "64" },
      "grok-4.6"
    );
    assert.equal(headers[DOOM], "1024");
    assert.equal(headers[EXACT], "64");
  });

  test(`${name}: nothing is invented when the client sent neither header`, () => {
    for (const clientHeaders of [null, undefined, {}, { "user-agent": "x" }]) {
      const headers = make().buildHeaders({ accessToken: "tok" }, true, clientHeaders, "grok-4.6");
      assert.equal(DOOM in headers, false);
      assert.equal(EXACT in headers, false);
    }
  });

  test(`${name}: one header sent forwards only that one`, () => {
    const headers = make().buildHeaders(
      { accessToken: "tok" },
      true,
      { [EXACT]: "64" },
      "grok-4.6"
    );
    assert.equal(EXACT in headers, true);
    assert.equal(DOOM in headers, false);
  });

  test(`${name}: a value that is not a plain token count is not forwarded`, () => {
    for (const value of ["", "abc", "-1", "1e3", "64 64", "99999999999"]) {
      const headers = make().buildHeaders(
        { accessToken: "tok" },
        true,
        { [DOOM]: value, [EXACT]: value },
        "grok-4.6"
      );
      assert.equal(DOOM in headers, false, `doom value ${JSON.stringify(value)}`);
      assert.equal(EXACT in headers, false, `exact value ${JSON.stringify(value)}`);
    }
  });
}

test("grok-cli: other client x-grok-* headers never replace the configured identity headers", () => {
  const headers = new GrokCliExecutor().buildHeaders(
    { accessToken: "tok" },
    true,
    {
      [DOOM]: "1024",
      "x-grok-client-identifier": "someone-else",
      "x-grok-client-mode": "interactive",
    },
    "grok-4.6"
  );
  assert.equal(headers["x-grok-client-identifier"], "grok-shell");
  assert.equal(headers["x-grok-client-mode"], "headless");
  assert.equal(headers[DOOM], "1024");
});

async function upstreamHeaders(executor: Executor, clientHeaders: Record<string, string> | null) {
  const originalFetch = globalThis.fetch;
  let captured: Headers | null = null;
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    captured = new Headers(init?.headers as HeadersInit);
    return new Response("data: {}\n\n", {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    });
  }) as typeof fetch;
  try {
    await executor.execute({
      model: "grok-4.6",
      body: { model: "grok-4.6", input: "hi", stream: true },
      stream: true,
      credentials: { accessToken: "tok" },
      clientHeaders,
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.ok(captured, "the executor sent a request");
  return captured as Headers;
}

for (const [name, make] of executors) {
  test(`${name}: the real request path puts the client headers on the upstream request`, async () => {
    // Same normalisation chatCore applies to the inbound request headers.
    const inbound = new Headers({
      [DOOM]: "4096",
      [EXACT]: "64",
      "content-type": "application/json",
    });
    const sent = await upstreamHeaders(make(), buildExecutorClientHeaders(inbound, "client/1.0"));
    assert.equal(sent.get(DOOM), "4096");
    assert.equal(sent.get(EXACT), "64");

    const without = await upstreamHeaders(
      make(),
      buildExecutorClientHeaders(new Headers(), "client/1.0")
    );
    assert.equal(without.has(DOOM), false);
    assert.equal(without.has(EXACT), false);
  });
}
