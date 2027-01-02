import assert from "node:assert/strict";
import test from "node:test";

import {
  handleAntigravityFallback400,
  handleAntigravityFallbackChainError,
  type AntigravityExecuteResult,
} from "../../open-sse/executors/antigravity/proFallbackChain.ts";

const chain = ["primary", "secondary"];
const input = { model: chain[0], body: {}, stream: true, credentials: {} };

function badRequest(model: string): AntigravityExecuteResult {
  return {
    response: new Response(model, { status: 400 }),
    url: "https://example.invalid",
    headers: {},
    transformedBody: { model },
  };
}

function failure(
  error: unknown,
  index: number,
  first: AntigravityExecuteResult | null = null,
  signal?: AbortSignal
) {
  return handleAntigravityFallbackChainError(
    { ...input, signal },
    error,
    chain[index],
    index,
    chain,
    first,
    input.model
  );
}

test("Antigravity propagates caller cancellation even with a fallback available", () => {
  for (const error of [
    new DOMException("closed", "AbortError"),
    Object.assign(new Error("closed"), { name: "AbortError" }),
  ]) {
    const outcome = failure(error, 0);
    assert.equal(outcome.action, "throw");
    assert.equal(outcome.error, error);
  }
  const disconnected = new Error("transport closed");
  const outcome = failure(disconnected, 1, badRequest(chain[0]), AbortSignal.abort());
  assert.equal(outcome.action, "throw");
  assert.equal(outcome.error, disconnected);
});

test("Antigravity advances on a recoverable failure and reports the last error after exhaustion", () => {
  assert.deepEqual(failure(new Error("temporary"), 0), { action: "continue" });
  for (const error of [new Error("unavailable"), "unavailable"]) {
    const outcome = failure(error, 1);
    assert.equal(outcome.action, "throw");
    assert.ok(outcome.error instanceof Error);
    assert.match(outcome.error.message, /all 2 candidates failed.*Last error: unavailable/);
  }
});

test("Antigravity preserves the first bad request when later candidates fail", () => {
  const first = badRequest(chain[0]);
  const last = badRequest(chain[1]);
  assert.deepEqual(
    handleAntigravityFallback400(input, first, null, chain[0], 0, chain, input.model),
    { action: "continue" }
  );
  for (const outcome of [
    handleAntigravityFallback400(input, last, first, chain[1], 1, chain, input.model),
    failure(new Error("temporary"), 1, first),
  ]) {
    assert.equal(outcome.action, "return");
    assert.equal(outcome.result, first);
  }
  const only = handleAntigravityFallback400(input, last, null, chain[1], 1, chain, input.model);
  assert.equal(only.action, "return");
  assert.equal(only.result, last);
});

test("Antigravity logs the next candidate before warning about an exhausted chain", () => {
  const retries: string[] = [];
  const warnings: string[] = [];
  const logged = {
    ...input,
    log: {
      debug: (_tag: string, message: string) => retries.push(message),
      warn: (_tag: string, message: string) => warnings.push(message),
    },
  };
  const first = badRequest(chain[0]);
  for (const error of ["busy", new Error("busy")]) {
    handleAntigravityFallbackChainError(logged, error, chain[0], 0, chain, null, input.model);
  }
  handleAntigravityFallback400(logged, first, null, chain[0], 0, chain, input.model);
  assert.equal(retries.length, 3);
  for (const message of retries) assert.match(message, /primary.*secondary/);
  assert.equal(warnings.length, 0);
  handleAntigravityFallbackChainError(logged, "busy", chain[1], 1, chain, first, input.model);
  handleAntigravityFallback400(
    logged,
    badRequest(chain[1]),
    first,
    chain[1],
    1,
    chain,
    input.model
  );
  assert.equal(warnings.length, 2);
  assert.match(warnings[0], /Returning original 400/);
  assert.match(warnings[1], /all 2 candidates/);
  assert.equal(retries.length, 3);
});
