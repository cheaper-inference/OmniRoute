/**
 * Dashboard CLI-config writers must leave files that hold an API key readable
 * by the owner only (0600), whether the file is new or already existed with a
 * looser mode, and the backup directory must be created owner-only (0700).
 *
 * Runs against a throwaway HOME and DATA_DIR with a permissive umask, so a
 * writer that does not set a mode produces 0644 and fails here. POSIX only.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";
import Database from "better-sqlite3";

const posix = process.platform !== "win32";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-cli-file-modes-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
fs.mkdirSync(TEST_HOME, { recursive: true });

const previousUmask = process.umask(0o022);
const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  DATA_DIR: path.join(TEST_ROOT, "data"),
  API_KEY_SECRET: "cli-file-modes-api-secret",
  JWT_SECRET: "cli-file-modes-jwt-secret",
  CLI_ALLOW_CONFIG_WRITES: "true",
  OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE: "1",
  CLI_CONFIG_HOME: undefined,
  XDG_CONFIG_HOME: undefined,
  CODEX_HOME: undefined,
  PI_CODING_AGENT_DIR: undefined,
  HERMES_HOME: undefined,
  APPDATA: undefined,
  INITIAL_PASSWORD: undefined,
};
for (const [key, value] of Object.entries(ENV_OVERRIDES)) {
  savedEnv[key] = process.env[key];
  if (value === undefined) delete process.env[key];
  else process.env[key] = value;
}
os.homedir = () => TEST_HOME;

const core = await import("../../src/lib/db/core.ts");
const { getCliPrimaryConfigPath, getOpenCodeConfigPath } =
  await import("../../src/shared/services/cliRuntime.ts");
const { getPiModelsPath } = await import("../../src/shared/services/piConfig.ts");
const { createBackup, restoreBackup } = await import("../../src/shared/services/backupService.ts");

const route = {
  claude: await import("../../src/app/api/cli-tools/claude-settings/route.ts"),
  cline: await import("../../src/app/api/cli-tools/cline-settings/route.ts"),
  crush: await import("../../src/app/api/cli-tools/crush-settings/route.ts"),
  jcode: await import("../../src/app/api/cli-tools/jcode-settings/route.ts"),
  kilo: await import("../../src/app/api/cli-tools/kilo-settings/route.ts"),
  omp: await import("../../src/app/api/cli-tools/omp-settings/route.ts"),
  openclaw: await import("../../src/app/api/cli-tools/openclaw-settings/route.ts"),
  droid: await import("../../src/app/api/cli-tools/droid-settings/route.ts"),
  smelt: await import("../../src/app/api/cli-tools/smelt-settings/route.ts"),
  deepseekTui: await import("../../src/app/api/cli-tools/deepseek-tui-settings/route.ts"),
  forge: await import("../../src/app/api/cli-tools/forge-settings/route.ts"),
  codewhale: await import("../../src/app/api/cli-tools/codewhale-settings/route.ts"),
  letta: await import("../../src/app/api/cli-tools/letta-settings/route.ts"),
  codex: await import("../../src/app/api/cli-tools/codex-settings/route.ts"),
  codexProfiles: await import("../../src/app/api/cli-tools/codex-profiles/route.ts"),
  guide: await import("../../src/app/api/cli-tools/guide-settings/[toolId]/route.ts"),
  whycodes: await import("../../src/app/api/cli-tools/whycodes-settings/route.ts"),
  pi: await import("../../src/app/api/cli-tools/pi-settings/route.ts"),
};

test.after(() => {
  core.resetDbInstance();
  process.umask(previousUmask);
  os.homedir = originalHomedir;
  for (const [key, value] of Object.entries(savedEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.beforeEach(() => {
  fs.rmSync(TEST_HOME, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_HOME, { recursive: true });
});

const authCookie = async (): Promise<string> => {
  const token = await new SignJWT({ authenticated: true, sub: "cli-file-modes-test" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  return `auth_token=${token}`;
};

type Handler = (request: Request, ctx?: unknown) => Promise<Response>;

const send = async (
  handler: Handler,
  urlPath: string,
  method: string,
  body: Record<string, unknown>,
  ctx?: unknown
) =>
  handler(
    new Request(`http://localhost${urlPath}`, {
      method,
      headers: { cookie: await authCookie(), "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
    ctx
  );

const modeOf = (file: string) => fs.statSync(file).mode & 0o777;
const home = (...parts: string[]) => path.join(TEST_HOME, ...parts);
const KEY_BODY = { baseUrl: "http://localhost:20128", apiKey: "key-for-mode-test", model: "m-1" };
const cliPath = (toolId: string) => getCliPrimaryConfigPath(toolId) as string;

/** The agent.db the omp CLI owns; the omp route writes its credentials row there. */
function seedOmpDb() {
  fs.mkdirSync(home(".omp", "agent"), { recursive: true });
  const db = new Database(home(".omp", "agent", "agent.db"));
  db.exec(
    "CREATE TABLE IF NOT EXISTS auth_credentials (provider TEXT NOT NULL, credential_type TEXT NOT NULL, data TEXT, disabled_cause TEXT, identity_key TEXT, created_at INTEGER, updated_at INTEGER)"
  );
  db.close();
}

type WriterCase = {
  name: string;
  /** Files that must end owner-only after the call. */
  files: () => string[];
  /** Extra files that exist before the call in the "existing file" run only. */
  extraSeed?: () => string[];
  /** Content a pre-existing file needs so the writer accepts it. */
  seedContent?: Record<string, string>;
  prepare?: () => Promise<void> | void;
  run: () => Promise<Response>;
};

const guideCtx = (toolId: string) => ({ params: Promise.resolve({ toolId }) });
const guide = (toolId: string) =>
  send(
    route.guide.POST,
    `/api/cli-tools/guide-settings/${toolId}`,
    "POST",
    KEY_BODY,
    guideCtx(toolId)
  );
const settingsRoute = (handler: Handler, name: string, body: Record<string, unknown> = KEY_BODY) =>
  send(handler, `/api/cli-tools/${name}`, "POST", body);

const cases: WriterCase[] = [
  {
    name: "claude-settings",
    files: () => [cliPath("claude")],
    seedContent: { [cliPath("claude")]: "{}" },
    run: () =>
      settingsRoute(route.claude.POST, "claude-settings", {
        env: {
          ANTHROPIC_AUTH_TOKEN: "key-for-mode-test",
          ANTHROPIC_BASE_URL: "http://localhost:20128",
        },
      }),
  },
  {
    name: "cline-settings (secrets.json)",
    files: () => [home(".cline", "data", "secrets.json")],
    seedContent: { [home(".cline", "data", "secrets.json")]: "{}" },
    run: () => settingsRoute(route.cline.POST, "cline-settings"),
  },
  {
    name: "crush-settings",
    files: () => [cliPath("crush")],
    seedContent: { [cliPath("crush")]: "{}" },
    run: () => settingsRoute(route.crush.POST, "crush-settings"),
  },
  {
    name: "jcode-settings",
    files: () => [cliPath("jcode")],
    seedContent: { [cliPath("jcode")]: "" },
    run: () => settingsRoute(route.jcode.POST, "jcode-settings"),
  },
  {
    name: "kilo-settings (auth.json)",
    files: () => [home(".local", "share", "kilo", "auth.json")],
    seedContent: { [home(".local", "share", "kilo", "auth.json")]: "{}" },
    run: () => settingsRoute(route.kilo.POST, "kilo-settings"),
  },
  {
    name: "omp-settings (models.yml)",
    files: () => [home(".omp", "agent", "models.yml")],
    seedContent: { [home(".omp", "agent", "models.yml")]: "" },
    prepare: seedOmpDb,
    run: () =>
      settingsRoute(route.omp.POST, "omp-settings", {
        baseUrl: KEY_BODY.baseUrl,
        apiKey: KEY_BODY.apiKey,
      }),
  },
  {
    name: "openclaw-settings",
    files: () => [cliPath("openclaw")],
    seedContent: { [cliPath("openclaw")]: "{}" },
    run: () => settingsRoute(route.openclaw.POST, "openclaw-settings"),
  },
  {
    name: "droid-settings",
    files: () => [cliPath("droid")],
    seedContent: { [cliPath("droid")]: "{}" },
    run: () => settingsRoute(route.droid.POST, "droid-settings"),
  },
  {
    name: "smelt-settings",
    files: () => [cliPath("smelt")],
    seedContent: { [cliPath("smelt")]: "{}" },
    run: () => settingsRoute(route.smelt.POST, "smelt-settings"),
  },
  {
    name: "deepseek-tui-settings",
    files: () => [cliPath("deepseek-tui")],
    run: () => settingsRoute(route.deepseekTui.POST, "deepseek-tui-settings"),
  },
  {
    name: "forge-settings",
    files: () => [cliPath("forge")],
    run: () => settingsRoute(route.forge.POST, "forge-settings"),
  },
  {
    name: "codewhale-settings (primary and legacy copy)",
    files: () => [cliPath("codewhale")],
    extraSeed: () => [home(".deepseek", "config.toml")],
    run: () => settingsRoute(route.codewhale.POST, "codewhale-settings"),
  },
  {
    name: "letta-settings (auth.json and the provider backup)",
    files: () => [home(".letta", "lc-local-backend", "providers", "auth.json")],
    extraSeed: () => [
      home(".letta", "lc-local-backend", "providers", "auth.json.omniroute-backup"),
    ],
    seedContent: {
      [home(".letta", "lc-local-backend", "providers", "auth.json")]: JSON.stringify({
        version: 1,
        providers: { lmstudio: { base_url: "http://127.0.0.1:1234/v1" } },
      }),
    },
    run: () =>
      settingsRoute(route.letta.POST, "letta-settings", {
        baseUrl: KEY_BODY.baseUrl,
        apiKey: KEY_BODY.apiKey,
        overwrite: true,
      }),
  },
  {
    name: "codex-settings (config.toml and auth.json)",
    files: () => [home(".codex", "config.toml"), home(".codex", "auth.json")],
    seedContent: { [home(".codex", "config.toml")]: "", [home(".codex", "auth.json")]: "{}" },
    run: () => settingsRoute(route.codex.POST, "codex-settings"),
  },
  {
    name: "guide-settings continue",
    files: () => [home(".continue", "config.json")],
    seedContent: { [home(".continue", "config.json")]: "{}" },
    run: () => guide("continue"),
  },
  {
    name: "guide-settings opencode",
    files: () => [getOpenCodeConfigPath()],
    seedContent: { [getOpenCodeConfigPath()]: "{}" },
    run: () => guide("opencode"),
  },
  {
    name: "guide-settings hermes",
    files: () => [cliPath("hermes")],
    seedContent: { [cliPath("hermes")]: "" },
    run: () => guide("hermes"),
  },
  {
    name: "whycodes-settings",
    files: () => [cliPath("whycodes")],
    run: () => settingsRoute(route.whycodes.POST, "whycodes-settings"),
  },
  {
    name: "pi-settings",
    files: () => [getPiModelsPath()],
    seedContent: { [getPiModelsPath()]: JSON.stringify({ providers: {} }) },
    run: () => settingsRoute(route.pi.POST, "pi-settings"),
  },
];

for (const c of cases) {
  test(`${c.name}: a new file is written owner-only`, { skip: !posix }, async () => {
    await c.prepare?.();
    const res = await c.run();
    assert.equal(res.status, 200, `status ${res.status}: ${await res.clone().text()}`);
    for (const file of c.files()) {
      assert.ok(fs.existsSync(file), `${file} was not written`);
      assert.equal(modeOf(file).toString(8), "600", `mode of ${path.relative(TEST_HOME, file)}`);
    }
  });

  test(`${c.name}: an existing 0644 file ends owner-only`, { skip: !posix }, async () => {
    await c.prepare?.();
    for (const file of [...c.files(), ...(c.extraSeed?.() ?? [])]) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, c.seedContent?.[file] ?? "");
      fs.chmodSync(file, 0o644);
    }
    const res = await c.run();
    assert.equal(res.status, 200, `status ${res.status}: ${await res.clone().text()}`);
    for (const file of [...c.files(), ...(c.extraSeed?.() ?? [])]) {
      assert.equal(modeOf(file).toString(8), "600", `mode of ${path.relative(TEST_HOME, file)}`);
    }
  });
}

test(
  "codex-profiles activate: config.toml and auth.json end owner-only",
  { skip: !posix },
  async () => {
    const codexDir = home(".codex");
    const files = [path.join(codexDir, "config.toml"), path.join(codexDir, "auth.json")];
    fs.mkdirSync(codexDir, { recursive: true });
    fs.writeFileSync(files[0], 'model = "gpt-test"\n');
    fs.writeFileSync(files[1], JSON.stringify({ OPENAI_API_KEY: "key-for-mode-test" }));

    const saved = await send(route.codexProfiles.POST, "/api/cli-tools/codex-profiles", "POST", {
      name: "mode-test",
    });
    assert.equal(saved.status, 200, await saved.clone().text());

    for (const file of files) fs.chmodSync(file, 0o644);
    const activated = await send(route.codexProfiles.PUT, "/api/cli-tools/codex-profiles", "PUT", {
      profileId: "mode-test",
    });
    assert.equal(activated.status, 200, await activated.clone().text());
    for (const file of files) assert.equal(modeOf(file).toString(8), "600", path.basename(file));

    // The saved profile holds a copy of auth.json: it and its directory are owner-only too.
    const profilesDir = path.join(ENV_OVERRIDES.DATA_DIR as string, "codex-profiles");
    assert.equal(modeOf(profilesDir).toString(8), "700", "profiles directory");
    assert.equal(
      modeOf(path.join(profilesDir, "mode-test.json")).toString(8),
      "600",
      "profile file"
    );
  }
);

test("backup directory is created owner-only", { skip: !posix }, async () => {
  const source = home(".claude", "settings.json");
  fs.mkdirSync(path.dirname(source), { recursive: true });
  fs.writeFileSync(source, "{}");
  const backupPath = await createBackup("claude", source);
  assert.ok(backupPath, "a backup file is created");
  const toolDir = path.dirname(backupPath as string);
  assert.equal(modeOf(toolDir).toString(8), "700", "per-tool backup directory");
  assert.equal(modeOf(path.dirname(toolDir)).toString(8), "700", "backups root directory");
});

test(
  "a backup directory that already exists with a looser mode is tightened to owner-only",
  { skip: !posix },
  async () => {
    const backupsRoot = path.join(ENV_OVERRIDES.DATA_DIR as string, "backups");
    const toolDir = path.join(backupsRoot, "claude");
    fs.rmSync(backupsRoot, { recursive: true, force: true });
    fs.mkdirSync(toolDir, { recursive: true });
    fs.chmodSync(backupsRoot, 0o755);
    fs.chmodSync(toolDir, 0o755);

    const source = home(".claude", "settings.json");
    fs.mkdirSync(path.dirname(source), { recursive: true });
    fs.writeFileSync(source, "{}");
    assert.ok(await createBackup("claude", source), "a backup file is created");

    assert.equal(modeOf(toolDir).toString(8), "700", "existing per-tool backup directory");
    assert.equal(modeOf(backupsRoot).toString(8), "700", "existing backups root directory");
  }
);

test(
  "restoring a backup taken before the mode change leaves the live config owner-only",
  { skip: !posix },
  async () => {
    const source = home(".claude", "settings.json");
    fs.mkdirSync(path.dirname(source), { recursive: true });
    fs.writeFileSync(source, '{"saved":true}');
    const backupPath = (await createBackup("claude", source, {
      at: new Date("2026-01-01T00:00:00.000Z"),
    })) as string;
    // A backup written by an older version: the copy kept the 0644 source mode.
    fs.chmodSync(backupPath, 0o644);

    fs.writeFileSync(source, '{"saved":false}');
    fs.chmodSync(source, 0o644);

    const restored = await restoreBackup("claude", path.basename(backupPath));
    assert.equal(restored.restored, true);
    assert.equal(fs.readFileSync(source, "utf-8"), '{"saved":true}');
    assert.equal(modeOf(source).toString(8), "600", "restored live config");
  }
);
