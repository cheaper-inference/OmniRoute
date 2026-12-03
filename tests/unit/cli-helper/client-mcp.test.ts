import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  getClientMcpConnection,
  listClientMcp,
  mutateClientMcp,
} from "../../../src/lib/cli-helper/clientMcp.ts";

function fixture(t: test.TestContext, env: string, file: string, source?: string) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-client-mcp-"));
  const original = process.env[env];
  process.env[env] = directory;
  t.after(() => {
    if (original === undefined) delete process.env[env];
    else process.env[env] = original;
    fs.rmSync(directory, { recursive: true, force: true });
  });
  const target = path.join(directory, file);
  if (source !== undefined) fs.writeFileSync(target, source);
  return target;
}

test("Codex lists metadata, rejects stale writes, and restores the original native file", (t) => {
  const source =
    '# main comment\nmodel = "example"\n\n[mcp_servers.hidden]\ncommand = "npx"\nargs = ["--token", "secret"]\n';
  const file = fixture(t, "CODEX_HOME", "config.toml", source);
  const before = listClientMcp("codex");
  assert.deepEqual(before.servers, [
    { name: "hidden", transport: "stdio", enabled: true, canEdit: true, canToggle: true },
  ]);
  assert.doesNotMatch(JSON.stringify(before), /--token|secret/);
  const after = mutateClientMcp({
    client: "codex",
    revision: before.revision,
    action: "add",
    name: "docs",
    server: { transport: "http", url: "https://example.com/mcp" },
  });
  assert.ok(after.canRestore);
  assert.ok(fs.readFileSync(file, "utf8").startsWith(source));
  assert.throws(
    () =>
      mutateClientMcp({
        client: "codex",
        revision: before.revision,
        action: "remove",
        name: "hidden",
      }),
    /changed/
  );
  mutateClientMcp({ client: "codex", revision: after.revision, action: "restore" });
  assert.equal(fs.readFileSync(file, "utf8"), source);
  assert.equal(listClientMcp("codex").canRestore, false);
});

test("Hermes toggles and updates an entry while retaining its YAML comments and private fields", (t) => {
  const source =
    "# settings\nmcp_servers:\n  tools:\n    command: npx # process\n    env:\n      TOKEN: private-value\n";
  const file = fixture(t, "HERMES_HOME", "config.yaml", source);
  const before = listClientMcp("hermes");
  const off = mutateClientMcp({
    client: "hermes",
    revision: before.revision,
    action: "toggle",
    name: "tools",
    enabled: false,
  });
  assert.deepEqual(off.servers, [
    { name: "tools", transport: "stdio", enabled: false, canEdit: true, canToggle: true },
  ]);
  mutateClientMcp({
    client: "hermes",
    revision: off.revision,
    action: "update",
    name: "tools",
    server: { transport: "stdio", command: "node", args: ["tools.js"] },
  });
  const saved = fs.readFileSync(file, "utf8");
  assert.match(saved, /# settings/);
  assert.match(saved, /command: node # process/);
  assert.match(saved, /TOKEN: private-value/);
});

test("Kimi Code can restore a previously absent config and rejects duplicate JSON keys", (t) => {
  const file = fixture(t, "KIMI_CODE_HOME", "mcp.json");
  const before = listClientMcp("kimi-code");
  const after = mutateClientMcp({
    client: "kimi-code",
    revision: before.revision,
    action: "add",
    name: "docs",
    server: { transport: "http", url: "https://example.com/mcp" },
  });
  assert.ok(after.canRestore);
  assert.ok(after.canToggle);
  mutateClientMcp({ client: "kimi-code", revision: after.revision, action: "restore" });
  assert.equal(fs.existsSync(file), false);
  fs.writeFileSync(file, '{"mcpServers": {}, "mcpServers": {}}');
  assert.throws(() => listClientMcp("kimi-code"), /unsupported/);
});

test("CodeBuddy IDE prefers mcp.json and toggles only the native server flag", (t) => {
  const file = fixture(
    t,
    "CODEBUDDY_CONFIG_DIR",
    "mcp.json",
    '{\n  // keep this\n  "mcpServers": {"docs": {"type": "http", "url": "https://user:pass@example.com/mcp?token=secret"}},\n}\n'
  );
  const legacyFile = path.join(path.dirname(file), ".mcp.json");
  const legacy = '{"mcpServers":{"legacy":{"command":"node"}}}';
  fs.writeFileSync(legacyFile, legacy);
  const original = fs.readFileSync(file, "utf8");
  const initial = listClientMcp("codebuddy");
  assert.equal(initial.file, "mcp.json");
  assert.deepEqual(initial.servers, [
    { name: "docs", transport: "http", enabled: true, canEdit: false, canToggle: true },
  ]);
  assert.throws(() => getClientMcpConnection("codebuddy", "docs"), /cannot be edited/);
  assert.equal(initial.canToggle, true);
  const disabled = mutateClientMcp({
    client: "codebuddy",
    revision: initial.revision,
    action: "toggle",
    name: "docs",
    enabled: false,
  });
  assert.equal(disabled.servers[0].enabled, false);
  assert.match(fs.readFileSync(file, "utf8"), /"disabled": true/);
  assert.equal(fs.readFileSync(legacyFile, "utf8"), legacy);
  const restored = mutateClientMcp({
    client: "codebuddy",
    revision: disabled.revision,
    action: "restore",
  });
  assert.equal(fs.readFileSync(file, "utf8"), original);
  mutateClientMcp({
    client: "codebuddy",
    revision: restored.revision,
    action: "remove",
    name: "docs",
  });
  assert.match(fs.readFileSync(file, "utf8"), /\/\/ keep this/);
  assert.deepEqual(listClientMcp("codebuddy").servers, []);
});

test("Kimi saves omitted and explicitly empty arguments differently and requires the draft revision", (t) => {
  const file = fixture(
    t,
    "KIMI_CODE_HOME",
    "mcp.json",
    '{"mcpServers":{"tools":{"command":"node","args":["run","�"],"env":{"TOKEN":"fixture-private"}}}}\n'
  );
  const first = getClientMcpConnection("kimi-code", "tools");
  assert.deepEqual(first.server, { transport: "stdio", command: "node", args: ["run", "�"] });
  assert.doesNotMatch(JSON.stringify(first), /fixture-private/);
  const updated = mutateClientMcp({
    client: "kimi-code",
    revision: first.revision,
    action: "update",
    name: "tools",
    server: { transport: "stdio", command: "nodejs" },
  });
  assert.deepEqual(getClientMcpConnection("kimi-code", "tools").server, {
    transport: "stdio",
    command: "nodejs",
    args: ["run", "�"],
  });
  const clear = {
    client: "kimi-code",
    revision: first.revision,
    action: "update",
    name: "tools",
    server: { transport: "stdio", command: "nodejs", args: [] },
  } as const;
  const clearArgs = { ...clear, server: { ...clear.server, args: [] as string[] } };
  assert.throws(() => mutateClientMcp(clearArgs), /changed/);
  mutateClientMcp({ ...clearArgs, revision: updated.revision });
  assert.deepEqual(JSON.parse(fs.readFileSync(file, "utf8")).mcpServers.tools, {
    command: "nodejs",
    args: [],
    env: { TOKEN: "fixture-private" },
  });
  fs.writeFileSync(file, Buffer.from([0xc3, 0x28]));
  assert.throws(() => listClientMcp("kimi-code"), /encoding/);
});

test("MCP restore revisions identify the current undo even when native contents repeat", (t) => {
  const native = (host: string) =>
    JSON.stringify({ mcpServers: { tools: { url: "https://" + host + ".example/mcp" } } });
  const file = fixture(t, "KIMI_CODE_HOME", "mcp.json", native("a"));
  const update = (host: string) =>
    mutateClientMcp({
      client: "kimi-code",
      action: "update",
      name: "tools",
      revision: listClientMcp("kimi-code").revision,
      server: { transport: "http", url: "https://" + host + ".example/mcp" },
    });
  const first = update("b");
  update("c");
  const latest = update("b");
  assert.equal(fs.readFileSync(file, "utf8"), native("b"));
  assert.notEqual(latest.revision, first.revision);
  assert.throws(
    () => mutateClientMcp({ client: "kimi-code", action: "restore", revision: first.revision }),
    /changed/
  );
  mutateClientMcp({ client: "kimi-code", action: "restore", revision: latest.revision });
  assert.equal(fs.readFileSync(file, "utf8"), native("c"));
});

test("a rejected MCP save never turns an external edit into undo", (t) => {
  const native = (host: string) =>
    JSON.stringify({ mcpServers: { tools: { url: "https://" + host + ".example/mcp" } } });
  const file = fixture(t, "KIMI_CODE_HOME", "mcp.json", native("a"));
  const before = listClientMcp("kimi-code");
  const rename = fs.renameSync;
  const externalEdit = t.mock.method(fs, "renameSync", (from, to) => {
    rename(from, to);
    if (String(to).startsWith(file + ".omniroute-mcp-backup.pending-"))
      fs.writeFileSync(file, native("b"));
  });
  assert.throws(
    () =>
      mutateClientMcp({
        client: "kimi-code",
        action: "update",
        name: "tools",
        revision: before.revision,
        server: { transport: "http", url: "https://b.example/mcp" },
      }),
    /changed/
  );
  externalEdit.mock.restore();
  assert.equal(fs.readFileSync(file, "utf8"), native("b"));
  assert.equal(listClientMcp("kimi-code").canRestore, false);
  assert.deepEqual(fs.readdirSync(path.dirname(file)), [path.basename(file)]);
});
