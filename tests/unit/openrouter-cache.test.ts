import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { getOpenRouterCatalog } from "../../src/lib/catalog/openrouterCatalog.ts";
import { getOpenRouterProviderStats } from "../../src/lib/catalog/openrouterProviderStats.ts";

test("OpenRouter caches keep separate files and TTL rules when refresh fails", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "openrouter-cache-"));
  const env = {
    DATA_DIR: dir,
    OPENROUTER_CATALOG_TTL_MS: "1000",
    OPENROUTER_PROVIDER_STATS_TTL_MS: "invalid",
  };
  for (const [key, value] of Object.entries(env)) {
    const original = process.env[key];
    t.after(() => {
      if (original === undefined) delete process.env[key];
      else process.env[key] = original;
    });
    process.env[key] = value;
  }
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  let offline = false;
  const fetchMock = t.mock.method(globalThis, "fetch", async () => {
    if (offline) throw new Error("offline");
    return Response.json({ data: [] });
  });
  const dirPath = path.join(dir, "cache");
  const fresh = { data: [], stale: false, cachedAt: null, fromCache: false };
  assert.deepEqual(await getOpenRouterCatalog(), fresh);
  assert.deepEqual(await getOpenRouterProviderStats(), fresh);
  assert.deepEqual(fs.readdirSync(dirPath).sort(), [
    "openrouter-catalog.json",
    "openrouter-provider-stats.json",
  ]);
  const fetchedAt = new Date(Date.now() - 60_000).toISOString();
  const catalog = [{ id: "example/model" }];
  const stats = [{ slug: "example" }];
  fs.writeFileSync(
    path.join(dirPath, "openrouter-catalog.json"),
    JSON.stringify({ fetchedAt, data: catalog })
  );
  fs.writeFileSync(
    path.join(dirPath, "openrouter-provider-stats.json"),
    JSON.stringify({ fetchedAt, data: stats })
  );
  offline = true;
  fetchMock.mock.resetCalls();
  assert.deepEqual(await getOpenRouterProviderStats(), {
    data: stats,
    stale: false,
    cachedAt: fetchedAt,
    fromCache: true,
  });
  assert.equal(fetchMock.mock.callCount(), 0);
  assert.deepEqual(await getOpenRouterCatalog(), {
    data: catalog,
    stale: true,
    cachedAt: fetchedAt,
    fromCache: true,
  });
  assert.equal(fetchMock.mock.callCount(), 1);

  fs.writeFileSync(path.join(dirPath, "openrouter-provider-stats.json"), "{");
  assert.deepEqual(await getOpenRouterProviderStats(), {
    data: [],
    stale: true,
    cachedAt: null,
    fromCache: false,
  });
});
