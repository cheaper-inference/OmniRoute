import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-web-map-mcp-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_ROOT;

const { webMapInput, webMapOutput, webMapTool, MCP_TOOLS, MCP_TOOL_MAP } =
  await import("../../open-sse/mcp-server/schemas/tools.ts");
const { MCP_TOOL_SCOPES } = await import("../../src/shared/constants/mcpScopes.ts");
const { handleWebMap } = await import("../../open-sse/mcp-server/tools/webTools.ts");
const { closeAuditDb } = await import("../../open-sse/mcp-server/audit.ts");
const coreDb = await import("../../src/lib/db/core.ts");
const { smartFilterText, propagateTruncationToStructuredContent } =
  await import("../../open-sse/services/compression/engines/mcpAccessibility/index.ts");
const { DEFAULT_MCP_ACCESSIBILITY_CONFIG } =
  await import("../../open-sse/services/compression/engines/mcpAccessibility/constants.ts");

test.after(() => {
  closeAuditDb();
  coreDb.resetDbInstance();
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
});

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

type ToolResult = {
  content: Array<{ type: string; text: string }>;
  structuredContent?: Record<string, unknown>;
  isError?: boolean;
};

type FetchCall = { url: string; init: RequestInit };

const originalFetch = globalThis.fetch;

function stubFetch(response: Response, calls: FetchCall[]) {
  globalThis.fetch = (async (input: unknown, init?: RequestInit) => {
    calls.push({ url: String(input), init: init ?? {} });
    return response;
  }) as unknown as typeof globalThis.fetch;
}

test("handleWebMap posts the map request to /v1/web/map", async () => {
  const calls: FetchCall[] = [];
  const payload = {
    success: true,
    id: "job-1",
    links: [{ url: "https://example.com/docs" }, "https://example.com/about"],
  };
  stubFetch(
    new Response(JSON.stringify(payload), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }),
    calls
  );
  try {
    const result: ToolResult = await handleWebMap({
      url: "https://example.com",
      limit: 25,
      search: "docs",
      sitemap: "include",
      includeSubdomains: true,
      ignoreQueryParameters: true,
      ignoreCache: false,
    });

    assert.equal(calls.length, 1);
    assert.match(calls[0].url, /\/v1\/web\/map$/);
    assert.equal(calls[0].init.method, "POST");
    assert.deepEqual(JSON.parse(String(calls[0].init.body)), {
      url: "https://example.com",
      limit: 25,
      search: "docs",
      sitemap: "include",
      includeSubdomains: true,
      ignoreQueryParameters: true,
      ignoreCache: false,
    });
    assert.equal(result.isError, undefined);
    assert.deepEqual(JSON.parse(result.content[0].text), payload);
    assert.deepEqual(result.structuredContent, payload);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleWebMap sends only the provided fields to /v1/web/map", async () => {
  const calls: FetchCall[] = [];
  stubFetch(new Response(JSON.stringify({ success: true, links: [] }), { status: 200 }), calls);
  try {
    await handleWebMap({ url: "https://example.com" });
    assert.deepEqual(JSON.parse(String(calls[0].init.body)), { url: "https://example.com" });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleWebMap returns isError when the upstream map call fails", async () => {
  const calls: FetchCall[] = [];
  stubFetch(new Response("Firecrawl Map failed", { status: 502 }), calls);
  try {
    const result: ToolResult = await handleWebMap({ url: "https://example.com" });
    assert.equal(result.isError, true);
    assert.match(result.content[0].text, /^Error: /);
    assert.match(result.content[0].text, /OmniRoute API error \[502\]/);
    assert.equal(result.structuredContent, undefined);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleWebMap keeps links in structuredContent when the text view is truncated", async () => {
  const calls: FetchCall[] = [];
  const links = Array.from(
    { length: 4000 },
    (_, index) => `https://example.com/docs/${index}-${"a".repeat(40)}`
  );
  const payload = { success: true, links };
  stubFetch(new Response(JSON.stringify(payload), { status: 200 }), calls);
  try {
    const result: ToolResult = await handleWebMap({ url: "https://example.com", limit: 5000 });
    const filteredText = smartFilterText(result.content[0].text, DEFAULT_MCP_ACCESSIBILITY_CONFIG);
    assert.ok(
      filteredText.length <= DEFAULT_MCP_ACCESSIBILITY_CONFIG.maxTextChars,
      "the text view must stay within the accessibility limit"
    );

    const filtered = propagateTruncationToStructuredContent({
      ...result,
      content: [{ type: "text" as const, text: filteredText }],
    });
    const structured = filtered.structuredContent as Record<string, unknown>;
    assert.ok(Array.isArray(structured.links), "links stay available as structured content");
    assert.equal((structured.links as unknown[]).length, links.length);
    assert.equal(structured.truncated, true);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
