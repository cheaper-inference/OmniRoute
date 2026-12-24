import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

type ComboTestResult = {
  status?: string;
  statusCode?: number;
  isTimeout?: boolean;
  error?: string;
};

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-stalled-body-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "combo-stalled-body-secret";

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const route = await import("../../src/app/api/combos/test/route.ts");

const originalFetch = globalThis.fetch;

test.beforeEach(async () => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  await combosDb.createCombo({
    name: "stalled-body-combo",
    models: ["provider/stalled-model"],
    strategy: "priority",
  });
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("stalled non-2xx error body past the probe deadline reports 504 timeout", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  let signal: AbortSignal | undefined;
  globalThis.fetch = async (_url, init) => {
    signal = init?.signal ?? undefined;
    return new Response(
      new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode('{"error":'));
          signal?.addEventListener("abort", () => controller.error(signal?.reason), {
            once: true,
          });
        },
      }),
      { status: 502, statusText: "Bad Gateway", headers: { "content-type": "application/json" } }
    );
  };

  const pending = route.POST(
    new Request("http://localhost/api/combos/test", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ comboName: "stalled-body-combo" }),
    })
  );
  await new Promise<void>((resolve) => setImmediate(resolve));
  assert.ok(signal);
  t.mock.timers.tick(route.COMBO_TEST_TIMEOUT_MS - 1);
  assert.equal(signal.aborted, false);
  t.mock.timers.tick(1);

  const body = (await (await pending).json()) as { results: ComboTestResult[] };
  assert.equal(body.results[0].status, "error");
  assert.equal(body.results[0].statusCode, 504);
  assert.equal(body.results[0].isTimeout, true);
  assert.equal(body.results[0].error, "No model output within 60s");
});
