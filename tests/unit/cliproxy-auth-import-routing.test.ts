import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const DIR = fs.mkdtempSync(path.join(os.tmpdir(), "cliproxy-routing-"));
const IMPORT_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "cliproxy-routing-files-"));
process.env.DATA_DIR = DIR;
process.env.CLIPROXYAPI_CONFIG_DIR = IMPORT_DIR;

const core = await import("../../src/lib/db/core.ts");
const db = await import("../../src/lib/db/providers.ts");
const settings = await import("../../src/lib/db/settings.ts");
const route = await import("../../src/app/api/oauth/cliproxy-import/route.ts");

test.before(async () => {
  await settings.updateSettings({ requireLogin: false });
});
test.beforeEach(() => {
  for (const name of fs.readdirSync(IMPORT_DIR)) fs.rmSync(path.join(IMPORT_DIR, name));
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.rmSync(IMPORT_DIR, { recursive: true, force: true });
});

function writeAuth(file: string, record: Record<string, unknown>) {
  fs.writeFileSync(
    path.join(IMPORT_DIR, file),
    JSON.stringify({ type: "claude", access_token: "at-test-0000", ...record })
  );
}

async function importDir(expected: number) {
  const res = await route.POST(
    new Request("http://localhost:20128/api/oauth/cliproxy-import", { method: "POST" })
  );
  const body = await res.json();
  assert.equal(res.status, 200, JSON.stringify(body));
  assert.equal(body.imported, expected, JSON.stringify(body));
}

async function byEmail(email: string) {
  const rows = await db.getProviderConnections({ provider: "claude" });
  const row = rows.find((c) => c.email === email);
  assert.ok(row, `no connection for ${email}`);
  return row;
}

test("a disabled CLIProxyAPI account is imported switched off, with its excluded models", async () => {
  writeAuth("off.json", {
    email: "off@example.invalid",
    disabled: true,
    excluded_models: ["claude-opus-*"],
  });
  writeAuth("legacy.json", {
    email: "legacy@example.invalid",
    "excluded-models": "claude-haiku-*, claude-sonnet-4",
  });
  await importDir(2);

  const off = await byEmail("off@example.invalid");
  assert.equal(off.isActive, false);
  assert.deepEqual(off.providerSpecificData?.excludedModels, ["claude-opus-*"]);

  const legacy = await byEmail("legacy@example.invalid");
  assert.equal(legacy.isActive, true);
  assert.deepEqual(legacy.providerSpecificData?.excludedModels, [
    "claude-haiku-*",
    "claude-sonnet-4",
  ]);
});

test("the account that CLIProxyAPI uses first is also first after the import", async () => {
  // CLIProxyAPI picks the higher number first. OmniRoute picks the lower number first.
  writeAuth("a.json", { email: "low@example.invalid", priority: 1 });
  writeAuth("b.json", { email: "none@example.invalid" });
  writeAuth("c.json", { email: "high@example.invalid", priority: "7" });
  await importDir(3);

  const [high, low, none] = await Promise.all(
    ["high", "low", "none"].map((n) => byEmail(`${n}@example.invalid`))
  );
  assert.deepEqual(
    [high, low, none].sort((a, b) => Number(a.priority) - Number(b.priority)).map((c) => c.email),
    ["high@example.invalid", "low@example.invalid", "none@example.invalid"]
  );
});
