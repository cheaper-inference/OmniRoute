import { z } from "zod";
import test from "node:test";
import assert from "node:assert/strict";

const { createSseHeartbeatTransform } = await import("../../open-sse/utils/sseHeartbeat.ts");

interface FakeInterval {
  callback: (...args: unknown[]) => unknown;
  args: unknown[];
  delay: number;
  cleared: boolean;
}

async function withFakeIntervals(fn: (intervals: FakeInterval[]) => Promise<void>) {
  const intervals: FakeInterval[] = [];
  const start = test.mock.method(
    globalThis,
    "setInterval",
    (callback: FakeInterval["callback"], delay = 0, ...args: unknown[]) => {
      const interval = { callback, delay, args, cleared: false };
      intervals.push(interval);
      return interval;
    }
  );
  const stop = test.mock.method(globalThis, "clearInterval", (handle: unknown) => {
    const interval = intervals.find((entry) => entry === handle);
    if (interval) interval.cleared = true;
  });
  try {
    await fn(intervals);
  } finally {
    stop.mock.restore();
    start.mock.restore();
  }
}

function decodeChunk(value: string | Uint8Array) {
  return typeof value === "string" ? value : new TextDecoder().decode(value);
}

async function withSseCommentsOn(fn: () => Promise<void>) {
  const prev = process.env.OMNIROUTE_SSE_COMMENTS;
  process.env.OMNIROUTE_SSE_COMMENTS = "on";
  try {
    return await fn();
  } finally {
    if (prev === undefined) delete process.env.OMNIROUTE_SSE_COMMENTS;
    else process.env.OMNIROUTE_SSE_COMMENTS = prev;
  }
}

test("createSseHeartbeatTransform emits SSE comments while preserving stream output", async () => {
  await withSseCommentsOn(() =>
    withFakeIntervals(async (intervals) => {
      const transform = createSseHeartbeatTransform({ intervalMs: 250 });
      const writer = transform.writable.getWriter();
      const reader = transform.readable.getReader();
      const emitted: string[] = [];
      const pump = (async () => {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          emitted.push(decodeChunk(value));
        }
      })();

      await writer.write(new TextEncoder().encode('data: {"chunk":"one"}\n\n'));

      assert.equal(intervals.length, 1);
      assert.equal(intervals[0].delay, 250);

      await intervals[0].callback(...intervals[0].args);
      await writer.close();
      await pump;

      assert.equal(emitted[0], 'data: {"chunk":"one"}\n\n');
      assert.match(emitted[1], /^: keepalive /);
      assert.equal(intervals[0].cleared, true);
    })
  );
});

test("createSseHeartbeatTransform clears the interval when aborted", async () => {
  await withSseCommentsOn(() =>
    withFakeIntervals(async (intervals) => {
      const controller = new AbortController();
      const transform = createSseHeartbeatTransform({ signal: controller.signal });
      const reader = transform.readable.getReader();
      const writer = transform.writable.getWriter();

      assert.equal(intervals.length, 1);
      assert.equal(intervals[0].cleared, false);

      controller.abort();
      assert.equal(intervals[0].cleared, true);

      await writer.close();
      await reader.cancel();
    })
  );
});

const { shapeForClientFormat } = await import("../../open-sse/utils/sseHeartbeat.ts");

test("shape: anthropic-ping emits event: ping with empty JSON data", async () => {
  await withFakeIntervals(async (intervals) => {
    const transform = createSseHeartbeatTransform({ intervalMs: 100, shape: "anthropic-ping" });
    const writer = transform.writable.getWriter();
    const reader = transform.readable.getReader();
    const emitted: string[] = [];
    const pump = (async () => {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        emitted.push(decodeChunk(value));
      }
    })();

    await intervals[0].callback(...intervals[0].args);
    await writer.close();
    await pump;

    assert.equal(emitted[0], 'event: ping\ndata: {"type":"ping"}\n\n');
  });
});

test("shape: openai-chunk emits valid chat.completion.chunk without application choices", async () => {
  await withFakeIntervals(async (intervals) => {
    const transform = createSseHeartbeatTransform({
      intervalMs: 100,
      shape: "openai-chunk",
      chunkId: "custom-heartbeat",
      chunkModel: "custom-model",
    });
    const writer = transform.writable.getWriter();
    const reader = transform.readable.getReader();
    const emitted: string[] = [];
    const pump = (async () => {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        emitted.push(decodeChunk(value));
      }
    })();

    await intervals[0].callback(...intervals[0].args);
    await writer.close();
    await pump;

    assert.ok(emitted[0].startsWith("data: "), `expected data: prefix, got: ${emitted[0]}`);
    assert.ok(emitted[0].endsWith("\n\n"), "expected trailing \n\n");
    const jsonStr = emitted[0].slice("data: ".length, -"\n\n".length);
    const json = z
      .object({
        object: z.string(),
        choices: z.array(z.unknown()),
        id: z.string(),
        model: z.string(),
        created: z.number(),
      })
      .parse(JSON.parse(jsonStr));
    assert.equal(json.object, "chat.completion.chunk");
    assert.deepEqual(json.choices, []);
    assert.equal(json.id, "custom-heartbeat");
    assert.equal(json.model, "custom-model");
    assert.ok(Number.isInteger(json.created), "heartbeat timestamp remains a JSON integer");
  });
});

test("shape: openai-responses-in-progress emits response.in_progress data event", async () => {
  await withFakeIntervals(async (intervals) => {
    const transform = createSseHeartbeatTransform({
      intervalMs: 100,
      shape: "openai-responses-in-progress",
    });
    const writer = transform.writable.getWriter();
    const reader = transform.readable.getReader();
    const emitted: string[] = [];
    const pump = (async () => {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        emitted.push(decodeChunk(value));
      }
    })();

    await intervals[0].callback(...intervals[0].args);
    await writer.close();
    await pump;

    // #14330 / #15202: the frame now carries a required `sequence_number`, a
    // `response` object, and a STRING `response.id` so a strict Responses decoder
    // does not abort on it.
    // #17825: the frame is now a complete Response (created_at/model/output/object).
    assert.match(emitted[0], /^data: .*\n\n$/s);
    const parsed = z
      .object({
        type: z.string(),
        sequence_number: z.number(),
        response: z.object({
          id: z.string(),
          status: z.string(),
          object: z.string(),
          created_at: z.number(),
          model: z.string(),
          output: z.array(z.unknown()),
        }),
      })
      .parse(JSON.parse(emitted[0].slice("data: ".length)));
    assert.equal(parsed.type, "response.in_progress");
    assert.equal(parsed.sequence_number, 1);
    assert.equal(parsed.response.id, "resp_keepalive_omniroute");
    assert.equal(parsed.response.status, "in_progress");
    assert.equal(parsed.response.object, "response");
    assert.equal(typeof parsed.response.created_at, "number");
    assert.equal(typeof parsed.response.model, "string");
    assert.deepEqual(parsed.response.output, []);
  });
});

test("shape default is comment (back-compat)", async () => {
  await withSseCommentsOn(() =>
    withFakeIntervals(async (intervals) => {
      const transform = createSseHeartbeatTransform({ intervalMs: 100 });
      const writer = transform.writable.getWriter();
      const reader = transform.readable.getReader();
      const emitted: string[] = [];
      const pump = (async () => {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          emitted.push(decodeChunk(value));
        }
      })();

      await intervals[0].callback(...intervals[0].args);
      await writer.close();
      await pump;

      assert.match(emitted[0], /^: keepalive /);
    })
  );
});

test("intervalMs <= 0 returns passthrough (no setInterval, no heartbeat)", async () => {
  await withFakeIntervals(async (intervals) => {
    const transform = createSseHeartbeatTransform({ intervalMs: 0 });
    const writer = transform.writable.getWriter();
    const reader = transform.readable.getReader();
    const emitted: string[] = [];
    const pump = (async () => {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        emitted.push(decodeChunk(value));
      }
    })();

    assert.equal(intervals.length, 0);

    await writer.write(new TextEncoder().encode('data: {"chunk":"x"}\n\n'));
    await writer.close();
    await pump;

    assert.equal(emitted.length, 1);
    assert.equal(emitted[0], 'data: {"chunk":"x"}\n\n');
  });
});

test("shapeForClientFormat maps formats correctly", () => {
  assert.equal(shapeForClientFormat("claude"), "anthropic-ping");
  assert.equal(shapeForClientFormat("openai"), "openai-chunk");
  assert.equal(shapeForClientFormat("openai-responses"), "openai-responses-in-progress");
  assert.equal(shapeForClientFormat("gemini"), "comment");
  assert.equal(shapeForClientFormat(undefined), "comment");
  assert.equal(shapeForClientFormat(null), "comment");
});

test("no shape collides with stream.ts event: keepalive strip regex", async () => {
  const shapes = [
    "comment",
    "anthropic-ping",
    "openai-chunk",
    "openai-responses-in-progress",
  ] as const;
  for (const shape of shapes) {
    await withSseCommentsOn(() =>
      withFakeIntervals(async (intervals) => {
        const transform = createSseHeartbeatTransform({
          intervalMs: 100,
          shape,
        });
        const writer = transform.writable.getWriter();
        const reader = transform.readable.getReader();
        const emitted: string[] = [];
        const pump = (async () => {
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            emitted.push(decodeChunk(value));
          }
        })();

        await intervals[0].callback(...intervals[0].args);
        await writer.close();
        await pump;

        const lines = emitted[0].split("\n");
        for (const line of lines) {
          assert.doesNotMatch(
            line.trim(),
            /^event:\s*keepalive\b/i,
            `shape ${shape} produced forbidden line: ${line}`
          );
        }
      })
    );
  }
});
