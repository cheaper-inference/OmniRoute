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

// The forwarding is behind GROK_FORWARD_DOOM_LOOP_CHECK_HEADERS_ENABLED (default off). The
// server resolver is published on globalThis; this file turns the flag on for its tests and
// turns it off in the one test that pins the default.
const FLAG = "GROK_FORWARD_DOOM_LOOP_CHECK_HEADERS_ENABLED";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");
let flagOn = true;
(globalThis as unknown as Record<symbol, unknown>)[RESOLVER_KEY] = (key: string) =>
  key === FLAG && flagOn;
test.after(() => {
  delete (globalThis as unknown as Record<symbol, unknown>)[RESOLVER_KEY];
});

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

for (const [name, make] of executors) {
  test(`${name}: with the flag off neither header is forwarded, the headers equal the no-client case`, () => {
    flagOn = false;
    try {
      const both = { [DOOM]: "2048", [EXACT]: "64" };
      const headers = make().buildHeaders({ accessToken: "tok" }, true, both, "grok-4.6");
      assert.equal(DOOM in headers, false);
      assert.equal(EXACT in headers, false);
      assert.deepEqual(
        headers,
        make().buildHeaders({ accessToken: "tok" }, true, null, "grok-4.6")
      );
    } finally {
      flagOn = true;
    }
  });
}

test("with the flag off, no x-grok-doom or repetition header reaches the upstream request", async () => {
  flagOn = false;
  try {
    for (const [, make] of executors) {
      const inbound = new Headers({ [DOOM]: "4096", [EXACT]: "64" });
      const sent = await upstreamHeaders(make(), buildExecutorClientHeaders(inbound, "client/1.0"));
      assert.equal(sent.has(DOOM), false);
      assert.equal(sent.has(EXACT), false);
    }
  } finally {
    flagOn = true;
  }
});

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
