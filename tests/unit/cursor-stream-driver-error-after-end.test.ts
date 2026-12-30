/**
 * The h2 `end` event means every byte of the reply has arrived. When it comes while driveCursorH2
 * still gunzips a frame, the driver waits for that frame. A connection error in that window (the
 * server resets the stream right after ending it) must not discard what was already received.
 */
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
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

type Ctx = Parameters<typeof driveCursorH2>[1];

function start() {
  const req = Object.assign(new EventEmitter(), { close() {}, resume() {}, pause() {} });
  // The h2 opener keeps its own error listener for the life of the stream.
  req.on("error", () => {});
  const ctx: Ctx = { endReason: null, leftoverBytes: Buffer.alloc(0), unknownExecField: null };
  const seen: string[] = [];
  const task = driveCursorH2(
    {
      req: req as unknown as import("node:http2").ClientHttp2Stream,
      client: { close() {} } as unknown as import("node:http2").ClientHttp2Session,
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
  return { req, ctx, seen, task };
}

const text = (value: string) => frame(Buffer.from(value));
const gzip = (value: string, flag = 1) => frame(gzipSync(Buffer.from(value)), flag);
const reset = () => new Error("Stream closed with error code NGHTTP2_INTERNAL_ERROR");

test("a reset right after the stream end keeps the complete answer", async () => {
  const { req, ctx, seen, task } = start();
  req.emit("data", Buffer.concat([text("whole "), gzip("answer"), gzip("{}", 3)]));
  req.emit("end");
  req.emit("error", reset());
  await task;
  assert.deepEqual(seen, ["whole ", "answer"]);
  assert.equal(ctx.endReason, "server_end");
});

test("a reset right after the stream end still reports the quota error", async () => {
  const { req, task } = start();
  const trailer = JSON.stringify({ error: { code: "resource_exhausted", message: "slow down" } });
  req.emit("data", gzip(trailer, 3));
  req.emit("end");
  req.emit("error", reset());
  await assert.rejects(task, (error: Error) => {
    assert.equal(classifyCursorError(error.message).status, 429);
    return true;
  });
});

test("a connection error before the stream end still fails the turn", async () => {
  const { req, task } = start();
  req.emit("data", gzip("partial"));
  req.emit("error", reset());
  await assert.rejects(task, /NGHTTP2_INTERNAL_ERROR/);
});
