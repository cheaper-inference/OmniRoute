import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-stream-tail-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { createSSEStream, createPassthroughStreamWithLogger } =
  await import("../../open-sse/utils/stream.ts");
const { pipeWithDisconnect, createStreamController } =
  await import("../../open-sse/utils/streamHandler.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { advancePendingLineBytes, MAX_PENDING_SSE_LINE_BYTES } =
  await import("../../open-sse/utils/streamSummaryHelpers.ts");
const { initTranslators } = await import("../../open-sse/translator/index.ts");
initTranslators();

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const enc = new TextEncoder();
const dec = new TextDecoder();

function upstreamOf(frames: string[], { close = true } = {}) {
  return new Response(
    new ReadableStream({
      start(c) {
        for (const f of frames) c.enqueue(enc.encode(f));
        if (close) c.close();
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );
}

// Reads until `until` matches the text read so far, or `ms` pass. Never waits for EOF.
async function readUntil(stream: ReadableStream<Uint8Array>, until: RegExp, ms: number) {
  const reader = stream.getReader();
  let got = "";
  const t0 = Date.now();
  while (Date.now() - t0 < ms && !until.test(got)) {
    const r = await Promise.race([
      reader.read(),
      new Promise<"T">((res) => setTimeout(() => res("T"), 100)),
    ]);
    if (r === "T") continue;
    if (r.done) break;
    got += dec.decode(r.value);
  }
  try {
    await reader.cancel();
  } catch {}
  return got;
}

// ── An unterminated last frame (no trailing newline) must match the live loop ──

const claudeFrame = (o: unknown) => `data: ${JSON.stringify(o)}\n\n`;
const claudeHead = [
  claudeFrame({
    type: "message_start",
    message: {
      id: "m",
      type: "message",
      role: "assistant",
      model: "c",
      content: [],
      usage: { input_tokens: 1, output_tokens: 0 },
    },
  }),
  claudeFrame({ type: "content_block_start", index: 0, content_block: { type: "text", text: "" } }),
  claudeFrame({
    type: "content_block_delta",
    index: 0,
    delta: { type: "text_delta", text: "head " },
  }),
];
// The cut stream: the last text_delta has no trailing newline.
const claudeTail = `data: ${JSON.stringify({
  type: "content_block_delta",
  index: 0,
  delta: { type: "text_delta", text: "tail" },
})}`;

async function completionOf(options: Record<string, unknown>, frames: string[]) {
  let done: { responseBody?: unknown } | null = null;
  const src = new ReadableStream({
    start(c) {
      for (const f of frames) c.enqueue(enc.encode(f));
      c.close();
    },
  });
  const text = await new Response(
    src.pipeThrough(
      createSSEStream({
        ...options,
        onComplete: (p: { responseBody?: unknown }) => {
          done = p;
        },
      } as never)
    )
  ).text();
  await new Promise((r) => setTimeout(r, 50));
  return { text, done: done as { responseBody?: unknown } | null };
}

for (const [name, options] of [
  [
    "passthrough claude",
    { mode: "passthrough", provider: "anthropic", model: "c", clientResponseFormat: "claude" },
  ],
  [
    "translate (upstream claude -> openai client)",
    {
      mode: "translate",
      targetFormat: "claude",
      sourceFormat: "openai",
      provider: "anthropic",
      model: "c",
    },
  ],
] as const) {
  test(`${name}: the call-log body keeps the text of an unterminated last frame`, async () => {
    const { text, done } = await completionOf(options, [...claudeHead, claudeTail]);
    const body = JSON.stringify(done?.responseBody ?? "");
    assert.match(text, /tail/, "the client stream carries the last frame");
    assert.match(body, /head tail/, `responseBody lacks 'tail': ${body.slice(0, 200)}`);
  });
}

const responsesCompleted = (usage: unknown) => ({
  type: "response.completed",
  response: { id: "r1", status: "completed", model: "gpt-5", output: [], usage },
});
const responsesCreated = {
  type: "response.created",
  response: { id: "r1", status: "in_progress", model: "gpt-5", output: [] },
};
const implausibleUsage = {
  input_tokens: 300000,
  output_tokens: 4,
  total_tokens: 300004,
  input_tokens_details: { cached_tokens: 299000 },
};

async function chatUsageFromResponsesUpstream(withNewline: boolean) {
  const frames = [
    `event: response.created\ndata: ${JSON.stringify(responsesCreated)}\n\n`,
    `data: ${JSON.stringify(responsesCompleted(implausibleUsage))}${withNewline ? "\n\n" : ""}`,
  ];
  const src = new ReadableStream({
    start(c) {
      for (const f of frames) c.enqueue(enc.encode(f));
      c.close();
    },
  });
  const text = await new Response(
    src.pipeThrough(
      createSSEStream({
        mode: "translate",
        targetFormat: "openai-responses",
        sourceFormat: "openai",
        provider: "generic-openai-compatible",
        model: "m",
        body: { messages: [{ role: "user", content: "hello" }] },
      } as never)
    )
  ).text();
  const usages = text
    .split("\n")
    .filter((l) => l.startsWith("data: ") && !l.includes("[DONE]"))
    .map((l) => {
      try {
        return JSON.parse(l.slice(6));
      } catch {
        return null;
      }
    })
    .filter(Boolean)
    .map((e: { usage?: { prompt_tokens: number } }) => e.usage)
    .filter(Boolean);
  return usages.pop();
}

test("responses -> chat: a terminated final frame gets sanitized usage", async () => {
  const usage = await chatUsageFromResponsesUpstream(true);
  assert.ok(usage && usage.prompt_tokens < 300000, `usage=${JSON.stringify(usage)}`);
});

test("responses -> chat: an unterminated final frame gets the same sanitized usage", async () => {
  const usage = await chatUsageFromResponsesUpstream(false);
  assert.ok(usage && usage.prompt_tokens < 300000, `usage=${JSON.stringify(usage)}`);
});

// ── Chat streams ──

const chunk = (index: number, delta: object, finish: string | null = null) =>
  `data: ${JSON.stringify({
    id: "x",
    object: "chat.completion.chunk",
    created: 1,
    model: "m",
    choices: [{ index, delta, finish_reason: finish }],
  })}\n\n`;

test("n=2 passthrough: the finish frame of every choice reaches the client", async () => {
  const raw =
    chunk(0, { content: "A" }) +
    chunk(1, { content: "B" }) +
    chunk(0, {}, "stop") +
    chunk(1, {}, "stop") +
    "data: [DONE]\n\n";
  const t = createPassthroughStreamWithLogger(
    "openai",
    null,
    null,
    "m",
    "c-tail-03",
    { model: "m", n: 2 },
    null,
    null,
    null,
    FORMATS.OPENAI
  );
  const out = await new Response(
    pipeWithDisconnect(
      upstreamOf([raw]),
      t,
      createStreamController({
        provider: "openai",
        model: "m",
        clientResponseFormat: FORMATS.OPENAI,
      })
    )
  ).text();
  const finished = [...out.matchAll(/"index":(\d+),"delta":\{\},"finish_reason":"stop"/g)].map(
    (m) => m[1]
  );
  assert.deepEqual(finished.sort(), ["0", "1"]);
});

test("n=1 passthrough: a repeated finish frame is still dropped", async () => {
  const raw =
    chunk(0, { content: "A" }) + chunk(0, {}, "stop") + chunk(0, {}, "stop") + "data: [DONE]\n\n";
  const t = createPassthroughStreamWithLogger(
    "openai",
    null,
    null,
    "m",
    "c-tail-03b",
    { model: "m" },
    null,
    null,
    null,
    FORMATS.OPENAI
  );
  const out = await new Response(
    pipeWithDisconnect(
      upstreamOf([raw]),
      t,
      createStreamController({
        provider: "openai",
        model: "m",
        clientResponseFormat: FORMATS.OPENAI,
      })
    )
  ).text();
  assert.equal([...out.matchAll(/"finish_reason":"stop"/g)].length, 1);
});

test("CR-only SSE frames are forwarded before the upstream closes", async () => {
  const j = (c: string, f: string | null = null) =>
    JSON.stringify({
      id: "x",
      object: "chat.completion.chunk",
      created: 1,
      model: "m",
      choices: [{ index: 0, delta: c ? { content: c } : {}, finish_reason: f }],
    });
  const body = `data: ${j("HELLO")}\r\rdata: ${j("", "stop")}\r\rdata: [DONE]\r\r`;
  const t = createPassthroughStreamWithLogger(
    "openai",
    null,
    null,
    "m",
    "c-tail-08",
    { model: "m" },
    null,
    null,
    null,
    FORMATS.OPENAI
  );
  const got = await readUntil(
    pipeWithDisconnect(
      upstreamOf([body], { close: false }),
      t,
      createStreamController({
        provider: "openai",
        model: "m",
        clientResponseFormat: FORMATS.OPENAI,
      })
    ),
    /HELLO/,
    600
  );
  assert.match(
    got,
    /HELLO/,
    `nothing forwarded while the upstream stayed open; got=${JSON.stringify(got.slice(0, 120))}`
  );
});

test("advancePendingLineBytes counts a bare CR as a line end", () => {
  const bytes = (text: string) => enc.encode(text);
  assert.equal(advancePendingLineBytes(5, bytes("a\rbc")), 2);
  // The first line end resets the count before the cap is checked: this chunk is not an oversize line.
  assert.equal(advancePendingLineBytes(MAX_PENDING_SSE_LINE_BYTES - 1, bytes("a\rb")), 1);
});

test("a CRLF pair split between two chunks forwards each frame once", async () => {
  const j = (c: string, f: string | null = null) =>
    JSON.stringify({
      id: "x",
      object: "chat.completion.chunk",
      created: 1,
      model: "m",
      choices: [{ index: 0, delta: c ? { content: c } : {}, finish_reason: f }],
    });
  const t = createPassthroughStreamWithLogger(
    "openai",
    null,
    null,
    "m",
    "c-tail-08b",
    { model: "m" },
    null,
    null,
    null,
    FORMATS.OPENAI
  );
  const out = await new Response(
    pipeWithDisconnect(
      upstreamOf([`data: ${j("A")}\r`, `\n\r\ndata: ${j("", "stop")}\r\n\r\ndata: [DONE]\r\n\r\n`]),
      t,
      createStreamController({
        provider: "openai",
        model: "m",
        clientResponseFormat: FORMATS.OPENAI,
      })
    )
  ).text();
  assert.equal([...out.matchAll(/"content":"A"/g)].length, 1);
  assert.equal([...out.matchAll(/"finish_reason":"stop"/g)].length, 1);
});

test("a CR at a chunk end and a multi-byte character split across chunks do not repeat a frame", async () => {
  const frame = (c: string) =>
    `data: ${JSON.stringify({
      id: "x",
      object: "chat.completion.chunk",
      created: 1,
      model: "m",
      choices: [{ index: 0, delta: { content: c }, finish_reason: null }],
    })}`;
  const euro = enc.encode("\u20ac"); // 3 bytes: the decoder holds the first two back
  const first = enc.encode(`${frame("A")}\r`);
  const parts = [
    first,
    euro.slice(0, 2),
    new Uint8Array([...euro.slice(2), 10, ...enc.encode("data: [DONE]\n\n")]),
  ];
  const up = new Response(
    new ReadableStream({
      start(c) {
        for (const p of parts) c.enqueue(p);
        c.close();
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );
  const t = createPassthroughStreamWithLogger(
    "openai",
    null,
    null,
    "m",
    "c-tail-08c",
    { model: "m" },
    null,
    null,
    null,
    FORMATS.OPENAI
  );
  const out = await new Response(
    pipeWithDisconnect(
      up,
      t,
      createStreamController({
        provider: "openai",
        model: "m",
        clientResponseFormat: FORMATS.OPENAI,
      })
    )
  ).text();
  assert.equal([...out.matchAll(/"content":"A"/g)].length, 1, out.slice(0, 300));
});

test("openai -> claude: a finish chunk without usage then [DONE] ends the message while the upstream stays open", async () => {
  const j = (o: object) =>
    `data: ${JSON.stringify({ id: "x", object: "chat.completion.chunk", created: 1, model: "m", ...o })}\n\n`;
  const raw =
    j({
      choices: [{ index: 0, delta: { role: "assistant", content: "Hi" }, finish_reason: null }],
    }) +
    j({ choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }) +
    "data: [DONE]\n\n";
  const t = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.OPENAI,
    sourceFormat: FORMATS.CLAUDE,
    clientResponseFormat: FORMATS.CLAUDE,
    provider: "openai",
    model: "m",
    connectionId: "c-tail-15",
    body: { model: "m", max_tokens: 10, messages: [{ role: "user", content: "hi" }], stream: true },
  } as never);
  const got = await readUntil(
    pipeWithDisconnect(
      upstreamOf([raw], { close: false }),
      t,
      createStreamController({
        provider: "openai",
        model: "m",
        clientResponseFormat: FORMATS.CLAUDE,
      })
    ),
    /message_stop/,
    4000
  );
  assert.match(
    got,
    /message_stop/,
    `events=${JSON.stringify([...got.matchAll(/^event: (\S+)/gm)].map((m) => m[1]))}`
  );
});
