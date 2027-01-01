import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// A tool gets an API key. The access token of a context manages the server, and /v1 does not
// take it: setup-* must not write it into the settings of another program.
const root = fs.mkdtempSync(path.join(os.tmpdir(), "setup-tool-api-key-"));
const NAMES = [
  "DATA_DIR",
  "OMNIROUTE_API_KEY",
  "OMNIROUTE_CONTEXT",
  "OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED",
];
const saved = Object.fromEntries(NAMES.map((name) => [name, process.env[name]]));
process.env.DATA_DIR = root;
process.env.OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED = "1";
delete process.env.OMNIROUTE_API_KEY;
delete process.env.OMNIROUTE_CONTEXT;

const commands = "../../../bin/cli/commands";
const { runSetupClineCommand } = await import(`${commands}/setup-cline.mjs`);
const { runSetupGeminiCommand } = await import(`${commands}/setup-gemini.mjs`);
const { runSetupKiloCommand } = await import(`${commands}/setup-kilo.mjs`);
const { runSetupQwenCommand } = await import(`${commands}/setup-qwen.mjs`);
const { runSetupRooCommand } = await import(`${commands}/setup-roo.mjs`);
const { runSetupWhyCodesCommand } = await import(`${commands}/setup-whycodes.mjs`);
const { resolveFivediveTarget, runSetup5diveCommand } = await import(`${commands}/setup-5dive.mjs`);

test.after(() => {
  for (const [name, value] of Object.entries(saved)) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
  fs.rmSync(root, { recursive: true, force: true });
});

const SERVER = "https://vps.example.test";
const token = (start: string) => `oma_live_${start.padEnd(43, "0")}`;
const TOKEN = token("AbC-1_");
const OLD_TOKEN = token("zYx987");
const CONTEXT_KEY = "sk-of-the-context";
const VARIABLE = "sk-of-the-variable";

type Tool = {
  run: (opts: Record<string, unknown>) => Promise<number>;
  /** The options that keep the command inside `dir`, by name. */
  paths: Record<string, string>;
  /** The files with the key. */
  files: string[];
  /** What the command writes when there is no key. */
  filler: string;
};

const TOOLS: Record<string, Tool> = {
  "setup-cline": {
    run: runSetupClineCommand,
    paths: { clineDir: "." },
    files: ["secrets.json"],
    filler: "sk_omniroute",
  },
  "setup-gemini": {
    run: runSetupGeminiCommand,
    paths: { geminiHome: "." },
    files: [".gemini/.env"],
    filler: "omniroute-no-auth",
  },
  "setup-kilo": {
    run: runSetupKiloCommand,
    paths: { authPath: "auth.json", vscodeSettings: "vscode/settings.json" },
    files: ["auth.json", "vscode/settings.json"],
    filler: "sk_omniroute",
  },
  "setup-qwen": {
    run: runSetupQwenCommand,
    paths: { configPath: "settings.json" },
    files: [".env"],
    filler: "sk_omniroute",
  },
  "setup-roo": {
    run: runSetupRooCommand,
    paths: { importPath: "roo-settings.json", vscodeSettings: "vscode/settings.json" },
    files: ["roo-settings.json"],
    filler: "sk_omniroute",
  },
  "setup-whycodes": {
    run: runSetupWhyCodesCommand,
    paths: { configPath: "config.toml" },
    files: ["config.toml"],
    filler: "$OMNIROUTE_API_KEY",
  },
};

function saveContext(context: Record<string, string>) {
  const contexts = { vps: { baseUrl: SERVER, ...context } };
  const config = { version: 1, currentContext: "vps", contexts };
  fs.writeFileSync(path.join(root, "config.json"), JSON.stringify(config));
}

/** What the command prints, and its result. */
async function capture<T>(run: () => Promise<T> | T) {
  const lines: string[] = [];
  const real = { log: console.log, warn: console.warn, error: console.error };
  const keep = (...args: unknown[]) => void lines.push(args.join(" "));
  Object.assign(console, { log: keep, warn: keep, error: keep });
  try {
    const result = await run();
    return { result, output: lines.join("\n") };
  } finally {
    Object.assign(console, real);
  }
}

/** A new directory for the files of the tool, with the settings that VS Code already has. */
function toolDir() {
  const dir = fs.mkdtempSync(path.join(root, "tool-"));
  fs.mkdirSync(path.join(dir, "vscode"));
  fs.writeFileSync(path.join(dir, "vscode/settings.json"), '{\n  "editor.fontSize": 14\n}\n');
  return dir;
}

async function setUp(tool: Tool, dir: string, opts: Record<string, unknown> = {}) {
  const paths = Object.entries(tool.paths).map(([name, file]) => [name, path.join(dir, file)]);
  const all = { model: "glm/glm-5.2", yes: true, allowContainerWrite: true, ...opts };
  const { result, output } = await capture(() =>
    tool.run({ ...all, ...Object.fromEntries(paths) })
  );
  assert.equal(result, 0, output);
  return output;
}

const read = (tool: Tool, dir: string) =>
  tool.files.map((file) => fs.readFileSync(path.join(dir, file), "utf8"));

function everyFileHas(tool: Tool, dir: string, value: string) {
  for (const [index, text] of read(tool, dir).entries()) {
    assert.ok(text.includes(value), `${tool.files[index]} should have ${value}: ${text}`);
    assert.doesNotMatch(text, /oma_/, tool.files[index]);
  }
}

test.beforeEach(() => {
  delete process.env.OMNIROUTE_API_KEY;
});

for (const [name, tool] of Object.entries(TOOLS)) {
  test(`${name}: writes the API key of the context, not its access token`, async () => {
    saveContext({ accessToken: TOKEN, apiKey: CONTEXT_KEY });
    process.env.OMNIROUTE_API_KEY = VARIABLE;
    const dir = toolDir();
    await setUp(tool, dir);
    everyFileHas(tool, dir, CONTEXT_KEY);
  });

  test(`${name}: writes OMNIROUTE_API_KEY and says for which server`, async () => {
    saveContext({ accessToken: TOKEN });
    process.env.OMNIROUTE_API_KEY = VARIABLE;
    const dir = toolDir();
    const output = await setUp(tool, dir);
    everyFileHas(tool, dir, VARIABLE);
    assert.match(output, /access token.*OMNIROUTE_API_KEY.*https:\/\/vps\.example\.test/);
  });

  test(`${name}: with no API key, says where to create one`, async () => {
    saveContext({ accessToken: TOKEN });
    const dir = toolDir();
    const output = await setUp(tool, dir);
    everyFileHas(tool, dir, tool.filler);
    assert.match(output, /https:\/\/vps\.example\.test\/dashboard\/api-manager.*--api-key/);
  });

  test(`${name}: an access token in --api-key is not written either`, async () => {
    saveContext({ apiKey: CONTEXT_KEY });
    const dir = toolDir();
    const output = await setUp(tool, dir, { apiKey: TOKEN });
    everyFileHas(tool, dir, CONTEXT_KEY);
    assert.match(output, /access token.*API key saved for https:\/\/vps\.example\.test/);
  });

  test(`${name}: running it again takes the old access token out and says which`, async () => {
    saveContext({ accessToken: TOKEN, apiKey: CONTEXT_KEY });
    const dir = toolDir();
    await setUp(tool, dir, { apiKey: "sk-to-replace" });
    for (const file of tool.files) {
      const text = fs.readFileSync(path.join(dir, file), "utf8");
      fs.writeFileSync(path.join(dir, file), text.replaceAll("sk-to-replace", OLD_TOKEN));
    }
    const output = await setUp(tool, dir);
    everyFileHas(tool, dir, CONTEXT_KEY);
    for (const file of tool.files) assert.ok(output.includes(path.join(dir, file)), output);
    assert.match(output, /can have a copy.*omniroute tokens revoke oma_live_zYx987(?!\w)/);
    assert.ok(!output.includes(OLD_TOKEN), "the whole token is not shown");
  });
}

test("says to connect again before revoking a token that the CLI uses", async () => {
  saveContext({ accessToken: TOKEN, apiKey: CONTEXT_KEY });
  const tool = TOOLS["setup-cline"];
  const dir = toolDir();
  fs.writeFileSync(path.join(dir, "secrets.json"), JSON.stringify({ openAiApiKey: TOKEN }));
  const output = await setUp(tool, dir);
  assert.match(
    output,
    /omniroute tokens revoke oma_live_AbC-1_(?!\w).*omniroute connect. again first/s
  );
  assert.ok(!output.includes(TOKEN), "the whole token is not shown");
});

test("a dry run changes nothing and does not say that it did", async () => {
  saveContext({ accessToken: TOKEN, apiKey: CONTEXT_KEY });
  const dir = toolDir();
  const file = path.join(dir, "secrets.json");
  fs.writeFileSync(file, JSON.stringify({ openAiApiKey: OLD_TOKEN }));
  const output = await setUp(TOOLS["setup-cline"], dir, { dryRun: true });
  assert.ok(fs.readFileSync(file, "utf8").includes(OLD_TOKEN));
  assert.doesNotMatch(output, /revoke/);
});

test("an API key that `connect --key` saved as the credential is still used", async () => {
  // An API key with the "manage" scope also signs in, and /v1 takes it.
  saveContext({ accessToken: "sk-with-manage-scope" });
  process.env.OMNIROUTE_API_KEY = VARIABLE;
  const dir = toolDir();
  const output = await setUp(TOOLS["setup-cline"], dir);
  everyFileHas(TOOLS["setup-cline"], dir, "sk-with-manage-scope");
  assert.doesNotMatch(output, /access token/);
});

test("an access token in OMNIROUTE_API_KEY is not written", async () => {
  saveContext({});
  process.env.OMNIROUTE_API_KEY = TOKEN;
  const dir = toolDir();
  await setUp(TOOLS["setup-cline"], dir);
  everyFileHas(TOOLS["setup-cline"], dir, "sk_omniroute");
});

test("with no access token around, nothing new is printed", async () => {
  saveContext({});
  const output = await setUp(TOOLS["setup-cline"], toolDir());
  assert.doesNotMatch(output, /access token|api-manager/);
});

test("setup-5dive: does not hand the access token to 5dive", async () => {
  saveContext({ accessToken: TOKEN, apiKey: CONTEXT_KEY });
  assert.equal(resolveFivediveTarget({}).apiKey, CONTEXT_KEY);
  saveContext({ accessToken: TOKEN });
  const { result, output } = await capture(() =>
    runSetup5diveCommand({ model: "glm/glm-5.2", yes: true, dryRun: true })
  );
  assert.equal(result, 2);
  assert.match(output, /vps\.example\.test\/dashboard\/api-manager/);
});
