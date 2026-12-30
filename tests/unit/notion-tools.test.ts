import { registerHooks } from "node:module";
import test from "node:test";
import assert from "node:assert/strict";

import { evaluateToolScopes } from "../../open-sse/mcp-server/scopeEnforcement.ts";

test("notion tools — enforcement disabled allows any", () => {
  const result = evaluateToolScopes("notion_search", [], false);
  assert.equal(result.allowed, true);
});

test("notion tools — missing read:notion denied via inline scopes", () => {
  const result = evaluateToolScopes("notion_search", ["read:health"], true, ["read:notion"]);
  assert.equal(result.allowed, false);
  assert.ok(result.missing.includes("read:notion"));
});

test("notion tools — correct read scope allowed via inline scopes", () => {
  const result = evaluateToolScopes("notion_search", ["read:notion"], true, ["read:notion"]);
  assert.equal(result.allowed, true);
  assert.deepEqual(result.missing, []);
});

test("notion tools — wildcard read:* covers read:notion", () => {
  const result = evaluateToolScopes("notion_search", ["read:*"], true, ["read:notion"]);
  assert.equal(result.allowed, true);
});

test("notion tools — write:notion denied for read-only caller", () => {
  const result = evaluateToolScopes("notion_append_blocks", ["read:notion"], true, [
    "write:notion",
  ]);
  assert.equal(result.allowed, false);
  assert.ok(result.missing.includes("write:notion"));
});

test("notion tools — write:notion allowed with correct scope", () => {
  const result = evaluateToolScopes("notion_append_blocks", ["write:notion"], true, [
    "write:notion",
  ]);
  assert.equal(result.allowed, true);
});

test("notion tools — tool without inline scopes returns denied with tool_definition_missing", () => {
  // Without inline scopes, a tool not in MCP_TOOL_MAP is treated as missing.
  const result = evaluateToolScopes("notion_search", ["read:notion"], true);
  assert.equal(result.allowed, false);
  assert.equal(result.reason, "tool_definition_missing");
});

test("notion tools — inline scopes parameter missing scope denied", () => {
  const result = evaluateToolScopes("notion_search", ["read:health"], true, ["read:notion"]);
  assert.equal(result.allowed, false);
});

test("notion tools — each read tool validates independently", () => {
  for (const name of [
    "notion_search",
    "notion_get_page",
    "notion_list_block_children",
    "notion_query_database",
    "notion_get_database",
  ]) {
    const result = evaluateToolScopes(name, ["read:notion"], true, ["read:notion"]);
    assert.equal(result.allowed, true, `${name} should be allowed with read:notion`);
  }
});

test("notion tools — append_blocks requires write scope", () => {
  const result = evaluateToolScopes("notion_append_blocks", ["read:notion"], true, [
    "write:notion",
  ]);
  assert.equal(result.allowed, false);
});

test("every Notion tool reads current settings and creates a fresh client per invocation", async () => {
  const mocks = new Map([
    [
      "/src/lib/db/notion.ts",
      `
      let reads = 0;
      export function getNotionToken() {
        reads++;
        return reads % 3 === 1 ? null : "mock-" + reads;
      }
    `,
    ],
    [
      "/src/lib/notion/api.ts",
      `
      let clients = 0;
      export function createNotionClient(token) {
        const client = ++clients;
        return new Proxy({}, { get: (_, method) => (...args) => ({ token, client, method, args }) });
      }
    `,
    ],
  ]);
  const loaded = new Set<string>();
  const hook = registerHooks({
    resolve(id, context, next) {
      const result = next(id, context);
      // The fast suite may already have loaded both modules with real dependencies.
      if (
        id === "../../open-sse/mcp-server/tools/notionTools.ts" ||
        id === "../../../src/lib/notion/configuredClient.ts"
      ) {
        return { ...result, url: result.url + "?notion-tools-test" };
      }
      if (!context.parentURL?.endsWith("?notion-tools-test")) return result;
      for (const [path, source] of mocks) {
        if (new URL(result.url).pathname.endsWith(path)) {
          loaded.add(path);
          return { url: "data:text/javascript," + encodeURIComponent(source), shortCircuit: true };
        }
      }
      return result;
    },
  });
  const { notionTools } = await import("../../open-sse/mcp-server/tools/notionTools.ts").finally(
    () => hook.deregister()
  );
  assert.equal(loaded.size, 2);

  const args = {
    query: "q",
    pageId: "page",
    blockId: "block",
    databaseId: "db",
    children: [],
    after: "after",
    filter: {},
    sorts: [],
    startCursor: "cursor",
    pageSize: 7,
  };
  const cases = [
    ["notion_search", "searchPagesAndDatabases", ["q", "cursor", 7]],
    ["notion_get_page", "getPage", ["page"]],
    ["notion_list_block_children", "listBlockChildren", ["block", "cursor", 7]],
    ["notion_query_database", "queryDatabase", ["db", {}, [], "cursor", 7]],
    ["notion_get_database", "getDatabase", ["db"]],
    ["notion_append_blocks", "appendBlocks", ["block", [], "after"]],
  ] as const;
  assert.equal(notionTools.length, cases.length);
  for (const [i, [name, method, expected]] of cases.entries()) {
    const tool = notionTools.find((t) => t.name === name);
    assert.ok(tool);
    assert.deepEqual(tool.scopes, [
      name === "notion_append_blocks" ? "write:notion" : "read:notion",
    ]);
    await assert.rejects(tool.handler(args), {
      message: "Notion integration token not configured. Set it in Settings > Context Sources.",
    });
    for (const n of [1, 2]) {
      assert.deepEqual(await tool.handler(args), {
        token: "mock-" + (3 * i + n + 1),
        client: 2 * i + n,
        method,
        args: expected,
      });
    }
  }
});
