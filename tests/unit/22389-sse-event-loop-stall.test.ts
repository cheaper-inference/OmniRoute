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

describe("collector skips jsonLength past the cap", () => {
  it("keeps counting drops without walking capped payloads and keeps the summary live", () => {
    const collector = createStructuredSSECollector({
      maxBytes: 4096,
      maxEvents: 2000,
      format: "openai",
      fallbackModel: "t",
    });
    // Push enough to blow past the 4 KB cap, then keep pushing — the post-cap
    // pushes must be O(1) drops, and getSummary() must still reflect them.
    const chunk = (s: string) => ({
      id: "x",
      object: "chat.completion.chunk",
      choices: [{ index: 0, delta: { content: s }, finish_reason: null }],
    });
    for (let i = 0; i < 200; i++) collector.push(chunk("y".repeat(64)));
    const built = collector.build(collector.getSummary()) as Record<string, unknown>;
    assert.strictEqual(built._truncated, true, "cap must mark the payload truncated");
    assert.ok(
      typeof built._droppedEvents === "number" && built._droppedEvents > 0,
      "dropped events must still be counted after the cap"
    );
    const summary = built.summary as { choices?: [{ message?: { content?: string } }] };
    assert.ok(
      summary?.choices?.[0]?.message?.content?.includes("yyy"),
      "live reducer summary must include post-cap chunks"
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
