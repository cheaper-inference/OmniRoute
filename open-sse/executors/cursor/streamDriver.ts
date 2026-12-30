import * as fs from "node:fs";
import * as zlib from "node:zlib";
import { promisify } from "node:util";

import { projectCursorError } from "./errorProjection.ts";
import type { McpToolDefinition } from "../../utils/cursorAgentProtobuf.ts";
import type { CursorClientPlatform, CursorTodoHistoryItem } from "./builtinToolBridge.ts";

const gunzipAsync = promisify(zlib.gunzip);

// Phase 8: max wall-clock time before we give up on the upstream and abort
// the stream. Cursor's longest-observed plain chat takes ~90s; tool-using
// turns can be longer. Five minutes is generous but bounded. A malformed env
// value (NaN / non-positive) falls back to the default rather than breaking
// setTimeout.
const CURSOR_STREAM_TIMEOUT_MS = (() => {
  const parsed = parseInt(process.env.CURSOR_STREAM_TIMEOUT_MS || "300000", 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 300000;
})();

// How long to wait after an unhandled exec variant before failing the turn
// with a named error instead of hanging until the full safety timeout.
const UNKNOWN_EXEC_IDLE_MS = 15_000;

// Grace window after a composer kv_after_text soft terminator when bytes
// remain buffered: gives a trailing exec_mcp tool call time to complete its
// frame without letting plain-chat latency regress to the full stream
// timeout. 2s covers every exec_mcp-behind-kv ordering observed live.
const KV_GRACE_MS = (() => {
  const parsed = parseInt(process.env.CURSOR_KV_GRACE_MS || "2000", 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 2000;
})();

// Upper bound on a single Connect-RPC frame. The 4-byte length prefix can
// declare up to 4 GiB; a corrupt or hostile upstream could send a huge length
// that forces driveH2's rolling buffer to grow unbounded (OOM) while it waits
// for bytes that never arrive. Real cursor frames are well under 1 MiB
// (largest observed: a ~13 KB KV blob), so 16 MiB is a generous ceiling that
// turns the failure into a clean stream error instead of memory exhaustion.
const CURSOR_MAX_FRAME_BYTES = 16 * 1024 * 1024;

// Connect-RPC ends a server stream with an end-of-stream frame (flag bit 0x02)
// whose payload is JSON — `{}` on success, `{"error":{"code","message"}}` on
// failure — not protobuf. It must never reach the protobuf frame handler.
const CONNECT_END_STREAM_FLAG = 0x02;

/** The error an end-of-stream payload reports, or null when it reports none. */
export function connectEndStreamError(payload: Buffer): string | null {
  const error = projectCursorError(payload);
  return error ? `cursor-agent stream ended with error ${error}` : null;
}

type DriverContext = {
  endReason: "turn_ended" | "kv_after_text" | "tool_calls" | "server_end" | null;
  leftoverBytes: Buffer;
  unknownExecField: number | null;
  lastUnknownUpdateField?: number | null;
};

type H2Stream = {
  req: import("node:http2").ClientHttp2Stream;
  client: import("node:http2").ClientHttp2Session;
  initialBytes: Buffer;
};

type FrameOptions = {
  h2Req: import("node:http2").ClientHttp2Stream;
  mcpTools?: McpToolDefinition[];
  blobStore?: Map<string, Buffer>;
  clientPlatform?: CursorClientPlatform;
  todoHistory?: CursorTodoHistoryItem[];
};

type DriveOptions = Omit<FrameOptions, "h2Req"> & {
  signal?: AbortSignal;
  debugEnabled: boolean;
  debugLog: (...args: unknown[]) => void;
  onFrame: (payload: Buffer, ids: Set<string>, opts: FrameOptions) => void;
};

export function driveCursorH2(
  h2: H2Stream,
  ctx: DriverContext,
  {
    mcpTools,
    blobStore,
    clientPlatform,
    todoHistory,
    signal,
    debugEnabled,
    debugLog,
    onFrame,
  }: DriveOptions
): Promise<void> {
  const ackedExecIds = new Set<string>();
  // Rolling buffer: chunks arrive on `data`, get appended, and consumed
  // frames are sliced off so we don't re-scan + re-concat on every event
  // (avoids O(N²) for long-running streams).
  let buf: Buffer = h2.initialBytes.length > 0 ? h2.initialBytes : Buffer.alloc(0);

  return new Promise((resolve, reject) => {
    let scanning = false;
    let settled = false;
    // Grace window after a soft kv_after_text terminator with buffered
    // bytes still pending: if no further frame completes in this window,
    // the turn ends anyway — bounded latency, no dependence on the full
    // safety timeout.
    let kvGraceTimer: NodeJS.Timeout | null = null;
    // Phase 8: safety timeout. If neither turn_ended, kv_after_text, nor
    // server-end fires within CURSOR_STREAM_TIMEOUT_MS, abort the stream
    // so a stuck upstream doesn't keep the response open indefinitely.
    const safetyTimer = setTimeout(() => {
      if (ctx.endReason) return;
      debugLog("[cursor-agent] stream safety timeout fired");
      teardown();
      const lastField = ctx.lastUnknownUpdateField;
      const timeoutError = new Error(
        `cursor-agent stream timed out${lastField != null ? ` (last unhandled interaction update field ${lastField})` : ""}`
      ) as Error & { code?: string };
      // Tagged so execute() can finish a partially-streamed turn gracefully (#14727).
      timeoutError.code = "CURSOR_STREAM_TIMEOUT";
      reject(timeoutError);
    }, CURSOR_STREAM_TIMEOUT_MS);

    // Idle watchdog: once an exec variant arrives that this build cannot
    // answer, Cursor waits for a reply that will never come and the stream
    // goes heartbeat-only. Rather than burning the full safety timeout with
    // nothing in the logs, fail fast with an error that NAMES the field, so
    // a newly introduced variant is immediately diagnosable.
    // Suggested by @QuangBlue on #14737.
    let unknownIdleTimer: NodeJS.Timeout | null = null;
    const armUnknownWatchdog = () => {
      if (unknownIdleTimer || ctx.unknownExecField === null) return;
      unknownIdleTimer = setTimeout(() => {
        if (settled || ctx.endReason) return;
        const field = ctx.unknownExecField;
        debugLog(`[cursor-agent] idle after unhandled exec variant field=${field}`);
        teardown();
        reject(
          new Error(
            `cursor-agent sent an exec variant this build cannot answer (field ${field}); the turn stalled waiting for a reply`
          )
        );
      }, UNKNOWN_EXEC_IDLE_MS);
      unknownIdleTimer.unref?.();
    };

    const onData = (chunk: Buffer) => {
      if (debugEnabled && process.env.CURSOR_DUMP_FILE) {
        fs.appendFileSync(process.env.CURSOR_DUMP_FILE, chunk);
      }
      buf = buf.length === 0 ? Buffer.from(chunk) : Buffer.concat([buf, chunk]);
      void tryScan();
    };
    // The h2 `end` event can arrive while tryScan still awaits gunzip of a frame it
    // already received. Settling then would drop that frame, so `end` waits for the scan.
    let endPending = false;
    const settleOnEnd = () => {
      if (settled) return;
      settled = true;
      if (!ctx.endReason) ctx.endReason = "server_end";
      detachListeners();
      resolve();
    };
    const onEnd = () => {
      if (settled) return;
      if (scanning) {
        endPending = true;
        return;
      }
      settleOnEnd();
    };
    const onErr = (err: Error) => {
      // After `end` every byte is here: a late reset must not discard the frame being read.
      if (settled || endPending) return;
      settled = true;
      teardown();
      reject(err);
    };
    const onAbort = () => {
      if (settled) return;
      settled = true;
      teardown();
      reject(new Error("aborted"));
    };

    // detachListeners removes data/end/error/abort handlers and clears the
    // safety timer. Called on successful resolve when the caller keeps the
    // h2 alive (Phase 6 session reuse).
    const detachListeners = () => {
      clearTimeout(safetyTimer);
      if (kvGraceTimer) clearTimeout(kvGraceTimer);
      if (unknownIdleTimer) clearTimeout(unknownIdleTimer);
      h2.req.off("data", onData);
      h2.req.off("end", onEnd);
      h2.req.off("error", onErr);
      if (signal) signal.removeEventListener("abort", onAbort);
    };
    // teardown additionally closes the h2 stream. Used on error / abort /
    // safety-timeout — the connection isn't worth keeping at that point.
    const teardown = () => {
      detachListeners();
      try {
        h2.req.close();
        h2.client.close();
      } catch {
        // Expected: connection may already be closed during teardown
      }
    };

    if (signal) signal.addEventListener("abort", onAbort);

    const hasCompleteFrame = (pos = 0) =>
      pos + 5 <= buf.length && pos + 5 + buf.readUInt32BE(pos + 1) <= buf.length;

    const armKvGraceTimer = () => {
      if (kvGraceTimer) return;
      kvGraceTimer = setTimeout(() => {
        if (settled || !ctx.endReason) return;
        settled = true;
        detachListeners();
        resolve();
      }, KV_GRACE_MS);
    };

    const finishTurnIfReady = (pos: number) => {
      // Drain complete coalesced frames through the normal decoder, including gzip frames.
      if (!ctx.endReason || hasCompleteFrame(pos)) return false;
      // kv_after_text is a speculative terminator (Phase 8): under
      // load the exec_mcp tool call shares the TCP segment with — or
      // trails by a partial frame — the KV checkpoint. Settling here
      // would splice it off as leftover and drop the tool call
      // (#10215 follow-up: empty content, zero tool_calls). Only
      // settle when the buffer ends at a clean frame boundary; bytes
      // already in flight belong to this run and are processed by
      // the next scan pass. A bounded grace window (not the full
      // safety timeout) still ends the work if no further frame
      // completes, so plain-chat latency can't regress.
      if (ctx.endReason === "kv_after_text" && pos < buf.length) {
        armKvGraceTimer();
        return false;
      }
      buf = buf.subarray(pos);
      if (ctx.endReason === "tool_calls") {
        ctx.leftoverBytes = Buffer.from(buf);
        // Removing the last data listener does not stop a flowing
        // Readable: frames arriving before the next API request were
        // silently discarded. Hold the h2 receive side until the
        // next driveH2 call has attached its listeners.
        h2.req.pause?.();
      }
      settled = true;
      detachListeners();
      resolve();
      return true;
    };

    const failFrame = (message: string) => {
      settled = true;
      teardown();
      reject(new Error(message));
    };

    const nextFrame = (pos: number) => {
      if (settled || pos + 5 > buf.length) return null;
      const length = buf.readUInt32BE(pos + 1);
      // Reject oversized frames before waiting for the payload.
      if (length > CURSOR_MAX_FRAME_BYTES) {
        failFrame(`cursor-agent frame too large (${length} bytes)`);
        return null;
      }
      const end = pos + 5 + length;
      if (end > buf.length) return null;
      return { flag: buf[pos], raw: buf.subarray(pos + 5, end), end };
    };

    const handlePayload = (flag: number, payload: Buffer) => {
      if (settled) return;
      if (flag & CONNECT_END_STREAM_FLAG) {
        const endError = connectEndStreamError(payload);
        if (endError) failFrame(endError);
        return;
      }
      onFrame(payload, ackedExecIds, {
        h2Req: h2.req,
        mcpTools,
        blobStore,
        clientPlatform,
        todoHistory,
      });
      armUnknownWatchdog();
    };

    const handleDecodeError = (err: unknown, pos: number, flag: number, size: number) => {
      // Unreadable trailers are ignored. A malformed data frame can be a
      // blocking exec request and must fail the turn.
      if (flag & CONNECT_END_STREAM_FLAG) return;
      debugLog("[cursor-agent] frame decode failed at pos", pos, ":", (err as Error).message);
      failFrame(`cursor-agent frame decode failed (flag=${flag}, size=${size})`);
    };

    // After a scan: rescan when a full frame arrived meanwhile, else honour a held `end`.
    const afterScan = () => {
      if (!settled && hasCompleteFrame()) {
        void tryScan();
      } else if (endPending) {
        settleOnEnd();
      }
    };

    const tryScan = async () => {
      if (scanning || settled) return;
      scanning = true;
      try {
        let pos = 0;
        for (let frame = nextFrame(pos); frame; frame = nextFrame(pos)) {
          const { flag, raw, end } = frame;
          try {
            handlePayload(flag, flag & 0x1 ? await gunzipAsync(raw) : raw);
          } catch (err) {
            handleDecodeError(err, pos, flag, raw.length);
          }
          if (settled) return;
          pos = end;
          // A clean trailer waits for the h2 end event.
          if (!(flag & CONNECT_END_STREAM_FLAG) && finishTurnIfReady(pos)) return;
        }
        if (!settled && pos > 0) buf = buf.subarray(pos);
      } finally {
        scanning = false;
      }

      afterScan();
    };

    h2.req.on("data", onData);
    h2.req.on("end", onEnd);
    h2.req.on("error", onErr);

    // Process any bytes already buffered from openH2.
    void tryScan();
    h2.req.resume?.();
  });
}
