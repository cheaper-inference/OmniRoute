import { resolveEffectiveServiceTier, resolveReportedServiceTier } from "./serviceTier.ts";
import { FORMATS } from "../../translator/formats.ts";
import { initState, translateResponse } from "../../translator/index.ts";
import { parseSSELine, formatSSE } from "../../utils/streamHelpers.ts";
import {
  readResponseTextWithinCap,
  getMaxNonStreamingResponseBytes,
} from "../../utils/responseBodyCap.ts";
import { extractUsage } from "../../utils/usageTracking.ts";
import { parseSSEToClaudeResponse } from "../sseParser.ts";
import { recordStreamingUsageStats } from "./streamingUsageStats.ts";
import type { MediaDispatch } from "./nativeMedia.ts";
import {
  initialOutcome,
  observeMediaEvent,
  observeDiagnosticReceipt,
} from "./nativeMediaOutcome.ts";
import { upstreamFailure } from "./nativeMediaContract.ts";

const encoder = new TextEncoder();
const errorFrame =
  'event: error\ndata: {"type":"error","error":{"type":"api_error","reason":"native_media_upstream_rejected","message":"The media response was interrupted. Check the connection."}}\n\n';

type MediaEvent = Record<string, unknown> & { type: string };

/** Preserve reported usage even on a failed Responses event. The normalizer
 * understands the nested Responses usage shape on terminal usage events. */
export function readMediaUsage(event: MediaEvent) {
  const response = event.response;
  if (
    response &&
    typeof response === "object" &&
    "usage" in response &&
    response.usage &&
    typeof response.usage === "object"
  ) {
    return extractUsage({ type: "response.done", response: { usage: { ...response.usage } } });
  }
  return extractUsage(event);
}

function createAccounting(ctx: MediaDispatch, startTime: number, wire: unknown) {
  const { model, provider, connectionId } = ctx.route.target;
  let tier = resolveEffectiveServiceTier(provider, null, wire);
  let usage: ReturnType<typeof extractUsage> = null;
  let ttft: number | undefined;
  let finished = false;
  return {
    observe(event: MediaEvent) {
      if (ttft === undefined && event.type.endsWith(".delta")) ttft = Date.now() - startTime;
      usage = readMediaUsage(event) ?? usage;
      if (usage && ctx.route.delivery) ctx.route.delivery.outcome.usage = "reported";
      tier = resolveReportedServiceTier(provider, event) ?? tier;
    },
    async finish(status: number, toolIds: string[] = []) {
      if (finished) return;
      finished = true;
      const outcome = ctx.route.delivery?.outcome;
      if (outcome?.response === "unknown") outcome.response = "interrupted";
      try {
        recordStreamingUsageStats(usage, {
          provider,
          model,
          connectionId,
          streamStatus: status,
          startTime,
          ttft: ttft ?? Date.now() - startTime,
          streamErrorCode: status === 200 ? null : String(status),
          apiKeyInfo: { id: ctx.owner },
          effectiveServiceTier: tier,
          isCombo: false,
          comboStrategy: null,
          endpoint: "/v1/messages",
        });
      } finally {
        await ctx.finish(toolIds);
      }
    },
  };
}

async function* readEvents(body: ReadableStream<Uint8Array>, signal: AbortSignal) {
  const reader = body.getReader();
  const cancel = () => void reader.cancel().catch(() => undefined);
  const decoder = new TextDecoder();
  let pending = "";
  signal.addEventListener("abort", cancel, { once: true });
  try {
    while (true) {
      signal.throwIfAborted();
      const { done, value } = await reader.read();
      signal.throwIfAborted();
      pending += decoder.decode(value, { stream: !done });
      if (pending.length > getMaxNonStreamingResponseBytes()) throw upstreamFailure();
      const lines = pending.split("\n");
      pending = done ? "" : (lines.pop() ?? "");
      for (const line of lines) {
        const event = parseSSELine(line);
        if (typeof event?.type === "string") yield { ...event, type: event.type };
      }
      if (done) throw upstreamFailure();
    }
  } finally {
    signal.removeEventListener("abort", cancel);
    cancel();
    reader.releaseLock();
  }
}

function terminal(event: MediaEvent) {
  if (
    ["response.failed", "response.cancelled", "response.incomplete", "error"].includes(event.type)
  )
    throw upstreamFailure();
  if (event.type !== "response.completed") return false;
  const response = event.response as Record<string, unknown>;
  if (response?.status !== "completed") throw upstreamFailure();
  return true;
}

/** Consume only Responses events. Never copy provider error bodies or file events into Claude. */
async function* translateEvents(
  ctx: MediaDispatch,
  body: ReadableStream<Uint8Array>,
  toolNameMap: Map<string, string> | null,
  accounting: ReturnType<typeof createAccounting>
) {
  const { model, provider } = ctx.route.target;
  const source = FORMATS.CLAUDE;
  const state = { ...initState(source), model, toolNameMap, provider };
  const toolIds: string[] = [];
  const outcome =
    ctx.route.delivery?.outcome ??
    initialOutcome(ctx.parts.some((part) => part.type === "input_video_reference"));
  try {
    for await (const raw of readEvents(body, ctx.signal)) {
      accounting.observe(raw);
      observeDiagnosticReceipt(ctx.route, raw);
      const event = observeMediaEvent(outcome, raw);
      if (!event) continue;
      const completed = terminal(event);
      if (outcome.hostedRead === "failed") {
        // Keep reading for usage, but never translate a failed read into a success stop.
        if (completed) throw upstreamFailure();
        continue;
      }
      for (const frame of translateResponse(FORMATS.OPENAI_RESPONSES, source, event, state)) {
        inspectFrame(frame, completed, toolIds);
        yield encoder.encode(formatSSE(frame, source));
      }
      if (completed) {
        await accounting.finish(200, toolIds);
        return;
      }
    }
  } catch {
    await accounting.finish(ctx.signal.aborted ? 499 : 502);
    yield encoder.encode(errorFrame);
  }
}

export async function mediaResponse(
  ctx: MediaDispatch,
  upstream: ReadableStream<Uint8Array>,
  toolNameMap: Map<string, string> | null,
  startTime: number,
  wire: unknown
) {
  const cancelled = new AbortController();
  const signal = AbortSignal.any([ctx.signal, cancelled.signal]);
  const accounting = createAccounting(ctx, startTime, wire);
  const events = translateEvents({ ...ctx, signal }, upstream, toolNameMap, accounting);
  const abort = () => void accounting.finish(499);
  signal.addEventListener("abort", abort, { once: true });
  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      const next = await events.next();
      if (next.done) {
        signal.removeEventListener("abort", abort);
        controller.close();
      } else if (next.value) controller.enqueue(next.value);
    },
    async cancel() {
      cancelled.abort();
      await events.return(undefined);
      await accounting.finish(499);
    },
  });
  const response = new Response(stream, {
    headers: { "content-type": "text/event-stream", "cache-control": "no-store" },
  });
  if (ctx.body.stream === true) return response;
  const sse = await readResponseTextWithinCap(response, getMaxNonStreamingResponseBytes());
  if (sse.includes(errorFrame)) throw upstreamFailure();
  const message = parseSSEToClaudeResponse(sse, ctx.route.target.model);
  if (!message) throw upstreamFailure();
  return Response.json(message, { headers: { "cache-control": "no-store" } });
}

function inspectFrame(
  frame: { type?: string; content_block?: { type?: string; name?: string; id?: string } },
  completed: boolean,
  toolIds: string[]
) {
  if (frame?.type === "message_stop" && !completed) throw upstreamFailure();
  if (frame?.type !== "content_block_start" || frame.content_block?.type !== "tool_use") return;
  if (frame.content_block.name === "video_read" || !frame.content_block.id) throw upstreamFailure();
  toolIds.push(frame.content_block.id);
}
