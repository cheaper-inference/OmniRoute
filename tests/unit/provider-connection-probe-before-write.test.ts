/**
 * A connection test re-checks the row inside the health-write transaction. When that
 * check rejects, nothing is written, and a caller's mergeApiKey never sees the stored
 * key: the probe check runs before the key merge and before the UPDATE (#23119).
 */
import { after, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-probe-before-write-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");

beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function createConnection() {
  const created = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "original",
    apiKey: "stored-runtime-value",
    isActive: true,
    testStatus: "active",
  });
  return String(created.id);
}

describe("probe check before the connection write", () => {
  it("a rejected probe writes nothing and never merges the key", async () => {
    const id = await createConnection();
    const merges: Array<[string | null, string]> = [];
    const changed = new Error("connection changed during the probe");

    await assert.rejects(
      providersDb.updateProviderConnection(
        id,
        { apiKey: "incoming-runtime-value", name: "renamed", testStatus: "error" },
        {
          mergeApiKey: (current, incoming) => {
            merges.push([current, incoming]);
            return `${current}+${incoming}`;
          },
          validateProbeState: () => {
            throw changed;
          },
        }
      ),
      changed
    );

    assert.deepEqual(merges, [], "the stored key is not handed to mergeApiKey");
    const row = (await providersDb.getProviderConnectionById(id)) as Record<string, unknown>;
    assert.equal(row.name, "original");
    assert.equal(row.testStatus, "active");
    assert.equal(row.apiKey, "stored-runtime-value");
  });

  it("an accepted probe sees the stored row and still merges the key", async () => {
    const id = await createConnection();
    const seen: Array<unknown> = [];

    await providersDb.updateProviderConnection(
      id,
      { apiKey: "incoming-runtime-value", name: "renamed" },
      {
        mergeApiKey: (current, incoming) => `${current}+${incoming}`,
        validateProbeState: (current) => {
          seen.push(current?.name);
        },
      }
    );

    assert.deepEqual(seen, ["original"]);
    const row = (await providersDb.getProviderConnectionById(id)) as Record<string, unknown>;
    assert.equal(row.name, "renamed");
    assert.equal(row.apiKey, "stored-runtime-value+incoming-runtime-value");
  });
});
