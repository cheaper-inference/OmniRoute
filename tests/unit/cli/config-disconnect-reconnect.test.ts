import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// The commands write backups under <DATA_DIR>/backups. tests/_setup/isolateDataDir.ts points
// DATA_DIR at a temporary directory; without it, never fall back to the real ~/.omniroute.
if (!process.env.DATA_DIR) {
  process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-connection-data-"));
}
// No gateway runs here: a gateway URL nobody listens on, and fetch fails if anything calls it.
process.env.OMNIROUTE_BASE_URL = "http://127.0.0.1:9";
delete process.env.CLI_CONFIG_HOME;
// The devbox and some CI runners are containers, where bin/cli/utils/config-home-guard.mjs
// refuses writes to an unmounted home. These temporary homes are meant to be written.
process.env.OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE = "1";
const networkCalls: unknown[] = [];
globalThis.fetch = (async (...args: unknown[]) => {
  networkCalls.push(args);
  throw new Error("config disconnect/reconnect must not use the network");
}) as typeof fetch;

const { runConfigDisconnectCommand, runConfigReconnectCommand } =
  await import("../../../bin/cli/commands/config-connection.mjs");
const backups = await import("../../../src/shared/services/backupService.ts");
const { parse: parseToml, stringify: stringifyToml } = await import("smol-toml");

const originalHome = process.env.HOME;
test.after(() => {
  process.env.HOME = originalHome;
});

function useTempHome() {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-connection-home-"));
  process.env.HOME = home;
  return home;
}

async function run(verb: "disconnect" | "reconnect", tool: string) {
  const lines: string[] = [];
  const errors: string[] = [];
  const originalLog = console.log;
  const originalError = console.error;
  console.log = (...args: unknown[]) => lines.push(args.join(" "));
  console.error = (...args: unknown[]) => errors.push(args.join(" "));
  try {
    const run = verb === "disconnect" ? runConfigDisconnectCommand : runConfigReconnectCommand;
    const exitCode = await run(tool, { json: true });
    // Under --json, stdout holds one JSON document; messages and errors go to stderr.
    return { exitCode, errors, result: lines.length ? JSON.parse(lines.join("\n")) : null };
  } finally {
    console.log = originalLog;
    console.error = originalError;
  }
}

const readJson = (file: string) => JSON.parse(fs.readFileSync(file, "utf8"));
// smol-toml builds null-prototype objects; a JSON round trip makes them comparable with deepEqual.
const readToml = (file: string) =>
  JSON.parse(JSON.stringify(parseToml(fs.readFileSync(file, "utf8"))));
const backupsOf = async (toolId: string, file: string) =>
  (await backups.listBackups(toolId)).filter((entry) => entry.originalPath === file);

/** What the dashboard's Apply does: back up the file, then write the connected settings. */
async function applyLikeDashboard(toolId: string, file: string, content: string) {
  await backups.createBackup(toolId, file);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

const GATEWAY_ENV = {
  ANTHROPIC_BASE_URL: "http://localhost:20128",
  ANTHROPIC_AUTH_TOKEN: "sk-omniroute-key",
  ANTHROPIC_API_KEY: "sk-omniroute-key",
  ANTHROPIC_DEFAULT_SONNET_MODEL: "cc/claude-sonnet-4-5",
  API_TIMEOUT_MS: "600000",
};

test("Claude Code: disconnect and reconnect work with no gateway and touch only the gateway keys", async () => {
  const home = useTempHome();
  const settingsPath = path.join(home, ".claude", "settings.json");
  fs.mkdirSync(path.dirname(settingsPath), { recursive: true });
  fs.writeFileSync(
    settingsPath,
    JSON.stringify(
      { theme: "dark", env: { ANTHROPIC_API_KEY: "sk-user-own", KEEP_ME: "1" } },
      null,
      2
    )
  );
  await applyLikeDashboard(
    "claude",
    settingsPath,
    JSON.stringify(
      { theme: "dark", env: { KEEP_ME: "1", ...GATEWAY_ENV }, permissions: { allow: ["Read"] } },
      null,
      2
    )
  );

  const first = await run("disconnect", "claude");
  assert.equal(first.exitCode, 0);
  assert.equal(first.result.changed, true);
  assert.equal(first.result.baselineFound, true);
  const disconnected = readJson(settingsPath);
  assert.deepEqual(
    disconnected.env,
    { KEEP_ME: "1", ANTHROPIC_API_KEY: "sk-user-own" },
    "gateway keys are gone and the user's own key is back from the backup taken before Apply"
  );
  assert.deepEqual(
    disconnected.permissions,
    { allow: ["Read"] },
    "settings added after Apply stay"
  );

  const disconnectedBytes = fs.readFileSync(settingsPath, "utf8");
  const backupCount = (await backupsOf("claude", settingsPath)).length;
  const again = await run("disconnect", "claude");
  assert.equal(again.exitCode, 0);
  assert.equal(again.result.changed, false);
  assert.equal(fs.readFileSync(settingsPath, "utf8"), disconnectedBytes);
  assert.equal((await backupsOf("claude", settingsPath)).length, backupCount);

  // An edit made while disconnected survives the reconnect.
  fs.writeFileSync(settingsPath, JSON.stringify({ ...disconnected, theme: "light" }, null, 2));

  const back = await run("reconnect", "claude");
  assert.equal(back.exitCode, 0);
  assert.equal(back.result.changed, true);
  const reconnected = readJson(settingsPath);
  assert.deepEqual(reconnected.env, { KEEP_ME: "1", ...GATEWAY_ENV });
  assert.equal(reconnected.theme, "light");
  assert.deepEqual(reconnected.permissions, { allow: ["Read"] });

  const reconnectedBytes = fs.readFileSync(settingsPath, "utf8");
  const backAgain = await run("reconnect", "claude");
  assert.equal(backAgain.exitCode, 0);
  assert.equal(backAgain.result.changed, false);
  assert.equal(fs.readFileSync(settingsPath, "utf8"), reconnectedBytes);

  // Cycles end where they started, and once both states are saved a cycle adds no backups:
  // a state identical to a kept backup is not backed up again.
  for (let cycle = 0; cycle < 2; cycle += 1) {
    assert.equal((await run("disconnect", "claude")).exitCode, 0);
    assert.equal(readJson(settingsPath).env.ANTHROPIC_API_KEY, "sk-user-own");
    assert.equal((await run("reconnect", "claude")).exitCode, 0);
    assert.equal(fs.readFileSync(settingsPath, "utf8"), reconnectedBytes);
  }
  const settled = (await backupsOf("claude", settingsPath)).length;
  assert.equal((await run("disconnect", "claude")).exitCode, 0);
  assert.equal((await run("reconnect", "claude")).exitCode, 0);
  assert.equal((await backupsOf("claude", settingsPath)).length, settled);

  assert.deepEqual(networkCalls, []);
});

test("Claude Code: with no backup from before OmniRoute, disconnect removes the gateway keys", async () => {
  const home = useTempHome();
  const settingsPath = path.join(home, ".claude", "settings.json");
  fs.mkdirSync(path.dirname(settingsPath), { recursive: true });
  fs.writeFileSync(
    settingsPath,
    JSON.stringify({ env: { ...GATEWAY_ENV, KEEP_ME: "1" } }, null, 2)
  );

  const result = await run("disconnect", "claude");

  assert.equal(result.exitCode, 0);
  assert.equal(result.result.baselineFound, false);
  assert.deepEqual(readJson(settingsPath), { env: { KEEP_ME: "1" } });
  assert.equal(
    (await run("reconnect", "claude")).exitCode,
    0,
    "the disconnect saved the connection"
  );
  assert.deepEqual(readJson(settingsPath).env, { ...GATEWAY_ENV, KEEP_ME: "1" });
});

test("reconnect with no saved connection fails and changes nothing", async () => {
  const home = useTempHome();
  const settingsPath = path.join(home, ".claude", "settings.json");
  fs.mkdirSync(path.dirname(settingsPath), { recursive: true });
  const content = JSON.stringify({ env: { ANTHROPIC_API_KEY: "sk-user-own" } }, null, 2);
  fs.writeFileSync(settingsPath, content);

  const result = await run("reconnect", "claude");

  assert.equal(result.exitCode, 1);
  assert.equal(result.result, null, "nothing on stdout");
  assert.match(result.errors.join("\n"), /No backup of Claude Code connected to OmniRoute/);
  assert.equal(fs.readFileSync(settingsPath, "utf8"), content);
});

test("Codex: disconnect and reconnect restore the provider and keep sign-in tokens", async () => {
  const home = useTempHome();
  const configPath = path.join(home, ".codex", "config.toml");
  const authPath = path.join(home, ".codex", "auth.json");
  fs.mkdirSync(path.dirname(configPath), { recursive: true });
  const ownConfig = { model: "gpt-5", model_provider: "openai", features: { web_search: true } };
  fs.writeFileSync(configPath, stringifyToml(ownConfig));
  const tokens = { id_token: "chatgpt-id", refresh_token: "chatgpt-refresh" };
  fs.writeFileSync(authPath, JSON.stringify({ tokens }, null, 2));

  const connectedConfig = {
    ...ownConfig,
    model: "cx/gpt-5.1-codex",
    model_provider: "omniroute",
    model_providers: {
      omniroute: {
        name: "OmniRoute",
        base_url: "http://localhost:20128/v1",
        wire_api: "responses",
        env_key: "OPENAI_API_KEY",
      },
    },
  };
  await backups.createMultiBackup("codex", [configPath, authPath]);
  fs.writeFileSync(configPath, stringifyToml(connectedConfig));
  fs.writeFileSync(
    authPath,
    JSON.stringify({ tokens, OPENAI_API_KEY: "sk-omniroute-key" }, null, 2)
  );

  const first = await run("disconnect", "codex");
  assert.equal(first.exitCode, 0);
  assert.deepEqual(readToml(configPath), ownConfig);
  assert.deepEqual(readJson(authPath), { tokens }, "OmniRoute's key leaves auth.json, tokens stay");

  const configBytes = fs.readFileSync(configPath, "utf8");
  const authBytes = fs.readFileSync(authPath, "utf8");
  const again = await run("disconnect", "codex");
  assert.equal(again.exitCode, 0);
  assert.equal(again.result.changed, false);
  assert.equal(fs.readFileSync(configPath, "utf8"), configBytes);
  assert.equal(fs.readFileSync(authPath, "utf8"), authBytes);

  const back = await run("reconnect", "codex");
  assert.equal(back.exitCode, 0);
  assert.deepEqual(readToml(configPath), connectedConfig);
  assert.deepEqual(readJson(authPath), { tokens, OPENAI_API_KEY: "sk-omniroute-key" });

  const backAgain = await run("reconnect", "codex");
  assert.equal(backAgain.exitCode, 0);
  assert.equal(backAgain.result.changed, false);
  assert.deepEqual(networkCalls, []);
});

test("Codex desktop mode: disconnect removes only the provider entry and leaves auth.json alone", async () => {
  const home = useTempHome();
  const configPath = path.join(home, ".codex", "config.toml");
  const authPath = path.join(home, ".codex", "auth.json");
  fs.mkdirSync(path.dirname(configPath), { recursive: true });
  const baseUrl = "http://localhost:20128/v1";
  fs.writeFileSync(
    configPath,
    stringifyToml({
      model: "gpt-5",
      model_providers: {
        omniroute: {
          name: "OmniRoute",
          base_url: baseUrl,
          wire_api: "responses",
          env_key: "OMNIROUTE_API_KEY",
          model_catalog_url: `${baseUrl}/models?catalog=codex`,
        },
      },
    })
  );
  const auth = JSON.stringify({ OPENAI_API_KEY: "sk-user-own" }, null, 2);
  fs.writeFileSync(authPath, auth);

  const result = await run("disconnect", "codex");

  assert.equal(result.exitCode, 0);
  assert.deepEqual(readToml(configPath), { model: "gpt-5" });
  assert.equal(fs.readFileSync(authPath, "utf8"), auth);
  assert.equal((await run("reconnect", "codex")).exitCode, 0);
  assert.equal(readToml(configPath).model_providers?.omniroute?.base_url, baseUrl);
  assert.equal(fs.readFileSync(authPath, "utf8"), auth);
});

test("an unknown tool is a usage error", async () => {
  useTempHome();
  assert.equal((await run("disconnect", "not-a-tool")).exitCode, 2);
  assert.equal((await run("reconnect", "not-a-tool")).exitCode, 2);
});

test("omniroute config registers disconnect and reconnect", async () => {
  const { Command } = await import("commander");
  const { registerConfig } = await import("../../../bin/cli/commands/config.mjs");
  const program = new Command();
  registerConfig(program);
  const config = program.commands.find((command) => command.name() === "config");
  const names = config?.commands.map((command) => command.name()) ?? [];
  assert.ok(names.includes("disconnect"), names.join(", "));
  assert.ok(names.includes("reconnect"), names.join(", "));
});
