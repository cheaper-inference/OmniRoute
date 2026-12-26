import test from "node:test";
import assert from "node:assert/strict";

import {
  webMapInput,
  webMapOutput,
  webMapTool,
  MCP_TOOLS,
  MCP_TOOL_MAP,
} from "../../open-sse/mcp-server/schemas/tools.ts";
import { MCP_TOOL_SCOPES } from "../../src/shared/constants/mcpScopes.ts";

test("webMapTool has the required McpToolDefinition shape", () => {
  assert.equal(webMapTool.name, "omniroute_web_map");
  assert.ok(webMapTool.description.length > 0);
  assert.deepEqual(webMapTool.scopes, ["execute:search"]);
  assert.equal(webMapTool.auditLevel, "basic");
  assert.equal(webMapTool.phase, 1);
  assert.ok(webMapTool.sourceEndpoints.includes("/v1/web/map"));
});

test("webMapTool is registered in MCP_TOOLS, MCP_TOOL_MAP, and MCP_TOOL_SCOPES", () => {
  assert.ok(MCP_TOOLS.some((t) => t.name === "omniroute_web_map"));
  assert.ok("omniroute_web_map" in MCP_TOOL_MAP);
  assert.deepEqual(MCP_TOOL_SCOPES["omniroute_web_map"], ["execute:search"]);
});

test("webMapInput validates minimal and full requests", () => {
  const minimal = webMapInput.parse({ url: "https://example.com" });
  assert.equal(minimal.url, "https://example.com");
  assert.equal(minimal.limit, 5000);

  const full = webMapInput.parse({
    url: "https://example.com",
    limit: 25,
    search: "docs",
    sitemap: "include",
    includeSubdomains: true,
    ignoreQueryParameters: true,
    ignoreCache: false,
  });
  assert.equal(full.limit, 25);
  assert.equal(full.sitemap, "include");
});

test("webMapInput rejects missing or empty URL", () => {
  assert.throws(() => webMapInput.parse({}), /URL is required/);
  assert.throws(() => webMapInput.parse({ url: "" }), /URL is required/);
});

test("webMapOutput validates Firecrawl v2 map payloads", () => {
  const res = webMapOutput.parse({
    success: true,
    id: "job-123",
    links: [{ url: "https://example.com/about" }, "https://example.com/docs"],
  });
  assert.equal(res.success, true);
  assert.equal(res.links.length, 2);
});
