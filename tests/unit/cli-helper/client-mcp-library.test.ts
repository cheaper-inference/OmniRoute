import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { DatabaseSync } from "node:sqlite";
import {
  listClientMcp,
  mutateClientMcp,
  readClientMcpEntries,
} from "../../../src/lib/cli-helper/clientMcp.ts";
import {
  changeClientMcpLibrary,
  getClientMcpLibrary,
} from "../../../src/lib/cli-helper/clientMcpLibrary.ts";

function homes(t: test.TestContext) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-client-mcp-library-"));
  const variables = [
    "DATA_DIR",
    "CODEX_HOME",
    "HERMES_HOME",
    "KIMI_CODE_HOME",
    "CODEBUDDY_CONFIG_DIR",
  ] as const;
  const homeVariable = process.platform === "win32" ? "USERPROFILE" : "HOME";
  const priorHome = process.env[homeVariable];
  process.env[homeVariable] = root;
  const prior = variables.map((key) => process.env[key]);
  const locations = Object.fromEntries(
    variables.map((key) => {
      const location = path.join(root, key);
      fs.mkdirSync(location);
      process.env[key] = location;
      return [key, location];
    })
  );
  t.after(() => {
    if (priorHome === undefined) delete process.env[homeVariable];
    else process.env[homeVariable] = priorHome;
    for (const [index, key] of variables.entries()) {
      if (prior[index] === undefined) delete process.env[key];
      else process.env[key] = prior[index];
    }
    fs.rmSync(root, { recursive: true, force: true });
  });
  return locations;
}

test("batch import leaves native configs untouched and the index excludes connection data", (t) => {
  const locations = homes(t);
  const file = path.join(locations.CODEX_HOME, "config.toml");
  const config =
    '[mcp_servers.docs]\nurl = "https://example.com/mcp" # docs\n\n[mcp_servers.private]\ncommand = "node"\nargs = ["fixture-only-argument"]\n[mcp_servers.private.env]\nFIXTURE = "fixture-only-secret"\n';
  fs.writeFileSync(file, config);
  fs.writeFileSync(path.join(locations.HERMES_HOME, "config.yaml"), "mcp_servers: [invalid]");
  const discovery = getClientMcpLibrary();
  assert.equal(discovery.items.length, 2);
  assert.match(discovery.errors.hermes ?? "", /unsupported/);
  assert.doesNotMatch(JSON.stringify(discovery), /fixture-only|example\.com/);
  const ids = discovery.items.map((item) => item.id);
  const imported = changeClientMcpLibrary({ action: "import", ids });
  assert.ok(imported.results.every((entry) => entry.ok));
  assert.equal(fs.readFileSync(file, "utf8"), config);
  assert.doesNotMatch(
    fs.readFileSync(path.join(locations.DATA_DIR, "client-mcp-library.json"), "utf8"),
    /fixture-only|example\.com/
  );
  assert.equal(
    imported.items.find((item) => item.name === "private")?.clients.codebuddy?.canEnable,
    false
  );
  const off = changeClientMcpLibrary({ action: "disable", ids, client: "codex" });
  assert.ok(
    off.results.every((entry) => entry.ok),
    JSON.stringify(off.results)
  );
  assert.match(fs.readFileSync(file, "utf8"), /# docs/);
  const edited = listClientMcp("codex");
  assert.ok(edited.servers.every((entry) => !entry.enabled));
  mutateClientMcp({ client: "codex", revision: edited.revision, action: "restore" });
  assert.equal(fs.readFileSync(file, "utf8"), config);
});

test("CodeBuddy IDE membership follows the installed app and preserves old library links", (t) => {
  const locations = homes(t);
  const file = path.join(locations.CODEBUDDY_CONFIG_DIR, "mcp.json");
  fs.writeFileSync(
    file,
    '{\n // keep config comment\n "disabledMcpServers": ["docs", "other"],\n "mcpServers":{"docs":{"url":"https://example.com/mcp","headers":{"X-FIXTURE":"fixture-only-secret"},"disabled":false}}\n}\n'
  );
  const id = getClientMcpLibrary().items[0].id;
  assert.equal(getClientMcpLibrary().items[0].clients.codebuddy?.enabled, true);
  const legacyFingerprint = createHash("sha256")
    .update(
      JSON.stringify({
        disabled: false,
        headers: { "X-FIXTURE": "fixture-only-secret" },
        url: "https://example.com/mcp",
      })
    )
    .digest("hex");
  const index = path.join(locations.DATA_DIR, "client-mcp-library.json");
  const saved = JSON.stringify([
    { sourceClient: "codebuddy", name: "docs", links: { codebuddy: legacyFingerprint } },
  ]);
  fs.writeFileSync(index, saved);
  const off = changeClientMcpLibrary({ action: "disable", ids: [id], client: "codebuddy" });
  assert.ok(off.results[0].ok, off.results[0].error);
  assert.equal(off.items[0].clients.codebuddy?.enabled, false);
  assert.match(fs.readFileSync(file, "utf8"), /"disabled":\s*true/);
  const on = changeClientMcpLibrary({ action: "enable", ids: [id], client: "codebuddy" });
  assert.ok(on.results[0].ok, on.results[0].error);
  assert.equal(on.items[0].clients.codebuddy?.enabled, true);
  const content = fs.readFileSync(file, "utf8");
  assert.match(content, /keep config comment/);
  assert.match(content, /fixture-only-secret/);
  assert.match(content, /"other"/);
  assert.doesNotMatch(content, /"disabledMcpServers":\s*\[\s*"docs"/);
  assert.equal(fs.readFileSync(index, "utf8"), saved);
});

test("CodeBuddy creates the IDE MCP config when no native file exists", (t) => {
  const locations = homes(t);
  const source = path.join(locations.CODEX_HOME, "config.toml");
  fs.writeFileSync(source, '[mcp_servers.docs]\nurl = "https://example.com/mcp"\n');
  const id = getClientMcpLibrary().items[0].id;
  assert.ok(changeClientMcpLibrary({ action: "import", ids: [id] }).results[0].ok);
  const enabled = changeClientMcpLibrary({ action: "enable", ids: [id], client: "codebuddy" });
  assert.ok(enabled.results[0].ok, enabled.results[0].error);
  assert.equal(enabled.items[0].clients.codebuddy?.enabled, true);
  const file = path.join(locations.CODEBUDDY_CONFIG_DIR, "mcp.json");
  assert.deepEqual(JSON.parse(fs.readFileSync(file, "utf8")).mcpServers.docs, {
    type: "streamableHttp",
    url: "https://example.com/mcp",
  });
  assert.equal(fs.existsSync(path.join(locations.CODEBUDDY_CONFIG_DIR, ".mcp.json")), false);
});

test("CodeBuddy keeps legacy membership markers in an existing .mcp.json", (t) => {
  const locations = homes(t);
  const file = path.join(locations.CODEBUDDY_CONFIG_DIR, ".mcp.json");
  fs.writeFileSync(file, '{"mcpServers":{"docs":{"type":"http","url":"https://example.com/mcp"}}}');
  const id = getClientMcpLibrary().items[0].id;
  assert.ok(changeClientMcpLibrary({ action: "import", ids: [id] }).results[0].ok);
  const off = changeClientMcpLibrary({ action: "disable", ids: [id], client: "codebuddy" });
  assert.ok(off.results[0].ok, off.results[0].error);
  assert.equal(off.items[0].clients.codebuddy?.enabled, false);
  const saved = JSON.parse(fs.readFileSync(file, "utf8"));
  assert.deepEqual(saved.disabledMcpServers, ["docs"]);
  assert.equal(saved.mcpServers.docs.disabled, undefined);
  assert.equal(fs.existsSync(path.join(locations.CODEBUDDY_CONFIG_DIR, "mcp.json")), false);
});

test("Hermes creates a missing YAML config for a batch and restores its exact previous state", (t) => {
  const locations = homes(t);
  const target = path.join(locations.HERMES_HOME, "config.yaml");
  fs.writeFileSync(
    path.join(locations.CODEX_HOME, "config.toml"),
    '[mcp_servers.docs]\ncommand = "node"\nargs = ["yes", "on", "C:\\\\fixture"]\n' +
      '[mcp_servers.remote]\nurl = "https://example.com/mcp"\n'
  );
  const ids = getClientMcpLibrary().items.map(({ id }) => id);
  assert.equal(ids.length, 2);
  assert.ok(changeClientMcpLibrary({ action: "import", ids }).results.every(({ ok }) => ok));

  const installed = changeClientMcpLibrary({ action: "enable", ids, client: "hermes" });
  assert.ok(
    installed.results.every(({ ok }) => ok),
    JSON.stringify(installed.results)
  );
  assert.ok(installed.items.every(({ clients }) => clients.hermes?.enabled));
  const fromEmpty = listClientMcp("hermes");
  mutateClientMcp({ client: "hermes", revision: fromEmpty.revision, action: "restore" });
  assert.equal(fs.existsSync(target), false);

  const original = "# preserve heading\nmodel: fixture\n";
  fs.writeFileSync(target, original);
  assert.ok(
    changeClientMcpLibrary({ action: "enable", ids, client: "hermes" }).results.every(
      ({ ok }) => ok
    )
  );
  const installedConfig = fs.readFileSync(target, "utf8");
  const off = changeClientMcpLibrary({ action: "disable", ids, client: "hermes" });
  assert.ok(
    off.results.every(({ ok }) => ok),
    JSON.stringify(off.results)
  );
  assert.ok(off.items.every(({ clients }) => clients.hermes?.enabled === false));
  assert.match(fs.readFileSync(target, "utf8"), /# preserve heading\nmodel: fixture/);
  const fromDisabled = listClientMcp("hermes");
  mutateClientMcp({ client: "hermes", revision: fromDisabled.revision, action: "restore" });
  assert.equal(fs.readFileSync(target, "utf8"), installedConfig);
});

test("portable installs track their target and occupied names preserve independent variants", (t) => {
  const locations = homes(t);
  fs.writeFileSync(
    path.join(locations.CODEX_HOME, "config.toml"),
    '[mcp_servers.docs]\nurl = "https://one.example/mcp"\n'
  );
  fs.writeFileSync(
    path.join(locations.HERMES_HOME, "config.yaml"),
    "mcp_servers:\n  docs:\n    url: https://two.example/mcp\n"
  );
  const discovery = getClientMcpLibrary();
  assert.equal(discovery.items.length, 2);
  const id = discovery.items.find((item) => item.sourceClient === "codex").id;
  const imported = changeClientMcpLibrary({ action: "import", ids: [id] });
  assert.equal(imported.items.find((item) => item.id === id)?.clients.hermes?.canEnable, false);
  const blocked = changeClientMcpLibrary({ action: "enable", ids: [id], client: "hermes" });
  assert.equal(blocked.results[0].ok, false);
  const installed = changeClientMcpLibrary({ action: "enable", ids: [id], client: "kimi-code" });
  assert.ok(installed.results[0].ok, installed.results[0].error);
  assert.equal(
    installed.items.find((item) => item.id === id)?.clients["kimi-code"]?.canDisable,
    true
  );
  assert.equal(installed.items.length, 2);
  const native = path.join(locations.KIMI_CODE_HOME, "mcp.json");
  fs.writeFileSync(native, '{"mcpServers":{"docs":{"url":"https://updated.example/mcp"}}}');
  const conflict = changeClientMcpLibrary({ action: "disable", ids: [id], client: "kimi-code" });
  assert.equal(conflict.results[0].ok, false);
  assert.match(fs.readFileSync(native, "utf8"), /updated\.example/);
  const updated = changeClientMcpLibrary({ action: "update", ids: [id] });
  assert.ok(updated.results[0].ok, updated.results[0].error);
  assert.equal(
    updated.items.find((item) => item.id === id)?.clients["kimi-code"]?.canDisable,
    true
  );
  const before = fs.readFileSync(native, "utf8");
  const removed = changeClientMcpLibrary({ action: "uninstall", ids: [id] });
  assert.ok(removed.results[0].ok, removed.results[0].error);
  assert.equal(removed.items.find((item) => item.id === id)?.managed, false);
  assert.equal(fs.readFileSync(native, "utf8"), before);
});

test("lists dormant CC Switch entries and safely applies a selected server", (t) => {
  const locations = homes(t);
  const original = "# untouched until a client assignment is requested\n";
  const file = path.join(locations.CODEX_HOME, "config.toml");
  fs.writeFileSync(file, original);
  const folder = path.join(os.homedir(), ".cc-switch");
  fs.mkdirSync(folder);
  const catalog = path.join(folder, "cc-switch.db");
  const db = new DatabaseSync(catalog);
  db.exec("CREATE TABLE mcp_servers (id TEXT PRIMARY KEY, name TEXT, server_config TEXT)");
  const insert = db.prepare("INSERT INTO mcp_servers VALUES (?, ?, ?)");
  insert.run(
    "dormant",
    "Dormant server",
    JSON.stringify({ type: "stdio", command: "node", args: ["fixture.mjs"] })
  );
  insert.run(
    "private",
    "Private server",
    JSON.stringify({
      type: "stdio",
      command: "node",
      cwd: locations.DATA_DIR,
      env: { KEY: "fixture-private", OTHER: "fixture-value" },
    })
  );
  insert.run(
    "headers",
    "Headers",
    JSON.stringify({
      type: "http",
      url: "https://fixture.example/mcp",
      headers: { Authorization: "fixture-private" },
    })
  );
  insert.run(
    "codex-only",
    "Codex-only",
    JSON.stringify({ type: "stdio", command: "node", env_vars: ["KEY"], startup_timeout_sec: 17 })
  );
  insert.run(
    "unsupported",
    "Unsupported server",
    JSON.stringify({ type: "stdio", command: "node", unknown_setting: "fixture-private" })
  );
  insert.run(
    "timed",
    "Timed server",
    JSON.stringify({ type: "stdio", command: "node", startup_timeout_sec: 17 })
  );
  db.close();
  let catalogBefore = fs.readFileSync(catalog);
  const initial = getClientMcpLibrary();
  assert.equal(initial.items.length, 6);
  assert.doesNotMatch(JSON.stringify(initial), /fixture-private|fixture\.mjs/);
  const dormant = initial.items.find(({ name }) => name === "dormant");
  const blocked = initial.items.find(({ name }) => name === "unsupported");
  const rich = initial.items.find(({ name }) => name === "private");
  const headers = initial.items.find(({ name }) => name === "headers");
  const codexOnly = initial.items.find(({ name }) => name === "codex-only");
  const timed = initial.items.find(({ name }) => name === "timed");
  assert.equal(dormant.label, "Dormant server");
  assert.equal(dormant.clients.codex?.enabled, false);
  assert.equal(dormant.clients.codex?.canEnable, true);
  assert.equal(blocked.canImport, false);
  assert.equal(
    changeClientMcpLibrary({ action: "import", ids: [blocked.id] }).results[0].ok,
    false
  );
  assert.equal(changeClientMcpLibrary({ action: "import", ids: [dormant.id] }).results[0].ok, true);
  assert.equal(fs.readFileSync(file, "utf8"), original);
  const on = changeClientMcpLibrary({ action: "enable", ids: [dormant.id], client: "codex" });
  assert.equal(on.results[0].ok, true, on.results[0].error);
  assert.deepEqual(
    listClientMcp("codex").servers.map(({ name, enabled }) => [name, enabled]),
    [["dormant", true]]
  );
  assert.equal(on.items.length, 6);
  const off = changeClientMcpLibrary({ action: "disable", ids: [dormant.id], client: "codex" });
  assert.equal(off.results[0].ok, true, off.results[0].error);
  assert.equal(listClientMcp("codex").servers[0].enabled, false);
  assert.ok(codexOnly.clients.codex?.canEnable);
  assert.equal(codexOnly.clients.hermes?.canEnable, false);
  assert.match(codexOnly.clients.hermes?.reason ?? "", /env_vars/);
  assert.ok(
    changeClientMcpLibrary({
      action: "import",
      ids: [rich.id, headers.id, codexOnly.id],
    }).results.every(({ ok }) => ok)
  );
  assert.equal(listClientMcp("codex").servers.length, 1);
  assert.deepEqual(fs.readFileSync(catalog), catalogBefore);
  const externalEdit = new DatabaseSync(catalog);
  externalEdit.prepare("UPDATE mcp_servers SET server_config = ? WHERE id = 'private'").run(
    JSON.stringify({
      type: "stdio",
      command: "node",
      cwd: locations.DATA_DIR,
      env: { OTHER: "fixture-value", KEY: "fixture-private" },
    })
  );
  externalEdit.close();
  catalogBefore = fs.readFileSync(catalog);
  for (const client of ["codex", "hermes", "kimi-code", "codebuddy"] as const) {
    const saved = changeClientMcpLibrary({ action: "enable", ids: [rich.id, headers.id], client });
    assert.ok(saved.results.every(({ ok }) => ok));
    assert.doesNotMatch(JSON.stringify(saved), /fixture-private|fixture\.example/);
    const entries = readClientMcpEntries(client).entries;
    const stdio = entries.find(({ name }) => name === "private").definition;
    const http = entries.find(({ name }) => name === "headers").definition;
    assert.equal(stdio.cwd, locations.DATA_DIR);
    assert.deepEqual(stdio.env, { KEY: "fixture-private", OTHER: "fixture-value" });
    assert.deepEqual(http[client === "codex" ? "http_headers" : "headers"], {
      Authorization: "fixture-private",
    });
    const disabled = changeClientMcpLibrary({
      action: "disable",
      ids: [rich.id, headers.id],
      client,
    });
    assert.ok(disabled.results.every(({ ok }) => ok));
    const readback = readClientMcpEntries(client).entries.filter(({ name }) =>
      ["private", "headers"].includes(name)
    );
    assert.equal(readback.length, 2);
    assert.ok(readback.every(({ enabled }) => !enabled));
  }
  assert.ok(
    changeClientMcpLibrary({ action: "enable", ids: [codexOnly.id], client: "codex" }).results[0].ok
  );
  const codex = readClientMcpEntries("codex").entries.find(({ name }) => name === "codex-only");
  assert.deepEqual(codex.definition.env_vars, ["KEY"]);
  assert.equal(codex.definition.startup_timeout_sec, 17);
  assert.equal(timed.clients.codebuddy?.canEnable, false);
  for (const [client, key, value] of [
    ["hermes", "connect_timeout", 17],
    ["kimi-code", "startupTimeoutMs", 17000],
  ] as const) {
    assert.ok(changeClientMcpLibrary({ action: "enable", ids: [timed.id], client }).results[0].ok);
    assert.equal(
      readClientMcpEntries(client).entries.find(({ name }) => name === "timed").definition[key],
      value
    );
  }
  assert.doesNotMatch(
    fs.readFileSync(path.join(locations.DATA_DIR, "client-mcp-library.json"), "utf8"),
    /fixture-private|fixture\.example/
  );
  assert.deepEqual(fs.readFileSync(catalog), catalogBefore);
});

test("toggles an unmanaged native MCP directly without disclosing its settings", (t) => {
  const locations = homes(t);
  const file = path.join(locations.CODEX_HOME, "config.toml");
  fs.writeFileSync(file, '[mcp_servers.docs]\ncommand = "node"\nenabled = false\n');
  const [server] = getClientMcpLibrary().items;
  assert.equal(server.managed, false);
  assert.equal(server.clients.codex?.canEnable, true);
  assert.equal(server.clients.hermes?.canEnable, true);
  const turnedOn = changeClientMcpLibrary({ action: "enable", ids: [server.id], client: "codex" });
  assert.equal(turnedOn.results[0].ok, true, turnedOn.results[0].error);
  assert.ok(turnedOn.items[0].clients.codex?.enabled);
  assert.ok(turnedOn.items[0].managed);
  assert.ok(
    changeClientMcpLibrary({ action: "disable", ids: [server.id], client: "codex" }).results[0].ok
  );
  assert.equal(listClientMcp("codex").servers[0].enabled, false);
});
