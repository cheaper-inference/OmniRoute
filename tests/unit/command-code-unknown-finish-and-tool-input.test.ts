import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-command-code-w2-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { MalformedToolCallArgumentsError } =
  await import("../../open-sse/handlers/chatCore/malformedToolCallArguments.ts");
const core = await import("../../src/lib/db/core.ts");

const originalFetch = globalThis.fetch;

// The last upstream body: it records whether the executor cancelled it.
let upstreamCancelled = false;

// A Go-plan key: /provider/v1 answers 403, the executor falls back to /alpha/generate (NDJSON).
// With `keepOpen` the NDJSON body stays open after its lines, so only a cancel ends it.
function cliFallbackFetch(cliLines: unknown[], keepOpen = false) {
  upstreamCancelled = false;
  globalThis.fetch = async (url) => {
    if (String(url).includes("/provider/v1/")) {
      return new Response(JSON.stringify({ error: { message: "upgrade_required" } }), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      });
    }
    const ndjson = cliLines.map((line) => JSON.stringify(line)).join("\n") + "\n";
    const body = keepOpen
      ? new ReadableStream<Uint8Array>({
          start(controller) {
            controller.enqueue(new TextEncoder().encode(ndjson));
          },
          cancel() {
            upstreamCancelled = true;
          },
        })
      : ndjson;
    return new Response(body, {
      status: 200,
      headers: { "Content-Type": "application/x-ndjson" },
    });
  };
}

async function execute(cliLines: unknown[], stream: boolean, keepOpen = false) {
  cliFallbackFetch(cliLines, keepOpen);
  const { response } = await (
    await getExecutor("command-code")
  ).execute({
    model: "deepseek/deepseek-v4-flash",
    stream,
    credentials: { apiKey: "cc_go_plan_key" },
    body: { messages: [{ role: "user", content: "Hi" }] },
  });
  return response;
}

async function run(cliLines: unknown[], stream: boolean) {
  return (await execute(cliLines, stream)).text();
}

const finishReasons = (sse: string) =>
  sse
    .split("\n")
    .filter((line) => line.startsWith("data: ") && !line.includes("[DONE]"))
    .map((line) => JSON.parse(line.slice(6)).choices?.[0]?.finish_reason)
    .filter(Boolean);

const toolArguments = (sse: string) =>
  sse
    .split("\n")
    .filter((line) => line.startsWith("data: ") && !line.includes("[DONE]"))
    .flatMap((line) => JSON.parse(line.slice(6)).choices?.[0]?.delta?.tool_calls ?? [])
    .map((call: { function: { arguments: string } }) => call.function.arguments);

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const withFinish = (finishReason: string) => [
  { type: "text-delta", text: "partial" },
  { type: "finish", finishReason },
];

test("finish reason 'error' fails the stream like an error frame", async () => {
  await assert.rejects(run(withFinish("error"), true), /finished with reason "error"/);
});

test("finish reason 'error' fails the request like an error frame", async () => {
  await assert.rejects(run(withFinish("error"), false), /finished with reason "error"/);
});

// In the AI SDK, `other` is "stopped for other reasons" and `unknown` is "no finish reason was
// sent". Neither says the turn failed, so neither may count against the breaker or the connection.
for (const reason of ["other", "unknown"]) {
  test(`finish reason '${reason}' still ends as a stop (stream)`, async () => {
    assert.deepEqual(finishReasons(await run(withFinish(reason), true)), ["stop"]);
  });

  test(`finish reason '${reason}' still ends as a stop (non-stream)`, async () => {
    const json = JSON.parse(await run(withFinish(reason), false));
    assert.equal(json.choices[0].finish_reason, "stop");
    assert.equal(json.choices[0].message.content, "partial");
  });
}

test("the Vercel finish reasons that mean success keep their mapping", async () => {
  for (const [wire, mapped] of [
    ["stop", "stop"],
    ["length", "length"],
    ["tool-calls", "tool_calls"],
  ]) {
    assert.deepEqual(finishReasons(await run(withFinish(wire), true)), [mapped]);
    assert.equal(JSON.parse(await run(withFinish(wire), false)).choices[0].finish_reason, mapped);
  }
});

const badInput = [
  { type: "tool-call", toolCallId: "c1", toolName: "get_weather", input: "not-json" },
  { type: "finish", finishReason: "tool-calls" },
];

// The typed error is how the pipeline tells a bad reply from a dead connection: it becomes a 502
// `malformed_tool_call_arguments` and does not cool the connection down (nonStreamingResponse.ts).
const isMalformedToolCall = (error: unknown) =>
  error instanceof MalformedToolCallArgumentsError &&
  error.code === "malformed_tool_call_arguments";

for (const input of ["not-json", "[1,2]", 7]) {
  const call = [{ ...badInput[0], input }, badInput[1]];

  test(`a tool call with input ${JSON.stringify(input)} fails the stream with the typed error`, async () => {
    await assert.rejects(run(call, true), isMalformedToolCall);
  });

  test(`a tool call with input ${JSON.stringify(input)} fails the request with the typed error`, async () => {
    await assert.rejects(run(call, false), isMalformedToolCall);
  });
}

// After a throw the executor must not leave the upstream body open.
for (const [name, lines] of [
  ["a tool call with a bad input", badInput],
  ["a finish reason of error", withFinish("error")],
] as const) {
  test(`a stream that fails on ${name} cancels the upstream body`, async () => {
    const response = await execute([...lines], true, true);
    await assert.rejects(response.text());
    await new Promise((resolve) => setTimeout(resolve, 20));
    assert.equal(upstreamCancelled, true);
  });
}

test("a tool call with a JSON object string, an object or no input still works", async () => {
  const call = (input?: unknown) => [
    {
      type: "tool-call",
      toolCallId: "c1",
      toolName: "get_weather",
      ...(input === undefined ? {} : { input }),
    },
    { type: "finish", finishReason: "tool-calls" },
  ];
  assert.deepEqual(toolArguments(await run(call('{"city":"Oslo"}'), true)), ['{"city":"Oslo"}']);
  assert.deepEqual(toolArguments(await run(call({ city: "Oslo" }), true)), ['{"city":"Oslo"}']);
  assert.deepEqual(toolArguments(await run(call(), true)), ["{}"]);
  const json = JSON.parse(await run(call(), false));
  assert.equal(json.choices[0].message.tool_calls[0].function.arguments, "{}");
});

test("a tool call with an empty, blank or null input still gives {}", async () => {
  for (const input of ["", "  ", null]) {
    const call = [
      { type: "tool-call", toolCallId: "c1", toolName: "get_weather", input },
      { type: "finish", finishReason: "tool-calls" },
    ];
    assert.deepEqual(toolArguments(await run(call, true)), ["{}"], JSON.stringify(input));
    const json = JSON.parse(await run(call, false));
    assert.equal(
      json.choices[0].message.tool_calls[0].function.arguments,
      "{}",
      JSON.stringify(input)
    );
  }
});
