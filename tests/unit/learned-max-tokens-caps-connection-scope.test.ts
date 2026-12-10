import test from "node:test";
import assert from "node:assert/strict";

const { getExecutor } = await import("../../open-sse/executors/index.ts");
const caps = await import("../../open-sse/services/learnedMaxTokensCaps.ts");

const OK_BODY = JSON.stringify({
  id: "x",
  object: "chat.completion",
  choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
  usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
});

// Connection A's plan answers 400 "expected a value <= 8192"; connection B's plan accepts 100000.
async function runTwoConnections() {
  caps.__test_resetLearnedMaxTokensCaps();
  const originalFetch = globalThis.fetch;
  const sent: Array<{ key: string; max: unknown }> = [];
  globalThis.fetch = (async (_url: unknown, init: RequestInit) => {
    const body = JSON.parse(String(init.body));
    const headers = init.headers as Record<string, string>;
    const key = String(headers?.Authorization ?? headers?.authorization);
    sent.push({ key, max: body.max_tokens });
    if (key.includes("KEY-A") && body.max_tokens > 8192) {
      return new Response(
        JSON.stringify({
          error: {
            message: `The parameter \`max_tokens\` is invalid: integer above maximum value, expected a value <= 8192, but got ${body.max_tokens} instead.`,
          },
        }),
        { status: 400, headers: { "content-type": "application/json" } }
      );
    }
    return new Response(OK_BODY, { status: 200, headers: { "content-type": "application/json" } });
  }) as typeof fetch;
  try {
    const executor = await getExecutor("deepseek");
    const run = (apiKey: string, connectionId: string) =>
      executor.execute({
        model: "deepseek-chat",
        body: {
          model: "deepseek-chat",
          max_tokens: 100000,
          messages: [{ role: "user", content: "hi" }],
        },
        stream: false,
        credentials: { apiKey, connectionId },
        signal: null,
        log: null,
      });
    await run("KEY-A", "conn-A");
    const afterA = sent.length;
    await run("KEY-B", "conn-B");
    await run("KEY-A", "conn-A");
    return { sent, afterA };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("a ceiling learned from connection A does not clamp connection B", async () => {
  const { sent, afterA } = await runTwoConnections();
  const b = sent.slice(afterA).find((request) => request.key.includes("KEY-B"));
  assert.equal(b?.max, 100000);
});

test("connection A is pre-clamped to its own learned ceiling on its next request", async () => {
  const { sent, afterA } = await runTwoConnections();
  const a = sent.slice(afterA).filter((request) => request.key.includes("KEY-A"));
  assert.deepEqual(
    a.map((request) => request.max),
    [8192]
  );
});
