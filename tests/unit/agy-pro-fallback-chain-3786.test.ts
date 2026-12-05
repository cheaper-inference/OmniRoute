/**
 * Antigravity makes one upstream attempt per request. The request-time Pro fallback chain
 * (#3786) that retried a 400 under another upstream id left with the Gemini 3.1 Pro tiers,
 * the only models that had one.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { AntigravityExecutor } from "../../open-sse/executors/antigravity.ts";
import { seedAntigravityIdeVersionCache } from "../../open-sse/services/antigravityVersion.ts";

function makeSuccessSSE(): Response {
  return new Response(
    'data: {"response":{"candidates":[{"content":{"parts":[{"text":"OK"}]},"finishReason":"STOP"}]}}\n\n',
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
}

function make400(modelId: string): Response {
  return new Response(
    JSON.stringify({ error: { code: 400, message: `Model not found: ${modelId}` } }),
    { status: 400, headers: { "Content-Type": "application/json" } }
  );
}

/** Extract the upstream model id from the serialized request envelope. */
function envelopeModel(init: RequestInit | undefined): string {
  try {
    return JSON.parse(String(init?.body)).model as string;
  } catch {
    return "";
  }
}

test("happy path makes exactly one upstream call", async () => {
  const executor = new AntigravityExecutor();
  const originalFetch = globalThis.fetch;
  seedAntigravityIdeVersionCache("2.1.1");
  const modelsTried: string[] = [];

  globalThis.fetch = (async (_url: string, init?: RequestInit) => {
    modelsTried.push(envelopeModel(init));
    return makeSuccessSSE();
  }) as typeof fetch;

  try {
    const result = await executor.execute({
      model: "antigravity/gemini-4-neon-high",
      body: { request: { contents: [] } },
      stream: false,
      credentials: { accessToken: "token", projectId: "project-1" },
      log: { debug() {}, warn() {}, info() {} },
    });

    assert.equal(result.response.status, 200);
    assert.deepEqual(modelsTried, ["gemini-4-neon-high"], "exactly one call on the happy path");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("a model that 400s surfaces the 400 after one attempt", async () => {
  const executor = new AntigravityExecutor();
  const originalFetch = globalThis.fetch;
  seedAntigravityIdeVersionCache("2.1.1");
  const modelsTried: string[] = [];

  globalThis.fetch = (async (_url: string, init?: RequestInit) => {
    modelsTried.push(envelopeModel(init));
    return make400(envelopeModel(init));
  }) as typeof fetch;

  try {
    const result = await executor.execute({
      model: "antigravity/gemini-4-carbon-low",
      body: { request: { contents: [] } },
      stream: false,
      credentials: { accessToken: "token", projectId: "project-1" },
      log: { debug() {}, warn() {}, info() {} },
    });

    // The 400 surfaces directly — only the requested id is tried.
    assert.equal(result.response.status, 400);
    assert.deepEqual(modelsTried, ["gemini-4-carbon-low"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("AbortError from standard Error (not DOMException) propagates immediately", async () => {
  const executor = new AntigravityExecutor();
  const originalFetch = globalThis.fetch;
  seedAntigravityIdeVersionCache("2.1.1");
  // Signal is NOT aborted -- this exercises the Error.name === "AbortError" path.
  const controller = new AbortController();

  globalThis.fetch = (async (_url: string, _init?: RequestInit) => {
    // Simulate a polyfill/test env that throws standard Error with name AbortError
    const err = new Error("The operation was aborted");
    err.name = "AbortError";
    throw err;
  }) as typeof fetch;

  try {
    await assert.rejects(
      () =>
        executor.execute({
          model: "antigravity/gemini-4-neon-high",
          body: { request: { contents: [] } },
          stream: false,
          credentials: { accessToken: "token", projectId: "project-1" },
          signal: controller.signal,
          log: { debug() {}, warn() {}, info() {} },
        }),
      (err: Error) => {
        assert.equal(err.name, "AbortError", "must propagate as AbortError");
        return true;
      }
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});
