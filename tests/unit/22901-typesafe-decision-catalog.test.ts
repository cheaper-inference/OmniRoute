// #22901 — TypeSafe Jev models must appear in /v1/models and /v1/systemone/models as
// decision rows (api_format "systemone"), even though the provider has no models endpoint.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-22901-typesafe-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const v1ModelsCatalog = await import("../../src/app/api/v1/models/catalog.ts");
const decisionCatalog = await import("../../src/app/api/v1/_shared/decisionCatalog.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("#22901: active typesafe connection advertises Jev decision models", async () => {
  await providersDb.createProviderConnection({
    provider: "typesafe",
    authType: "apikey",
    name: "typesafe-test",
    apiKey: "sk-test",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });

  const response = await v1ModelsCatalog.getUnifiedModelsResponse(
    new Request("http://localhost/v1/models")
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { data: Array<Record<string, unknown>> };

  for (const modelId of ["jev-1.14.0", "jev-1.13.0", "jev-latest"]) {
    const entry = body.data.find((m) => m.id === `typesafe/${modelId}`);
    assert.ok(entry, `expected typesafe/${modelId} in catalog`);
    assert.equal(entry!.type, "decisions");
    assert.equal(entry!.api_format, "systemone");
    assert.equal(entry!.owned_by, "typesafe");
    assert.deepEqual(entry!.supported_endpoints, ["decisions"]);
  }

  const decisionRows = decisionCatalog.buildDecisionCatalogRows(body.data);
  assert.ok(
    decisionRows.some((row) => row.id === "typesafe/jev-1.14.0" && row.api_format === "systemone")
  );
});

test("#22901: every advertised Jev id has a TypeSafe price row", async () => {
  const { TYPESAFE_SYSTEMONE_MODELS } = await import("../../open-sse/config/systemOneRegistry.ts");
  const { DEFAULT_PRICING_INFERENCE } =
    await import("../../src/shared/constants/pricing/inference-hosts.ts");
  const typesafePrices = DEFAULT_PRICING_INFERENCE.typesafe as Record<string, unknown>;

  assert.ok(TYPESAFE_SYSTEMONE_MODELS.length > 0);
  for (const { id } of TYPESAFE_SYSTEMONE_MODELS) {
    assert.ok(typesafePrices[id], `typesafe/${id} is advertised but has no price row`);
  }
});
