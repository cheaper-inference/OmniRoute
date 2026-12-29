import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-codex-hosted-count-"));

const core = await import("../../src/lib/db/core.ts");
const { handleImageGeneration } = await import("../../open-sse/handlers/imageGeneration.ts");

test.after(() => {
  core.resetDbInstance();
});

// A model served by the hosted image tool of the Codex Responses backend.
const HOSTED_MODEL = "codex/gpt-5.6-terra-image";

function hostedImageSse() {
  const item = { type: "image_generation_call", id: "ig_1", status: "completed", result: "YWJj" };
  const frame = JSON.stringify({ type: "response.output_item.done", item });
  return `event: response.output_item.done\ndata: ${frame}\n`;
}

async function generate(n: unknown) {
  const originalFetch = globalThis.fetch;
  let upstreamCalls = 0;
  globalThis.fetch = async () => {
    upstreamCalls += 1;
    return new Response(hostedImageSse(), { status: 200 });
  };
  try {
    const result = await handleImageGeneration({
      body: { model: HOSTED_MODEL, prompt: "logo", n },
      credentials: { accessToken: "codex-token" },
      log: null,
    });
    return { result, upstreamCalls };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

for (const n of [11, 1000]) {
  test(`the Codex hosted image path answers 400 for n=${n} without calling upstream`, async () => {
    const { result, upstreamCalls } = await generate(n);
    assert.equal(result.success, false);
    assert.equal(result.status, 400);
    assert.match(String(result.error), /n must be between 1 and 10/);
    assert.equal(upstreamCalls, 0);
  });
}

for (const n of [1, 2, 10]) {
  test(`the Codex hosted image path still makes ${n} upstream call(s) for n=${n}`, async () => {
    const { result, upstreamCalls } = await generate(n);
    assert.equal(result.success, true);
    assert.equal(upstreamCalls, n);
    assert.equal(result.data.data.length, n);
  });
}
