/**
 * Routing spans carry the token details the provider reported, the combo that routed the
 * request and the model name the client sent.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

process.env.APP_LOG_TO_FILE = "false";

const h = await createChatPipelineHarness("routing-usage-details");
const { routingUsageDetails } =
  await import("../../open-sse/handlers/chatCore/routingUsageDetails.ts");
const { buildOtlpTracesPayload } = await import("../../open-sse/services/routing/otel.ts");
const { buildOtlpPayload, otlpHttpConfigSchema } =
  await import("../../src/lib/logExport/destinations/otlpHttp.ts");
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

const DETAIL_KEYS = [
  "gen_ai.usage.cache_read.input_tokens",
  "gen_ai.usage.cache_creation.input_tokens",
  "gen_ai.usage.reasoning.output_tokens",
  "gen_ai.request.model",
  "gen_ai.response.model",
  "omniroute.combo.name",
];

function spanAttributes(event: ReturnType<typeof createRoutingEvent>) {
  const payload = buildOtlpTracesPayload([event], "test") as {
    resourceSpans: Array<{
      scopeSpans: Array<{
        spans: Array<{
          attributes: Array<{ key: string; value: { stringValue?: string; intValue?: string } }>;
        }>;
      }>;
    }>;
  };
  return Object.fromEntries(
    payload.resourceSpans[0].scopeSpans[0].spans[0].attributes.map(({ key, value }) => [
      key,
      value.stringValue ?? value.intValue,
    ])
  );
}

function detailAttributes(event: ReturnType<typeof createRoutingEvent>) {
  return Object.fromEntries(
    Object.entries(spanAttributes(event)).filter(([key]) => DETAIL_KEYS.includes(key))
  );
}

test("routingUsageDetails reads OpenAI and Claude usage shapes", () => {
  assert.deepEqual(
    routingUsageDetails({
      prompt_tokens: 100,
      completion_tokens: 50,
      prompt_tokens_details: { cached_tokens: 80 },
      completion_tokens_details: { reasoning_tokens: 30 },
    }),
    { cacheReadTokens: 80, cacheWriteTokens: null, reasoningTokens: 30 }
  );
  assert.deepEqual(
    routingUsageDetails({ cache_read_input_tokens: 0, cache_creation_input_tokens: 12 }),
    { cacheReadTokens: 0, cacheWriteTokens: 12, reasoningTokens: null }
  );
});

test("a span has no detail attributes when nothing was reported", () => {
  const event = createRoutingEvent({
    requestId: "attempt-1",
    provider: "openai",
    model: "gpt-4o-mini",
    latencyMs: 1,
    outcome: "success",
    ...routingUsageDetails({ prompt_tokens: 10, completion_tokens: 5 }),
  });
  assert.deepEqual(detailAttributes(event), {
    "gen_ai.request.model": "gpt-4o-mini",
    "gen_ai.response.model": "gpt-4o-mini",
  });
});

test("a span names its details like the call-log OTLP exporter", () => {
  const span = spanAttributes(
    createRoutingEvent({
      requestId: "attempt-2",
      provider: "openai",
      model: "gpt-4o-mini",
      requestedModel: "smart",
      comboName: "smart",
      latencyMs: 1,
      outcome: "success",
      cacheReadTokens: 80,
      cacheWriteTokens: 12,
      reasoningTokens: 30,
    })
  );
  const callLogSpan = buildOtlpPayload(
    [
      {
        id: "log-1",
        timestamp: "2026-01-01T00:00:00.000Z",
        path: "/v1/chat/completions",
        status: 200,
        provider: "openai",
        model: "gpt-4o-mini",
        requestedModel: "smart",
        comboName: "smart",
        duration: 1,
        tokensCacheRead: 80,
        tokensCacheWrite: 12,
        tokensReasoning: 30,
      } as Parameters<typeof buildOtlpPayload>[0][number],
    ],
    otlpHttpConfigSchema.parse({ endpoint: "https://collector.example/v1/traces" })
  ).resourceSpans[0].scopeSpans[0].spans[0];
  const callLogAttributes = Object.fromEntries(
    callLogSpan.attributes.map(({ key, value }) => [
      key,
      "stringValue" in value ? value.stringValue : "intValue" in value ? value.intValue : undefined,
    ])
  );

  for (const key of DETAIL_KEYS) {
    assert.ok(span[key], `the routing span carries ${key}`);
    assert.equal(span[key], callLogAttributes[key], key);
  }
  assert.equal("gen_ai.usage.cache_write.input_tokens" in span, false);
  assert.equal("omniroute.combo" in span, false);
  assert.equal("omniroute.requested_model" in span, false);
});

const USAGE = {
  prompt_tokens: 100,
  completion_tokens: 50,
  total_tokens: 150,
  prompt_tokens_details: { cached_tokens: 80 },
  completion_tokens_details: { reasoning_tokens: 30 },
};

for (const stream of [false, true]) {
  test(`${stream ? "streaming" : "non-streaming"} combo call exports its token details and names`, async () => {
    await h.resetStorage();
    await h.seedConnection("openai");
    const combo = `smart-${stream ? "stream" : "json"}`;
    await h.combosDb.createCombo({
      name: combo,
      strategy: "priority",
      models: ["openai/gpt-4o-mini"],
    });
    const chunk = (body: object) =>
      `data: ${JSON.stringify({ id: "c", object: "chat.completion.chunk", model: "gpt-4o-mini", ...body })}\n\n`;
    globalThis.fetch = async () =>
      stream
        ? new Response(
            chunk({
              choices: [
                { index: 0, delta: { role: "assistant", content: "hi" }, finish_reason: null },
              ],
            }) +
              chunk({ choices: [{ index: 0, delta: {}, finish_reason: "stop" }], usage: USAGE }) +
              "data: [DONE]\n\n",
            { headers: { "Content-Type": "text/event-stream" } }
          )
        : h.buildOpenAIResponse("hi", "gpt-4o-mini", USAGE);

    const res = await h.handleChat(
      h.buildRequest({
        body: {
          model: combo,
          stream,
          messages: [{ role: "user", content: `usage ${crypto.randomUUID()}` }],
        },
      })
    );
    await res.text();
    assert.equal(res.status, 200);

    const event = await h.waitFor(() =>
      recentRoutingEvents().find((candidate) => candidate.comboName === combo)
    );
    assert.ok(event, "routing event of the combo call");
    assert.equal(event.model, "gpt-4o-mini");
    assert.deepEqual(detailAttributes(event), {
      "gen_ai.usage.cache_read.input_tokens": "80",
      "gen_ai.usage.reasoning.output_tokens": "30",
      "gen_ai.request.model": combo,
      "gen_ai.response.model": "gpt-4o-mini",
      "omniroute.combo.name": combo,
    });
  });
}

// Gemini leaves a counter out when it has nothing to report, so the span must leave it out too.
for (const stream of [false, true]) {
  for (const thoughts of [undefined, 6]) {
    test(`${stream ? "streaming" : "non-streaming"} Gemini call with thoughtsTokenCount ${thoughts}`, async () => {
      await h.resetStorage();
      const connection = await h.seedConnection("gemini");
      const body = JSON.stringify({
        candidates: [
          { content: { role: "model", parts: [{ text: "hi" }] }, finishReason: "STOP", index: 0 },
        ],
        usageMetadata: {
          promptTokenCount: 10,
          candidatesTokenCount: 5,
          totalTokenCount: 15 + (thoughts ?? 0),
          ...(thoughts === undefined ? {} : { thoughtsTokenCount: thoughts }),
        },
      });
      globalThis.fetch = async () =>
        stream
          ? new Response(`data: ${body}\n\n`, { headers: { "Content-Type": "text/event-stream" } })
          : new Response(body, { headers: { "Content-Type": "application/json" } });

      const res = await h.handleChat(
        h.buildRequest({
          body: {
            model: "gemini/gemini-2.5-flash",
            stream,
            messages: [{ role: "user", content: `thoughts ${crypto.randomUUID()}` }],
          },
        })
      );
      await res.text();
      assert.equal(res.status, 200);

      const event = await h.waitFor(() =>
        recentRoutingEvents().find((candidate) => candidate.connectionId === connection.id)
      );
      assert.ok(event, "routing event of the Gemini call");
      assert.equal(event.outputTokens, 5 + (thoughts ?? 0));
      assert.equal(
        detailAttributes(event)["gen_ai.usage.reasoning.output_tokens"],
        thoughts === undefined ? undefined : String(thoughts)
      );
    });
  }
}
