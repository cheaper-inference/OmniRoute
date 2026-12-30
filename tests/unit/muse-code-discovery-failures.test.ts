import assert from "node:assert/strict";
import test from "node:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "muse-listing-"));
process.env.DATA_DIR = dataDir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});
const { MUSE_CODE_MODELS_URL } = await import("../../open-sse/config/museCode.ts");
const { maybeHandleMuseCodeModelDiscovery } =
  await import("../../src/app/api/providers/[id]/models/museCodeDiscovery.ts");

const options = {
  provider: "muse-code",
  apiKey: "fixture",
  accessToken: null,
  proxy: null,
  maybeReturnCachedDiscovery: () => null,
  maybeReturnAutoFetchDisabled: () => null,
  buildDiscoveryFallbackResponse: () => null,
  buildApiDiscoveryResponse: async (models: Record<string, unknown>[]) =>
    Response.json(models.map((model) => model.id)),
};

test("a failed usable listing retains its HTTP status even when the catalog also fails", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async (url: unknown) =>
      new Response(null, { status: String(url) === MUSE_CODE_MODELS_URL ? 503 : 404 })
  );
  const response = await maybeHandleMuseCodeModelDiscovery(options);
  assert.ok(response);
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { error: "Muse Code models API failed: 503" });
});

test("a non-Error catalog rejection leaves callable models available", async (t) => {
  t.mock.method(globalThis, "fetch", async (url: unknown) => {
    if (String(url) === MUSE_CODE_MODELS_URL)
      return Response.json({ data: [{ id: "muse-spark-1.3" }] });
    const catalog = new Response();
    t.mock.method(catalog, "json", () => Promise.reject("catalog unavailable"));
    return catalog;
  });
  const response = await maybeHandleMuseCodeModelDiscovery(options);
  assert.ok(response);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), ["muse-spark-1.3"]);
});
