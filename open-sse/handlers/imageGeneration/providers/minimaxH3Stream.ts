import { createParser, type EventSourceMessage } from "eventsource-parser";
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
const MAX_EVENT_CHARS = 256 * 1024;
const MAX_STREAM_BYTES = 4 * 1024 * 1024;

function invalidStream(): never {
  throw new Error("Invalid MiniMax H3 event stream");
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

  accept({ event, data }: EventSourceMessage) {
    if (data.length > MAX_EVENT_CHARS) invalidStream();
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
  const parser = createParser({
    maxBufferSize: MAX_EVENT_CHARS,
    onEvent(event) {
      if (!events.result) emit(events.accept(event));
    },
    onComment(comment) {
      if (!events.result && comment === "keepalive" && (target.desiredSize ?? 0) > 0) {
        target.enqueue(encoder.encode(": keepalive\n\n"));
      }
    },
    onError() {
      if (!events.result) invalidStream();
    },
  });

  // At most n (<= 10) indexed events and one terminal event can queue. Read to
  // settlement even if the caller awaits done before consuming the response.
  async function pump(): Promise<H3Result> {
    let bytes = 0;
    try {
      while (!events.result) {
        const { value, done } = await raceClientAbort(reader.read(), signal);
        signal.throwIfAborted();
        if (done || (bytes += value.byteLength) > MAX_STREAM_BYTES) invalidStream();
        parser.feed(decoder.decode(value, { stream: true }));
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
