/**
 * #12627 — a hung coalesced catalog rebuild must not pin later GET /v1/models clients.
 */
import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-12627-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const catalogCache = await import("../../src/app/api/v1/models/catalogCache.ts");
const { invalidateModelCatalogCache } = await import("../../src/lib/db/readCache.ts");

function request() {
  return new Request("http://localhost/v1/models");
}

function payload(body: string): catalogCache.CatalogPayload {
  return { body, headers: { "content-type": "application/json" }, status: 200, cacheTTL: 60_000 };
}

const neverResolves = () => new Promise(() => {});

// The cache key awaits the caller's permission lookup before the build and its timeout timer
// start. Let that settle (setImmediate is not mocked) before a test advances a mocked clock.
const identityLookupSettled = () => new Promise<void>((resolve) => setImmediate(resolve));

test.beforeEach(() => {
  catalogCache.__resetCatalogBuilderRunsForTest();
  process.env.CATALOG_BUILD_TIMEOUT_MS = "40";
});

test.afterEach(() => {
  delete process.env.CATALOG_BUILD_TIMEOUT_MS;
});

test("#12627 cold hung rebuild returns retryable 503", async () => {
  const res = await catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: {}, diagnosticHeaders: {} },
    neverResolves as (req: Request) => Promise<catalogCache.CatalogPayload>
  );
  assert.equal(res.status, 503);
  assert.equal(res.headers.get("Retry-After"), "1");
  assert.equal(res.headers.get("x-omniroute-catalog"), "build-timeout");
  const body = await res.json();
  assert.equal(body.error.message, "catalog_build_timeout");
  assert.equal(body.error.code, "service_unavailable");
});

test("a cold build with no list to fall back on outlasts the short bound for every waiter", async (t) => {
  delete process.env.CATALOG_BUILD_TIMEOUT_MS;
  t.mock.timers.enable({ apis: ["Date", "setTimeout"] });
  let finishBuild!: (built: catalogCache.CatalogPayload) => void;
  const read = () =>
    catalogCache.resolveCachedCatalogResponse(
      request(),
      { corsHeaders: {}, diagnosticHeaders: {} },
      () =>
        new Promise((resolve) => {
          finishBuild = resolve;
        })
    );

  const first = read();
  await identityLookupSettled();
  t.mock.timers.tick(24_500);
  const second = read();
  await identityLookupSettled();
  finishBuild(payload("built-after-24-seconds"));

  for (const response of await Promise.all([first, second])) {
    assert.equal(response.status, 200);
    assert.equal(await response.text(), "built-after-24-seconds");
  }
  assert.equal(catalogCache.__getCatalogBuilderRunsForTest(), 1);
});

test("a hung cold build still ends in a retryable 503", async (t) => {
  delete process.env.CATALOG_BUILD_TIMEOUT_MS;
  t.mock.timers.enable({ apis: ["Date", "setTimeout"] });
  const pending = catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: {}, diagnosticHeaders: {} },
    neverResolves as (req: Request) => Promise<catalogCache.CatalogPayload>
  );
  await identityLookupSettled();
  t.mock.timers.tick(25_000);

  const response = await pending;
  assert.equal(response.status, 503);
  assert.equal(response.headers.get("Retry-After"), "16");
});

test("a request with a last-good list waits only the short bound", async (t) => {
  delete process.env.CATALOG_BUILD_TIMEOUT_MS;
  t.mock.timers.enable({ apis: ["Date", "setTimeout"] });
  await catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: {}, diagnosticHeaders: {} },
    async () => payload("good")
  );
  catalogCache.__expireCatalogCacheForTest(60_000);

  const pending = catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: {}, diagnosticHeaders: {} },
    neverResolves as (req: Request) => Promise<catalogCache.CatalogPayload>
  );
  await identityLookupSettled();
  t.mock.timers.tick(catalogCache.CATALOG_BUILD_TIMEOUT_MS_DEFAULT);

  const response = await pending;
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "good");
});

test("#12627 timeout serves last-good 200 when a prior build succeeded", async () => {
  const first = await catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: {}, diagnosticHeaders: {} },
    async () => payload("good")
  );
  assert.equal(await first.text(), "good");
  catalogCache.__expireCatalogCacheForTest(60_000);

  const second = await catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: {}, diagnosticHeaders: {} },
    neverResolves as (req: Request) => Promise<catalogCache.CatalogPayload>
  );
  assert.equal(second.status, 200);
  assert.equal(await second.text(), "good");
  assert.equal(second.headers.get("x-omniroute-catalog"), "last-good");
});

test("catalog state invalidation never serves a pre-write last-good response", async () => {
  const first = await catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: {}, diagnosticHeaders: {} },
    async () => payload("visible-before-hide")
  );
  assert.equal(await first.text(), "visible-before-hide");

  invalidateModelCatalogCache();
  const second = await catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: {}, diagnosticHeaders: {} },
    neverResolves as (req: Request) => Promise<catalogCache.CatalogPayload>
  );

  assert.equal(second.status, 503);
  assert.equal(second.headers.get("x-omniroute-catalog"), "build-timeout");
});

test("cold real build error still rejects (never masked as 503)", async () => {
  const err = new Error("boom");
  catalogCache.__forceCatalogInFlightRejectionForTest(request(), err);
  await assert.rejects(
    catalogCache.resolveCachedCatalogResponse(
      request(),
      { corsHeaders: {}, diagnosticHeaders: {} },
      async () => payload("unused")
    ),
    /boom/
  );
});

test("rapid retry joins the orphaned build (one builder run, two 503s)", async () => {
  const p1 = catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: {}, diagnosticHeaders: {} },
    neverResolves as (req: Request) => Promise<catalogCache.CatalogPayload>
  );
  const p2 = catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: {}, diagnosticHeaders: {} },
    neverResolves as (req: Request) => Promise<catalogCache.CatalogPayload>
  );
  const [r1, r2] = await Promise.all([p1, p2]);
  assert.equal(r1.status, 503);
  assert.equal(r2.status, 503);
  assert.equal(catalogCache.__getCatalogBuilderRunsForTest(), 1);
});

test("diagnostic header merges without case duplicates", async () => {
  const res = await catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: { "X-Omniroute-Catalog": "stale-value" }, diagnosticHeaders: {} },
    neverResolves as (req: Request) => Promise<catalogCache.CatalogPayload>
  );
  assert.equal(res.status, 503);
  const raw = [...res.headers.entries()].filter(([k]) => k.toLowerCase() === "x-omniroute-catalog");
  assert.equal(raw.length, 1);
  assert.equal(raw[0][1], "build-timeout");
});

test("slow build converging after two timeouts serves 200 on next retry", async () => {
  // The build is held open by an explicit gate instead of a fixed 120ms sleep: with a
  // wall-clock builder, an event-loop stall of ~80ms between the two requests (a loaded
  // CI host) let the build finish before the second waiter's 40ms timer fired, so the
  // second request saw 200 and the test failed for reasons unrelated to the code.
  let releaseBuild!: () => void;
  const buildGate = new Promise<void>((resolve) => {
    releaseBuild = resolve;
  });
  const slowBuilder = async () => {
    await buildGate;
    return payload("late-good");
  };
  const first = await catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: {}, diagnosticHeaders: {} },
    slowBuilder
  );
  assert.equal(first.status, 503);
  const second = await catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: {}, diagnosticHeaders: {} },
    slowBuilder
  );
  assert.equal(second.status, 503);
  releaseBuild();
  await catalogCache.__flushCatalogBackgroundRefreshForTest();
  // Let the in-flight bookkeeping (`finally`) settle so the retry cannot simply join
  // the finished build; it must be served from the cache the converged build stored.
  await new Promise((r) => setImmediate(r));
  const third = await catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: {}, diagnosticHeaders: {} },
    neverResolves as (req: Request) => Promise<catalogCache.CatalogPayload>
  );
  assert.equal(third.status, 200);
  assert.equal(await third.text(), "late-good");
});

test("eternally hung build is replaced, never pinned", async (t) => {
  const timeoutMs = 20;
  process.env.CATALOG_BUILD_TIMEOUT_MS = String(timeoutMs);
  // Timeout waves use Date.now(), so advance it together with the request timer.
  t.mock.timers.enable({ apis: ["Date", "setTimeout"] });
  for (let attempt = 0; attempt < 3; attempt++) {
    const pending = catalogCache.resolveCachedCatalogResponse(
      request(),
      { corsHeaders: {}, diagnosticHeaders: {} },
      neverResolves as (req: Request) => Promise<catalogCache.CatalogPayload>
    );
    await identityLookupSettled();
    t.mock.timers.tick(timeoutMs);
    assert.equal((await pending).status, 503);
    assert.equal(catalogCache.__getCatalogBuilderRunsForTest(), 1);
  }

  const fresh = catalogCache.resolveCachedCatalogResponse(
    request(),
    { corsHeaders: {}, diagnosticHeaders: {} },
    async () => payload("fresh")
  );
  await identityLookupSettled();
  assert.equal(catalogCache.__getCatalogBuilderRunsForTest(), 2);
  const response = await fresh;
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "fresh");
});
