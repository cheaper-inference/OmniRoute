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
import { upstreamFailure } from "./nativeMediaContract.ts";

const encoder = new TextEncoder();
const errorFrame =
  'event: error\ndata: {"type":"error","error":{"type":"api_error","reason":"native_media_upstream_rejected","message":"The media response was interrupted. Check the connection."}}\n\n';

/** Consume only Responses events. Never copy provider error bodies or file events into Claude. */
async function* translateEvents(
  ctx: MediaDispatch,
  body: ReadableStream<Uint8Array>,
  toolNameMap: Map<string, string> | null,
  startTime: number
) {
  const { model, provider, connectionId } = ctx.route.target;
  const source = FORMATS.CLAUDE;
  const state = { ...initState(source), model, toolNameMap, provider };
  const reader = body.getReader();
  const cancel = () => void reader.cancel().catch(() => undefined);
  const decoder = new TextDecoder();
  const toolIds: string[] = [];
  let ttft: number | undefined;
  let pending = "",
    success = false;
  ctx.signal.addEventListener("abort", cancel, { once: true });
  try {
    while (true) {
      ctx.signal.throwIfAborted();
      const { done, value } = await reader.read();
      pending += decoder.decode(value, { stream: !done });
      if (pending.length > getMaxNonStreamingResponseBytes()) throw upstreamFailure();
      const lines = pending.split("\n");
      pending = done ? "" : (lines.pop() ?? "");
      for (const line of lines) {
        const event = parseSSELine(line);
        if (!event || typeof event.type !== "string") continue;
        if (
          ["response.failed", "response.cancelled", "response.incomplete", "error"].includes(
            event.type
          )
        )
          throw upstreamFailure();
        if (event.type.startsWith("response.video_read")) continue;
        if (ttft === undefined && event.type.endsWith(".delta")) ttft = Date.now() - startTime;
        const completed = event.type === "response.completed";
        if (completed) {
          const response = event.response as Record<string, unknown>;
          if (response?.status !== "completed") throw upstreamFailure();
          recordStreamingUsageStats(extractUsage(event), {
            provider,
            model,
            connectionId,
            streamStatus: 200,
            startTime,
            ttft: ttft ?? Date.now() - startTime,
            streamErrorCode: null,
            apiKeyInfo: { id: ctx.owner },
            effectiveServiceTier: "standard",
            isCombo: false,
            comboStrategy: null,
            endpoint: "/v1/messages",
          });
        }
        const output = translateResponse(FORMATS.OPENAI_RESPONSES, source, event, state);
        for (const frame of output) {
          if (frame?.type === "content_block_start" && frame.content_block?.type === "tool_use") {
            if (frame.content_block.name === "video_read") throw upstreamFailure();
            toolIds.push(frame.content_block.id);
          }
          if (frame?.type === "message_stop" && !completed) throw upstreamFailure();
          yield encoder.encode(formatSSE(frame, source));
        }
        if (completed) {
          success = true;
          return;
        }
      }
      if (done) throw upstreamFailure();
    }
  } catch {
    yield encoder.encode(errorFrame);
  } finally {
    ctx.signal.removeEventListener("abort", cancel);
    cancel();
    reader.releaseLock();
    await ctx.finish(success ? toolIds : []);
  }
}

export async function mediaResponse(
  ctx: MediaDispatch,
  upstream: ReadableStream<Uint8Array>,
  toolNameMap: Map<string, string> | null,
  startTime: number
) {
  const cancelled = new AbortController();
  const signal = AbortSignal.any([ctx.signal, cancelled.signal]);
  const events = translateEvents({ ...ctx, signal }, upstream, toolNameMap, startTime);
  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      const next = await events.next();
      if (next.done) controller.close();
      else controller.enqueue(next.value);
    },
    async cancel() {
      cancelled.abort();
      await events.return(undefined);
      await ctx.finish([]);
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
