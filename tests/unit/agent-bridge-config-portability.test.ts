/**
 * Gap 4: portable JSON import/export of AgentBridge config (bypass patterns +
 * custom hosts + per-agent model mappings) so users can replicate a setup
 * across machines. Schema validation is pure; export/import roundtrip uses the
 * DATA_DIR-tmp + resetDbInstance pattern (CLAUDE.md PII learning #3).
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";

const require = createRequire(import.meta.url);
const routing = require("../../src/mitm/_internal/standaloneRouting.cjs");
const aliasConfigShim = require("../../src/mitm/_internal/aliasConfig.cjs");

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agentbridge-config-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const portability = await import("../../src/lib/inspector/configPortability.ts");
const configRoute = await import("../../src/app/api/tools/agent-bridge/config/route.ts");

async function resetStorage() {
  core.resetDbInstance();
  for (let attempt = 0; attempt < 10; attempt++) {
    try {
      if (fs.existsSync(TEST_DATA_DIR))
        fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
      break;
    } catch (error: unknown) {
      const code = (error as { code?: string } | null)?.code;
      if ((code === "EBUSY" || code === "EPERM") && attempt < 9) {
        await new Promise((r) => setTimeout(r, 50 * (attempt + 1)));
      } else throw error;
    }
  }
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(async () => {
  await resetStorage();
});
test.after(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("AgentBridgeConfigSchema accepts a well-formed config", () => {
  const parsed = portability.AgentBridgeConfigSchema.safeParse({
    version: 1,
    bypassPatterns: ["*.bank.test"],
    customHosts: [{ host: "api.internal.test", kind: "custom", label: "Internal" }],
    agentMappings: { cursor: [{ source: "gpt-4o", target: "claude-sonnet-4-5" }] },
  });
  assert.equal(parsed.success, true);
});

test("AgentBridgeConfigSchema rejects a wrong version", () => {
  const parsed = portability.AgentBridgeConfigSchema.safeParse({
    version: 2,
    bypassPatterns: [],
    customHosts: [],
    agentMappings: {},
  });
  assert.equal(parsed.success, false);
});

test("AgentBridgeConfigSchema rejects a non-string bypass pattern", () => {
  const parsed = portability.AgentBridgeConfigSchema.safeParse({
    version: 1,
    bypassPatterns: [123],
    customHosts: [],
    agentMappings: {},
  });
  assert.equal(parsed.success, false);
});

test("import then export roundtrips bypass + custom hosts + mappings", () => {
  const config = {
    version: 1 as const,
    bypassPatterns: ["*.bank.test", "literal.example.com"],
    customHosts: [{ host: "api.internal.test", kind: "custom" as const, label: "Internal LLM" }],
    agentMappings: {
      cursor: [{ source: "gpt-4o", target: "claude-sonnet-4-5" }],
    },
  };
  portability.importConfig(config);
  const exported = portability.exportConfig();

  assert.deepEqual(
    [...exported.bypassPatterns].sort(),
    [...config.bypassPatterns].sort(),
    "bypass patterns must roundtrip"
  );
  assert.ok(
    exported.customHosts.some((h) => h.host === "api.internal.test"),
    "custom host must roundtrip"
  );
  assert.deepEqual(
    exported.agentMappings.cursor,
    config.agentMappings.cursor,
    "agent mappings must roundtrip"
  );
});

test("imported mappings are the ones the MITM proxy resolves", () => {
  portability.importConfig({
    version: 1,
    bypassPatterns: [],
    customHosts: [],
    agentMappings: { antigravity: [{ source: "gemini-3-pro", target: "openai/gpt-5.5" }] },
  });

  // The proxy's own resolver on the same database: it reads the mitmAlias rows,
  // never agent_bridge_mappings.
  const resolved = routing.resolveMappedOverride("gemini-3-pro", "antigravity", {
    fs: { existsSync: () => false },
    dbFile: "/unused/db.json",
    getSqliteDb: () => core.getDbInstance(),
    aliasConfigShim,
  });
  assert.deepEqual(resolved, { model: "openai/gpt-5.5" });
});

test("a file that maps a model twice for one agent is refused before anything is stored", async () => {
  const importFile = (kiro: Array<{ source: string; target: string }>) =>
    configRoute.POST(
      new Request("http://localhost/api/tools/agent-bridge/config", {
        method: "POST",
        body: JSON.stringify({
          version: 1,
          bypassPatterns: ["*.bank.test"],
          customHosts: [],
          agentMappings: { antigravity: [{ source: "m1", target: "openai/gpt-5.5" }], kiro },
        }),
      })
    );
  const kiro = [
    { source: "m1", target: "openai/gpt-5.5" },
    { source: "m1", target: "openai/gpt-5.4" },
  ];
  const before = portability.exportConfig();

  const refused = await importFile(kiro);
  assert.deepEqual(portability.exportConfig(), before);
  assert.equal(refused.status, 400);
  const { error } = (await refused.json()) as { error: { message: string } };
  assert.match(error.message, /"m1".*"kiro"/);

  // The same model under two agents is fine, so the corrected file goes through.
  const accepted = await importFile(kiro.slice(0, 1));
  assert.equal(accepted.status, 200);
  assert.deepEqual(portability.exportConfig().agentMappings.kiro, kiro.slice(0, 1));
});
