import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { getSettledModelCatalogRouteResponse } from "../_setup/modelCatalogFixture.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-custom-tts-"));
process.env.DATA_DIR = dataDir;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const providerModels = await import("../../src/app/api/provider-models/route.ts");
const providerCatalog = await import("../../src/app/api/v1/providers/[provider]/models/route.ts");
const publicCatalog = await import("../../src/app/api/v1/models/handler.ts");
const catalog = await import("../../src/app/api/v1/models/catalog.ts");
const speech = await import("../../src/app/api/v1/audio/speech/route.ts");
const { resolveProviderServiceKinds } = await import("../../open-sse/config/mediaServiceKinds.ts");

type Model = { id: string; type?: string; subtype?: string; qualifiedId?: string };
const modelId = "gemini-next-release-tts";
const publicId = `google/${modelId}`;
const managementUrl = "http://localhost/api/provider-models";

async function listPublicModels(): Promise<Model[]> {
  const response = await getSettledModelCatalogRouteResponse(catalog, () =>
    publicCatalog.GET(new Request("http://localhost/api/v1/models"))
  );
  assert.equal(response.status, 200);
  return (await response.json()).data;
}

async function listPlaygroundModels(): Promise<Model[]> {
  const response = await getSettledModelCatalogRouteResponse(catalog, () =>
    providerCatalog.GET(
      new Request("http://localhost/api/v1/providers/gemini/models?subtype=speech"),
      { params: Promise.resolve({ provider: "gemini" }) }
    )
  );
  assert.equal(response.status, 200);
  return (await response.json()).data;
}

test.after(async () => {
  await catalog.__flushCatalogBackgroundRefreshForTest();
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

test("a custom Gemini speech model is selectable, uses the default voice, and leaves both catalogs after deletion", async (t) => {
  assert.ok(resolveProviderServiceKinds("gemini", ["llm"]).includes("tts"));
  await updateSettings({ requireLogin: false, requireApiKey: false, hideAutoCombos: true });
  await createProviderConnection({
    provider: "gemini",
    authType: "apikey",
    name: "Gemini speech test",
    apiKey: "test-key",
    isActive: true,
  });
  assert.ok(!(await listPublicModels()).some((model) => model.id === publicId));

  const added = await providerModels.POST(
    new Request(managementUrl, {
      method: "POST",
      body: JSON.stringify({
        provider: "gemini",
        modelId,
        apiFormat: "audio-speech",
        supportedEndpoints: ["audio-speech"],
      }),
    })
  );
  assert.equal(added.status, 200);

  const catalog = await listPublicModels();
  assert.deepEqual(
    catalog.filter((model) => model.id === publicId).map(({ type, subtype }) => [type, subtype]),
    [["audio", "speech"]]
  );
  assert.ok(!catalog.some((model) => model.id === `gemini/${modelId}`));
  const options = await listPlaygroundModels();
  assert.equal(options.find((model) => model.id === modelId)?.qualifiedId, publicId);
  assert.ok(options.some((model) => model.id === "gemini-2.5-flash-preview-tts"));
  assert.ok(options.every((model) => model.type === "audio" && model.subtype === "speech"));

  const upstream = t.mock.method(globalThis, "fetch", async (url, init) => {
    assert.equal(
      String(url),
      `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent`
    );
    assert.equal(
      JSON.parse(String(init?.body)).generationConfig.speechConfig.voiceConfig.prebuiltVoiceConfig
        .voiceName,
      "Kore"
    );
    return Response.json({
      candidates: [
        {
          content: {
            parts: [
              { inlineData: { data: Buffer.alloc(8).toString("base64"), mimeType: "audio/pcm" } },
            ],
          },
        },
      ],
    });
  });
  const spoken = await speech.POST(
    new Request("http://localhost/api/v1/audio/speech", {
      method: "POST",
      body: JSON.stringify({ model: publicId, input: "Hello" }),
    }),
    {}
  );
  assert.equal(spoken.status, 200);
  assert.equal(Buffer.from(await spoken.arrayBuffer()).toString("ascii", 0, 4), "RIFF");
  assert.equal(upstream.mock.callCount(), 1);

  const removed = await providerModels.DELETE(
    new Request(`${managementUrl}?provider=gemini&model=${modelId}&resetOverride=true`, {
      method: "DELETE",
    })
  );
  assert.equal(removed.status, 200);
  assert.equal((await removed.json()).removed, true);
  assert.ok(!(await listPublicModels()).some((model) => model.id === publicId));
  assert.ok(!(await listPlaygroundModels()).some((model) => model.id === modelId));
});
