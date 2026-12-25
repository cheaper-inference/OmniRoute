import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { installOfflineCatalogNetwork } from "../_helpers/offlineCatalogNetwork.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-aihorde-chat-catalog-"));
process.env.DATA_DIR = dataDir;
process.env.AIHORDE_CATALOG_BACKGROUND_REFRESH_ENABLED = "false";

const imageModelName = "FLUX.1-schnell";
const network = installOfflineCatalogNetwork(async () =>
  Response.json([{ name: imageModelName, type: "image", count: 1 }])
);

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { __flushCatalogBackgroundRefreshForTest } =
  await import("../../src/app/api/v1/models/catalog.ts");
const { GET } = await import("../../src/app/api/v1/models/handler.ts");

network.activate();

test.before(async () => {
  await updateSettings({ requireAuthForModels: false, hideAutoCombos: true });
});

test.after(async () => {
  try {
    await __flushCatalogBackgroundRefreshForTest();
    assert.deepEqual(network.unexpectedRequests, []);
  } finally {
    resetDbInstance();
    rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    await network.restore();
  }
});

async function getHordeModels() {
  const response = await GET(new Request("http://localhost/v1/models"));
  const body = await response.text();
  assert.equal(response.status, 200, body);
  const { data } = JSON.parse(body) as {
    data: Array<{ id: string; owned_by: string; type?: string }>;
  };
  return data.filter(({ owned_by }) => owned_by === "aihorde");
}

test("GET /v1/models lists AI Horde chat fallback and image models without a saved connection", async () => {
  const models = await getHordeModels();
  assert.ok(
    models.some(({ id, type }) => id === `aihorde/${imageModelName}` && type === "image"),
    "expected the AI Horde image fixture in the catalog"
  );
  assert.ok(
    models.some(
      ({ id, type }) => id === "aihorde/koboldcpp/Apertus-v1.5-8B" && (type ?? "chat") === "chat"
    ),
    "expected the AI Horde chat fallback in the catalog"
  );
});

test("GET /v1/models omits AI Horde chat and image models when the provider is blocked", async () => {
  await updateSettings({ blockedProviders: ["aihorde"] });
  assert.deepEqual(await getHordeModels(), []);
});
