/**
 * Regression tests for event-loop stalls during long OpenAI→OpenAI
 * SSE passthrough streams.
 *
 * The stall mechanism: a fast upstream resolves every write as a microtask, so
 * the transform loop processed a whole multi-thousand-chunk stream in ONE
 * macrotask — timers (healthzLag's stall recorder) and incoming HTTP starved.
 * Fix: the transform yields one macrotask per timed window; plus three
 * per-chunk bookkeeping costs were removed/rewired.
 */
import { describe, it, after } from "node:test";
import assert from "node:assert";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { createStructuredSSECollector } from "../../open-sse/utils/streamPayloadCollector.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import {
  trackPendingRequest,
  updatePendingRequestStreamChunksById,
  getPendingRetainedBytes,
  getInflightRequestCount,
  clearPendingRequests,
} from "../../src/lib/usage/usageHistory.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

function buildChatStream(nChunks: number, deltaChars = 8): string {
  const parts: string[] = [];
  for (let i = 0; i < nChunks; i++) {
    parts.push(
      `data: ${JSON.stringify({
        id: "chatcmpl-t",
        object: "chat.completion.chunk",
        created: 1_700_000_000,
        model: "t",
        choices: [{ index: 0, delta: { content: "x".repeat(deltaChars) }, finish_reason: null }],
      })}\n\n`
    );
  }
  parts.push(
    `data: ${JSON.stringify({
      id: "chatcmpl-t",
      object: "chat.completion.chunk",
      created: 1_700_000_000,
      model: "t",
      choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
      usage: { prompt_tokens: 10, completion_tokens: nChunks, total_tokens: 10 + nChunks },
    })}\n\n`
  );
  parts.push("data: [DONE]\n\n");
  return parts.join("");
}

async function driveStream(
  text: string,
  onDone: () => void
): Promise<{ received: number; text: string }> {
  const stream = createSSEStream({
    mode: "passthrough",
    clientResponseFormat: "openai",
    provider: "t",
    model: "t",
    body: { model: "t", messages: [{ role: "user", content: "hi" }] },
    onComplete: onDone,
  });
  const writer = stream.writable.getWriter();
  const reader = stream.readable.getReader();
  const enc = new TextEncoder();
  const dec = new TextDecoder();
  const received = (async () => {
    let n = 0;
    let out = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      n += value?.byteLength ?? 0;
      out += value ? dec.decode(value, { stream: true }) : "";
    }
    return { received: n, text: out };
  })();
  // Feed in small segments so a pre-fix loop can only resolve microtasks — the
  // same starvation shape as a fast loopback upstream.
  const SEG = 4096;
  for (let off = 0; off < text.length; off += SEG) {
    await writer.write(enc.encode(text.slice(off, off + SEG)));
  }
  await writer.close();
  return received;
}

describe("stream transform yields the event loop", () => {
  it("lets a macrotask timer fire during a long stream burst", async () => {
    let ticks = 0;
    const timer = setInterval(() => {
      ticks += 1;
    }, 5);
    try {
      const text = buildChatStream(20_000, 8); // ~1.2 MB, way past any burst window
      const t0 = performance.now();
      const { received } = await driveStream(text, () => {});
      const elapsed = performance.now() - t0;
      assert.ok(received > 0, "stream must forward bytes");
      // The fix yields at least every 4 ms of transform wall time; the timer
      // must have been served repeatedly. Pre-fix this is 0 ticks for the
      // whole burst (elapsed == stall).
      const minTicks = Math.max(1, Math.floor(elapsed / 50));
      assert.ok(
        ticks >= minTicks,
        `macrotask timer starved: ${ticks} ticks over ${Math.round(elapsed)} ms (want >= ${minTicks})`
      );
    } finally {
      clearInterval(timer);
    }
  });

  it("forwards every content delta while yielding", async () => {
    const text = buildChatStream(3_000, 8);
    const { text: out } = await driveStream(text, () => {});
    // The passthrough may append a synthesized trailing usage-only chunk, so
    // raw byte equality is wrong — assert the 3,000 upstream data frames all
    // arrived intact and in order instead.
    const dataFrames = out.split("\n\n").filter((f) => f.startsWith("data: "));
    assert.strictEqual(dataFrames.length, 3_002, "all content+finish+[DONE] frames forwarded");
    let contentDeltas = 0;
    for (const frame of dataFrames) {
      const payload = frame.slice(6);
      if (payload === "[DONE]") continue;
      const parsed = JSON.parse(payload);
      if (parsed.choices?.[0]?.delta?.content) contentDeltas += 1;
    }
    assert.strictEqual(contentDeltas, 3_000, "every content delta reached the client intact");
  });
});

type StreamMode = "passthrough" | "translate";

function openStream(mode: StreamMode) {
  const stream =
    mode === "passthrough"
      ? createSSEStream({
          mode: "passthrough",
          clientResponseFormat: "openai",
          provider: "t",
          model: "t",
          body: { model: "t", messages: [{ role: "user", content: "hi" }] },
        })
      : createSSEStream({
          mode: "translate",
          targetFormat: FORMATS.OPENAI,
          sourceFormat: FORMATS.OPENAI_RESPONSES,
          provider: "openai",
          model: "t",
          body: { input: "hi" },
        });
  return { writer: stream.writable.getWriter(), reader: stream.readable.getReader() };
}

const contentFrame = (s: string) =>
  new TextEncoder().encode(
    `data: ${JSON.stringify({
      id: "chatcmpl-t",
      object: "chat.completion.chunk",
      created: 1_700_000_000,
      model: "t",
      choices: [{ index: 0, delta: { content: s }, finish_reason: null }],
    })}\n\n`
  );

// Captured before any test mocks timers, so it can bound a pending promise
// while the stream's own setTimeout/setImmediate are on the fake clock.
const realSetTimeout = globalThis.setTimeout;
const PENDING = Symbol("pending");
function settledWithin<T>(p: Promise<T>, ms: number): Promise<T | typeof PENDING> {
  return Promise.race([
    p,
    new Promise<typeof PENDING>((r) => realSetTimeout(() => r(PENDING), ms)),
  ]);
}
const FAKE_TIMERS = {
  apis: ["Date", "setTimeout", "setImmediate"],
  now: 1_800_000_000_000,
} as const;

for (const mode of ["passthrough", "translate"] as const) {
  describe(`stream yield window (${mode})`, () => {
    it("forwards the first frame without yielding", async (t) => {
      // Frozen clock far past 0 with every yield primitive faked: if the window
      // started at 0, the first chunk would yield and never be released.
      t.mock.timers.enable({ ...FAKE_TIMERS, apis: [...FAKE_TIMERS.apis] });
      const { writer, reader } = openStream(mode);
      try {
        const write = writer.write(contentFrame("first"));
        const first = await settledWithin(reader.read(), 1000);
        assert.notStrictEqual(first, PENDING, "first frame must not wait on a yield");
        assert.notStrictEqual(await settledWithin(write, 1000), PENDING);
      } finally {
        t.mock.timers.reset();
        await reader.cancel().catch(() => {});
      }
    });

    it("yields on a fake-clock-drivable macrotask once the window has passed", async (t) => {
      t.mock.timers.enable({ ...FAKE_TIMERS, apis: [...FAKE_TIMERS.apis] });
      const { writer, reader } = openStream(mode);
      try {
        await writer.write(contentFrame("first"));
        await reader.read();
        // Drain anything else the first chunk produced (e.g. translate preamble).
        while ((await settledWithin(reader.read(), 20)) !== PENDING);

        t.mock.timers.tick(10); // past the 4 ms window
        const write = writer.write(contentFrame("second"));
        assert.strictEqual(
          await settledWithin(write, 50),
          PENDING,
          "transform must wait on the yield"
        );
        t.mock.timers.tick(1); // the fake clock releases the yield
        assert.notStrictEqual(
          await settledWithin(write, 1000),
          PENDING,
          "tick must release the yield"
        );
      } finally {
        t.mock.timers.reset();
        await reader.cancel().catch(() => {});
      }
    });
  });
}

describe("collector skips jsonLength past the cap", () => {
  it("drops post-cap events without walking them and still summarizes their deltas", () => {
    const collector = createStructuredSSECollector({
      maxEvents: 3,
      format: "openai",
      fallbackModel: "t",
    });
    const chunk = (s: string) => ({
      id: "x",
      object: "chat.completion.chunk",
      choices: [{ index: 0, delta: { content: s }, finish_reason: null }],
    });
    for (let i = 0; i < 3; i++) collector.push(chunk(`pre-${i};`));

    // Only jsonLength walks this extra field; the reducer never reads it. A
    // read means the capped push fell through to the O(payload) size walk.
    let probeReads = 0;
    const postCap = chunk("UNIQUE-AFTER-CAP");
    Object.defineProperty(postCap, "probe", {
      enumerable: true,
      get() {
        probeReads += 1;
        return "x".repeat(64);
      },
    });
    collector.push(postCap);

    assert.strictEqual(probeReads, 0, "capped push must take the early return");
    const built = collector.build(collector.getSummary()) as Record<string, unknown>;
    assert.strictEqual(built._truncated, true, "cap must mark the payload truncated");
    assert.strictEqual(built._droppedEvents, 1, "the post-cap event must be counted as dropped");
    const summary = built.summary as { choices?: [{ message?: { content?: string } }] };
    assert.strictEqual(
      summary?.choices?.[0]?.message?.content,
      "pre-0;pre-1;pre-2;UNIQUE-AFTER-CAP",
      "the post-cap delta must still reach the summary"
    );
  });
});

describe("pending-request stream-chunk accounting", () => {
  after(() => {
    clearPendingRequests();
    resetDbInstance();
  });

  it("tracks retained bytes consistently across repeated syncs (delta accounting)", () => {
    clearPendingRequests();
    const before = getPendingRetainedBytes();
    const id = trackPendingRequest("t-model", "t-provider", "t-conn", true, {
      clientEndpoint: "/v1/chat/completions",
    }) as string;
    assert.ok(id, "pending request must be tracked");
    const afterTrack = getPendingRetainedBytes();
    assert.ok(afterTrack > before, "tracking must charge the new detail");

    const chunks = { provider: [] as string[] };
    for (let sync = 0; sync < 5; sync++) {
      for (let i = 0; i < 50; i++) chunks.provider.push(`[12:00:00.000] data: chunk-${sync}-${i}`);
      assert.strictEqual(updatePendingRequestStreamChunksById(id, chunks), true);
    }
    const withChunks = getPendingRetainedBytes();
    assert.ok(withChunks > afterTrack, "stream chunks must be charged");

    // Clearing returns to (roughly) the pre-chunk level — delta accounting must
    // not leak or double-count across syncs.
    updatePendingRequestStreamChunksById(id, null);
    const afterClear = getPendingRetainedBytes();
    assert.ok(
      afterClear < withChunks,
      `clearing chunks must release bytes (${afterClear} < ${withChunks})`
    );
    clearPendingRequests();
  });

  it("getInflightRequestCount reflects live pending requests (healthz sampler)", () => {
    clearPendingRequests();
    const base = getInflightRequestCount();
    const id = trackPendingRequest("t-model", "t-provider", "t-conn", true, {
      clientEndpoint: "/v1/chat/completions",
    }) as string;
    assert.strictEqual(getInflightRequestCount(), base + 1);
    updatePendingRequestStreamChunksById(id, { provider: ["data: x"] });
    assert.strictEqual(getInflightRequestCount(), base + 1, "chunk sync must not change count");
    clearPendingRequests();
    assert.strictEqual(getInflightRequestCount(), base);
  });
});
