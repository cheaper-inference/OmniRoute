// #18898: the usage row used to be skipped when one with the same millisecond, model, account, key
// and token counts existed. Two different requests can match on all of them, so one was lost.
// Each case sends two requests with the clock stopped: two rows means none is lost or doubled.
import test, { mock } from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// The grace period for a client that left reads the clock, which is stopped here.
process.env.STREAM_DISCONNECT_GRACE_PERIOD_MS = "0";
const harness = await createChatPipelineHarness("usage-same-ms");
const { buildRequest, core, handleChat, resetStorage, seedApiKey, seedConnection } = harness;
const { upsertTokenLimit, getWindowUsage } = await import("../../src/lib/db/tokenLimits.ts");
const { clearTokenLimitCache } = await import("../../open-sse/services/tokenLimitCounter.ts");

const NOW = Date.UTC(2026, 5, 15, 12, 0, 0);
const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const frame = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
const chunk = (delta: unknown, finish_reason: string | null = null, extra = {}) =>
  frame({
    id: "chatcmpl-1",
    object: "chat.completion.chunk",
    created: 1,
    model: "gpt-4o-mini",
    choices: [{ index: 0, delta, finish_reason }],
    ...extra,
  });
const TEXT = chunk({ role: "assistant", content: "partial answer" });
const END =
  chunk({}, "stop", { usage: { prompt_tokens: 4, completion_tokens: 2, total_tokens: 6 } }) +
  "data: [DONE]\n\n";
const BREAK = Symbol("connection lost");
const HOLD = Symbol("no more data");

function sse(...parts: Array<string | symbol>): Response {
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      await pause(5);
      const part = parts.shift();
      if (part === undefined) controller.close();
      else if (part === BREAK) controller.error(new TypeError("terminated"));
      else if (part === HOLD) await new Promise(() => {});
      else controller.enqueue(encoder.encode(part as string));
    },
  });
  return new Response(body, { headers: { "Content-Type": "text/event-stream" } });
}

async function readAll(response: Response): Promise<void> {
  await response.text().catch(() => {});
}

async function readOnceAndCancel(response: Response): Promise<void> {
  const reader = response.body!.getReader();
  await reader.read();
  await reader.cancel();
}

type UsageRow = { timestamp: string; status: string; tokens: number };

function usageRows(): UsageRow[] {
  return core
    .getDbInstance()
    .prepare(
      "SELECT timestamp, status, tokens_input + tokens_output AS tokens FROM usage_history ORDER BY id"
    )
    .all() as UsageRow[];
}

async function settledRows(): Promise<UsageRow[]> {
  for (let i = 0; i < 200 && usageRows().length < 2; i++) await pause(25);
  await pause(300); // A second row for the same request would land here.
  return usageRows();
}

test.beforeEach(async () => {
  await resetStorage();
  clearTokenLimitCache();
  mock.timers.enable({ apis: ["Date"], now: NOW });
});

test.afterEach(() => mock.timers.reset());

test.after(() => harness.cleanup());

const CASES: Array<{
  name: string;
  stream: boolean;
  status: string;
  upstream: (() => Response) | null;
  read?: (response: Response) => Promise<void>;
  tokens?: number;
}> = [
  {
    name: "a complete answer",
    stream: false,
    status: "200",
    upstream: () => harness.buildOpenAIResponse(),
    tokens: 6,
  },
  {
    name: "a complete stream",
    stream: true,
    status: "200",
    upstream: () => sse(TEXT, END),
    tokens: 6,
  },
  {
    name: "a stream that breaks after some text",
    stream: true,
    status: "502",
    upstream: () => sse(TEXT, BREAK),
  },
  {
    name: "a stream the client cancels",
    stream: true,
    status: "499",
    upstream: () => sse(TEXT, HOLD),
    read: readOnceAndCancel,
  },
  {
    name: "an error from the provider",
    stream: false,
    status: "400",
    upstream: () => Response.json({ error: { message: "bad request" } }, { status: 400 }),
  },
  { name: "a request with no account to serve it", stream: false, status: "401", upstream: null },
];

for (const { name, stream, status, upstream, read = readAll, tokens } of CASES) {
  test(`two requests in the same millisecond keep both usage rows: ${name}`, async () => {
    if (upstream) await seedConnection("openai");
    const key = await seedApiKey();
    const limit = upsertTokenLimit({
      apiKeyId: key.id,
      scopeType: "model",
      scopeValue: "gpt-4o-mini",
      tokenLimit: 1_000_000,
      resetInterval: "daily",
    });
    globalThis.fetch = async () => upstream?.() ?? new Response(null, { status: 404 });

    await Promise.all(
      ["first", "second"].map(async (content) => {
        const body = {
          model: "openai/gpt-4o-mini",
          stream,
          messages: [{ role: "user", content }],
        };
        await read(await handleChat(buildRequest({ authKey: key.key, body })));
      })
    );

    const rows = await settledRows();
    const timestamp = new Date(NOW).toISOString();
    assert.deepEqual(
      rows.map((row) => [row.timestamp, row.status]),
      [
        [timestamp, status],
        [timestamp, status],
      ]
    );
    assert.equal(rows[0].tokens, rows[1].tokens);
    if (tokens !== undefined) {
      assert.equal(rows[0].tokens, tokens);
      assert.equal(getWindowUsage(limit, NOW), 2 * tokens);
    }
  });
}
