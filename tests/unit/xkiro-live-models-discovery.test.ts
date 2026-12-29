import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// xKiro is registered as an OpenAI-compatible gateway whose registry seed is
// only the offline fallback; live discovery must probe
// https://api.xkiro.com/v1/models through the NAMED_OPENAI_STYLE_PROVIDERS
// branch in GET /api/providers/[id]/models. Without that classification the
// route serves the static seed with source: "local_catalog".
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-xkiro-discovery-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsRoute = await import("../../src/app/api/providers/[id]/models/route.ts");
const { isNamedOpenAIStyleProvider, NAMED_OPENAI_STYLE_PROVIDERS } =
  await import("../../src/app/api/providers/[id]/models/discovery/providerSets.ts");

const originalFetch = globalThis.fetch;
const XKIRO_MODELS_URL = "https://api.xkiro.com/v1/models";

function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("xkiro is classified as a named OpenAI-style provider for live discovery", () => {
  assert.equal(isNamedOpenAIStyleProvider("xkiro"), true);
  assert.ok(NAMED_OPENAI_STYLE_PROVIDERS.has("xkiro"));
});

test("GET /api/providers/[id]/models fetches the live xkiro catalog", async () => {
  resetStorage();
  const connection = await providersDb.createProviderConnection({
    provider: "xkiro",
    authType: "apikey",
    name: "xkiro-live",
    apiKey: "xkiro-fixture-key",
    isActive: true,
    testStatus: "active",
  });

  let fetched = false;
  globalThis.fetch = async (url) => {
    if (String(url) === XKIRO_MODELS_URL) {
      fetched = true;
      return Response.json({
        object: "list",
        data: [{ id: "live-only-xkiro-model" }, { id: "stealth/big-pickle" }],
      });
    }
    return new Response("not found", { status: 404 });
  };

  try {
    const response = await modelsRoute.GET(
      new Request(`http://localhost/api/providers/${connection.id}/models?refresh=true`),
      { params: { id: connection.id } }
    );
    assert.equal(response.status, 200);
    const body = (await response.json()) as {
      provider: string;
      source: string;
      models: Array<{ id: string }>;
    };
    assert.equal(body.provider, "xkiro");
    assert.equal(body.source, "api", "xkiro must serve the live upstream catalog");
    assert.ok(fetched, `should have probed ${XKIRO_MODELS_URL}`);
    assert.ok(
      body.models.some((model) => model.id === "live-only-xkiro-model"),
      "live-only model should be returned"
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("GET /api/providers/[id]/models falls back to the xkiro seed catalog on fetch failure", async () => {
  resetStorage();
  const connection = await providersDb.createProviderConnection({
    provider: "xkiro",
    authType: "apikey",
    name: "xkiro-fallback",
    apiKey: "xkiro-fixture-key-2",
    isActive: true,
    testStatus: "active",
  });

  globalThis.fetch = async () => new Response("bad gateway", { status: 502 });

  try {
    const response = await modelsRoute.GET(
      new Request(`http://localhost/api/providers/${connection.id}/models?refresh=true`),
      { params: { id: connection.id } }
    );
    assert.equal(response.status, 200);
    const body = (await response.json()) as {
      provider: string;
      source: string;
      models: Array<{ id: string }>;
    };
    assert.equal(body.provider, "xkiro");
    assert.equal(body.source, "local_catalog", "fallback keeps the registry seed");
    assert.ok(body.models.length > 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
