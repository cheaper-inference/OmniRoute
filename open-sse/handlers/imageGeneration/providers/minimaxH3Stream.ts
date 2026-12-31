import { MAX_EVENT_BYTES, SseEventBuffer } from "../../../services/combo/streamCheckpointFrames.ts";
import { raceClientAbort } from "../../../utils/clientAbort.ts";
import { cancelNonStreamingReader } from "../../../utils/responseBodyCap.ts";
import type { StreamDeadlineSignal } from "../../../utils/streamDeadlineSignal.ts";
import {
  h3ErrorBody,
  h3Failure,
  h3ImageFailure,
  h3ProviderError,
  interruptedH3,
  isRecord,
  preferredH3Code,
  type H3Failure,
} from "./minimaxH3Errors.ts";
import {
  h3Created,
  h3Image,
  h3Metadata,
  h3OutputFormat,
  h3Success,
  type H3Context,
  type H3ImageResult,
  type H3Result,
  type H3Success,
} from "./minimaxH3Response.ts";

export type H3Stream = {
  success: true;
  stream: ReadableStream<Uint8Array>;
  done: Promise<H3Result>;
  /** Count validated partials independently of the public terminal event. */
  settlement: Promise<{ completed: boolean; billable?: H3Success }>;
};

// Streaming H3 returns URLs only. Bound both an unterminated frame and the whole decoded stream.
const MAX_STREAM_BYTES = 4 * 1024 * 1024;

function invalidStream(): never {
  throw new Error("Invalid MiniMax H3 event stream");
}

function splitField(line: string) {
  const colon = line.indexOf(":");
  if (colon < 0) return [line, ""] as const;
  return [line.slice(0, colon), line.slice(colon + 1).replace(/^ /, "")] as const;
}

// The shared buffer handles chunk boundaries, including a split CRLF. Only
// forward validated H3 data and the literal heartbeat, never upstream metadata.
function readH3Frame(bytes: Uint8Array, decoder: TextDecoder) {
  if (bytes.byteLength > MAX_EVENT_BYTES) invalidStream();
  const data: string[] = [];
  let event = "";
  let keepalive = false;
  for (const line of decoder.decode(bytes).split(/\r\n|\r|\n/)) {
    if (!line) continue;
    const [field, value] = splitField(line);
    switch (field) {
      case "data":
        data.push(value);
        break;
      case "event":
        event = value;
        break;
      case "":
        keepalive ||= value === "keepalive";
        break;
      case "id":
        break;
      case "retry":
        if (!/^\d+$/.test(value)) invalidStream();
        break;
      default:
        invalidStream();
    }
  }
  return { event, data: data.length ? data.join("\n") : undefined, keepalive };
}

/** Emit each partial in arrival order, but settle in the API's zero-based image order. */
class H3Events {
  result?: H3Result;
  private readonly seen = new Set<number>();
  private readonly results: H3ImageResult[] = [];
  private readonly failedCodes: string[] = [];
  private format?: ReturnType<typeof h3OutputFormat>;
  private readonly prefix: string;

  constructor(private readonly ctx: H3Context) {
    this.prefix = ctx.operation === "edits" ? "image_edit" : "image_generation";
  }

  accept(event: string, data: string) {
    const item: unknown = JSON.parse(data);
    if (!isRecord(item) || typeof item.type !== "string" || (event && event !== item.type)) {
      invalidStream();
    }
    const type = item.type;
    const failure = h3ProviderError(item);
    if (type === "error" && failure) return this.fail(item, failure);
    const created = h3Created(item.created);
    const common = { type, created, model: this.ctx.model };
    if (type === `${this.prefix}.completed`) {
      const delivered = this.seen.size - this.failedCodes.length;
      if (failure || this.seen.size !== this.ctx.n || !delivered) invalidStream();
      const metadata = h3Metadata(item, this.ctx, delivered);
      this.result = h3Success({
        created,
        data: this.results,
        ...(this.format && { output_format: this.format }),
        ...metadata,
      });
      return { ...common, ...metadata };
    }

    return this.partial(item, common, failure);
  }

  private fail(item: Record<string, unknown>, failure: H3Failure) {
    // A native terminal error signals zero successes. Its individual errors
    // have already been sent and must not be repeated in the terminal frame.
    if (this.seen.size !== this.failedCodes.length) invalidStream();
    const code = failure.code ?? preferredH3Code(this.failedCodes);
    this.result = h3Failure(failure.status, code);
    this.result.body = { ...h3ErrorBody(this.result), ...h3Metadata(item, this.ctx, 0) };
    return this.result.body;
  }

  private partial(
    item: Record<string, unknown>,
    common: { type: string; created: number; model: string },
    failure?: H3Failure
  ) {
    const { type } = common;
    const index = item.image_index;
    if (
      typeof index !== "number" ||
      !Number.isInteger(index) ||
      index < 0 ||
      index >= this.ctx.n ||
      this.seen.has(index)
    ) {
      invalidStream();
    }
    this.seen.add(index);
    if (type === `${this.prefix}.partial_failed` && failure) {
      const failed = h3ImageFailure(failure.code);
      this.results[index] = failed;
      this.failedCodes.push(failed.error.code);
      return { ...common, image_index: index, ...failed.error };
    }
    if (failure || type !== `${this.prefix}.partial_succeeded`) invalidStream();
    const image = h3Image(item, this.ctx);
    if (!image) invalidStream();
    this.results[index] = image;
    const format = h3OutputFormat(item.output_format);
    this.format ??= format;
    return { ...common, image_index: index, ...image, ...(format && { output_format: format }) };
  }

  settlement(result: H3Result) {
    if (result.success) return { completed: true, billable: result };
    // Missing indices, rejected frames and failed images never count. There is
    // no verified final usage or cost to attach to an interrupted response.
    const data = this.results.filter((image) => !image.error);
    const billable = data.length ? h3Success({ created: h3Created(undefined), data }) : undefined;
    return { completed: false, billable };
  }
}

export function streamH3(
  source: ReadableStream<Uint8Array>,
  ctx: H3Context,
  { signal, deadlineController }: StreamDeadlineSignal
): H3Stream {
  const reader = source.getReader();
  const encoder = new TextEncoder();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  const events = new H3Events(ctx);
  let target: ReadableStreamDefaultController<Uint8Array>;
  let cancelled = false;
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      target = controller;
    },
    cancel() {
      cancelled = true;
      deadlineController.abort();
    },
  });
  const emit = (item: { type: string }) => {
    target.enqueue(encoder.encode(`event: ${item.type}\ndata: ${JSON.stringify(item)}\n\n`));
  };
  const buffer = new SseEventBuffer();
  function consume(frames: Uint8Array[]) {
    for (const frame of frames) {
      if (events.result) break;
      const { event, data, keepalive } = readH3Frame(frame, decoder);
      if (keepalive && (target.desiredSize ?? 0) > 0) {
        target.enqueue(encoder.encode(": keepalive\n\n"));
      }
      if (data !== undefined) emit(events.accept(event, data));
    }
  }

  function feed(value: Uint8Array) {
    // Bound the number of complete frames materialized per push, even if a
    // single network read contains the entire response.
    const step = 16 * 1024;
    for (let i = 0; i < value.byteLength && !events.result; i += step) {
      consume(buffer.push(value.subarray(i, i + step)));
      if (!events.result && buffer.pendingBytes > MAX_EVENT_BYTES) invalidStream();
    }
  }

  // At most n (<= 10) indexed events and one terminal event can queue. Read to
  // settlement even if the caller awaits done before consuming the response.
  async function pump(): Promise<H3Result> {
    let bytes = 0;
    try {
      while (!events.result) {
        const { value, done } = await raceClientAbort(reader.read(), signal);
        signal.throwIfAborted();
        if (done) {
          consume(buffer.endOfStream());
          if (!events.result) invalidStream();
          break;
        }
        if ((bytes += value.byteLength) > MAX_STREAM_BYTES) invalidStream();
        feed(value);
      }
      return events.result;
    } catch (cause) {
      const failure = interruptedH3(signal, cause);
      if (!cancelled) emit(h3ErrorBody(failure));
      return failure;
    } finally {
      cancelNonStreamingReader(reader, "MiniMax H3 stream finished");
      reader.releaseLock();
      if (!cancelled) target.close();
    }
  }
  const done = pump().catch(() => interruptedH3(signal));
  return {
    success: true,
    stream,
    done,
    settlement: done.then((result) => events.settlement(result)),
  };
}
