import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { setImmediate } from "node:timers/promises";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "haiper-status-"));
const { handleHaiperImageGeneration } =
  await import("../../open-sse/handlers/imageGeneration/providers/haiper.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => resetDbInstance());

test("Haiper keeps polling completed jobs without an image and reports a later failure", async (t) => {
  const replies = [
    { job_id: "job" },
    { status: "completed" },
    { status: "succeeded", output: {} },
    { status: "failed" },
  ];
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json(replies.shift()));
  const pending = handleHaiperImageGeneration({
    model: "image",
    provider: "haiper",
    providerConfig: {
      baseUrl: "https://example.com/create",
      statusUrl: "https://example.com/status",
    },
    body: { prompt: "a lake" },
    credentials: {},
    log: undefined,
  });
  for (let i = 0; i < 3; i++) {
    await setImmediate();
    t.mock.timers.tick(5000);
  }
  assert.deepEqual(await pending, {
    success: false,
    status: 502,
    error: "Haiper image generation failed",
  });
  assert.equal(fetchMock.mock.callCount(), 4);
});
