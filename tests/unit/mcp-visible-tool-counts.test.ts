// Places that showed users an old MCP tool count: the MCP page (through /api/mcp/status), the
// assistant's prompt and the two welcome-screen images.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mcp-counts-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET ||= "x".repeat(32);

const db = await import("../../src/lib/db/core.ts");
const settings = await import("../../src/lib/db/settings.ts");
const { GET } = await import("../../src/app/api/mcp/status/route.ts");
const { getAllToolDefinitions } = await import("../../open-sse/mcp-server/toolSearch/catalog.ts");
const { rosebudTools } = await import("../../open-sse/mcp-server/tools/rosebudTools.ts");
const { getCopilotSystemPrompt } = await import("../../src/lib/copilot/systemPrompt.ts");

const root = path.resolve(import.meta.dirname, "../..");

test.after(() => {
  db.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("/api/mcp/status reports how many tools and scopes the server has", async () => {
  await settings.updateSettings({ requireLogin: false });
  const response = await GET(new Request("http://localhost/api/mcp/status"));
  assert.equal(response.status, 200);
  const { inventory } = (await response.json()) as {
    inventory?: { tools: number; scopes: number };
  };

  const tools = [...getAllToolDefinitions(), ...rosebudTools];
  assert.deepEqual(inventory, {
    tools: new Set(tools.map((tool) => tool.name)).size,
    scopes: new Set(tools.flatMap((tool) => [...tool.scopes])).size,
  });
});

test("the assistant's prompt carries no total that changes with the code", () => {
  const prompt = getCopilotSystemPrompt();
  const nouns = "(?:tools|providers|strategies|modules|migrations|files|event types|built-in)";
  const total = new RegExp(
    `(?<![\\d.])\\d+\\+?\\** +(?:[\\w-]+ +)?${nouns}\\b|\\(\\d+\\+?\\)`,
    "gi"
  );
  assert.deepEqual(prompt.match(total) ?? [], []);
});

test("the agent skills page does not promise a fixed number of MCP tools", () => {
  const file = path.join(root, "src/i18n/messages/en.json");
  const { mcpPrompt } = JSON.parse(fs.readFileSync(file, "utf8")).agentSkills;
  assert.match(mcpPrompt, /OmniRoute tools/);
  assert.doesNotMatch(mcpPrompt, /\d/);
});

for (const theme of ["dark", "light"]) {
  test(`the ${theme} welcome image carries no MCP tool count`, () => {
    const svg = fs.readFileSync(path.join(root, `public/images/tier-flow-${theme}.svg`), "utf8");
    assert.match(svg, /MCP server/);
    assert.doesNotMatch(svg, /\b\d+ tools\b/);
  });
}
