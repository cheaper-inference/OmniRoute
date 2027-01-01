// #23100: MCP clients decide whether to ask before a tool call from the tool annotations in
// tools/list. Without them `readOnlyHint` defaults to false, so read-only lookups such as
// omniroute_web_search prompted on every call. Every tool the server registers publishes them.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mcp-annotations-"));
const TEST_DATA_DIR = path.join(TEST_ROOT, "data");
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
process.env.DATA_DIR = TEST_DATA_DIR;

const { Client } = await import("@modelcontextprotocol/sdk/client/index.js");
const { InMemoryTransport } = await import("@modelcontextprotocol/sdk/inMemory.js");
const { createMcpServer } = await import("../../open-sse/mcp-server/server.ts");
const { MCP_TOOL_ANNOTATIONS, withToolAnnotations } =
  await import("../../open-sse/mcp-server/toolAnnotations.ts");
const { closeAuditDb } = await import("../../open-sse/mcp-server/audit.ts");
const coreDb = await import("../../src/lib/db/core.ts");

test.after(() => {
  closeAuditDb();
  coreDb.resetDbInstance();
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
});

type ListedTool = { name: string; annotations?: Record<string, unknown> };

/**
 * tools/list as an SDK client sees it.
 *
 * @returns The tools announced by a fresh MCP server.
 */
async function listTools(): Promise<ListedTool[]> {
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await createMcpServer().connect(serverTransport);
  const client = new Client({ name: "annotations-test-client", version: "1.0.0" });
  await client.connect(clientTransport);
  try {
    return (await client.listTools()).tools as ListedTool[];
  } finally {
    await client.close();
  }
}

const tools = await listTools();
const byName = new Map(tools.map((tool) => [tool.name, tool]));

test("search and fetch tools are announced as read-only open-world tools", () => {
  for (const name of [
    "omniroute_web_search",
    "omniroute_x_search",
    "omniroute_web_fetch",
    "omniroute_web_map",
  ]) {
    assert.deepEqual(
      byName.get(name)?.annotations,
      { readOnlyHint: true, destructiveHint: false, openWorldHint: true },
      name
    );
  }
});

test("local lookups are announced as read-only", () => {
  for (const name of [
    "omniroute_get_health",
    "omniroute_list_combos",
    "omniroute_cost_report",
    "omniroute_cache_stats",
    "omniroute_check_quota",
    "omniroute_tool_search",
  ]) {
    assert.equal(byName.get(name)?.annotations?.readOnlyHint, true, name);
  }
});

test("tools that change state or call providers are not announced as read-only", () => {
  for (const name of [
    "omniroute_switch_combo",
    "omniroute_create_combo",
    "omniroute_set_budget_guard",
    "omniroute_set_routing_strategy",
    "omniroute_set_resilience_profile",
    "omniroute_pick_fastest_model",
    // Live model discovery replaces the connection's stored model list.
    "omniroute_list_models_catalog",
    "omniroute_db_health_check",
    "omniroute_sync_pricing",
    "omniroute_oneproxy_rotate",
    "omniroute_cache_flush",
    "omniroute_route_request",
    "omniroute_test_combo",
  ]) {
    assert.equal(byName.get(name)?.annotations?.readOnlyHint, false, name);
  }
  assert.equal(byName.get("omniroute_cache_flush")?.annotations?.destructiveHint, true);
});

test("every tool in tools/list says whether it is read-only", () => {
  const missing = tools
    .filter((tool) => typeof tool.annotations?.readOnlyHint !== "boolean")
    .map((tool) => tool.name);
  assert.deepEqual(
    missing,
    [],
    `${missing.join(", ")}: no annotations. Read the handler of each tool and add one line per ` +
      "tool to MCP_TOOL_ANNOTATIONS in open-sse/mcp-server/toolAnnotations.ts"
  );
});

test("lookups in the other tool families are announced as read-only", () => {
  for (const name of [
    "omniroute_radar_catalog",
    "omniroute_memory_search",
    "omniroute_skills_list",
    "omniroute_agent_skills_get",
    "omniroute_github_skills_search",
    "plugin_list",
    "omniroute_compression_status",
    "omniroute_ccr_retrieve",
    "omniroute_pool_status",
    "gamification_leaderboard",
    "notion_search",
    "local_corpus_search",
    "rosebud_quote",
    "obsidian_read_note",
    "obsidian_sync_status",
  ]) {
    assert.equal(byName.get(name)?.annotations?.readOnlyHint, true, name);
  }
});

test("tools whose name or scope reads like a lookup but that write are not read-only", () => {
  for (const name of [
    // Reads the config when called without one, and saves it otherwise.
    "plugin_configure",
    // Registers the plugins it finds.
    "plugin_scan",
    // Replaces the stored Rosebud model list.
    "rosebud_models",
    // Can switch the connection on or off.
    "rosebud_account",
    // Both save the refreshed job and its credit record.
    "rosebud_asset_status",
    "rosebud_download_asset",
    // Creates the file when it does not exist.
    "obsidian_open_file",
  ]) {
    assert.equal(byName.get(name)?.annotations?.readOnlyHint, false, name);
  }
});

test("no tool with a write or execute scope is read-only, except the web lookups", async () => {
  const { memoryTools } = await import("../../open-sse/mcp-server/tools/memoryTools.ts");
  const { skillTools } = await import("../../open-sse/mcp-server/tools/skillTools.ts");
  const { compressionTools } = await import("../../open-sse/mcp-server/tools/compressionTools.ts");
  const { poolTools } = await import("../../open-sse/mcp-server/tools/poolTools.ts");
  const { githubSkillTools } = await import("../../open-sse/mcp-server/tools/githubSkillTools.ts");
  const { pluginTools } = await import("../../open-sse/mcp-server/tools/pluginTools.ts");
  const { gamificationTools } =
    await import("../../open-sse/mcp-server/tools/gamificationTools.ts");
  const { notionTools } = await import("../../open-sse/mcp-server/tools/notionTools.ts");
  const { obsidianTools } = await import("../../open-sse/mcp-server/tools/obsidianTools.ts");
  const families = [
    memoryTools,
    skillTools,
    compressionTools,
    poolTools,
    githubSkillTools,
    pluginTools,
    gamificationTools,
    notionTools,
    obsidianTools,
  ].flatMap((family) => Object.values(family) as { name: string; scopes: readonly string[] }[]);
  const writers = families.filter((tool) => tool.scopes.some((s) => /^(write|execute):/.test(s)));
  assert.ok(writers.length > 20, `only ${writers.length} writing tools found`);
  for (const { name } of writers) {
    assert.equal(byName.get(name)?.annotations?.readOnlyHint, false, name);
  }
});

test("tools that delete data say so", () => {
  for (const name of [
    "omniroute_memory_clear",
    "omniroute_ccr_delete",
    "plugin_uninstall",
    "obsidian_delete_note",
  ]) {
    assert.equal(byName.get(name)?.annotations?.destructiveHint, true, name);
  }
});

test("a tool that changes state is never announced as non-destructive without a review", () => {
  const claims = tools
    .filter((tool) => tool.annotations?.readOnlyHint === false)
    .filter((tool) => tool.annotations?.destructiveHint === false)
    .map((tool) => tool.name);
  assert.deepEqual(claims, ["omniroute_create_combo"]);
});

test("every annotated tool is registered and announced with its annotations", () => {
  for (const [name, annotations] of Object.entries(MCP_TOOL_ANNOTATIONS)) {
    assert.ok(byName.has(name), `${name} is not in tools/list`);
    assert.deepEqual(byName.get(name)?.annotations, annotations, name);
  }
});

test("annotations a registration passes itself are kept", () => {
  const own = { readOnlyHint: false, openWorldHint: true };
  const config = { description: "d", annotations: own };
  assert.equal(withToolAnnotations("omniroute_web_search", config), config);
  const plain = { description: "d" };
  assert.equal(withToolAnnotations("not_a_known_tool", plain), plain);
});
