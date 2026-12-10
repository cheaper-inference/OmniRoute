import { test } from "node:test";
import assert from "node:assert/strict";

import {
  sendAntigravityRequest,
  tryCreditsRetry,
} from "../../open-sse/executors/antigravity/executeAttempt.ts";
import {
  __resetReactiveModelSyncForTests,
  __setReactiveSyncFnForTests,
} from "../../src/lib/providerModels/reactiveModelSync.ts";
import { setMitmAliasAll } from "../../src/lib/db/models.ts";
import { AntigravityExecutor } from "../../open-sse/executors/antigravity.ts";
import {
  clearAntigravityVersionCaches,
  seedAntigravityIdeVersionCache,
} from "../../open-sse/services/antigravityVersion.ts";
import { dispatchOrchestrationProvider } from "../../open-sse/handlers/chatCore/orchestrationDispatch.ts";
import {
  OrchestrationLimitError,
  runWithOrchestrationPhase,
  runWithOrchestrationRequest,
} from "../../open-sse/services/orchestrationRequest.ts";

// The Antigravity request payload is finite JSON even when the response is streamed, so every
// physical send (first attempt, 404 discovery-sync retry, Google One AI credits retry) must carry
// a replayable string body with no `duplex` upload stream (#5770 follow-up).

test("Antigravity streaming sends finite JSON as a replayable fixed request body", async () => {
  const originalFetch = globalThis.fetch;
  const sends: Array<{ body: BodyInit | null | undefined; duplex: unknown }> = [];

  globalThis.fetch = (async (_url: string | URL | Request, init?: RequestInit) => {
    sends.push({
      body: init?.body,
      duplex: (init as (RequestInit & { duplex?: unknown }) | undefined)?.duplex,
    });
    return new Response(
      'data: {"response":{"candidates":[{"content":{"parts":[{"text":"ok"}]},"finishReason":"STOP"}]}}\n\n',
      { status: 200, headers: { "Content-Type": "text/event-stream" } }
    );
  }) as typeof fetch;

  try {
    const body = {
      project: "project-1",
      requestId: "agent-test",
      request: { contents: [{ role: "user", parts: [{ text: "hello" }] }] },
      model: "gemini-2.5-flash",
      userAgent: "antigravity",
      requestType: "agent",
    };
    const result = await sendAntigravityRequest(
      "antigravity",
      "https://cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse",
      "gemini-2.5-flash",
      { "Content-Type": "application/json" },
      body,
      { accessToken: "token", projectId: "project-1" },
      true,
      null,
      { debug() {}, info() {}, warn() {}, error() {} },
      0,
      { value: 0 },
      "agent-test"
    );

    assert.equal(result.response.status, 200);
    assert.equal(sends.length, 1);
    assert.equal(typeof sends[0]?.body, "string");
    assert.equal(sends[0]?.duplex, undefined);
    assert.deepEqual(JSON.parse(String(sends[0]?.body)).request, body.request);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Antigravity credits retry also keeps a streaming request body replayable", async () => {
  const originalFetch = globalThis.fetch;
  let capturedBody: BodyInit | null | undefined;
  let capturedDuplex: unknown;

  globalThis.fetch = (async (_url: string | URL | Request, init?: RequestInit) => {
    capturedBody = init?.body;
    capturedDuplex = (init as (RequestInit & { duplex?: unknown }) | undefined)?.duplex;
    return new Response(
      'data: {"response":{"candidates":[{"content":{"parts":[{"text":"ok"}]},"finishReason":"STOP"}]}}\n\n',
      { status: 200, headers: { "Content-Type": "text/event-stream" } }
    );
  }) as typeof fetch;

  try {
    const result = await tryCreditsRetry(
      "antigravity",
      "https://cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse",
      { "Content-Type": "application/json" },
      {
        project: "project-1",
        requestId: "agent-test-credits",
        request: { contents: [{ role: "user", parts: [{ text: "hello" }] }] },
        model: "gemini-2.5-flash",
        userAgent: "antigravity",
        requestType: "agent",
      },
      { accessToken: "token", projectId: "project-1" },
      true,
      null,
      { debug() {}, info() {}, warn() {}, error() {} },
      "account-1",
      () => {},
      { value: 0 },
      "agent-test-credits"
    );

    assert.equal(result?.response.status, 200);
    assert.equal(typeof capturedBody, "string");
    assert.equal(capturedDuplex, undefined);
    assert.match(String(capturedBody), /"enabledCreditTypes":\["GOOGLE_ONE_AI"\]/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Antigravity 404 reactive-sync retry (#13739) also sends a replayable fixed body", async () => {
  const originalFetch = globalThis.fetch;
  const sends: Array<{ body: BodyInit | null | undefined; duplex: unknown }> = [];
  __resetReactiveModelSyncForTests();
  let syncs = 0;
  __setReactiveSyncFnForTests(async () => {
    syncs += 1;
    return true;
  });

  globalThis.fetch = (async (_url: string | URL | Request, init?: RequestInit) => {
    sends.push({
      body: init?.body,
      duplex: (init as (RequestInit & { duplex?: unknown }) | undefined)?.duplex,
    });
    if (sends.length === 1) {
      return new Response(JSON.stringify({ error: { code: 404, message: "not found" } }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }
    return new Response(
      'data: {"response":{"candidates":[{"content":{"parts":[{"text":"ok"}]},"finishReason":"STOP"}]}}\n\n',
      { status: 200, headers: { "Content-Type": "text/event-stream" } }
    );
  }) as typeof fetch;

  try {
    const counter = { value: 0 };
    const result = await sendAntigravityRequest(
      "antigravity",
      "https://cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse",
      "gemini-2.5-flash",
      { "Content-Type": "application/json" },
      {
        project: "project-1",
        requestId: "agent-test-404",
        request: { contents: [{ role: "user", parts: [{ text: "hello" }] }] },
        model: "gemini-2.5-flash",
        userAgent: "antigravity",
        requestType: "agent",
      },
      { accessToken: "token", projectId: "project-1", connectionId: "conn-404" },
      true,
      null,
      { debug() {}, info() {}, warn() {}, error() {} },
      0,
      counter,
      "agent-test-404"
    );

    assert.equal(syncs, 1, "a 404 must await one reactive discovery sync");
    assert.equal(result.response.status, 200);
    assert.equal(sends.length, 2, "a successful sync must retry once");
    assert.equal(counter.value, 2, "the retry is counted as a physical send");
    for (const send of sends) {
      assert.equal(typeof send.body, "string");
      assert.equal(send.duplex, undefined);
    }
    // The retry rebuilds the envelope (fresh requestId, re-resolved model) around the same request.
    const [first, retry] = sends.map((send) => JSON.parse(String(send.body)));
    assert.deepEqual(retry.request, first.request);
    assert.equal(retry.project, first.project);
  } finally {
    globalThis.fetch = originalFetch;
    __setReactiveSyncFnForTests(null);
    __resetReactiveModelSyncForTests();
  }
});

test("Antigravity reactive re-resolution refuses an expensive actual retry before transport", async () => {
  const originalFetch = globalThis.fetch;
  const models: string[] = [];
  const priced: Array<{ model: string; output: number | null }> = [];
  const executor = new AntigravityExecutor();
  const initial = "fixture-initial";
  const remapped = "fixture-remapped";
  seedAntigravityIdeVersionCache("2.1.1");
  __resetReactiveModelSyncForTests();
  __setReactiveSyncFnForTests(async () => {
    await setMitmAliasAll("antigravity", { [initial]: remapped });
    return true;
  });
  globalThis.fetch = async (url, init) => {
    assert.match(String(url), /v1internal:streamGenerateContent/);
    const { model } = JSON.parse(String(init?.body));
    models.push(model);
    return models.length === 1
      ? new Response('{"error":{"code":404}}', { status: 404 })
      : new Response(
          'data: {"response":{"candidates":[{"content":{"parts":[{"text":"ok"}]},"finishReason":"STOP"}]}}\n\n',
          { headers: { "content-type": "text/event-stream" } }
        );
  };
  try {
    await setMitmAliasAll("antigravity", {});
    const outcome = await runWithOrchestrationRequest({ maxEstimatedCostUsd: 0.1 }, null, () =>
      runWithOrchestrationPhase({ role: "planner", phase: "plan", target: initial }, async () => {
        return dispatchOrchestrationProvider(
          {
            provider: "antigravity",
            model: initial,
            body: { max_tokens: 40 },
          },
          {
            estimate: async (_provider, model, _body, output) => {
              priced.push({ model, output });
              return model === initial ? 0.02 : 0.2;
            },
            reconcile: async () => null,
          },
          async () =>
            executor.execute({
              model: initial,
              body: {
                request: {
                  contents: [{ role: "user", parts: [{ text: "hello" }] }],
                  generationConfig: { maxOutputTokens: 80 },
                },
              },
              credentials: {
                accessToken: "fixture-token",
                projectId: "fixture-project",
                connectionId: "r01",
              },
              stream: true,
              log: { debug() {}, info() {}, warn() {}, error() {} },
            })
        ).then(
          () => null,
          (error: unknown) => error
        );
      })
    );
    assert.deepEqual(models, [initial]);
    assert.ok(outcome instanceof OrchestrationLimitError);
    assert.equal(outcome.code, "orchestration_cost_limit");
    assert.deepEqual(priced.at(-1), { model: remapped, output: 80 });
  } finally {
    globalThis.fetch = originalFetch;
    clearAntigravityVersionCaches();
    __setReactiveSyncFnForTests(null);
    __resetReactiveModelSyncForTests();
    await setMitmAliasAll("antigravity", {});
  }
});
