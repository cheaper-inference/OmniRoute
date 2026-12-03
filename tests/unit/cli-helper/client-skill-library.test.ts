import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

import {
  changeClientSkillLibrary,
  clientSkillLibraryChange,
  getClientSkillLibrary,
} from "../../../src/lib/cli-helper/clientSkillLibrary";

test("discovers, imports, syncs, updates and retires a skill without replacing the source", async (t) => {
  const home = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), "omniroute-skills-test-"));
  let closeDatabase: (() => boolean) | undefined;
  t.after(() => {
    closeDatabase?.();
    fs.rmSync(home, { recursive: true, force: true });
  });
  const roots = {
    HOME: home,
    USERPROFILE: home,
    DATA_DIR: path.join(home, "data"),
    CODEX_HOME: path.join(home, "codex"),
    HERMES_HOME: path.join(home, "hermes"),
    KIMI_CODE_HOME: path.join(home, "kimi"),
    CODEBUDDY_CONFIG_DIR: path.join(home, "codebuddy"),
    JWT_SECRET: "fake-test-only-skill-library-session-key",
  };
  for (const [key, value] of Object.entries(roots)) {
    const previous = process.env[key];
    process.env[key] = value;
    t.after(() => {
      if (previous === undefined) delete process.env[key];
      else process.env[key] = previous;
    });
  }
  const source = path.join(roots.HERMES_HOME, "skills", "category", "example-folder", "SKILL.md");
  const client = path.join(roots.CODEX_HOME, "skills", "example", "SKILL.md");
  const original = "---\nname: example\ndescription: Example skill\n---\nFirst version";
  fs.mkdirSync(path.dirname(source), { recursive: true });
  fs.mkdirSync(path.join(roots.KIMI_CODE_HOME, "skills"), { recursive: true });
  fs.mkdirSync(path.join(home, ".agents", "skills", "shared-example"), { recursive: true });
  fs.writeFileSync(source, original);
  fs.writeFileSync(path.join(roots.KIMI_CODE_HOME, "skills", "flat.md"), "Flat skill instructions");
  fs.writeFileSync(
    path.join(roots.KIMI_CODE_HOME, "skills", "too-large.md"),
    "x".repeat(256 * 1024)
  );
  fs.writeFileSync(
    path.join(home, ".agents", "skills", "shared-example", "SKILL.md"),
    "---\nname: shared-example\ndescription: Shared\n---\nShared instructions"
  );
  const sharedRoot = path.join(home, ".agents", "skills");
  const nativeShared = path.join(roots.CODEX_HOME, "skills", "shared-example");
  fs.mkdirSync(path.dirname(nativeShared), { recursive: true });
  fs.cpSync(path.join(sharedRoot, "shared-example"), nativeShared, { recursive: true });
  const codexConfig = path.join(roots.CODEX_HOME, "config.toml");
  const userConfig = '# user settings\nmodel = "test-model"\n';
  fs.writeFileSync(codexConfig, userConfig);
  const ccRoot = path.join(home, ".cc-switch", "skills");
  const ccCopy = path.join(ccRoot, "shared-copy");
  fs.mkdirSync(ccRoot, { recursive: true });
  fs.cpSync(path.join(sharedRoot, "shared-example"), ccCopy, { recursive: true });
  fs.copyFileSync(
    path.join(ccCopy, "SKILL.md"),
    path.join(roots.KIMI_CODE_HOME, "skills", "shared-flat.md")
  );
  const custom = path.join(roots.CODEBUDDY_CONFIG_DIR, "skills", "variant", "SKILL.md");
  fs.mkdirSync(path.dirname(custom), { recursive: true });
  fs.writeFileSync(
    custom,
    "---\nname: shared-example\ndescription: Shared\n---\nDifferent instructions"
  );
  const bare = path.join(ccRoot, "bare");
  fs.mkdirSync(bare);
  fs.writeFileSync(path.join(bare, "SKILL.md"), "Same instructions without metadata");
  fs.writeFileSync(
    path.join(roots.KIMI_CODE_HOME, "skills", "bare.md"),
    "Same instructions without metadata"
  );
  const items = getClientSkillLibrary().items;
  const example = items.find(({ name }) => name === "example")!;
  const flat = items.find(({ name }) => name === "flat")!;
  const sharedRows = items.filter(({ name }) => name === "shared-example");
  assert.equal(sharedRows.length, 2);
  const shared = sharedRows.find(({ shared }) => shared)!;
  const variant = sharedRows.find(({ shared }) => !shared)!;
  assert.equal(shared.clients.codex.enabled, true);
  assert.match(variant.clients.codex.reason ?? "", /active version/);
  const ccCopyId = createHash("sha256")
    .update("cc-switch\0" + ccRoot + "\0shared-copy")
    .digest("hex");
  const repeated = changeClientSkillLibrary({ action: "import", ids: [shared.id, ccCopyId] });
  assert.deepEqual(
    repeated.results.map(({ ok }) => ok),
    [true, false]
  );
  assert.ok(repeated.items.find(({ id }) => id === shared.id)?.clients.codex.enabled);
  assert.equal(fs.existsSync(nativeShared), true);
  assert.equal(fs.existsSync(path.join(ccCopy, "SKILL.md")), true);
  const bareRows = items.filter(({ name }) => name === "bare");
  assert.equal(bareRows.length, 1);
  const bareImported = changeClientSkillLibrary({ action: "import", ids: [bareRows[0].id] });
  assert.ok(bareImported.results[0].ok);
  assert.equal(bareImported.items.filter(({ name }) => name === "bare").length, 1);
  const tooLarge = items.find(({ name }) => name === "too-large")!;
  const refused = changeClientSkillLibrary({ action: "import", ids: [tooLarge.id] });
  assert.match(refused.results[0].error ?? "", /normalized skill manifest/);
  assert.equal(refused.items.find(({ id }) => id === tooLarge.id)?.managed, false);
  assert.equal(example.managed, false);
  assert.equal(example.clients.hermes.enabled, true);
  assert.equal(flat.sourceClient, "kimi-code");
  assert.equal(shared.clients.codex.canDisable, true);
  assert.equal(shared.clients["kimi-code"].enabled, true);
  const toggle = (action: "enable" | "disable", id: string) => {
    const changed = changeClientSkillLibrary({ action, ids: [id], client: "codex" });
    assert.deepEqual(changed.results, [{ id, ok: true }]);
    return changed.items.find((item) => item.id === id)!;
  };
  const originalShared = fs.readFileSync(path.join(nativeShared, "SKILL.md"), "utf8");
  const disabled = toggle("disable", shared.id);
  assert.equal(disabled.clients.codex.enabled, false);
  assert.equal(disabled.clients["kimi-code"].enabled, true);
  assert.equal(fs.readFileSync(path.join(nativeShared, "SKILL.md"), "utf8"), originalShared);
  assert.equal(
    fs.readFileSync(path.join(sharedRoot, "shared-example", "SKILL.md"), "utf8"),
    originalShared
  );
  const configAfterOff = fs.readFileSync(codexConfig, "utf8");
  assert.ok(configAfterOff.startsWith(userConfig));
  assert.equal(configAfterOff.match(/enabled = false/g)?.length, 2);
  assert.equal(
    changeClientSkillLibrary({ action: "import", ids: [variant.id] }).results[0].ok,
    true
  );
  const thirdPath = path.join(roots.HERMES_HOME, "skills", "third", "SKILL.md");
  fs.mkdirSync(path.dirname(thirdPath), { recursive: true });
  fs.writeFileSync(
    thirdPath,
    "---\nname: shared-example\ndescription: Third version\n---\nThird instructions"
  );
  const third = getClientSkillLibrary().items.find(
    ({ description }) => description === "Third version"
  )!;
  assert.ok(changeClientSkillLibrary({ action: "import", ids: [third.id] }).results[0].ok);
  const conflict = changeClientSkillLibrary({
    action: "enable",
    client: "codex",
    ids: [variant.id, third.id],
  });
  assert.ok(
    conflict.results.every(({ ok, error }) => !ok && /Select one version/.test(error ?? ""))
  );
  assert.equal(fs.readFileSync(codexConfig, "utf8"), configAfterOff);
  assert.equal(toggle("enable", variant.id).clients.codex.enabled, true);
  assert.equal(fs.readFileSync(path.join(nativeShared, "SKILL.md"), "utf8"), originalShared);
  assert.equal(toggle("disable", variant.id).clients.codex.enabled, false);
  assert.equal(toggle("enable", shared.id).clients.codex.enabled, true);
  assert.equal(fs.readFileSync(codexConfig, "utf8").match(/\[\[skills\.config\]\]/g)?.length, 3);
  const restoredConfig = fs.readFileSync(codexConfig, "utf8");
  const inlineConfig = `${userConfig}[skills]\nconfig = []\n`;
  fs.writeFileSync(codexConfig, inlineConfig);
  assert.equal(
    getClientSkillLibrary().items.find(({ id }) => id === shared.id)?.clients.codex.canDisable,
    false
  );
  const cannotWrite = changeClientSkillLibrary({
    action: "disable",
    client: "codex",
    ids: [shared.id],
  });
  assert.match(cannotWrite.results[0].error ?? "", /inline format/);
  assert.equal(fs.readFileSync(codexConfig, "utf8"), inlineConfig);
  fs.writeFileSync(codexConfig, restoredConfig);
  const sharedBundle = path.join(sharedRoot, "shared-example");
  const savedBundle = path.join(home, "retained-shared-example");
  fs.renameSync(sharedBundle, savedBundle);
  const nativeOnly = getClientSkillLibrary().items.find(({ id }) => id === shared.id)!;
  assert.equal(nativeOnly.clients.codex.enabled, false);
  assert.equal(nativeOnly.clients.codex.canEnable, true);
  fs.renameSync(savedBundle, sharedBundle);
  assert.equal(
    clientSkillLibraryChange.safeParse({ action: "enable", ids: [example.id] }).success,
    false
  );

  const change = (action: "import" | "enable" | "disable" | "update" | "uninstall") =>
    changeClientSkillLibrary({ action, ids: [example.id], client: "codex" });

  const imported = changeClientSkillLibrary({
    action: "import",
    ids: [example.id, flat.id, "0".repeat(64)],
  });
  assert.deepEqual(
    imported.results.map(({ ok }) => ok),
    [true, true, false]
  );
  assert.equal(imported.items.find(({ id }) => id === flat.id)?.managed, true);
  const activeConfig = fs.readFileSync(codexConfig, "utf8");
  fs.appendFileSync(
    codexConfig,
    `\n[[skills.config]]\npath = ${JSON.stringify(client)}\nenabled = false\n`
  );
  assert.equal(
    getClientSkillLibrary().items.find(({ id }) => id === example.id)?.clients.codex.canEnable,
    false
  );
  const blockedDestination = change("enable");
  assert.match(blockedDestination.results[0].error ?? "", /disable the destination/);
  assert.equal(fs.existsSync(client), false);
  fs.writeFileSync(codexConfig, activeConfig);
  assert.equal(imported.items.find(({ id }) => id === example.id)?.clients.codex.canEnable, true);
  assert.equal(imported.items.find(({ id }) => id === example.id)?.clients.hermes.canDisable, true);
  assert.equal(fs.readFileSync(source, "utf8"), original);

  const nativeChange = (action: "enable" | "disable") =>
    changeClientSkillLibrary({ action, ids: [example.id], client: "hermes" });
  const nativeOff = nativeChange("disable");
  assert.equal(nativeOff.results[0].ok, true);
  assert.equal(nativeOff.items.find(({ id }) => id === example.id)?.clients.hermes.enabled, false);
  assert.equal(fs.existsSync(source), false);
  fs.mkdirSync(path.dirname(source));
  fs.writeFileSync(source, "New unmanaged skill");
  assert.equal(nativeChange("enable").results[0].ok, false);
  assert.equal(fs.readFileSync(source, "utf8"), "New unmanaged skill");
  fs.rmSync(path.dirname(source), { recursive: true });
  assert.equal(nativeChange("enable").results[0].ok, true);
  assert.equal(fs.readFileSync(source, "utf8"), original);
  fs.writeFileSync(source, original + " edited");
  assert.equal(nativeChange("disable").results[0].ok, false);
  assert.equal(fs.readFileSync(source, "utf8"), original + " edited");
  fs.writeFileSync(source, original);

  for (const [client, nativeHome, skill] of [
    ["hermes", roots.HERMES_HOME, flat],
    ["codebuddy", roots.CODEBUDDY_CONFIG_DIR, flat],
    ["kimi-code", roots.KIMI_CODE_HOME, example],
  ] as const) {
    const enabled = changeClientSkillLibrary({ action: "enable", ids: [skill.id], client });
    assert.equal(enabled.results[0].ok, true);
    assert.equal(enabled.items.find(({ id }) => id === skill.id)?.clients[client].enabled, true);
    const installed = path.join(nativeHome, "skills", skill.name, "SKILL.md");
    assert.match(fs.readFileSync(installed, "utf8"), new RegExp(`name: ${skill.name}`));
    const disabled = changeClientSkillLibrary({ action: "disable", ids: [skill.id], client });
    assert.equal(disabled.results[0].ok, true);
    assert.equal(fs.existsSync(installed), false);
  }

  assert.deepEqual(change("enable").results, [{ id: example.id, ok: true }]);
  assert.equal(fs.readFileSync(client, "utf8"), original);
  assert.equal(change("enable").results[0].ok, true);
  const updated = original.replace("First", "Second");
  fs.writeFileSync(source, updated);
  const rename = fs.renameSync;
  const failPublish = t.mock.method(fs, "renameSync", (from, to) => {
    if (to === path.dirname(client) && String(from).includes("staging-"))
      throw new Error("Injected publication error");
    rename(from, to);
  });
  assert.equal(change("update").results[0].ok, false);
  failPublish.mock.restore();
  assert.equal(fs.readFileSync(client, "utf8"), original);
  assert.equal(
    fs.readFileSync(
      path.join(roots.DATA_DIR, "client-skill-library", example.id, "bundle", "SKILL.md"),
      "utf8"
    ),
    original
  );
  assert.equal(change("update").results[0].ok, true);
  assert.equal(fs.readFileSync(client, "utf8"), updated);
  fs.writeFileSync(client, "An operator changed this file");
  assert.equal(change("disable").results[0].ok, false);
  assert.equal(fs.readFileSync(client, "utf8"), "An operator changed this file");

  fs.writeFileSync(client, updated);
  assert.equal(change("disable").results[0].ok, true);
  assert.equal(fs.existsSync(client), false);
  assert.deepEqual(
    fs.readdirSync(path.join(roots.CODEX_HOME, "skills", ".omniroute-skill-history")),
    []
  );
  fs.mkdirSync(path.dirname(client));
  fs.writeFileSync(client, "An unmanaged file");
  assert.equal(change("enable").results[0].ok, false);
  assert.equal(fs.readFileSync(client, "utf8"), "An unmanaged file");

  assert.equal(nativeChange("disable").results[0].ok, true);
  assert.equal(fs.existsSync(source), false);
  fs.rmSync(path.dirname(client), { recursive: true });
  assert.equal(change("enable").results[0].ok, true);
  // Two clients can point at exactly the same skills directory.
  process.env.CODEBUDDY_CONFIG_DIR = roots.CODEX_HOME;
  assert.equal(change("uninstall").results[0].ok, true);
  assert.equal(fs.existsSync(client), false);
  assert.equal(fs.readFileSync(source, "utf8"), updated);
  assert.equal(getClientSkillLibrary().items.find(({ id }) => id === example.id)?.managed, false);

  const { GET, POST } = await import("../../../src/app/api/local/client-skill-library/route");
  closeDatabase = (await import("../../../src/lib/db/core")).closeDbInstance;
  const { mintDashboardSessionToken } =
    await import("../../../src/shared/utils/dashboardSessionToken");
  const url = "http://localhost:20128/api/local/client-skill-library";
  const blocked = await GET(new Request(url, { headers: { origin: "https://example.test" } }));
  assert.equal(blocked.status, 403);
  const unsigned = await GET(new Request(url));
  assert.equal(unsigned.status, 401);
  const token = await mintDashboardSessionToken(new TextEncoder().encode(roots.JWT_SECRET));
  const headers = { cookie: `auth_token=${token}`, origin: new URL(url).origin };
  const response = await GET(new Request(url, { headers }));
  assert.equal(response.status, 200);
  const importedByRoute = await POST(
    new Request(url, {
      method: "POST",
      headers: { ...headers, "content-type": "application/json" },
      body: JSON.stringify({ action: "import", ids: [example.id] }),
    })
  );
  assert.equal(importedByRoute.status, 200);
  assert.deepEqual((await importedByRoute.json()).results, [{ id: example.id, ok: true }]);
});
