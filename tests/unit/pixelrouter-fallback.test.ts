import assert from "node:assert/strict";
import test from "node:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = mkdtempSync(join(tmpdir(), "omni-pixelrouter-delivery-"));
process.env.DATA_DIR = root;
const db = await import("../../src/lib/db/core.ts");
const { executeImageWithCredentialFallback } =
  await import("../../src/sse/services/imageCredentialRetry.ts");
const { runImageComboTargets } = await import("../../open-sse/services/imageCombo.ts");
const { handleImageGeneration } = await import("../../open-sse/handlers/imageGeneration.ts");
const { setPinnedFetchTestOverride } = await import("../../open-sse/utils/remoteMediaFetch.ts");

test.after(() => {
  db.resetDbInstance();
  rmSync(root, { recursive: true, force: true });
});

test("a post-submission Pixel Router 401 never rotates credentials", async () => {
  let rotations = 0;
  const response = await executeImageWithCredentialFallback({
    provider: "pixelrouter",
    requestedModel: "auto-image",
    credentials: { connectionId: "original", apiKey: "fixture" },
    execute: async () => ({ success: false, status: 401, retryable: false, stopFallback: true }),
    selectNextCredentials: async () => {
      rotations++;
      return null;
    },
  });
  assert.equal(response.result.status, 401);
  assert.equal(rotations, 0);
});

test("Pixel Router only rotates on a 402 when submission is unambiguous", async () => {
  for (const submissionState of ["ambiguous", "definitive-failure"] as const) {
    let rotations = 0;
    const response = await executeImageWithCredentialFallback({
      provider: "pixelrouter",
      requestedModel: "auto-image",
      credentials: { connectionId: "original", apiKey: "fixture" },
      execute: async () => ({ success: false, status: 402, submissionState }),
      selectNextCredentials: async () => {
        rotations++;
        return null;
      },
    });
    assert.equal(response.result.status, 402);
    assert.equal(rotations, submissionState === "ambiguous" ? 0 : 1);
  }
});

test("a lost Pixel Router acknowledgement ends the image combo after a single submission", async (t) => {
  const quote = { sandbox: false, model: "bytedance/seedream-5-5", type: "image", cost_usd: 0.04 };
  const calls: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string) => {
    calls.push(url);
    if (url.endsWith("/quotes")) return Response.json(quote);
    if (url.endsWith("/balance"))
      return Response.json({ sandbox: false, available_usd: 1, frozen: false });
    throw new Error("connection lost");
  });
  const targets: string[] = [];
  const result = await runImageComboTargets([{ modelStr: "pixelrouter" }, { modelStr: "other" }], {
    resolveProvider: (t) => ({ provider: t.modelStr, model: quote.model }),
    resolveCredentials: async () => ({ connectionId: "configured" }),
    dispatch: async ({ provider }) => {
      targets.push(provider);
      if (provider !== "pixelrouter") return { success: true };
      return handleImageGeneration({
        credentials: { apiKey: "pr_live_" + "0".repeat(64) },
        body: { prompt: "lake", model: "pixelrouter/" + quote.model },
        log: null,
      });
    },
  });
  assert.equal(calls.filter((url) => url.endsWith("/generations")).length, 1);
  assert.deepEqual(targets, ["pixelrouter"]);
  assert.equal(result.outcome, "terminal");
});

test("a client disconnect during base64 delivery stops the download and keeps the receipt cost private", async (t) => {
  const quote = { type: "image", model: "bytedance/seedream-5-5", cost_usd: 0.04, sandbox: false };
  const controller = new AbortController();
  t.mock.method(globalThis, "fetch", async (url: string) => {
    if (url.endsWith("/quotes")) return Response.json(quote);
    if (url.endsWith("/balance"))
      return Response.json({ sandbox: false, available_usd: 1, frozen: false });
    return Response.json({
      ...quote,
      id: "live_332ffb64-8caf-43c4-88bf-1d16dd8b410a",
      status: "completed",
      output: "https://1.1.1.1/image.png",
    });
  });
  let aborted = false;
  setPinnedFetchTestOverride(async (_input, init) => {
    controller.abort();
    aborted = Boolean(init?.signal?.aborted);
    throw new Error("stopped");
  });
  t.after(() => setPinnedFetchTestOverride(undefined));
  const result = await handleImageGeneration({
    credentials: { apiKey: "pr_live_" + "0".repeat(64) },
    body: { prompt: "lake", model: "pixelrouter/" + quote.model, response_format: "b64_json" },
    log: null,
    signal: controller.signal,
  });
  assert.equal(aborted, true);
  assert.equal(result.status, 499);
  assert.equal(result.stopFallback, true);
  assert.equal(result.data, undefined);
});

test("an uncertain Pixel Router video submission blocks another paid target", async () => {
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const { createCombo } = await import("../../src/lib/db/combos.ts");
  const { executeVideoCombo } = await import("../../open-sse/services/videoCombo.ts");
  const logger = await import("../../src/sse/utils/logger.ts");
  for (const provider of ["pixelrouter", "xai"]) {
    await createProviderConnection({ provider, authType: "apikey", apiKey: "fixture" });
  }
  const models = ["pixelrouter/auto-video", "xai/grok-imagine-video"];
  const name = "protected-video";
  await createCombo({ name, strategy: "priority", models });
  const calls: unknown[] = [];
  const response = await executeVideoCombo(
    name,
    { model: name, prompt: "lake" },
    {
      request: new Request("https://example.org/"),
      policy: {},
      generateVideo: async ({ body }) => {
        calls.push(body.model);
        return {
          success: false as const,
          status: 502,
          error: "lost acknowledgement",
          stopFallback: true,
        };
      },
    },
    Date.now(),
    logger
  );
  assert.deepEqual(calls, [models[0]]);
  assert.equal(response.status, 502);
});

for (const status of [400, 401, 402]) {
  test("Pixel Router rotates a rejected credential before submission " + status, async () => {
    let rotations = 0;
    await executeImageWithCredentialFallback({
      provider: "pixelrouter",
      requestedModel: "auto-image",
      credentials: { connectionId: "original", apiKey: "fixture" },
      execute: async () => ({ success: false, status, retryable: false }),
      selectNextCredentials: async () => {
        rotations++;
        return null;
      },
    });
    assert.equal(rotations, 1);
  });
}
