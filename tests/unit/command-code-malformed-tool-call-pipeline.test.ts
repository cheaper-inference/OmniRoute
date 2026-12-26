// #22907: a Command Code CLI tool call whose input is not a JSON object fails with the typed
// MalformedToolCallArgumentsError. Followed from the executor to the client through handleChat, the
// request must end as a 502 `malformed_tool_call_arguments` after one upstream call, without cooling
// the connection down or counting against the provider breaker. That holds without stream and with
// stream, whether the bad call comes first or after content already reached the client. Any other
// executor error (here the finish reason `error`) keeps today's path at each of the three points.
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("cc-malformed-tool-pipeline");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getCircuitBreaker } = await import("../../src/shared/utils/circuitBreaker.ts");
// Read through the namespace, so the file still loads where the constant does not exist yet.
const malformedModule =
  await import("../../open-sse/handlers/chatCore/malformedToolCallArguments.ts");
const { UPSTREAM_RESPONDED_ERROR_TYPE } = await import("../../open-sse/utils/diagnostics.ts");

const encoder = new TextEncoder();
const MODEL = "command-code/deepseek/deepseek-v4-flash";
const BAD_TOOL_CALL = {
  type: "tool-call",
  toolCallId: "c1",
  toolName: "get_weather",
  input: "not-json",
};
const TOOL_FINISH = { type: "finish", finishReason: "tool-calls" };
const ERROR_FINISH = { type: "finish", finishReason: "error" };
const TEXT = { type: "text-delta", text: "partial" };
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let cliCalls = 0;

// A Go-plan key: /provider/v1 answers 403 and the executor falls back to the CLI endpoint
// (/alpha/generate, NDJSON). Each batch is one network chunk. A later batch waits 100 ms, so
// the output before it reaches the client before the bad tool call arrives.
function mockUpstream(batches: unknown[][]) {
  globalThis.fetch = async (input) => {
    const url = String(input instanceof Request ? input.url : input);
    if (url.includes("/provider/v1/")) {
      return new Response(JSON.stringify({ error: { message: "upgrade_required" } }), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (!url.includes("/alpha/generate")) {
      return new Response("{}", { status: 404, headers: { "Content-Type": "application/json" } });
    }
    cliCalls++;
    let next = 0;
    const body = new ReadableStream<Uint8Array>({
      async pull(controller) {
        if (next >= batches.length) {
          controller.close();
          return;
        }
        if (next > 0) await sleep(100);
        const lines = batches[next++].map((line) => JSON.stringify(line)).join("\n");
        controller.enqueue(encoder.encode(`${lines}\n`));
      },
    });
    return new Response(body, {
      status: 200,
      headers: { "Content-Type": "application/x-ndjson" },
    });
  };
}

function chatRequest(stream: boolean) {
  return h.buildRequest({
    body: {
      model: MODEL,
      stream,
      messages: [{ role: "user", content: `weather ${crypto.randomUUID()}` }],
      tools: [
        {
          type: "function",
          function: {
            name: "get_weather",
            parameters: { type: "object", properties: { city: { type: "string" } } },
          },
        },
      ],
    },
  });
}

async function connectionState(id: string) {
  const row = (await providersDb.getProviderConnectionById(id)) as {
    rateLimitedUntil?: string | null;
    testStatus?: string;
    errorCode?: number | null;
  } | null;
  return {
    rateLimitedUntil: row?.rateLimitedUntil ?? null,
    testStatus: row?.testStatus,
    errorCode: row?.errorCode ?? null,
  };
}

// The stream failure hook is not awaited by the stream, so give it time to write.
async function assertNotCooled(id: string) {
  for (let end = Date.now() + 1500; Date.now() < end;) {
    const state = await connectionState(id);
    if (state.rateLimitedUntil || state.testStatus !== "active" || state.errorCode) break;
    await sleep(25);
  }
  assert.deepEqual(await connectionState(id), {
    rateLimitedUntil: null,
    testStatus: "active",
    errorCode: null,
  });
  assert.equal(getCircuitBreaker("command-code").getStatus().failureCount, 0);
}

async function assertCooled(id: string) {
  for (let end = Date.now() + 3000; Date.now() < end;) {
    if ((await connectionState(id)).rateLimitedUntil) break;
    await sleep(25);
  }
  const state = await connectionState(id);
  assert.ok(state.rateLimitedUntil, "an ordinary executor error still cools the connection");
  assert.equal(state.testStatus, "unavailable");
}

// The same 502 the translator path returns, with nothing from the upstream reply in it.
function assertMalformedBody(text: string) {
  const error = JSON.parse(text).error;
  assert.equal(error?.code, "malformed_tool_call_arguments", text);
  assert.equal(error?.type, "upstream_response_error", text);
  assert.equal(error?.message, "Upstream returned malformed tool-call arguments", text);
  assert.ok(!text.includes("not-json"), "the body must not echo the tool input");
}

async function seedConnection() {
  const connection = await h.seedConnection("command-code", { apiKey: "cc_go_plan_key" });
  return String(connection.id);
}

test.beforeEach(async () => {
  await h.resetStorage();
  cliCalls = 0;
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
});

test.after(() => h.cleanup());

test("without stream, a bad tool input ends as a 502 malformed_tool_call_arguments and keeps the connection", async () => {
  const id = await seedConnection();
  mockUpstream([[BAD_TOOL_CALL, TOOL_FINISH]]);
  const res = await h.handleChat(chatRequest(false));
  const text = await res.text();
  assert.equal(res.status, 502, text);
  assertMalformedBody(text);
  assert.equal(cliCalls, 1, "no second upstream request");
  await assertNotCooled(id);
});

test("with stream, a bad tool input before any content ends as the same 502, with no retry", async () => {
  const id = await seedConnection();
  mockUpstream([[BAD_TOOL_CALL, TOOL_FINISH]]);
  const res = await h.handleChat(chatRequest(true));
  const text = await res.text();
  assert.equal(res.status, 502, text);
  assertMalformedBody(text);
  assert.equal(cliCalls, 1, "no second upstream request");
  await assertNotCooled(id);
});

test("with stream, a bad tool input after content ends the stream with an error and keeps the connection", async () => {
  const id = await seedConnection();
  mockUpstream([[TEXT], [BAD_TOOL_CALL, TOOL_FINISH]]);
  const res = await h.handleChat(chatRequest(true));
  assert.equal(res.status, 200);
  const text = await res.text().catch(() => "");
  assert.match(text, /partial/, "the content before the bad call reached the client");
  assert.match(text, /error/i, "the client is told the stream failed");
  assert.ok(!text.includes("not-json"), "the stream must not echo the tool input");
  assert.equal(cliCalls, 1, "no second upstream request");
  await assertNotCooled(id);
});

test("without stream, any other executor error still ends as the provider 502 and cools the connection", async () => {
  const id = await seedConnection();
  mockUpstream([[TEXT, ERROR_FINISH]]);
  const res = await h.handleChat(chatRequest(false));
  const text = await res.text();
  assert.equal(res.status, 502, text);
  assert.notEqual(JSON.parse(text).error?.code, "malformed_tool_call_arguments", text);
  await assertCooled(id);
});

test("with stream, any other executor error before content still ends as the readiness 504", async () => {
  const id = await seedConnection();
  mockUpstream([[TEXT, ERROR_FINISH]]);
  const res = await h.handleChat(chatRequest(true));
  const text = await res.text();
  assert.equal(res.status, 504, text);
  assert.equal(JSON.parse(text).error?.code, "STREAM_READINESS_TIMEOUT", text);
  assert.equal(cliCalls, 2, "the readiness retry still runs");
  await assertNotCooled(id);
});

test("with stream, any other executor error after content still cools the connection", async () => {
  const id = await seedConnection();
  mockUpstream([[TEXT], [ERROR_FINISH]]);
  const res = await h.handleChat(chatRequest(true));
  assert.equal(res.status, 200);
  const text = await res.text().catch(() => "");
  assert.match(text, /partial/);
  await assertCooled(id);
});

test("the malformed error type is the type the translator path reports", () => {
  assert.equal(
    (malformedModule as Record<string, unknown>).MALFORMED_TOOL_CALL_ARGUMENTS_TYPE,
    UPSTREAM_RESPONDED_ERROR_TYPE
  );
});
