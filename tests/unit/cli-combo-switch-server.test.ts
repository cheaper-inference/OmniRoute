/** `omniroute combo switch` against the real routes of a running server, on a temp SQLite DB. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-combo-switch-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const combosRoute = await import("../../src/app/api/combos/route.ts");
const settingsRoute = await import("../../src/app/api/settings/route.ts");
const { runComboListCommand, runComboSwitchCommand } =
  await import("../../bin/cli/commands/combo.mjs");

const originalFetch = globalThis.fetch;
globalThis.fetch = (async (url: string | URL, init: RequestInit = {}) => {
  const { method = "GET", headers, body } = init;
  const request = new Request(url, { method, headers, body });
  const { pathname } = new URL(url);
  if (pathname === "/api/combos") return combosRoute.GET(request);
  if (pathname !== "/api/settings") return Response.json({});
  return method === "PATCH" ? settingsRoute.PATCH(request) : settingsRoute.GET(request);
}) as typeof fetch;

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("combo switch is saved by the server, and combo list shows it", async (t) => {
  await createCombo({ name: "my-switch", models: [{ model: "openai/gpt-4o-mini" }] });
  const lines: string[] = [];
  t.mock.method(console, "log", (line: string) => void lines.push(line));

  assert.equal(await runComboSwitchCommand("my-switch"), 0);
  lines.length = 0;
  assert.equal(await runComboListCommand({ output: "json" }), 0);
  assert.equal(JSON.parse(lines.join("\n")).active, "my-switch");
});
