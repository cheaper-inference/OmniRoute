import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const ownDataDir = process.env.DATA_DIR ? null : mkdtempSync(join(tmpdir(), "omniroute-pr-"));
if (ownDataDir) process.env.DATA_DIR = ownDataDir;

const { getAllImageModels, getImageProvider, parseImageModel } =
  await import("../../open-sse/config/imageRegistry.ts");
const { getAllVideoModels, getVideoProvider, parseVideoModel } =
  await import("../../open-sse/config/videoRegistry.ts");
const { getRegistryMediaKinds } = await import("../../open-sse/config/mediaServiceKinds.ts");
const { APIKEY_PROVIDERS, IMAGE_ONLY_PROVIDER_IDS, VIDEO_PROVIDER_IDS } =
  await import("../../src/shared/constants/providers.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
const { validateImageProviderApiKey } = await import("../../src/lib/providers/imageValidation.ts");
const { setSafeOutboundPinnedFetchTestOverride } =
  await import("../../src/shared/network/safeOutboundFetch.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

const provider = "pixelrouter";
const base = "https://pixelrouter.ai/v1";
const sandboxKey = "pr_test_" + "a".repeat(48);
const liveKey = "pr_live_" + "b".repeat(64);
const originalFetch = globalThis.fetch;

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  setSafeOutboundPinnedFetchTestOverride(undefined);
});

test.after(() => {
  resetDbInstance();
  if (ownDataDir) {
    delete process.env.DATA_DIR;
    rmSync(ownDataDir, { recursive: true, force: true, maxRetries: 5 });
  }
});

test("Pixel Router exposes distinct image and video catalog ids, including Auto", () => {
  const entry = APIKEY_PROVIDERS.pixelrouter;
  assert.equal(entry.alias, provider);
  assert.equal(entry.website, "https://pixelrouter.ai");
  assert.deepEqual(entry.serviceKinds, []);
  assert.ok(IMAGE_ONLY_PROVIDER_IDS.has(provider));
  assert.ok(VIDEO_PROVIDER_IDS.has(provider));
  assert.deepEqual(getRegistryMediaKinds(provider).sort(), ["image", "video"]);

  const image = getImageProvider(provider);
  const video = getVideoProvider(provider);
  assert.ok(image && video);
  assert.equal(image.format, "pixelrouter-image");
  assert.equal(video.format, "pixelrouter-video");
  assert.deepEqual(image.supportedSizes, ["1024x1024", "1792x1024", "1024x1792"]);
  for (const config of [image, video]) {
    assert.equal(config.baseUrl, base);
    assert.equal(config.authHeader, "bearer");
    assert.equal(config.authType, "apikey");
  }

  const images = ["auto-image", "bytedance/seedream-5-5", "google/nano-banana-3"];
  const videos = ["auto-video", "alibaba/wan-3-0-video", "bytedance/seedance-2-5"];
  for (const model of images) {
    assert.deepEqual(parseImageModel(`${provider}/${model}`), { provider, model });
  }
  for (const model of videos) {
    assert.deepEqual(parseVideoModel(`${provider}/${model}`), { provider, model });
  }
  const catalog = [...getAllImageModels(), ...getAllVideoModels()]
    .filter((model) => model.provider === provider)
    .map((model) => model.id);
  assert.deepEqual(
    catalog,
    [...images, ...videos].map((model) => `${provider}/${model}`)
  );
});

function mockRead(response: () => Response) {
  const calls: { url: string; method?: string; auth: string | null; redirect?: RequestRedirect }[] =
    [];
  const read: typeof fetch = async (input, init = {}) => {
    calls.push({
      url: String(input),
      method: init.method,
      auth: new Headers(init.headers).get("authorization"),
      redirect: init.redirect,
    });
    return response();
  };
  globalThis.fetch = read;
  setSafeOutboundPinnedFetchTestOverride(() => read);
  return calls;
}

const override = { baseUrl: "https://unrelated.example/v1" };

for (const [mode, apiKey] of [
  ["sandbox", sandboxKey],
  ["live", liveKey],
]) {
  test(`Pixel Router ${mode} validation reads the real balance origin even at zero funds`, async () => {
    const calls = mockRead(() =>
      Response.json({ sandbox: mode === "sandbox", available_usd: 0, frozen: false })
    );
    const result = await validateProviderApiKey({
      provider,
      apiKey,
      providerSpecificData: override,
    });
    assert.equal(result.valid, true);
    assert.deepEqual(calls, [
      { url: base + "/balance", method: "GET", auth: "Bearer " + apiKey, redirect: "manual" },
    ]);
  });
}

test("Pixel Router validation rejects malformed keys without making a request", async () => {
  const calls = mockRead(() => Response.json({}));
  const result = await validateImageProviderApiKey({ provider, apiKey: "pr_test_invalid" });
  assert.equal(result.valid, false);
  assert.equal(calls.length, 0);
});

test("Pixel Router validation rejects redirects, bad credentials and mismatched responses", async () => {
  for (const response of [
    () => Response.redirect(override.baseUrl),
    () => Response.json({ error: "invalid" }, { status: 401 }),
    () => Response.json({ sandbox: true, available_usd: 2, frozen: false }),
    () => Response.json({ sandbox: false, available_usd: "unexpected", frozen: false }),
    () => new Response("unexpected"),
  ]) {
    const calls = mockRead(response);
    const result = await validateImageProviderApiKey({
      provider,
      apiKey: liveKey,
      providerSpecificData: override,
    });
    assert.equal(result.valid, false);
    assert.deepEqual(
      calls.map((call) => call.url),
      [base + "/balance"]
    );
    assert.ok(!JSON.stringify(result).includes(liveKey));
  }
});
