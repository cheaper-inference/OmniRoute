/**
 * Mistral Vibe over ACP hands the agent one text prompt: no image part and no
 * tool definition reaches the model. `/v1/models` must not advertise either for
 * a connection on that transport, and must keep advertising both over HTTP.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mvibe-catalog-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "mvibe-catalog-test-secret";
process.env.CATALOG_BUILD_TIMEOUT_MS = "240000"; // load-tolerant

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const catalog = await import("../../src/app/api/v1/models/catalog.ts");

type CatalogRow = {
  id: string;
  capabilities?: Record<string, unknown>;
  input_modalities?: string[];
};

test.after(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function vibeRows(): Promise<CatalogRow[]> {
  const response = await catalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models")
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { data?: CatalogRow[] };
  const rows = (body.data ?? []).filter((row) => /^(mvibe|mistral-vibe)\//.test(row.id));
  assert.ok(rows.length > 0, "the Mistral Vibe models stay listed");
  return rows;
}

async function addVibeConnection(name: string, providerSpecificData: Record<string, unknown>) {
  const created = (await providersDb.createProviderConnection({
    provider: "mistral-vibe",
    authType: "oauth",
    name,
    accessToken: `vibe-token-${name}`,
    isActive: true,
    providerSpecificData,
  })) as { id: string };
  return created.id;
}

function assertTextOnly(rows: CatalogRow[], why: string) {
  for (const row of rows) {
    assert.equal(row.capabilities?.vision, false, `${row.id} vision: ${why}`);
    assert.equal(row.capabilities?.tool_calling, false, `${row.id} tool_calling: ${why}`);
    assert.deepEqual(row.input_modalities, ["text"], `${row.id} input_modalities: ${why}`);
  }
}

test(
  "/v1/models advertises image input and tools for Mistral Vibe only over HTTP",
  { timeout: 280000 },
  async () => {
    // The transport defaults to ACP when the connection does not name one.
    const firstId = await addVibeConnection("first", {});
    assertTextOnly(await vibeRows(), "ACP is the default transport");

    await providersDb.updateProviderConnection(firstId, {
      providerSpecificData: { transportMode: "http" },
    });
    const overHttp = await vibeRows();
    assert.ok(
      overHttp.some((row) => row.capabilities?.vision === true),
      "HTTP relays image parts"
    );
    assert.ok(
      overHttp.some((row) => row.capabilities?.tool_calling === true),
      "HTTP relays tools"
    );
    assert.ok(
      overHttp.some((row) => row.input_modalities?.includes("image")),
      "HTTP lists image input"
    );

    // A request may land on either account, so one ACP connection is enough to
    // stop the promise.
    await addVibeConnection("second", { transportMode: "acp" });
    assertTextOnly(await vibeRows(), "one of the two connections runs ACP");
  }
);
