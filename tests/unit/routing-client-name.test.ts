/**
 * Routing spans name the client tool that sent the request, without its full User-Agent.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

process.env.APP_LOG_TO_FILE = "false";

const h = await createChatPipelineHarness("routing-client-name");
const { buildOtlpTracesPayload } = await import("../../open-sse/services/routing/otel.ts");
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

const CASES = [
  { userAgent: "claude-cli/2.1.300 (external, cli)", client: "claude-code" },
  { userAgent: "codex-tui/0.162.1 (Linux 6.17; x86_64)", client: "codex" },
  { userAgent: "My-Agent/1.2 (build 77)", client: "my-agent" },
  // A known client name anywhere in the header wins over the first product (documented).
  { userAgent: "curl/8.0 (claude-code)", client: "claude-code" },
  { userAgent: "", client: null },
];

for (const stream of [false, true]) {
  for (const { userAgent, client } of CASES) {
    test(`${stream ? "streaming" : "non-streaming"}: ${userAgent || "no User-Agent"} is ${client}`, async () => {
      await h.resetStorage();
      const connection = await h.seedConnection("openai");
      globalThis.fetch = async () =>
        stream
          ? new Response(
              'data: {"id":"c","object":"chat.completion.chunk","model":"gpt-4o-mini","choices":[{"index":0,"delta":{"role":"assistant","content":"hi"},"finish_reason":"stop"}]}\n\n' +
                "data: [DONE]\n\n",
              { headers: { "Content-Type": "text/event-stream" } }
            )
          : h.buildOpenAIResponse("hi");

      const res = await h.handleChat(
        h.buildRequest({
          headers: userAgent ? { "User-Agent": userAgent } : {},
          body: {
            model: "openai/gpt-4o-mini",
            stream,
            messages: [{ role: "user", content: `client ${crypto.randomUUID()}` }],
          },
        })
      );
      await res.text();
      assert.equal(res.status, 200);

      const event = await h.waitFor(() =>
        recentRoutingEvents().find((candidate) => candidate.connectionId === connection.id)
      );
      assert.ok(event, "routing event of this request");
      assert.equal(event.client, client);

      const payload = JSON.stringify(buildOtlpTracesPayload([event], "test"));
      assert.equal(payload.includes('"omniroute.client"'), client !== null);
      if (userAgent) assert.ok(!payload.includes(userAgent), "the full User-Agent is not exported");
    });
  }
}
