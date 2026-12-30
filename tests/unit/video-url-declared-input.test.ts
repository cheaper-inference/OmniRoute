import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// The combo guard accepts a video request when the synced model declares "video". The translator
// must then keep the "video_url" part, or the request is answered without the video.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-video-declared-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const compat = await import("../../src/lib/db/models/compat.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");

const PROVIDER = "openai-compatible-chat-declared-video";

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(resetStorage);
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function sentPartTypes(model: string): string[] {
  const translated = translateRequest(
    "openai",
    "openai",
    model,
    {
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "describe" },
            { type: "video_url", video_url: { url: "https://cdn.example.com/clip.mp4" } },
          ],
        },
      ],
    },
    false,
    null,
    PROVIDER
  ) as { messages: Array<{ content: Array<{ type: string }> }> };
  return translated.messages[0].content.map((part) => part.type);
}

test("a synced model that declares video keeps the video_url part without any flag", async () => {
  await modelsDb.replaceSyncedAvailableModelsForConnection(PROVIDER, "conn", [
    { id: "sees-video", name: "Sees video", supportedInputTypes: ["text", "image", "video"] },
    { id: "text-only", name: "Text only", supportedInputTypes: ["text"] },
    { id: "undeclared", name: "Undeclared" },
  ]);

  assert.deepEqual(sentPartTypes("sees-video"), ["text", "video_url"]);
  assert.deepEqual(sentPartTypes("text-only"), ["text"]);
  assert.deepEqual(sentPartTypes("undeclared"), ["text"]);
});

test("an explicit false still wins over the declared video input", async () => {
  await modelsDb.replaceSyncedAvailableModelsForConnection(PROVIDER, "conn", [
    { id: "sees-video", name: "Sees video", supportedInputTypes: ["text", "video"] },
  ]);
  compat.mergeModelCompatOverride(PROVIDER, "sees-video", { preserveVideoUrl: false });

  assert.deepEqual(sentPartTypes("sees-video"), ["text"]);
});
