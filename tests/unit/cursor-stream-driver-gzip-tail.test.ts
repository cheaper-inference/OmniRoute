/**
 * driveCursorH2 gunzips a compressed Connect frame asynchronously. When the server ended the
 * stream right after such a frame, `onEnd` set `settled = true` while the scan was still waiting
 * for gunzip, and the scan then dropped the frame it had already received (silent tail loss).
 * The driver must finish the running scan before it settles on the h2 `end` event.
 */
import assert from "node:assert/strict";
import { PassThrough } from "node:stream";
import { gzipSync } from "node:zlib";
import test from "node:test";

import { classifyCursorError } from "../../open-sse/executors/cursor/cursorErrors.ts";
import { driveCursorH2 } from "../../open-sse/executors/cursor/streamDriver.ts";

const frame = (payload: Buffer, flag = 0) => {
  const header = Buffer.alloc(5);
  header[0] = flag;
  header.writeUInt32BE(payload.length, 1);
  return Buffer.concat([header, payload]);
};

const gzip = (text: string, flag = 1) => frame(gzipSync(Buffer.from(text)), flag);
/** Connect ends a good stream with flag 0x02 and `{}`. */
const END = frame(Buffer.from("{}"), 2);

type Ctx = Parameters<typeof driveCursorH2>[1];

/** A real Readable (same `data` / `end` ordering as the h2 stream); the server writes, then ends. */
async function drive(frames: Buffer[], endDelayMs = 0) {
  const req = Object.assign(new PassThrough(), { close() {} });
  const client = { close() {} };
  const ctx: Ctx = { endReason: null, leftoverBytes: Buffer.alloc(0), unknownExecField: null };
  const seen: string[] = [];
  const task = driveCursorH2(
    {
      req: req as unknown as import("node:http2").ClientHttp2Stream,
      client: client as unknown as import("node:http2").ClientHttp2Session,
      initialBytes: Buffer.alloc(0),
    },
    ctx,
    {
      debugEnabled: false,
      debugLog() {},
      onFrame(payload) {
        seen.push(payload.toString("utf8"));
      },
    }
  );
  for (const f of frames) req.write(f);
  if (endDelayMs > 0) await new Promise((resolve) => setTimeout(resolve, endDelayMs));
  req.end();
  await task;
  return { seen, ctx };
}

test("a plain final frame sent right before the stream end is delivered", async () => {
  const { seen, ctx } = await drive([
    frame(Buffer.from("first ")),
    frame(Buffer.from("LAST")),
    END,
  ]);
  assert.deepEqual(seen, ["first ", "LAST"]);
  assert.equal(ctx.endReason, "server_end");
});

test("gzip frames sent right before the stream end are all delivered in order", async () => {
  const { seen, ctx } = await drive([gzip("one "), gzip("two "), gzip("three"), END]);
  assert.deepEqual(seen, ["one ", "two ", "three"]);
  assert.equal(ctx.endReason, "server_end");
});

test("a gzip frame is delivered when the stream ends later", async () => {
  const { seen } = await drive([gzip("LAST"), END], 30);
  assert.deepEqual(seen, ["LAST"]);
});

test("a gzip end-of-stream error sent right before the stream end is reported", async () => {
  const trailer = JSON.stringify({ error: { code: "resource_exhausted", message: "slow down" } });
  await assert.rejects(drive([frame(Buffer.from("text")), gzip(trailer, 3)]), (error: Error) => {
    assert.equal(classifyCursorError(error.message).status, 429);
    return true;
  });
});

test("a corrupt gzip frame right before the stream end fails instead of ending quietly", async () => {
  await assert.rejects(drive([frame(Buffer.from("not gzip data"), 1)]), /frame decode failed/);
});
