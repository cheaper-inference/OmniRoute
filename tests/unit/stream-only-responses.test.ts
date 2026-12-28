import assert from "node:assert/strict";
import test from "node:test";
import { runSingleModelTest } from "@/lib/api/modelTestRunner";
import { resetDbInstance } from "@/lib/db/core";
import { createProviderConnection } from "@/lib/db/providers";
import { createProviderNode } from "@/lib/db/providers/nodes";
import { waitForCallLogSaves } from "@/lib/usage/callLogs";

const providerId = "openai-compatible-responses-stream-test";
const modelId = "probe-model";
const baseUrl = "https://example.test/v1";
const originalFetch = globalThis.fetch;

const events = [
  { type: "response.output_text.delta", delta: "OK" },
  { type: "response.completed", response: { id: "resp_test", status: "completed", output: [] } },
];

function streamResponse(frames: unknown[]) {
  return new Response(frames.map((frame) => "data: " + JSON.stringify(frame) + "\n\n").join(""), {
    headers: { "content-type": "text/event-stream" },
  });
}

test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  await waitForCallLogSaves(10_000);
});

test.after(() => resetDbInstance());

test("dashboard probe reads text from a stream-only Responses node", async () => {
  await createProviderNode({
    id: providerId,
    type: "openai-compatible",
    name: "Stream test",
    prefix: "streamtest",
    apiType: "responses",
    baseUrl,
  });
  const connection = await createProviderConnection({
    provider: providerId,
    authType: "apikey",
    name: "test",
    apiKey: "test",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { apiType: "responses", baseUrl },
  });
  const requests: unknown[] = [];
  globalThis.fetch = async (url, init) => {
    const body = JSON.parse(String(init?.body));
    requests.push([String(url), init?.method, body.model, body.stream, "input" in body]);
    if (body.stream !== true)
      return Response.json({ error: { message: "Stream must be set to true" } }, { status: 403 });
    return streamResponse(events);
  };
  const result = await runSingleModelTest({
    providerId,
    modelId,
    connectionId: String(connection.id),
    streamChat: true,
    timeoutMs: 15_000,
  });
  assert.equal(
    result.status,
    "ok",
    JSON.stringify({ requests, status: result.status, http: result.httpStatus })
  );
  assert.equal(result.responseText, "OK");
  assert.deepEqual(requests.at(-1), [baseUrl + "/responses", "POST", modelId, true, true]);
});
