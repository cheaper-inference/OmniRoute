// A non-stream Antigravity call is answered from a buffered stream. A cut or failed stream
// must not come back as a complete answer.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("antigravity-nonstream-cut");
const providersDb = await import("../../src/lib/db/providers.ts");
const route = await import("../../src/app/api/v1/chat/completions/route.ts");
const { _setEgressProbeForTests } = await import("../../src/lib/proxyEgress.ts");

// The chat route starts background reads (quota, client version, egress address) that can run
// past a test. The fake fetch stays in place for the whole file, so none of them leaves the run.
let upstream: () => Response = () => Response.json({});
let generateCalls = 0;
const fakeFetch = (async (input: string | URL | Request) => {
  const url = String(input instanceof Request ? input.url : input);
  if (!url.includes("GenerateContent")) return Response.json({});
  generateCalls += 1;
  return upstream();
}) as typeof fetch;
// The egress address probe does not use fetch.
_setEgressProbeForTests(async () => ({ ip: "192.0.2.1", latencyMs: 0 }));

/** The harness puts the real fetch back before its first await: replace it at once. */
async function keepFakeFetch(step: () => Promise<unknown>) {
  const done = step();
  globalThis.fetch = fakeFetch;
  await done;
}

test.beforeEach(() => keepFakeFetch(harness.resetStorage));
test.after(() => keepFakeFetch(harness.cleanup));

type Step = { frame: unknown } | { fail: string };

const text = (value: string, finishReason?: string) => ({
  frame: {
    response: {
      candidates: [
        { content: { parts: [{ text: value }] }, ...(finishReason ? { finishReason } : {}) },
      ],
    },
  },
});

function sse(steps: Step[]): Response {
  const queue = [...steps];
  const encoder = new TextEncoder();
  return new Response(
    new ReadableStream({
      async pull(controller) {
        await new Promise((resolve) => setTimeout(resolve, 5));
        const step = queue.shift();
        if (!step) return controller.close();
        if ("fail" in step) return controller.error(new Error(step.fail));
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(step.frame)}\n\n`));
      },
    }),
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
}

async function ask(steps: Step[]) {
  for (const name of ["first", "second"]) {
    await providersDb.createProviderConnection({
      provider: "antigravity",
      authType: "oauth",
      name,
      email: `${name}@example.test`,
      accessToken: `sk-test-${name}`,
      refreshToken: `sk-test-refresh-${name}`,
      projectId: "test-project",
      expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
      providerSpecificData: { projectId: "test-project" },
      isActive: true,
      testStatus: "active",
    });
  }
  generateCalls = 0;
  upstream = () => sse(steps);
  const response = await route.POST(
    harness.buildRequest({
      body: {
        model: "antigravity/gemini-3.7-flash-low",
        stream: false,
        messages: [{ role: "user", content: "hi" }],
      },
    })
  );
  const body = await response.json();
  return {
    status: response.status,
    finish: body.choices?.[0]?.finish_reason,
    content: body.choices?.[0]?.message?.content,
    error: String(body.error?.message ?? ""),
    generateCalls,
  };
}

test("a connection error after some text is not a 200 answer", async () => {
  const answer = await ask([text("The first half"), { fail: "other side closed" }]);
  assert.equal(answer.status, 502);
  assert.match(answer.error, /Antigravity answer cut: other side closed/);
  console.log("upstream calls for a cut:", answer.generateCalls);
});

test("an error event after some text is not a 200 answer", async () => {
  const answer = await ask([
    text("The first half"),
    { frame: { error: { code: 500, status: "INTERNAL", message: "Internal error" } } },
  ]);
  assert.equal(answer.status, 502);
  assert.match(answer.error, /Antigravity answer cut: Internal error/);
  console.log("upstream calls for an error event:", answer.generateCalls);
});

test("a stream that ends without finishReason is reported as cut", async () => {
  const answer = await ask([text("The first half")]);
  assert.equal(answer.status, 200);
  assert.equal(answer.finish, "length");
  assert.equal(answer.content, "The first half");
});

test("a limit event after some text is reported as cut and is not sent again", async () => {
  const answer = await ask([
    text("The first half"),
    {
      frame: {
        response: {
          error: { code: 429, status: "RESOURCE_EXHAUSTED", message: "Quota exceeded" },
        },
      },
    },
  ]);
  assert.equal(answer.status, 200);
  assert.equal(answer.finish, "length");
  assert.equal(answer.generateCalls, 1);
});

test("a complete answer stays a stop", async () => {
  const answer = await ask([text("All of it", "STOP")]);
  assert.equal(answer.status, 200);
  assert.equal(answer.finish, "stop");
});

test("a MAX_TOKENS stop stays a length", async () => {
  const answer = await ask([text("Up to the limit", "MAX_TOKENS")]);
  assert.equal(answer.status, 200);
  assert.equal(answer.finish, "length");
});

test("a connection error after finishReason keeps the complete answer", async () => {
  const answer = await ask([text("All of it", "STOP"), { fail: "other side closed" }]);
  assert.equal(answer.status, 200);
  assert.equal(answer.finish, "stop");
});
