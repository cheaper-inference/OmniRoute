import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "minimax-h3-catalog-"));
process.env.DATA_DIR = dir;
process.env.API_KEY_SECRET = "synthetic-minimax-h3-catalog-secret";
await import("../_helpers/offlineCatalogDiscovery.ts");
const registry = await import("../../open-sse/config/imageRegistry.ts");
const db = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const models = await import("../../src/lib/db/models.ts");
const keys = await import("../../src/lib/db/apiKeys.ts");
const catalog = await import("../../src/app/api/v1/models/catalog.ts");
const unified = await import("../../src/app/api/v1/models/route.ts");
const images = await import("../../src/app/api/v1/images/generations/route.ts");
const providerModels = await import("../../src/app/api/v1/providers/[provider]/models/route.ts");

const regions = ["minimax", "minimax-cn"];
const variants = ["MiniMax-H3-Image", "MiniMax-H3-Image-Highspeed"];
const ids = regions.flatMap((region) => variants.map((id) => `${region}/${id}`));

test.after(() => {
  db.resetDbInstance();
  fs.rmSync(dir, { recursive: true, force: true });
});

test("H3 accepts generation and editing in both regions, without redirecting explicit ids", () => {
  const cn = registry.getImageProvider("minimax-cn");
  assert.equal(cn?.baseUrl, "https://api.minimax.cn/v1/images/generations");
  assert.deepEqual(
    cn?.models.map((m) => m.id),
    variants
  );
  assert.deepEqual(
    registry.getImageProvider("minimax")?.models.map((m) => m.id),
    ["image-01", "image-01-live", ...variants]
  );
  for (const model of variants) {
    assert.deepEqual(registry.parseImageModel(model), { provider: "minimax", model });
    assert.deepEqual(registry.parseImageModel(model, { preferProvider: "minimax-cn" }), {
      provider: "minimax-cn",
      model,
    });
    for (const provider of regions) {
      const id = `${provider}/${model}`;
      const preferProvider = provider === "minimax" ? "minimax-cn" : "minimax";
      assert.deepEqual(registry.parseImageModel(id, { preferProvider }), { provider, model });
      assert.equal(registry.isImageOnlyModel(id), true);
      const entry = registry.getImageModelEntry(id);
      assert.deepEqual(entry?.inputModalities, ["text", "image"]);
      assert.ok(!entry?.editOnly && !entry?.imageRequired);
    }
  }
});

interface Row {
  id: string;
  owned_by: string;
  type: string;
  input_modalities: string[];
  output_modalities: string[];
  supported_sizes: string[];
  media_capabilities: Record<string, unknown>;
}

async function list(endpoint: "models" | "images/generations", key?: string) {
  const route = endpoint === "models" ? unified : images;
  const response = await route.GET(
    new Request(`http://localhost/v1/${endpoint}`, {
      headers: key ? { Authorization: `Bearer ${key}` } : {},
    })
  );
  assert.equal(response.status, 200);
  const { data } = (await response.json()) as { data: Row[] };
  return data.filter((row) => row.id.includes("MiniMax-H3-Image"));
}

test("both catalogs deduplicate discovery and honor regional, key and image visibility", async () => {
  for (const provider of regions) {
    const connection = await providers.createProviderConnection({
      provider,
      authType: "apikey",
      name: provider,
      apiKey: "synthetic-provider-key",
      isActive: true,
      testStatus: "active",
    });
    assert.ok(connection);
    await models.replaceSyncedAvailableModelsForConnection(
      provider,
      connection.id,
      variants.map((id) => ({ id, name: id }))
    );
    catalog.__resetCatalogBuilderRunsForTest();
    if (provider === "minimax") {
      assert.deepEqual((await list("models")).map((m) => m.id).sort(), ids.slice(0, 2));
    }
  }

  const key = await keys.createApiKey("H3 regional access", "h3-catalog");
  const allowed = "minimax-cn/MiniMax-H3-Image-Highspeed";
  await keys.updateApiKeyPermissions(key.id, { allowedModels: [allowed] });
  for (const endpoint of ["models", "images/generations"] as const) {
    const rows = await list(endpoint);
    assert.deepEqual(rows.map((m) => m.id).sort(), [...ids].sort());
    for (const row of rows) {
      assert.equal(row.type, "image");
      assert.equal(row.owned_by, row.id.split("/")[0]);
      assert.deepEqual(row.input_modalities, ["text", "image"]);
      assert.deepEqual(row.output_modalities, ["image"]);
      assert.ok(row.supported_sizes.includes("auto") && row.supported_sizes.includes("1024x1024"));
      assert.equal(row.media_capabilities.max_reference_items, 16);
      assert.equal(row.media_capabilities.output_count_max, 10);
      assert.equal(row.media_capabilities.prompt_max_length, 32000);
    }
    assert.deepEqual(
      (await list(endpoint, key.key)).map((m) => m.id),
      [allowed]
    );
  }

  models.setModelIsHidden("minimax-cn", variants[1], true, "images");
  catalog.__resetCatalogBuilderRunsForTest();
  const response = await providerModels.GET(
    new Request("http://localhost/v1/providers/minimax-cn/models"),
    { params: Promise.resolve({ provider: "minimax-cn" }) }
  );
  assert.equal(response.status, 200);
  const { data } = (await response.json()) as { data: Row[] };
  assert.deepEqual(
    data.filter((m) => m.type === "image").map((m) => m.id),
    [variants[0]]
  );
  assert.deepEqual(await list("images/generations", key.key), []);
});
