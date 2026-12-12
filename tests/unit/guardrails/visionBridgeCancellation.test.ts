import assert from "node:assert/strict";
import test from "node:test";
import { VisionBridgeGuardrail } from "../../../src/lib/guardrails/visionBridge.ts";
import { callVisionModel } from "../../../src/lib/guardrails/visionBridgeHelpers.ts";

const pixel =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9WlM8AAAAASUVORK5CYII=";
const describeModel = "openai/gpt-4o";

function describe(signal: AbortSignal, fetchImpl: typeof fetch) {
  const bridge = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => ({
        visionBridgeEnabled: true,
        modalityBridgeVisionMode: "describe",
        modalityBridgeCacheEnabled: false,
        visionBridgeModel: describeModel,
      }),
      resolveComboVisionDecision: async () => "not-combo",
      callVisionModel: (image, config) =>
        callVisionModel(
          image,
          { ...config, routeThroughOmniRoute: true, fetchImpl },
          "test-key",
          { selectionCacheTtlMs: 0 },
          {
            hasUsableCredentials: async (id) => id === describeModel,
            isBlockedNoAuthProvider: async () => true,
          }
        ),
    },
  });
  const body = {
    model: "fixture/text",
    input: [{ role: "user", content: [{ type: "input_image", image_url: pixel }] }],
  };
  return bridge.preCall(body, { model: body.model, signal });
}

test("an already cancelled Responses request makes no vision describe fetch", async () => {
  let attempts = 0;
  const result = await describe(AbortSignal.abort(), async () => {
    attempts++;
    return Response.json({ choices: [{ message: { content: "unexpected caption" } }] });
  });

  assert.equal(attempts, 0);
  assert.equal(result.block, false);
});

test("cancelling one description aborts its fetch and a concurrent description completes", async () => {
  const parent = new AbortController();
  const started = Promise.withResolvers<AbortSignal>();
  const release = Promise.withResolvers<void>();
  let attempts = 0;
  const pending = describe(parent.signal, async (_url, init) => {
    attempts++;
    const signal = init?.signal;
    assert.ok(signal);
    started.resolve(signal);
    await release.promise;
    signal.throwIfAborted();
    return Response.json({ choices: [{ message: { content: "unexpected caption" } }] });
  });

  try {
    const signal = await started.promise;
    const healthy = describe(new AbortController().signal, async () =>
      Response.json({ choices: [{ message: { content: "healthy caption" } }] })
    );
    parent.abort();
    const result = await healthy;
    assert.equal(result.block, false);
    assert.match(JSON.stringify(result.modifiedPayload), /healthy caption/);
    assert.equal(signal.aborted, true);
  } finally {
    release.resolve();
    await pending;
  }
  assert.equal(attempts, 1);
});
