/**
 * Every copy of open-sse/config/cliVersions.ts must share one override store.
 *
 * A Next.js standalone build loads the module once for the instrumentation hook,
 * which hydrates it from settings at startup, and again for the route bundles that
 * read it on every request. With a module-level variable each copy kept its own
 * map, so after a restart the request path and GET /api/settings/cli-versions saw
 * no override although the settings row held one. A query-string import gives a
 * second, independent module instance, standing in for the instrumentation bundle.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { setupSettingsFixture } from "./_mocks/settings.ts";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const fixture = setupSettingsFixture("cli-versions-shared-store");

process.env.OMNIROUTE_DISABLE_REDIS_AUTH_CACHE = "1";
// Forces management auth on, so the GET below really goes through a session.
process.env.INITIAL_PASSWORD = "test-initial-password";

// Every `await import` MUST precede the first test(): node:test only registers
// tests declared before the first top-level await in the module.
const CLI_VERSIONS_PATH = "../../open-sse/config/cliVersions.ts";
const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
// The copy every reader imports (codexClient, claudeCodeClient, the settings route).
const requestCopy = await import(CLI_VERSIONS_PATH);
// A separate instance, like the one the instrumentation hook hydrates at startup.
const bootCopy = await import(`${CLI_VERSIONS_PATH}?copy=instrumentation`);
const codex = await import("../../open-sse/config/codexClient.ts");
const claude = await import("../../src/shared/constants/claudeCodeClient.ts");
const route = await import("../../src/app/api/settings/cli-versions/route.ts");

const ROUTE_URL = "http://localhost/api/settings/cli-versions";
const PERSISTED = { codex: "0.172.0", claude: "2.1.300" };

test.beforeEach(async () => {
  await fixture.resetStorage();
  // A restart: the process starts with no override in memory.
  requestCopy.setCliVersionOverrides({});
  delete process.env.CLAUDE_CODE_CLIENT_VERSION;
  delete process.env.CODEX_CLIENT_VERSION;
});

test.after(() => {
  requestCopy.setCliVersionOverrides({});
  core.resetDbInstance();
  fixture.cleanup();
});

test("the two imports are separate module instances", () => {
  assert.notEqual(bootCopy.setCliVersionOverrides, requestCopy.setCliVersionOverrides);
});

test("an override hydrated through one module copy is visible through another", () => {
  assert.equal(bootCopy.hydrateCliVersionOverrides({ cliVersionOverrides: PERSISTED }), true);

  assert.equal(requestCopy.getCliVersionOverride("codex"), "0.172.0");
  assert.deepEqual(requestCopy.getCliVersionOverrides(), PERSISTED);

  // Writes go both ways: a later settings write in a route clears it for the boot copy too.
  requestCopy.setCliVersionOverrides({ claude: "2.1.301" });
  assert.deepEqual(bootCopy.getCliVersionOverrides(), { claude: "2.1.301" });
  assert.equal(bootCopy.getCliVersionOverride("codex"), null);
});

test("the request-path resolvers use an override hydrated by another module copy", () => {
  bootCopy.hydrateCliVersionOverrides({ cliVersionOverrides: PERSISTED });

  assert.equal(codex.getCodexClientVersion(), "0.172.0");
  assert.equal(codex.resolveCodexAdvertisedVersion({ version: "0.150.0" }), "0.172.0");
  assert.equal(codex.getCodexAdvertisedVersionSource(), "settings");
  assert.equal(codex.getCodexClientVersionSource(), "override");
  assert.equal(claude.getClaudeCodeClientVersion(), "2.1.300");
  assert.equal(claude.getClaudeCodeClientVersionSource(), "settings");
});

test("after a restart GET /api/settings/cli-versions reports the persisted override", async () => {
  await settingsDb.updateSettings({ cliVersionOverrides: { codex: "0.172.0" } });
  requestCopy.setCliVersionOverrides({});
  // Startup: only the instrumentation copy reads the settings row.
  assert.equal(bootCopy.hydrateCliVersionOverrides(await settingsDb.getSettings()), true);

  const res = await route.GET(await makeManagementSessionRequest(ROUTE_URL));
  assert.equal(res.status, 200);
  const body = (await res.json()) as { items: Array<Record<string, unknown>> };
  const row = body.items.find((item) => item.key === "codex");
  assert.ok(row, "codex row should be present");
  assert.equal(row.version, "0.172.0");
  assert.equal(row.effective, "0.172.0");
  assert.equal(row.source, "settings");
});
