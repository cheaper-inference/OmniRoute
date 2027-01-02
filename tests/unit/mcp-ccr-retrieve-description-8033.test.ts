/**
 * #8033: `omniroute_ccr_retrieve` answers with a JSON object that holds the original text in
 * `content`. Models took that object for invalid file data, because the description did not say so.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ccr-description-"));
process.env.DATA_DIR = TEST_DATA_DIR;
delete process.env.OMNIROUTE_API_KEY;
delete process.env.ROUTER_API_KEY;

const core = await import("../../src/lib/db/core.ts");
const { Client } = await import("@modelcontextprotocol/sdk/client/index.js");
const { InMemoryTransport } = await import("@modelcontextprotocol/sdk/inMemory.js");
const { createMcpServer } = await import("../../open-sse/mcp-server/server.ts");
const { ccrRetrieveTool } = await import("../../open-sse/mcp-server/schemas/ccrTools.ts");
const { handleCcrRetrieveTool } =
  await import("../../open-sse/mcp-server/tools/compressionTools.ts");
const { closeAuditDb } = await import("../../open-sse/mcp-server/audit.ts");
const ccr = await import("../../open-sse/services/compression/engines/ccr/index.ts");

const NAME = "omniroute_ccr_retrieve";
const OWNER = "tenant-a";
const extra = { authInfo: { clientId: OWNER, scopes: ["read:compression"] } };

async function announcedDescription(): Promise<string> {
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  const server = createMcpServer();
  await server.connect(serverTransport);
  const client = new Client({ name: "ccr-description", version: "1.0.0" });
  try {
    await client.connect(clientTransport);
    const { tools } = await client.listTools();
    return tools.find((tool) => tool.name === NAME)?.description ?? "";
  } finally {
    await client.close();
    await server.close();
  }
}

function store(content: string): string {
  const stored = ccr.tryStoreBlock(content, OWNER, { source: "compression" });
  assert.ok(stored.stored);
  return stored.hash;
}

test.beforeEach(() => ccr.resetCcrStore());

test.after(async () => {
  await ccr.flushCcrDurableWrites();
  closeAuditDb();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

test("the description sent to clients says where the original text is", async () => {
  const description = await announcedDescription();
  assert.match(description, /JSON object/);
  assert.match(description, /`content`/);
  assert.match(description, /line break/);
});

test("every answer has the fields the description names", async () => {
  const description = await announcedDescription();
  const original = 'line 1\n{"a": "b"}\n';

  const full = await handleCcrRetrieveTool({ hash: store(original) }, extra);
  assert.equal(full.found, true);
  assert.equal("content" in full && full.content, original);

  const large = await handleCcrRetrieveTool(
    { hash: store("x".repeat(ccr.MAX_CCR_MCP_FULL_BYTES + 1)) },
    extra
  );
  assert.equal("content" in large, false);
  assert.ok("suggestedModes" in large && large.tooLargeForFull);

  const missing = await handleCcrRetrieveTool({ hash: "0".repeat(24) }, extra);
  assert.equal(missing.found, false);
  assert.ok("error" in missing && missing.error);

  for (const field of ["found", "metadata", "tooLargeForFull", "suggestedModes", "error"]) {
    assert.ok(description.includes(`\`${field}`), `the description does not name ${field}`);
  }
  assert.ok(description.includes(`${ccr.MAX_CCR_MCP_FULL_BYTES / 1024} KiB`));
});

test("the tool catalog and the MCP server share one description", async () => {
  const { compressionTools } = await import("../../open-sse/mcp-server/tools/compressionTools.ts");
  assert.equal(compressionTools[NAME].description, ccrRetrieveTool.description);
});
