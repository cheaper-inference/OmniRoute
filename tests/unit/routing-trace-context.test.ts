/**
 * Routing spans join the caller's W3C trace and carry the ids that find the request again:
 * the attempt id and the X-Correlation-Id that the client and call_logs have.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

process.env.APP_LOG_TO_FILE = "false";

const TRACE_ID = "4bf92f3577b34da6a3ce929d0e0e4736";
const SPAN_ID = "00f067aa0ba902b7";
const TRACEPARENT = `00-${TRACE_ID}-${SPAN_ID}-01`;

const h = await createChatPipelineHarness("routing-trace-context");
const { routingTraceContext } =
  await import("../../open-sse/handlers/chatCore/routingTraceContext.ts");
const { buildOtlpTracesPayload } = await import("../../open-sse/services/routing/otel.ts");
const { createRoutingEvent } = await import("../../open-sse/services/routing/events.ts");
const { recentRoutingEvents } = await import("../../open-sse/services/routing/index.ts");
const { stopSemanticCachePruneJob } = await import("../../src/lib/jobs/semanticCachePruneJob.ts");
const { stopSpendBatchWriter } = await import("../../src/lib/spend/batchWriter.ts");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
const { closeSharedLoggerResource } = await import("../../src/shared/utils/loggerResource.ts");

test.after(async () => {
  stopSemanticCachePruneJob();
  await stopSpendBatchWriter();
  await closeCallLogSaves();
  flushProxyLogsSync();
  await h.cleanup();
  await closeSharedLoggerResource();
});

type Span = {
  traceId: string;
  spanId: string;
  parentSpanId?: string;
  attributes: Array<{ key: string; value: { stringValue?: string } }>;
};

function spanOf(event: ReturnType<typeof createRoutingEvent>): Span {
  const payload = buildOtlpTracesPayload([event], "test") as {
    resourceSpans: Array<{ scopeSpans: Array<{ spans: Span[] }> }>;
  };
  return payload.resourceSpans[0].scopeSpans[0].spans[0];
}

function attributeOf(span: Span, key: string) {
  return span.attributes.find((attribute) => attribute.key === key)?.value.stringValue;
}

test("routingTraceContext reads a valid traceparent from a record and a Headers object", () => {
  const expected = { correlationId: "corr-1", parentTraceId: TRACE_ID, parentSpanId: SPAN_ID };
  assert.deepEqual(routingTraceContext({ Traceparent: TRACEPARENT }, "corr-1"), expected);
  assert.deepEqual(
    routingTraceContext(new Headers({ traceparent: TRACEPARENT }), "corr-1"),
    expected
  );
  const newerVersion = `01-${TRACE_ID}-${SPAN_ID}-01-extra`;
  assert.deepEqual(routingTraceContext({ traceparent: newerVersion }, "corr-1"), expected);
});

test("routingTraceContext ignores an invalid traceparent", () => {
  for (const traceparent of [
    "garbage",
    `ff-${TRACE_ID}-${SPAN_ID}-01`,
    `00-${"0".repeat(32)}-${SPAN_ID}-01`,
    `00-${TRACE_ID}-${"0".repeat(16)}-01`,
    `00-${TRACE_ID.toUpperCase()}-${SPAN_ID}-01`,
    `${TRACEPARENT}-extra`,
  ]) {
    assert.deepEqual(
      routingTraceContext({ traceparent }, null),
      { correlationId: null, parentTraceId: null, parentSpanId: null },
      traceparent
    );
  }
});

test("a span without a caller trace starts its own trace and has no parent", () => {
  const span = spanOf(
    createRoutingEvent({
      requestId: "attempt-1",
      provider: "openai",
      model: "gpt-4o-mini",
      latencyMs: 1,
      outcome: "success",
    })
  );
  assert.match(span.traceId, /^[0-9a-f]{32}$/);
  assert.ok(!("parentSpanId" in span));
  assert.equal(attributeOf(span, "omniroute.attempt_id"), "attempt-1");
  assert.equal(attributeOf(span, "omniroute.correlation_id"), undefined);
});

for (const stream of [false, true]) {
  test(`${stream ? "streaming" : "non-streaming"} chat joins the caller trace`, async () => {
    await h.resetStorage();
    await h.seedConnection("openai");
    globalThis.fetch = async () =>
      stream
        ? new Response(
            'data: {"id":"c","object":"chat.completion.chunk","model":"gpt-4o-mini","choices":[{"index":0,"delta":{"role":"assistant","content":"hi"},"finish_reason":null}]}\n\n' +
              'data: {"id":"c","object":"chat.completion.chunk","model":"gpt-4o-mini","choices":[{"index":0,"delta":{},"finish_reason":"stop"}],"usage":{"prompt_tokens":4,"completion_tokens":2,"total_tokens":6}}\n\n' +
              "data: [DONE]\n\n",
            { headers: { "Content-Type": "text/event-stream" } }
          )
        : h.buildOpenAIResponse("hi");

    const res = await h.handleChat(
      h.buildRequest({
        headers: { traceparent: TRACEPARENT },
        body: {
          model: "openai/gpt-4o-mini",
          stream,
          messages: [{ role: "user", content: `trace ${crypto.randomUUID()}` }],
        },
      })
    );
    await res.text();
    assert.equal(res.status, 200);
    const correlationId = res.headers.get("x-correlation-id");
    assert.ok(correlationId, "the client receives a correlation id");

    const event = await h.waitFor(() =>
      recentRoutingEvents().find((candidate) => candidate.correlationId === correlationId)
    );
    assert.ok(event, "routing event with the client's correlation id");
    const callLog = await h.waitFor(() => h.getLatestCallLog());
    assert.equal(callLog?.correlationId, correlationId, "the call log has the same id");

    const span = spanOf(event);
    assert.equal(span.traceId, TRACE_ID);
    assert.equal(span.parentSpanId, SPAN_ID);
    assert.notEqual(span.spanId, SPAN_ID);
    assert.equal(attributeOf(span, "omniroute.attempt_id"), event.requestId);
    assert.equal(attributeOf(span, "omniroute.correlation_id"), correlationId);
  });
}
