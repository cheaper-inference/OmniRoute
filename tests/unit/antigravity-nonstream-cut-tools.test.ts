// A non-stream Antigravity call: what a cut stream does to a tool call that already arrived, and
// to an error event that is followed by [DONE].
import test from "node:test";
import assert from "node:assert/strict";
import { AntigravityExecutor } from "../../open-sse/executors/antigravity.ts";

const TEXT = { response: { candidates: [{ content: { parts: [{ text: "The first half" }] } }] } };
const FINISH = { response: { candidates: [{ content: { parts: [] }, finishReason: "STOP" }] } };
const TOOL = {
  response: {
    candidates: [
      { content: { parts: [{ functionCall: { name: "read_file", args: { path: "a.txt" } } }] } },
    ],
  },
};
const ERROR = { error: { code: 500, status: "INTERNAL", message: "Internal error" } };
const LIMIT = {
  response: { error: { code: 429, status: "RESOURCE_EXHAUSTED", message: "Quota exceeded" } },
};
const DONE = "[DONE]";
const CUT = new Error("other side closed");

async function collect(steps: Array<object | string | Error>) {
  const queue = [...steps];
  const encoder = new TextEncoder();
  const upstream = new Response(
    new ReadableStream({
      pull(controller) {
        const step = queue.shift();
        if (step === undefined) return controller.close();
        if (step instanceof Error) return controller.error(step);
        const payload = typeof step === "string" ? step : JSON.stringify(step);
        controller.enqueue(encoder.encode(`data: ${payload}\n\n`));
      },
    }),
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
  const { response } = await new AntigravityExecutor().collectStreamToResponse(
    upstream,
    "gemini-3.7-flash-low",
    "https://example.test/v1internal:streamGenerateContent",
    {},
    {}
  );
  const body = await response.json();
  return {
    status: response.status,
    finish: body.choices?.[0]?.finish_reason,
    tools: body.choices?.[0]?.message?.tool_calls?.map(
      (call: { function: { name: string; arguments: string } }) => call.function
    ),
  };
}

for (const [name, end] of [
  ["a connection error", CUT],
  ["an error event", ERROR],
] as const) {
  test(`${name} after a tool call keeps the tool call`, async () => {
    assert.deepEqual(await collect([TOOL, end]), {
      status: 200,
      finish: "tool_calls",
      tools: [{ name: "read_file", arguments: '{"path":"a.txt"}' }],
    });
  });
}

test("[DONE] does not turn an error event into a complete answer", async () => {
  assert.equal((await collect([TEXT, ERROR, DONE])).status, 502);
});

test("[DONE] does not turn a limit event into a complete answer", async () => {
  const answer = await collect([TEXT, LIMIT, DONE]);
  assert.equal(answer.status, 200);
  assert.equal(answer.finish, "length");
});

test("an error event after the finish reason keeps the complete answer", async () => {
  const answer = await collect([TEXT, FINISH, ERROR, DONE]);
  assert.equal(answer.status, 200);
  assert.equal(answer.finish, "stop");
});
