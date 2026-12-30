import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const originalDir = process.env.DATA_DIR;
const dir = mkdtempSync(join(tmpdir(), "provider-rows-"));
process.env.DATA_DIR = dir;
const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { buildByProviderRows } = await import("../../src/lib/usage/providerDisplayNames.ts");

test.after(() => {
  resetDbInstance();
  if (originalDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDir;
  rmSync(dir, { recursive: true, force: true });
});

const usage = {
  requests: 3,
  successfulRequests: 2,
  promptTokens: 5,
  completionTokens: 3,
  totalTokens: 8,
  avgLatencyMs: 1.6,
};

test("equal provider labels retain separate costs keyed by provider ID", async () => {
  const insert = getDbInstance().prepare(`INSERT INTO provider_nodes
 (id,type,name,prefix,api_type,base_url,created_at,updated_at)
 VALUES (?, 'provider', ?, ?, 'chat', 'https://example.com/v1', 1, 1)`);
  insert.run("custom-a", "Shared", "first");
  insert.run("custom-b", "  ", "Shared");
  insert.run("custom-c", "  ", " ");
  const rows = await buildByProviderRows(
    ["custom-a", "custom-b", "custom-c"].map((provider) => ({ ...usage, provider })),
    new Map([
      ["custom-a", 1.2345678],
      ["custom-b", 2],
    ])
  );
  assert.deepEqual(
    rows.map(({ provider, cost }) => [provider, cost]),
    [
      ["Shared", 1.234568],
      ["Shared", 2],
      ["custom-c", 0],
    ]
  );
  assert.equal(rows[0].successRatePct, "66.67");
  assert.equal(rows[0].avgLatencyMs, 2);
});

test("a blank provider with no requests yields an unknown label and zero success rate", async () => {
  const [row] = await buildByProviderRows(
    [
      {
        provider: " ",
        requests: 0,
        successfulRequests: 0,
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
        avgLatencyMs: 0,
      },
    ],
    new Map()
  );
  assert.equal(row.provider, "unknown");
  assert.equal(row.successRatePct, 0);
  assert.equal(row.cost, 0);
});
