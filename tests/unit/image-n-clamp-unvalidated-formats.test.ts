// The image count `n` reaches every image builder as a positive integer no larger than the
// fan-out cap, whatever the caller sent. Segmind, SD WebUI and ComfyUI read `body.n` directly.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-image-n-clamp-"));

const { handleImageGeneration } = await import("../../open-sse/handlers/imageGeneration.ts");
const { IMAGE_FANOUT_MAX_N } = await import("../../open-sse/handlers/imageGeneration/fanOut.ts");
const dbCore = await import("../../src/lib/db/core.ts");

// Release the DB singleton so the runner can exit.
test.after(() => {
  dbCore.resetDbInstance();
});

const originalFetch = globalThis.fetch;
const originalSetTimeout = globalThis.setTimeout;

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  globalThis.setTimeout = originalSetTimeout;
});

const json = (value: unknown) =>
  new Response(JSON.stringify(value), {
    status: 200,
    headers: { "content-type": "application/json" },
  });

// Each runner sends one request with the given `n` and returns the batch size the upstream saw.
const FORMATS: Record<string, (n: unknown) => Promise<unknown>> = {
  async segmind(n) {
    let seen: unknown;
    globalThis.fetch = async (_url, options: RequestInit = {}) => {
      seen = JSON.parse(String(options.body)).samples;
      return new Response(new Uint8Array([1, 2, 3]), {
        status: 200,
        headers: { "content-type": "image/jpeg" },
      });
    };
    await handleImageGeneration({
      body: { model: "segmind/flux-schnell", prompt: "p", n },
      credentials: { apiKey: "segmind-key" },
      log: null,
    });
    return seen;
  },
  async sdwebui(n) {
    let seen: unknown;
    globalThis.fetch = async (_url, options: RequestInit = {}) => {
      seen = JSON.parse(String(options.body)).batch_size;
      return json({ images: ["YmFzZTY0"] });
    };
    await handleImageGeneration({
      body: { model: "sdwebui/sdxl-base-1.0", prompt: "p", n },
      credentials: null,
      log: null,
    });
    return seen;
  },
  async comfyui(n) {
    let seen: unknown;
    globalThis.setTimeout = ((cb: () => void) => {
      cb();
      return 0;
    }) as unknown as typeof setTimeout;
    globalThis.fetch = async (url, options: RequestInit = {}) => {
      const u = String(url);
      if (u.endsWith("/prompt")) {
        seen = JSON.parse(String(options.body)).prompt["5"].inputs.batch_size;
        return json({ prompt_id: "image-1" });
      }
      if (u.includes("/history/")) {
        return json({
          "image-1": {
            outputs: { 9: { images: [{ filename: "f.png", subfolder: "", type: "output" }] } },
          },
        });
      }
      return new Response(new Uint8Array([9]), { status: 200 });
    };
    await handleImageGeneration({
      body: { model: "comfyui/flux-dev", prompt: "p", n },
      credentials: null,
      log: null,
    });
    return seen;
  },
};

for (const [format, run] of Object.entries(FORMATS)) {
  test(`${format}: an oversized n is clamped to the fan-out cap`, async () => {
    assert.equal(await run(5000), IMAGE_FANOUT_MAX_N);
  });

  test(`${format}: a non-numeric n becomes 1`, async () => {
    assert.equal(await run("abc"), 1);
    assert.equal(await run({}), 1);
  });

  test(`control: ${format} keeps a valid n and defaults to 1`, async () => {
    assert.equal(await run(3), 3);
    assert.equal(await run(undefined), 1);
  });
}
