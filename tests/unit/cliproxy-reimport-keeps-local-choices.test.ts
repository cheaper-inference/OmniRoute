import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const IMPORT_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "cliproxy-reimport-"));
const previousDir = process.env.CLIPROXYAPI_CONFIG_DIR;
process.env.CLIPROXYAPI_CONFIG_DIR = IMPORT_DIR;

const core = await import("../../src/lib/db/core.ts");
const db = await import("../../src/lib/db/providers.ts");
const settings = await import("../../src/lib/db/settings.ts");
const route = await import("../../src/app/api/oauth/cliproxy-import/route.ts");

test.before(() => settings.updateSettings({ requireLogin: false }));
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(IMPORT_DIR, { recursive: true, force: true });
  if (previousDir === undefined) delete process.env.CLIPROXYAPI_CONFIG_DIR;
  else process.env.CLIPROXYAPI_CONFIG_DIR = previousDir;
});

async function importAccount(email: string, ...records: Record<string, unknown>[]) {
  for (const name of fs.readdirSync(IMPORT_DIR)) fs.rmSync(path.join(IMPORT_DIR, name));
  records.forEach((record, index) => {
    const file = path.join(IMPORT_DIR, `account-${index}.json`);
    fs.writeFileSync(file, JSON.stringify({ type: "claude", email, ...record }));
  });
  const res = await route.POST(
    new Request("http://localhost:20128/api/oauth/cliproxy-import", { method: "POST" })
  );
  const body = await res.json();
  assert.equal(body.imported + body.skipped, records.length, JSON.stringify(body));
  const rows = await db.getProviderConnections({ provider: "claude" });
  const found = rows.filter((row) => row.email === email);
  assert.equal(found.length, 1);
  return Object.assign(found[0], { imported: Number(body.imported) });
}

for (const [name, chosenHere, expected] of [
  ["other excluded models", ["claude-haiku-*"], ["claude-haiku-*"]],
  ["no excluded models", [], undefined],
] as const) {
  test(`a second import keeps an account that was switched on here, with ${name}`, async () => {
    const email = `${name.replaceAll(" ", "-")}@example.invalid`;
    const file = { disabled: true, excluded_models: ["claude-opus-*"] };
    const first = await importAccount(email, { ...file, access_token: "at-first" });
    assert.equal(first.isActive, false);

    await db.updateProviderConnection(String(first.id), {
      isActive: true,
      providerSpecificData: { ...first.providerSpecificData, excludedModels: [...chosenHere] },
    });
    const second = await importAccount(email, { ...file, access_token: "at-second" });

    assert.equal(second.isActive, true);
    assert.deepEqual(second.providerSpecificData?.excludedModels, expected);
    assert.equal(second.priority, first.priority);
    assert.equal(second.accessToken, "at-second");
    assert.equal(second.imported, 1);
  });
}

test("two files that share one connection leave it on when one of them is enabled", async () => {
  const on = { access_token: "at-on", excluded_models: ["claude-haiku-*"] };
  const off = { access_token: "at-off", disabled: true, excluded_models: ["claude-opus-*"] };

  // The higher CLIProxyAPI priority is imported first.
  const offFirst = await importAccount("off-first@example.invalid", on, { ...off, priority: 2 });
  assert.equal(offFirst.imported, 2);
  assert.equal(offFirst.accessToken, "at-on");
  assert.equal(offFirst.isActive, true);
  assert.deepEqual(offFirst.providerSpecificData?.excludedModels, ["claude-haiku-*"]);

  const onFirst = await importAccount("on-first@example.invalid", { ...on, priority: 2 }, off);
  assert.equal(onFirst.isActive, true);
  assert.equal(onFirst.accessToken, "at-on");
  assert.equal(onFirst.imported, 1);
});
