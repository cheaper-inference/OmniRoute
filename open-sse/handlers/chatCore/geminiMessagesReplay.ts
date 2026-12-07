import { getIdempotencyWindowMs } from "@/lib/idempotencyLayer";
import { FORMATS } from "../../translator/formats.ts";
import { createErrorResult } from "../../utils/error.ts";
import { markLocalProcessPressureResponse } from "../../utils/localPressureResponse.ts";
import { markNoReplayResponse } from "../../utils/noReplayResponse.ts";
import { formatTranslatedStreamError } from "../../utils/streamErrorFormat.ts";

export const GEMINI_MESSAGES_REPLAY_PREFIX = "gemini-messages-sse:";
type GeminiMessagesReplayKey = `${typeof GEMINI_MESSAGES_REPLAY_PREFIX}${string}`;

const MAX_REPLY_BYTES = 1024 * 1024;
const MAX_STORED_BYTES = 8 * MAX_REPLY_BYTES;
const MAX_ENTRIES = 64;
const MAX_WINDOW_MS = 60_000;
const MESSAGE_EVENTS = new Set([
  "message_start",
  "content_block_start",
  "content_block_delta",
  "content_block_stop",
  "message_delta",
  "message_stop",
  "ping",
  "error",
]);

type ReplayBytes = Uint8Array<ArrayBuffer>;
type ReplayReceipt = { bytes: ReplayBytes; owners: number };
type ReplayEntry = {
  receipt: ReplayReceipt;
  expiresAt: number;
  cleanup: ReturnType<typeof setTimeout>;
};
type PendingReplay = {
  receipt: ReplayReceipt | null;
  participants: number;
  producer: symbol | null;
  reserved: boolean;
};

const replays = new Map<string, ReplayEntry>();
const pendingReplays = new Map<string, PendingReplay>();
let retainedBytes = 0;

export function isGeminiMessagesReplayKey(key: string | null): key is GeminiMessagesReplayKey {
  return /^gemini-messages-sse:[a-f0-9]{64}$/.test(key ?? "");
}

function releaseReceipt(receipt: ReplayReceipt): void {
  receipt.owners -= 1;
  if (receipt.owners === 0) retainedBytes -= receipt.bytes.byteLength;
}

function releasePendingReplay(key: string, pending: PendingReplay): void {
  if (pendingReplays.get(key) === pending) pendingReplays.delete(key);
  if (pending.reserved) retainedBytes -= MAX_REPLY_BYTES;
  if (pending.receipt) releaseReceipt(pending.receipt);
  pending.reserved = false;
  pending.receipt = null;
}

function retainPendingReplay(key: string, pending: PendingReplay): () => void {
  pending.participants += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    pending.participants -= 1;
    if (pending.participants === 0) releasePendingReplay(key, pending);
  };
}

/** An unfinished reply stays available to its existing waiters across a canceled generation. */
export function trackGeminiMessagesReplayTurn(key: string | null, release: () => void): () => void {
  if (!isGeminiMessagesReplayKey(key)) return release;
  const current = pendingReplays.get(key);
  const pending =
    current && !current.receipt
      ? current
      : { receipt: null, participants: 0, producer: null, reserved: false };
  const producer = Symbol();
  pending.producer = producer;
  pendingReplays.set(key, pending);
  const leave = retainPendingReplay(key, pending);
  return () => {
    if (pending.producer === producer) pending.producer = null;
    leave();
    release();
  };
}

/** A waiter keeps the first completed reply it was waiting for after the shared TTL expires. */
export function watchPendingGeminiMessagesReplay(key: string) {
  const pending = pendingReplays.get(key);
  if (!pending) return null;
  return {
    get bytes() {
      return pending.receipt?.bytes ?? null;
    },
    stopWaiting: retainPendingReplay(key, pending),
  };
}

function deleteReplay(key: string): void {
  const entry = replays.get(key);
  if (!entry) return;
  clearTimeout(entry.cleanup);
  replays.delete(key);
  releaseReceipt(entry.receipt);
}

function reserveReplayBytes(): boolean {
  for (const [key, { receipt }] of replays) {
    if (retainedBytes + MAX_REPLY_BYTES <= MAX_STORED_BYTES) break;
    if (receipt.owners === 1) deleteReplay(key);
  }
  if (retainedBytes + MAX_REPLY_BYTES > MAX_STORED_BYTES) return false;
  retainedBytes += MAX_REPLY_BYTES;
  return true;
}

/** Reserve before dispatch so a completed reply can always reach already registered waiters. */
export function reserveGeminiMessagesReplay(key: string | null): boolean {
  if (!isGeminiMessagesReplayKey(key)) return true;
  const pending = pendingReplays.get(key);
  if (!pending?.producer || pending.receipt) return false;
  if (!pending.reserved) pending.reserved = reserveReplayBytes();
  return pending.reserved;
}

export function createGeminiMessagesReplayCapacityError() {
  const result = createErrorResult(
    503,
    "Gemini Web Messages replay storage is full. Retry shortly.",
    1000,
    "resource_pressure",
    "server_error"
  );
  markNoReplayResponse(markLocalProcessPressureResponse(result.response));
  return result;
}

function saveReplay(
  pending: PendingReplay,
  key: string,
  bytes: ReplayBytes,
  windowMs: number
): void {
  deleteReplay(key);
  for (const oldest of replays.keys()) {
    if (replays.size < MAX_ENTRIES) break;
    deleteReplay(oldest);
  }
  const receipt = { bytes, owners: 2 };
  // Convert the producer's reservation to one receipt shared by the cache and its waiters.
  retainedBytes += bytes.byteLength - MAX_REPLY_BYTES;
  pending.reserved = false;
  pending.receipt = receipt;
  const cleanup = setTimeout(() => deleteReplay(key), windowMs);
  cleanup.unref();
  replays.set(key, { receipt, expiresAt: Date.now() + windowMs, cleanup });
}

export function readGeminiMessagesReplay(key: string): Response | null {
  const entry = replays.get(key);
  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) {
    deleteReplay(key);
    return null;
  }
  return geminiMessagesReplayResponse(entry.receipt.bytes);
}

export function geminiMessagesReplayResponse(bytes: ReplayBytes): Response {
  return new Response(bytes.slice(), {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
      "X-OmniRoute-Idempotent": "true",
    },
  });
}

type MessagesEvent = { type: string; stopReason: unknown };

function parseMessagesEvent(frame: string): MessagesEvent | null {
  const type = frame.match(/^event:[ \t]*([a-z_]+)[ \t]*$/m)?.[1];
  const data = frame.match(/^data:[ \t]*(.+)$/m)?.[1];
  if (!type || !data || !MESSAGE_EVENTS.has(type)) return null;
  try {
    const payload = JSON.parse(data) as { type?: unknown; delta?: { stop_reason?: unknown } };
    return payload?.type === type ? { type, stopReason: payload.delta?.stop_reason } : null;
  } catch {
    return null;
  }
}

function inspectMessagesReply(text: string): { complete: boolean; error?: string } {
  if (!/\r?\n\r?\n$/.test(text)) return { complete: false };
  const events: MessagesEvent[] = [];
  for (const frame of text.split(/\r?\n\r?\n/)) {
    if (frame.trim() === "" || frame.startsWith(":")) continue;
    const event = parseMessagesEvent(frame);
    if (!event) return { complete: false };
    if (event.type === "error") return { complete: false, error: frame };
    if (event.type !== "ping") events.push(event);
  }
  return {
    complete:
      events[0]?.type === "message_start" &&
      events.at(-1)?.type === "message_stop" &&
      events.some(
        ({ type, stopReason }) => type === "message_delta" && typeof stopReason === "string"
      ),
  };
}

function encodeReplayFailure(code: string, message: string): Uint8Array<ArrayBuffer> {
  const frame = formatTranslatedStreamError({ status: 502, code, message }, FORMATS.CLAUDE);
  return new TextEncoder().encode(frame);
}

function combineChunks(chunks: Uint8Array[], length: number): Uint8Array<ArrayBuffer> {
  const body = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return body;
}

/**
 * Gemini Web already buffers generation. Seal its translated Messages reply before exposing
 * any tool frame, so a connection loss either leaves no executable output or a replay receipt.
 */
export function bufferGeminiMessagesReplay(
  stream: ReadableStream<Uint8Array>,
  key: string | null,
  signal: AbortSignal
): ReadableStream<Uint8Array> {
  if (!isGeminiMessagesReplayKey(key)) return stream;
  const pending = pendingReplays.get(key);
  const producer = pending?.producer;
  if (!pending?.reserved || !producer) {
    void stream.cancel().catch(() => undefined);
    return new ReadableStream({
      start(controller) {
        controller.enqueue(
          encodeReplayFailure("resource_pressure", "Messages replay storage is unavailable.")
        );
        controller.close();
      },
    });
  }
  const configuredWindow = getIdempotencyWindowMs();
  const chunks: Uint8Array[] = [];
  let length = 0;
  return stream.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        if (chunk.byteLength === 0) return;
        length += chunk.byteLength;
        if (length > MAX_REPLY_BYTES) {
          chunks.length = 0;
          controller.enqueue(
            encodeReplayFailure(
              "messages_replay_over_limit",
              "Messages reply exceeds the replay limit."
            )
          );
          controller.terminate();
          return;
        }
        chunks.push(chunk);
      },
      async flush(controller) {
        if (signal.aborted) return;
        const bytes = combineChunks(chunks, length);
        const result = inspectMessagesReply(new TextDecoder().decode(bytes));
        if (result.complete) {
          const windowMs = Math.min(await configuredWindow, MAX_WINDOW_MS);
          if (signal.aborted || pending.producer !== producer) return;
          saveReplay(pending, key, bytes, windowMs);
          controller.enqueue(bytes.slice());
          return;
        }
        controller.enqueue(
          result.error
            ? new TextEncoder().encode(`${result.error}\n\n`)
            : encodeReplayFailure(
                "messages_replay_incomplete",
                "Messages reply ended before completion."
              )
        );
      },
    })
  );
}
