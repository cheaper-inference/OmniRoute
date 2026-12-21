import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-minimax-m4-video-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET ||= "minimax-m4-video-test-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const catalog = await import("../../src/app/api/v1/models/catalog.ts");
const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");
const { getCanonicalModelMetadata } = await import("../../src/lib/modelMetadataRegistry.ts");
const { getModelPreserveVideoUrl } =
  await import("../../src/lib/db/models/modelPreserveVideoUrl.ts");
const { filterToOpenAIFormat } =
  await import("../../open-sse/translator/helpers/openaiHelper.ts");
const { filterTargetsByRequestCompatibility } = await import("../../open-sse/services/combo.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const targetModels = ["command-code/minimax/minimax-m4", "opencode-go/minimax-m4"] as const;
const log = { info() {}, warn() {}, error() {}, debug() {} };

test("MiniMax M4 registry entries declare image and video input", () => {
  for (const id of targetModels) {
    const capabilities = getResolvedModelCapabilities(id);
    assert.equal(capabilities.supportsVision, true, `${id} vision`);
    assert.equal(capabilities.supportsVideo, true, `${id} video`);
    assert.equal(capabilities.contextWindow, 1000000, `${id} context window`);
  }
});

test("OpenAI-format translation keeps video_url for registry video models", () => {
  for (const id of targetModels) {
    const [provider, ...modelParts] = id.split("/");
    const model = modelParts.join("/");
    assert.equal(getModelPreserveVideoUrl(provider, model), true, `${id} preserveVideoUrl`);

    const body = {
      model,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "describe this clip" },
            { type: "video_url", video_url: { url: "https://example.com/clip.mp4" } },
          ],
        },
      ],
    };
    const preserved = filterToOpenAIFormat(structuredClone(body), { preserveVideoUrl: true }) as {
      messages: Array<{ content: Array<{ type: string }> }>;
    };
    assert.deepEqual(
      preserved.messages[0].content.map((part) => part.type),
      ["text", "video_url"],
      `${id} keeps video_url`
    );
    const stripped = filterToOpenAIFormat(structuredClone(body), { preserveVideoUrl: false }) as {
      messages: Array<{ content: Array<{ type: string }> }>;
    };
    assert.deepEqual(
      stripped.messages[0].content.map((part) => part.type),
      ["text"],
      `${id} strips video_url without the flag`
    );
  }
  assert.equal(getModelPreserveVideoUrl("openai", "gpt-4o"), undefined);
});

test("canonical metadata advertises video only for video-capable models", () => {
  for (const id of targetModels) {
    const [provider, ...modelParts] = id.split("/");
    const metadata = getCanonicalModelMetadata({ provider, model: modelParts.join("/") });
    assert.ok(metadata, `${id} canonical metadata`);
    assert.ok(metadata.modalities.input.includes("video"), `${id} canonical video input`);
    assert.ok(metadata.modalities.input.includes("image"), `${id} canonical image input`);
  }
  const textOnly = getCanonicalModelMetadata({ provider: "openai", model: "gpt-4o-mini" });
  assert.ok(textOnly);
  assert.equal(textOnly.modalities.input.includes("video"), false);
});

test("a combo of MiniMax M4 targets accepts and advertises video", () => {
  const targets = targetModels.map((modelStr) => ({
    kind: "model" as const,
    stepId: modelStr,
    executionKey: modelStr,
    modelStr,
    provider: modelStr.split("/")[0],
    providerId: modelStr.split("/")[0],
    connectionId: null,
    weight: 1,
    label: null,
  }));
  const videoBody = {
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "describe this clip" },
          { type: "video_url", video_url: { url: "https://example.com/clip.mp4" } },
        ],
      },
    ],
  };

  assert.deepEqual(filterTargetsByRequestCompatibility(targets, videoBody, log), targets);
});

test("combo catalog advertises video for every MiniMax M4 target", async () => {
  await providersDb.createProviderConnection({
    provider: "command-code",
    authType: "apikey",
    name: "minimax-m4-command-code",
    apiKey: "command-code-test-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  await providersDb.createProviderConnection({
    provider: "opencode-go",
    authType: "apikey",
    name: "minimax-m4-opencode-go",
    apiKey: "opencode-go-test-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  await combosDb.createCombo({
    name: "minimax-m4",
    strategy: "fill-first",
    models: [...targetModels],
  });

  const response = await catalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models")
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { data: Array<Record<string, unknown>> };

  for (const id of ["cmd/minimax/minimax-m4", "opencode-go/minimax-m4"]) {
    const entry = body.data.find((item) => item.id === id);
    assert.ok(entry, `${id} listed`);
    assert.ok(
      Array.isArray(entry.input_modalities) && entry.input_modalities.includes("video"),
      `${id} input_modalities includes video`
    );
  }

  const combo = body.data.find((item) => item.id === "minimax-m4");
  assert.ok(combo, "combo listed");
  assert.ok(
    Array.isArray(combo.input_modalities) && combo.input_modalities.includes("video"),
    "combo input_modalities includes video"
  );
  assert.equal((combo.capabilities as Record<string, unknown>).vision, true);
});
