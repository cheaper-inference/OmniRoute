import test from "node:test";
import assert from "node:assert/strict";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

const event = (name: string, data: object, nl = "\n") =>
  `event: ${name}${nl}data: ${JSON.stringify(data)}${nl}${nl}`;
const prefix = (nl = "\n") =>
  event("message_start", { type: "message_start", message: { id: "m", model: "synthetic" } }, nl) +
  event(
    "content_block_delta",
    { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "héllo" } },
    nl
  ) +
  event("message_delta", { type: "message_delta", delta: { stop_reason: "end_turn" } }, nl);
const success = /response\.completed|\[DONE\]|"finish_reason":"stop"/;

async function run(
  wire: string,
  sourceFormat: string,
  options: {
    chunk?: number;
    target?: string;
    fail?: boolean;
    mode?: "translate" | "passthrough";
  } = {}
) {
  const statuses: number[] = [];
  const errors: string[] = [];
  const transform = createSSEStream({
    mode: options.mode,
    targetFormat: options.target ?? FORMATS.CLAUDE,
    sourceFormat,
    pendingRequestId: false,
    onComplete: (x) => {
      statuses.push(x.status);
    },
    onFailure: (x) => {
      errors.push(x.code ?? "");
      return true;
    },
  });
  const bytes = new TextEncoder().encode(wire);
  let i = 0;
  const producer = new ReadableStream<Uint8Array>({
    pull(c) {
      if (i === bytes.length) {
        if (options.fail) c.error(new Error("network failed"));
        else c.close();
      } else {
        const end = Math.min(bytes.length, i + (options.chunk ?? bytes.length));
        c.enqueue(bytes.slice(i, end));
        i = end;
      }
    },
  });
  let output = "";
  let rejected = false;
  const reader = producer.pipeThrough(transform).getReader();
  const decoder = new TextDecoder();
  try {
    for (;;) {
      const r = await reader.read();
      if (r.done) break;
      output += decoder.decode(r.value, { stream: true });
    }
  } catch {
    rejected = true;
  }
  return { output, statuses, errors, rejected };
}

// Framing validation applies to every Claude-wire upstream; requiring an
// actual message_stop before EOF is scoped to Claude-format clients below.
for (const format of [FORMATS.OPENAI, FORMATS.OPENAI_RESPONSES]) {
  for (const [label, ending] of [
    ["spoof ping", event("ping", { type: "message_stop" })],
    ["wrong type", event("message_stop", { type: "ping" })],
    ["malformed", 'event: message_stop\ndata: {"type":"message_stop"\n\n'],
    ["multi-data smuggling", 'event: ping\ndata: {"type":"message_stop"}\ndata: {}\n\n'],
  ]) {
    test(`replay_00fa3c0 ${label} is not terminal for ${format}`, async () => {
      const r = await run(prefix() + ending, format, { chunk: 1 });
      assert.doesNotMatch(r.output, success);
      assert.ok(!r.statuses.includes(200), JSON.stringify(r));
      assert.ok(r.rejected || /response\.failed|"error"/.test(r.output), JSON.stringify(r));
    });
  }
  test(`legacy data-only stop completes for ${format}`, async () => {
    const r = await run(prefix() + 'data: {"type":"message_stop"}\n\n', format, { chunk: 1 });
    assert.match(r.output, success);
    assert.match(r.output, /héllo/);
    assert.deepEqual(r.statuses, [200]);
    assert.deepEqual(r.errors, []);
    assert.equal(r.rejected, false);
  });
  test(`a bare [DONE] after message_stop still completes for ${format}`, async () => {
    const wire = prefix() + event("message_stop", { type: "message_stop" }) + "data: [DONE]\n\n";
    const r = await run(wire, format, { chunk: 1 });
    assert.match(r.output, success);
    assert.deepEqual(r.statuses, [200], JSON.stringify(r));
    assert.deepEqual(r.errors, []);
    assert.equal(r.rejected, false);
  });
  test(`a bare error sharing the [DONE] frame is no success for ${format}`, async () => {
    const wire = prefix() + event("message_stop", { type: "message_stop" });
    const r = await run(wire + '{"error":{"message":"busy"}}\ndata: [DONE]\n\n', format);
    assert.ok(!r.statuses.includes(200), JSON.stringify(r));
    assert.deepEqual(r.errors, ["invalid_sse_payload"]);
  });
  for (const [label, cut] of [
    ["before message_delta", prefix().split("event: message_delta")[0]],
    ["after message_delta", prefix()],
  ]) {
    // [DONE] says nothing about a Claude turn: the end of the connection decides.
    test(`a stream cut ${label} ends the same with and without [DONE] for ${format}`, async () => {
      const [bare, marked] = [
        await run(cut, format, { chunk: 1 }),
        await run(cut + "data: [DONE]\n\n", format, { chunk: 1 }),
      ].map(({ output, statuses, errors, rejected }) => ({
        statuses,
        errors,
        rejected,
        hasText: output.includes("héllo"),
        ends: output.match(/"finish_reason":"\w+"|event: response\.(?:completed|failed)/g),
      }));
      assert.deepEqual(marked, bare);
      assert.equal(marked.hasText, true);
      if (format === FORMATS.OPENAI && label === "after message_delta") {
        // Only the closing event is missing: the turn already gave its stop reason.
        assert.deepEqual(marked.ends, ['"finish_reason":"stop"']);
        return;
      }
      assert.doesNotMatch(JSON.stringify(marked.ends), /stop|tool_calls/);
    });
  }
  for (const nl of ["\n", "\r\n", "\r"]) {
    test(`genuine Claude stop ${JSON.stringify(nl)} with fragmented UTF-8 for ${format}`, async () => {
      const r = await run(
        prefix(nl) + event("message_stop", { type: "message_stop" }, nl),
        format,
        { chunk: 1 }
      );
      assert.match(r.output, success);
      assert.match(r.output, /héllo/);
      assert.ok(r.statuses.includes(200), JSON.stringify(r));
      assert.deepEqual(r.errors, []);
      assert.equal(r.rejected, false);
    });
  }
  test(`upstream Claude error preserved for ${format}`, async () => {
    const r = await run(
      prefix() +
        event("error", {
          type: "error",
          error: { type: "overloaded_error", message: "unavailable" },
        }),
      format
    );
    assert.doesNotMatch(r.output, /response\.completed|"finish_reason":"stop"/);
    assert.ok(!r.statuses.includes(200), JSON.stringify(r));
    assert.ok(r.errors.length || r.rejected, JSON.stringify(r));
  });
  test(`transport failure not success for ${format}`, async () => {
    const r = await run(prefix(), format, { fail: true });
    assert.equal(r.rejected, true);
    assert.doesNotMatch(r.output, success);
    assert.ok(!r.statuses.includes(200));
  });
}

for (const format of [FORMATS.OPENAI, FORMATS.OPENAI_RESPONSES]) {
  test(`complete final event without a trailing blank delimiter still completes for ${format}`, async () => {
    const r = await run(prefix() + 'event: message_stop\ndata: {"type":"message_stop"}\n', format, {
      chunk: 1,
    });
    assert.match(r.output, success, JSON.stringify(r));
    assert.ok(r.statuses.includes(200), JSON.stringify(r));
  });
}

// --- Claude-format clients: the native-EOF guard applies ---
const claudeSuccess = /event: message_stop/;

for (const [label, ending, expectCode] of [
  ["spoof ping", event("ping", { type: "message_stop" }), "invalid_sse_payload"],
  ["wrong type", event("message_stop", { type: "ping" }), "invalid_sse_payload"],
  ["malformed", 'event: message_stop\ndata: {"type":"message_stop"\n\n', "invalid_sse_payload"],
  [
    "multi-data smuggling",
    'event: ping\ndata: {"type":"message_stop"}\ndata: {}\n\n',
    "invalid_sse_payload",
  ],
  [
    "whitespace-only split",
    'event: ping\n \ndata: {"type":"message_stop"}\n\n',
    "invalid_sse_payload",
  ],
  ["tab-only split", 'event: ping\n\t\ndata: {"type":"message_stop"}\n\n', "invalid_sse_payload"],
  [
    "incomplete terminal frame",
    'event: message_stop\ndata: {"type":"message_stop"',
    "stream_early_eof",
  ],
] as const) {
  test(`claude client: ${label} never publishes a success terminal`, async () => {
    const r = await run(prefix() + ending, FORMATS.CLAUDE, { chunk: 1 });
    assert.doesNotMatch(r.output, claudeSuccess, JSON.stringify(r));
    assert.ok(!r.statuses.includes(200), JSON.stringify(r));
    assert.deepEqual(r.errors, [expectCode], JSON.stringify(r));
  });
}

test("claude client: cut stream publishes no success terminal", async () => {
  // The disconnect-aware handler synthesizes the honest max_tokens terminal;
  // the transform itself must not publish message_stop for a cut stream.
  const r = await run(prefix(), FORMATS.CLAUDE, { chunk: 1 });
  assert.doesNotMatch(r.output, claudeSuccess, JSON.stringify(r));
  assert.ok(!r.output.includes("[DONE]"), JSON.stringify(r));
});

test("claude client: genuine stop is terminal for LF, CRLF and CR", async () => {
  for (const nl of ["\n", "\r\n", "\r"]) {
    const r = await run(
      prefix(nl) + event("message_stop", { type: "message_stop" }, nl),
      FORMATS.CLAUDE,
      { chunk: 1 }
    );
    assert.match(r.output, claudeSuccess, JSON.stringify(r));
    assert.deepEqual(r.statuses, [200], JSON.stringify(r));
    assert.deepEqual(r.errors, [], JSON.stringify(r));
    assert.equal(r.rejected, false);
  }
});

test("claude client: legacy data-only stop completes", async () => {
  const r = await run(prefix() + 'data: {"type":"message_stop"}\n\n', FORMATS.CLAUDE, {
    chunk: 1,
  });
  assert.match(r.output, claudeSuccess, JSON.stringify(r));
  assert.match(r.output, /héllo/);
  assert.deepEqual(r.statuses, [200], JSON.stringify(r));
  assert.deepEqual(r.errors, [], JSON.stringify(r));
});

test("claude client: complete stop without trailing blank delimiter completes", async () => {
  const r = await run(
    prefix() + 'event: message_stop\ndata: {"type":"message_stop"}\n',
    FORMATS.CLAUDE,
    { chunk: 1 }
  );
  assert.match(r.output, claudeSuccess, JSON.stringify(r));
  assert.deepEqual(r.statuses, [200], JSON.stringify(r));
});

test("claude client: genuine empty line still delimits independent named frames", async () => {
  const r = await run(
    prefix() + 'event: ping\n\ndata: {"type":"message_stop"}\n\n',
    FORMATS.CLAUDE,
    {
      chunk: 1,
    }
  );
  assert.match(r.output, claudeSuccess, JSON.stringify(r));
  assert.equal(r.rejected, false);
});

test("named mismatch fails without publishing a terminal while upstream stays open", async () => {
  let controller!: ReadableStreamDefaultController<Uint8Array>;
  let cancelled = false;
  const input = new ReadableStream<Uint8Array>({
    start(c) {
      controller = c;
    },
    cancel() {
      cancelled = true;
    },
  });
  const statuses: number[] = [];
  const errors: string[] = [];
  const transform = createSSEStream({
    targetFormat: FORMATS.CLAUDE,
    sourceFormat: FORMATS.CLAUDE,
    pendingRequestId: false,
    onComplete: (result) => {
      statuses.push(result.status);
    },
    onFailure: (result) => {
      errors.push(result.code ?? "");
      return true;
    },
  });
  const reader = input.pipeThrough(transform).getReader();
  controller.enqueue(new TextEncoder().encode(prefix() + event("ping", { type: "message_stop" })));
  let output = "";
  for (;;) {
    const result = await reader.read();
    if (result.done) break;
    output += new TextDecoder().decode(result.value);
  }
  assert.doesNotMatch(output, success);
  assert.match(output, /error|response\.failed/);
  assert.deepEqual(errors, ["invalid_sse_payload"]);
  assert.ok(!statuses.includes(200));
  if (!cancelled) controller.close();
});

test("consumer cancellation cancels the real upstream", async () => {
  let cancelled = false;
  let notify!: () => void;
  const cancellation = new Promise<void>((resolve) => {
    notify = resolve;
  });
  const input = new ReadableStream<Uint8Array>({
    start(c) {
      c.enqueue(new TextEncoder().encode(prefix()));
    },
    cancel() {
      cancelled = true;
      notify();
    },
  });
  const reader = input
    .pipeThrough(
      createSSEStream({
        targetFormat: FORMATS.CLAUDE,
        sourceFormat: FORMATS.OPENAI,
        pendingRequestId: false,
      })
    )
    .getReader();
  assert.equal((await reader.read()).done, false);
  await reader.cancel("client disconnected");
  await cancellation;
  assert.equal(cancelled, true);
});

test("non-Claude OpenAI stream still completes", async () => {
  const r = await run(
    'data: {"id":"x","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":"ok"},"finish_reason":null}]}\n\ndata: {"id":"x","object":"chat.completion.chunk","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}\n\ndata: [DONE]\n\n',
    FORMATS.OPENAI_RESPONSES,
    { target: FORMATS.OPENAI }
  );
  assert.match(r.output, /response\.completed/);
  assert.ok(r.statuses.includes(200), JSON.stringify(r));
});

test("replay_00fa3c0 disputed passthrough is not silently lost as success", async () => {
  const disputed = event("ping", { type: "message_stop" });
  const r = await run(
    prefix() + disputed + event("message_stop", { type: "message_stop" }),
    FORMATS.CLAUDE,
    { chunk: 1 }
  );
  assert.ok(
    r.output.includes(disputed) ||
      (r.errors.length > 0 &&
        !r.statuses.includes(200) &&
        /"error"|response\.failed/.test(r.output)),
    JSON.stringify(r)
  );
});

test("replay_00fa3c0 two JSON data lines cannot disappear on success", async () => {
  const frame =
    'event: content_block_delta\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"A"}}\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"B"}}\n\n';
  const r = await run(
    prefix() + frame + event("message_stop", { type: "message_stop" }),
    FORMATS.OPENAI,
    { chunk: 1 }
  );
  assert.ok(
    (r.output.includes("A") && r.output.includes("B")) ||
      (r.errors.length > 0 && !r.statuses.includes(200)),
    JSON.stringify(r)
  );
});

test("fragmented multiline Claude JSON translates its content", async () => {
  const frame =
    'event: content_block_delta\ndata: {"type":"content_block_delta",\ndata: "index":0,"delta":{"type":"text_delta","text":"MULTI"}}\n\n';
  const r = await run(
    prefix() + frame + event("message_stop", { type: "message_stop" }),
    FORMATS.OPENAI,
    { chunk: 1 }
  );
  assert.match(r.output, /MULTI/);
  assert.ok(r.statuses.includes(200), JSON.stringify(r));
});
