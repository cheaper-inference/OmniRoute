// #21723: what an MCP client reads in tools/list about the image tools. The mask description
// must not promise links, because the OpenAI edit route only takes an inline PNG and answers
// 400 otherwise. The annotations tell clients which calls only read.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mcp-image-metadata-"));
const TEST_DATA_DIR = path.join(TEST_ROOT, "data");
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
process.env.DATA_DIR = TEST_DATA_DIR;

const { Client } = await import("@modelcontextprotocol/sdk/client/index.js");
const { InMemoryTransport } = await import("@modelcontextprotocol/sdk/inMemory.js");
const { createMcpServer } = await import("../../open-sse/mcp-server/server.ts");
const { closeAuditDb } = await import("../../open-sse/mcp-server/audit.ts");
const coreDb = await import("../../src/lib/db/core.ts");

test.after(() => {
  closeAuditDb();
  coreDb.resetDbInstance();
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
});

type ListedTool = {
  name: string;
  annotations?: Record<string, unknown>;
  inputSchema: { properties?: Record<string, { description?: string }> };
};

async function listTools(): Promise<Map<string, ListedTool>> {
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await createMcpServer().connect(serverTransport);
  const client = new Client({ name: "image-metadata-test-client", version: "1.0.0" });
  await client.connect(clientTransport);
  try {
    const { tools } = await client.listTools();
    return new Map(tools.map((tool) => [tool.name, tool as ListedTool]));
  } finally {
    await client.close();
  }
}

const tools = await listTools();

test("the edit tool asks for an inline PNG mask and does not promise links", () => {
  const mask = tools.get("omniroute_edit_image")?.inputSchema.properties?.mask?.description ?? "";
  assert.match(mask, /inline PNG data URL/);
  assert.match(mask, /reject a mask sent as a link/);
  assert.doesNotMatch(mask, /https?/i);
});

test("generating and editing images are not announced as read-only", () => {
  for (const name of ["omniroute_generate_image", "omniroute_edit_image"]) {
    assert.deepEqual(
      tools.get(name)?.annotations,
      { readOnlyHint: false, openWorldHint: true },
      name
    );
  }
});

test("listing image models is announced as a read-only local lookup", () => {
  assert.deepEqual(tools.get("omniroute_list_image_models")?.annotations, {
    readOnlyHint: true,
    openWorldHint: false,
  });
});
