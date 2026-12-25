import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { createProgram } from "../../../bin/cli/program.mjs";
import { withApiKeyFlag } from "../../../bin/cli/utils/apiKeyFlag.mjs";

// The root program also declares --api-key, and Commander gives it the value even
// when the flag comes after the subcommand. Every setup command that documents the
// flag must still use the key it was given.

const ENV_VARS = [
  "OMNIROUTE_API_KEY",
  "HOME",
  "USERPROFILE",
  "APPDATA",
  "LOCALAPPDATA",
  "XDG_CONFIG_HOME",
  "DATA_DIR",
  "GEMINI_CLI_HOME",
  "WHYCODES_HOME",
];

// These save the key without a request; they are checked through the file they write.
const ENV_FILES: Record<string, string> = {
  "setup-gemini": ".gemini/.env",
  "setup-qwen": ".qwen/.env",
};
// Reads the catalog in a child process; covered by setup-omp-api-key-flag.test.ts.
const COVERED_ELSEWHERE = ["setup-omp"];

const setupCommands = createProgram().commands.filter(
  (command) =>
    command.name().startsWith("setup-") &&
    command.options.some((option) => option.long === "--api-key") &&
    !COVERED_ELSEWHERE.includes(command.name())
);

/** Run the CLI in an empty home; return the Authorization headers it sent. */
async function runIn(home: string, argv: string[]) {
  const savedEnv = ENV_VARS.map((name) => [name, process.env[name]] as const);
  const savedFetch = globalThis.fetch;
  const savedExit = process.exit;
  const sent: Array<string | null> = [];
  for (const name of ENV_VARS) process.env[name] = home;
  delete process.env.OMNIROUTE_API_KEY;
  globalThis.fetch = async (_input, init) => {
    sent.push(new Headers(init?.headers).get("authorization"));
    // No models, so no command stops to ask for one.
    return Response.json({ data: [] });
  };
  process.exit = ((code) => {
    throw new Error(`exit ${code}`);
  }) as typeof process.exit;
  try {
    await createProgram().parseAsync(["node", "omniroute", ...argv]);
  } catch (error) {
    // Without a model most commands stop after the request.
    if (!/^exit \d+$/.test((error as Error).message)) throw error;
  } finally {
    for (const [name, value] of savedEnv) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
    process.exitCode = undefined;
    globalThis.fetch = savedFetch;
    process.exit = savedExit;
  }
  return sent;
}

for (const command of setupCommands) {
  const name = command.name();
  test(`${name} uses the key given with --api-key`, async () => {
    const home = mkdtempSync(join(tmpdir(), "omniroute-setup-key-"));
    const args = [name, "--remote", "http://127.0.0.1:9", "--api-key", "sk-flag"];
    if (command.options.some((option) => option.long === "--allow-container-write")) {
      args.push("--allow-container-write");
    }
    const envFile = ENV_FILES[name];
    try {
      if (envFile) {
        await runIn(home, [...args, "--model", "glm/glm-5.2", "--yes"]);
        assert.match(readFileSync(join(home, envFile), "utf8"), /sk-flag/);
      } else {
        assert.deepEqual(await runIn(home, args), ["Bearer sk-flag"]);
      }
    } finally {
      rmSync(home, { recursive: true, force: true });
    }
  });
}

// Windows has no permission bits to check.
const onPosix = { skip: process.platform === "win32" };

for (const [name, file] of [
  ["setup-roo", ".omniroute/roo-settings.json"],
  ["setup-whycodes", "config.toml"],
]) {
  test(`${name} keeps the key private in a file that others could read`, onPosix, async () => {
    const home = mkdtempSync(join(tmpdir(), "omniroute-setup-key-"));
    const path = join(home, file);
    try {
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, "", { mode: 0o644 });
      await runIn(home, [
        ...[name, "--remote", "http://127.0.0.1:9", "--api-key", "sk-flag"],
        ...["--model", "glm/glm-5.2", "--yes", "--allow-container-write"],
      ]);
      assert.match(readFileSync(path, "utf8"), /sk-flag/);
      assert.equal(statSync(path).mode & 0o777, 0o600);
    } finally {
      rmSync(home, { recursive: true, force: true });
    }
  });
}

for (const [remote, warned] of [
  ["http://192.168.0.15:20128", true],
  ["https://omniroute.example.com", false],
  ["http://127.0.0.1:9", false],
  ["http://localhost:20128", false],
] as const) {
  test(`a key for ${remote} ${warned ? "warns" : "does not warn"} about plain HTTP`, async (t) => {
    const home = mkdtempSync(join(tmpdir(), "omniroute-setup-key-"));
    const warn = t.mock.method(console, "warn", () => {});
    try {
      const args = ["--remote", remote, "--api-key", "sk-flag", "--allow-container-write"];
      assert.deepEqual(await runIn(home, ["setup-codex", ...args]), ["Bearer sk-flag"]);
      const output = warn.mock.calls.map((call) => call.arguments.join(" ")).join("\n");
      assert.equal(output.includes("plain HTTP"), warned);
      assert.ok(!output.includes("sk-flag"));
    } finally {
      rmSync(home, { recursive: true, force: true });
    }
  });
}

test("a key from the environment is not reported as typed", async () => {
  const saved = process.env.OMNIROUTE_API_KEY;
  process.env.OMNIROUTE_API_KEY = "sk-env";
  try {
    const program = createProgram();
    let resolved: Record<string, unknown> | undefined;
    program.command("probe").action((opts, cmd) => {
      resolved = withApiKeyFlag(opts, cmd);
    });
    await program.parseAsync(["node", "omniroute", "probe"]);
    assert.equal(program.opts().apiKey, "sk-env");
    assert.equal(resolved?.apiKey, undefined);
  } finally {
    if (saved === undefined) delete process.env.OMNIROUTE_API_KEY;
    else process.env.OMNIROUTE_API_KEY = saved;
  }
});
