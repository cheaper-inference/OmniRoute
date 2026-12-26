// A model id the free-catalog ledger retired with reason `id-retired` must not stay in the
// static registry seed of the same provider: the live /v1/models sync serves the real catalog,
// and the seed would keep advertising an id the vendor removed.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agnes-seed-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { REGISTRY } = await import("../../open-sse/config/providerRegistry.ts");
const { RETIRED_FREE_ROWS } = await import("../../open-sse/config/freeModelCatalog.ts");

test.after(() => {
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const AGNES_PROVIDERS = ["agnes", "agnes-cn"] as const;

function seededIds(provider: string): string[] {
  return REGISTRY[provider].models.map((m: { id: string }) => m.id);
}

for (const provider of AGNES_PROVIDERS) {
  test(`${provider}: no seeded model id is retired as id-retired`, () => {
    const retired = new Set(
      RETIRED_FREE_ROWS.filter((r) => r.provider === provider && r.reason === "id-retired").map(
        (r) => r.modelId
      )
    );
    assert.ok(retired.size > 0, "the ledger must list retired ids for this provider");
    const stale = seededIds(provider).filter((id) => retired.has(id));
    assert.deepEqual(stale, [], `${provider} still seeds retired ids: ${stale.join(", ")}`);
  });

  test(`${provider}: agnes-3.0-flash stays seeded`, () => {
    assert.ok(seededIds(provider).includes("agnes-3.0-flash"));
  });
}
