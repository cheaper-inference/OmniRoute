import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { seedDataDirFromTemplate } from "../_setup/dbTemplate.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kea-10847-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET ||= "kea-10847-test-secret";
// A cold catalog build under tsx can take longer than the production request budget.
process.env.CATALOG_BUILD_TIMEOUT_MS ||= "120000";

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const { aiHordeImageCatalog } = await import("../../open-sse/services/aihordeImageCatalog.ts");
const { classifyRoute } = await import("../../src/server/authz/classify.ts");
const modelsRoute = await import("../../src/app/api/v1/models/handler.ts");

const tagsUrl = "http://localhost/v1/api/tags";
const modelsUrl = "http://localhost/v1/models";

test.before(async () => {
  seedDataDirFromTemplate(core, TEST_DATA_DIR);
  await settingsDb.updateSettings({
    requireLogin: true,
    password: "hashed-password",
    requireAuthForModels: true,
  });
});

test.after(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("the versioned tags route is client API and the legacy route is management", () => {
  assert.equal(classifyRoute("/v1/api/tags", "GET").routeClass, "CLIENT_API");
  assert.equal(classifyRoute("/api/v1/api/tags", "GET").routeClass, "CLIENT_API");
  assert.equal(classifyRoute("/api/tags", "GET").routeClass, "MANAGEMENT");
});

test("GET /v1/api/tags lists Ollama tags from the catalog using a bearer API key", async (t) => {
  const tagsRoute = await import("../../src/app/api/v1/api/tags/route.ts");
  t.mock.method(aiHordeImageCatalog, "ensureFresh", async () => {});
  await providersDb.createProviderConnection({
    provider: "codex",
    authType: "apikey",
    name: "kea-10847-codex",
    apiKey: "sk-test",
    isActive: true,
    testStatus: "active",
  });
  const key = await apiKeysDb.createApiKey("kea-10847-tags", "machine-kea-10847");
  const headers = { Authorization: `Bearer ${key.key}` };
  const catalogResponse = await modelsRoute.GET(new Request(modelsUrl, { headers }));
  assert.equal(catalogResponse.status, 200);
  const catalog = (await catalogResponse.json()) as {
    data: Array<{ id: string; context_length?: number }>;
  };
  const catalogModel = catalog.data.find((model) => model.id === "cx/gpt-5.5");
  assert.ok(catalogModel, "expected the configured Codex model in the catalog");

  const tagsResponse = await tagsRoute.GET(new Request(tagsUrl, { headers }));
  assert.equal(tagsResponse.status, 200);
  const body = (await tagsResponse.json()) as { models: Array<{ name: string }> };
  assert.ok(Array.isArray(body.models));
  const tag = body.models.find((model) => model.name === catalogModel.id);
  assert.partialDeepStrictEqual(tag, {
    name: catalogModel.id,
    model: catalogModel.id,
    modified_at: "2026-01-01T00:00:00Z",
    size: 0,
    digest: `omniroute:${catalogModel.id}`,
    details: {
      format: "openai",
      family: "gpt-5.5",
      parameter_size: catalogModel.context_length
        ? `${catalogModel.context_length} ctx`
        : "unknown",
      quantization_level: "dynamic",
    },
  });
});

test("GET /v1/api/tags returns the same rejection as /v1/models for missing and invalid keys", async () => {
  const tagsRoute = await import("../../src/app/api/v1/api/tags/route.ts");
  for (const headers of [new Headers(), new Headers({ Authorization: "Bearer invalid-key" })]) {
    const expected = await modelsRoute.GET(new Request(modelsUrl, { headers }));
    const actual = await tagsRoute.GET(new Request(tagsUrl, { headers }));
    assert.equal(expected.status, 401);
    assert.equal(actual.status, expected.status);
    assert.equal(await actual.text(), await expected.text());
  }
});

test("OPTIONS /v1/api/tags allows GET with Authorization", async () => {
  const tagsRoute = await import("../../src/app/api/v1/api/tags/route.ts");
  const response = await tagsRoute.OPTIONS();
  assert.equal(response.status, 204);
  assert.match(response.headers.get("Access-Control-Allow-Methods") ?? "", /\bGET\b/);
  assert.match(response.headers.get("Access-Control-Allow-Headers") ?? "", /\bAuthorization\b/i);
});
