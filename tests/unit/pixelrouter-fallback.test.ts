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

test("a connection cut after a Pixel Router submission is not resent and ends the image combo", async (t) => {
  // The default transport policy resends a POST on a fresh connection. A 429 or 402 to that
  // second POST would read as a refusal, although the first one may already be billed.
  const { proxyFetch } = await import("../../open-sse/utils/proxyFetch.ts");
  const env = { NO_PROXY: "pixelrouter.ai", PROXY_STRICT_POST_REPLAY_ENABLED: "false" };
  for (const [key, value] of Object.entries(env)) {
    const previous = process.env[key];
    process.env[key] = value;
    t.after(() => {
      if (previous === undefined) delete process.env[key];
      else process.env[key] = previous;
    });
  }
  const quote = { sandbox: false, model: "bytedance/seedream-5-5", type: "image", cost_usd: 0.04 };
  let submissions = 0;
  const transport = async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.endsWith("/quotes")) return Response.json(quote);
    if (url.endsWith("/balance"))
      return Response.json({ sandbox: false, available_usd: 1, frozen: false });
    submissions++;
    if (submissions === 1) throw new TypeError("fetch failed", { cause: { code: "ECONNRESET" } });
    return new Response("", { status: 429 });
  };
  t.mock.method(globalThis, "fetch", (input: RequestInfo | URL, init?: RequestInit) =>
    proxyFetch(input, init, { undiciFetch: transport, nativeFetch: transport })
  );
  const targets: string[] = [];
  const result = await runImageComboTargets([{ modelStr: "pixelrouter" }, { modelStr: "other" }], {
    resolveProvider: (target) => ({ provider: target.modelStr, model: quote.model }),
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
  assert.equal(submissions, 1);
  assert.deepEqual(targets, ["pixelrouter"]);
  assert.equal(result.outcome, "terminal");
});

test("a possibly billed job never reaches another provider in a combo with Agnes", async () => {
  // 502 blocks Agnes under the quota-only policy; a definitive 429 would otherwise move on.
  for (const failure of [
    { status: 502 },
    { status: 429, submissionState: "definitive-failure" as const },
  ]) {
    const targets: string[] = [];
    const result = await runImageComboTargets(
      ["pixelrouter", "agnes", "other"].map((modelStr) => ({ modelStr })),
      {
        quotaOnlyFallback: true,
        resolveProvider: (target) => ({ provider: target.modelStr, model: "image" }),
        resolveCredentials: async (provider) => ({ connectionId: provider }),
        dispatch: async ({ provider }) => {
          targets.push(provider);
          return provider === "pixelrouter"
            ? { success: false, error: "quota exceeded", stopFallback: true, ...failure }
            : { success: true };
        },
      }
    );
    assert.deepEqual(targets, ["pixelrouter"]);
    assert.equal(result.outcome, "terminal");
  }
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

for (const [name, submit, expected] of [
  ["a refused submission", () => new Response("", { status: 402 }), 2],
  [
    "a connection lost after submission",
    () => {
      throw new Error("connection lost");
    },
    1,
  ],
] as const) {
  test(name + " reaches " + expected + " target(s) of a priority video combo", async (t) => {
    const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
    const { createCombo } = await import("../../src/lib/db/combos.ts");
    const { executeVideoCombo } = await import("../../open-sse/services/videoCombo.ts");
    const { handleVideoGeneration } = await import("../../open-sse/handlers/videoGeneration.ts");
    const logger = await import("../../src/sse/utils/logger.ts");
    for (const provider of ["pixelrouter", "xai"]) {
      await createProviderConnection({ provider, authType: "apikey", apiKey: "fixture" });
    }
    const quote = { sandbox: false, model: "alibaba/wan-3-0-video", type: "video", cost_usd: 0.3 };
    let submissions = 0;
    t.mock.method(globalThis, "fetch", async (url: string) => {
      if (url.endsWith("/quotes")) return Response.json(quote);
      if (url.endsWith("/balance"))
        return Response.json({ sandbox: false, available_usd: 1, frozen: false });
      submissions++;
      return submit();
    });
    const models = ["pixelrouter/" + quote.model, "xai/grok-imagine-video"];
    const comboName = "video-after-" + expected;
    await createCombo({ name: comboName, strategy: "priority", models });
    const calls: unknown[] = [];
    const response = await executeVideoCombo(
      comboName,
      { model: comboName, prompt: "lake" },
      {
        request: new Request("https://example.org/"),
        policy: {},
        generateVideo: async (options) => {
          calls.push(options.body.model);
          if (options.body.model !== models[0]) {
            return {
              success: true as const,
              data: { created: 1, data: [{ url: "https://cdn.example.org/a.mp4", format: "mp4" }] },
            };
          }
          return handleVideoGeneration({
            ...options,
            credentials: { apiKey: "pr_live_" + "0".repeat(64) },
          });
        },
      },
      Date.now(),
      logger
    );
    assert.equal(submissions, 1);
    assert.deepEqual(calls, models.slice(0, expected));
    assert.equal(response.status, expected === 2 ? 200 : 502);
  });
}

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
