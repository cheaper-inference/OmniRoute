import assert from "node:assert/strict";
import { test } from "node:test";

import { readAttemptFailure } from "../../open-sse/services/combo/attemptFailure";

function captureDiagnostics() {
  const events: unknown[][] = [];
  const log = {
    info: (...args: unknown[]) => events.push(["info", ...args]),
    debug: (...args: unknown[]) => events.push(["debug", ...args]),
    warn: (...args: unknown[]) => events.push(["warn", ...args]),
  };
  return { events, options: { log, modelStr: "demo/model" } };
}

test("plain text failures emit a debug diagnostic and leave the original body readable", async () => {
  const { events, options } = captureDiagnostics();
  const response = new Response("Temporarily unavailable", { status: 503 });
  const result = await readAttemptFailure(response, options);
  assert.equal(result.errorText, "Temporarily unavailable");
  assert.equal(await response.text(), result.errorText);
  assert.deepEqual(events, [
    ["debug", "COMBO", "Retry hint unreadable for demo/model (unparseable body)", { status: 503 }],
  ]);
});

test("a consumed body warns once and falls back to the HTTP status text", async () => {
  const { events, options } = captureDiagnostics();
  const response = new Response("Already read", { status: 502, statusText: "Bad Gateway" });
  await response.text();
  const result = await readAttemptFailure(response, options);
  assert.equal(result.bodyText, null);
  assert.equal(result.errorText, "Bad Gateway");
  assert.equal(result.quota.text, "Bad Gateway");
  assert.deepEqual(events, [
    ["warn", "COMBO", "Retry hint unreadable for demo/model (clone failed)", { status: 502 }],
  ]);
});

test("string errors and top-level messages are usable without a retry hint", async () => {
  const { events, options } = captureDiagnostics();
  for (const body of [{ error: "busy", message: "other" }, { message: "busy" }]) {
    const result = await readAttemptFailure(Response.json(body, { status: 503 }), options);
    assert.equal(result.errorText, "busy");
    assert.deepEqual(result.quota, { text: "busy", structuredError: null });
    assert.equal(result.structuredRetryAfter, null);
  }
  assert.deepEqual(events, []);
});
