import assert from "node:assert/strict";
import test from "node:test";

import { getRegistryEntry } from "../../open-sse/config/providerRegistry.ts";
import { shouldArmEmptyStreamContentProbe } from "../../open-sse/services/streamRecovery.ts";
import { markEmptyTurnExecution } from "../../open-sse/utils/emptyTurnPolicy.ts";
import { ensureStreamReadiness } from "../../open-sse/utils/streamReadiness.ts";

const supportedProviders = ["claude", "codex", "openrouter"];
const excludedProviders = ["tokenrouter", "openai", "gemini", "", null, undefined];

test("the opt-in content probe covers Claude, Codex and OpenRouter", () => {
  for (const provider of supportedProviders) {
    assert.equal(shouldArmEmptyStreamContentProbe(provider, true), true, provider);
  }
  for (const provider of excludedProviders) {
    assert.equal(shouldArmEmptyStreamContentProbe(provider, true), false, String(provider));
  }
});

test("the content probe stays off for all providers when the flag is disabled", () => {
  for (const provider of [...supportedProviders, ...excludedProviders]) {
    assert.equal(shouldArmEmptyStreamContentProbe(provider, false), false, String(provider));
  }
});

const encoder = new TextEncoder();
const probeOptions = { timeoutMs: 500, contentProbeMs: 1_000, provider: "openrouter" };
const roleStart = 'data: {"choices":[{"delta":{"role":"assistant"}}]}\n\n';

function openRouterStream(chunks: string[]): Response {
  const baseUrl = getRegistryEntry("openrouter")?.baseUrl;
  assert.ok(baseUrl);
  const upstream = new Response(
    new ReadableStream<Uint8Array>({
      start(controller) {
        for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
        controller.close();
      },
    }),
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
  return markEmptyTurnExecution(upstream, baseUrl, {
    connectionId: "test-connection",
    apiKey: "test-key",
  });
}

test("OpenRouter content probe returns retryable empty_content at role-only EOF", async () => {
  const result = await ensureStreamReadiness(openRouterStream([roleStart]), probeOptions);

  assert.equal(result.ok, false);
  if (result.ok) assert.fail("a role-only stream without a terminal must be rejected");
  assert.equal(result.response.status, 502);
  assert.equal(result.code, "empty_content");
  assert.equal(result.type, "stream_empty_content");
  assert.equal(result.classificationReason, "Provider returned empty content");
});

test("OpenRouter content probe accepts text in the first delta", async () => {
  const text = 'data: {"choices":[{"delta":{"content":"Hello"}}]}\n\n';
  const result = await ensureStreamReadiness(openRouterStream([text]), probeOptions);

  assert.equal(result.ok, true);
  assert.equal(await result.response.text(), text);
});

test("OpenRouter content probe preserves a trusted empty stop (#16072)", async () => {
  const stop = 'data: {"choices":[{"delta":{},"finish_reason":"stop"}]}\n\n';
  const result = await ensureStreamReadiness(openRouterStream([roleStart, stop]), probeOptions);

  assert.equal(result.ok, true);
  assert.equal(await result.response.text(), roleStart + stop);
});
