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
  "gen_ai.usage.cache_write.input_tokens",
  "gen_ai.usage.reasoning.output_tokens",
  "omniroute.combo",
  "omniroute.requested_model",
];

function detailAttributes(event: ReturnType<typeof createRoutingEvent>) {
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
    payload.resourceSpans[0].scopeSpans[0].spans[0].attributes
      .filter((attribute) => DETAIL_KEYS.includes(attribute.key))
      .map(({ key, value }) => [key, value.stringValue ?? value.intValue])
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
  assert.deepEqual(detailAttributes(event), {});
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
      "omniroute.combo": combo,
      "omniroute.requested_model": combo,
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
