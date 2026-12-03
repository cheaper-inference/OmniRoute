import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";
import { parse } from "smol-toml";

// Hermetic: a temp HOME for the route AND for the spawned fake `codex`, which is a shell
// script selected through CLI_CODEX_BIN. The real ~/.codex is never read or written.
const TEST_ROOT = path.join(os.tmpdir(), `omniroute-codex-catalog-${process.pid}-${Date.now()}`);
const TEST_HOME = path.join(TEST_ROOT, "home");
const DATA_DIR = path.join(TEST_ROOT, "data");
const BIN_DIR = path.join(TEST_ROOT, "bin");
const CODEX_DIR = path.join(TEST_HOME, ".codex");
const CONFIG_PATH = path.join(CODEX_DIR, "config.toml");
const AUTH_PATH = path.join(CODEX_DIR, "auth.json");
const CATALOG_PATH = path.join(CODEX_DIR, "omniroute-models.json");
const BUNDLED_PATH = path.join(TEST_ROOT, "bundled.json");
const SEEN_CODEX_HOME = path.join(TEST_ROOT, "seen-codex-home.txt");
const SEEN_DAEMON_RESTART = path.join(TEST_ROOT, "seen-daemon-restart.txt");
const commandExtension = process.platform === "win32" ? ".cmd" : "";
const FAKE_CODEX_OK = path.join(BIN_DIR, "codex-ok" + commandExtension);
const FAKE_CODEX_BROKEN = path.join(BIN_DIR, "codex-broken" + commandExtension);
const tomlPath = (file: string) => file.replaceAll("\\", "/");

const saved = {
  homedir: os.homedir,
  HOME: process.env.HOME,
  CODEX_HOME: process.env.CODEX_HOME,
  DATA_DIR: process.env.DATA_DIR,
  JWT_SECRET: process.env.JWT_SECRET,
  CLI_ALLOW_CONFIG_WRITES: process.env.CLI_ALLOW_CONFIG_WRITES,
  CLI_CODEX_BIN: process.env.CLI_CODEX_BIN,
};

os.homedir = () => TEST_HOME;
process.env.HOME = TEST_HOME;
process.env.CODEX_HOME = CODEX_DIR;
process.env.DATA_DIR = DATA_DIR;
process.env.CLI_ALLOW_CONFIG_WRITES = "true";

await fs.mkdir(BIN_DIR, { recursive: true });
await fs.mkdir(DATA_DIR, { recursive: true });
await fs.writeFile(
  BUNDLED_PATH,
  JSON.stringify({
    models: [
      {
        slug: "gpt-5.5",
        display_name: "GPT-5.5",
        context_window: 272000,
        max_context_window: 400000,
        supported_reasoning_levels: [],
        support_verbosity: true,
        shell_type: "unified_exec",
        truncation_policy: { mode: "tokens", limit: 10000 },
        priority: 3,
        visibility: "list",
        supported_in_api: true,
        experimental_supported_tools: [],
        base_instructions: "bundled prompt",
        upgrade: null,
      },
    ],
  })
);
if (process.platform === "win32") {
  await fs.writeFile(
    path.join(BIN_DIR, "codex-fixture.cjs"),
    `
const fs = require("node:fs");
const action = process.argv.slice(2).join(" ");
switch (action) {
  case "debug models --bundled":
    fs.writeFileSync(${JSON.stringify(SEEN_CODEX_HOME)}, process.env.CODEX_HOME);
    process.stdout.write(fs.readFileSync(${JSON.stringify(BUNDLED_PATH)}, "utf8"));
    break;
  case "app-server daemon version":
    console.log(JSON.stringify({ appServer: { status: "running" } }));
    break;
  case "app-server daemon restart":
    fs.writeFileSync(${JSON.stringify(SEEN_DAEMON_RESTART)}, process.env.CODEX_HOME);
    break;
  default:
    process.exitCode = 2;
}
`
  );
  await fs.writeFile(
    FAKE_CODEX_OK,
    '@if "%1"=="--version" (echo codex-cli 0.160.0 & exit /b 0)\r\n@node "%~dp0codex-fixture.cjs" %*\r\n'
  );
  await fs.writeFile(FAKE_CODEX_BROKEN, "@exit /b 1\r\n");
} else {
  await fs.writeFile(
    FAKE_CODEX_OK,
    `#!/bin/sh
if [ "$1" = "--version" ]; then echo 'codex-cli 0.160.0'; exit 0; fi
case "$1 $2 $3" in
  "debug models --bundled")
    printf '%s' "$CODEX_HOME" > '${SEEN_CODEX_HOME}'
    cat '${BUNDLED_PATH}'
    ;;
  "app-server daemon version") printf '%s\n' '{"appServer":{"status":"running"}}' ;;
  "app-server daemon restart") printf '%s' "$CODEX_HOME" > '${SEEN_DAEMON_RESTART}' ;;
  *) exit 2 ;;
esac
`,
    { mode: 0o755 }
  );
  await fs.writeFile(FAKE_CODEX_BROKEN, "#!/bin/sh\necho 'unknown subcommand' >&2\nexit 1\n", {
    mode: 0o755,
  });
}

const route = await import("../../src/app/api/cli-tools/codex-settings/route.ts");
const profiles = await import("../../src/app/api/cli-tools/codex-profiles/route.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

const authCookie = async (): Promise<string> => {
  process.env.JWT_SECRET = "codex-model-catalog-test-secret";
  const token = await new SignJWT({ authenticated: true, sub: "codex-model-catalog-test" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  return `auth_token=${token}`;
};

const postBody = async (body: Record<string, unknown>) =>
  route.POST(
    new Request("http://localhost/api/cli-tools/codex-settings", {
      method: "POST",
      headers: { cookie: await authCookie(), "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );

const post = (body: Record<string, unknown>) =>
  postBody({
    baseUrl: "http://localhost:20128/v1",
    apiKey: "sk-test-only",
    model: "cx/gpt-5.5",
    ...body,
  });

const reset = async () =>
  route.DELETE(
    new Request("http://localhost/api/cli-tools/codex-settings", {
      method: "DELETE",
      headers: { cookie: await authCookie() },
    })
  );

const status = async () => {
  const response = await route.GET(
    new Request("http://localhost/api/cli-tools/codex-settings", {
      headers: { cookie: await authCookie() },
    })
  );
  assert.equal(response.status, 200);
  const result = await response.json();
  assert.equal(result.runnable, true, result.reason);
  return result;
};

const exists = async (filePath: string) =>
  fs.access(filePath).then(
    () => true,
    () => false
  );

const freshCodexDir = async () => {
  await fs.rm(CODEX_DIR, { recursive: true, force: true });
  await fs.rm(SEEN_CODEX_HOME, { force: true });
  await fs.rm(SEEN_DAEMON_RESTART, { force: true });
};

const profileRequest = async (method: "GET" | "POST" | "PUT" | "PATCH", body?: object) =>
  profiles[method](
    new Request("http://localhost/api/cli-tools/codex-profiles", {
      method,
      headers: { cookie: await authCookie(), "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    })
  );

const selectedCatalogWindow = async () => {
  const { models } = JSON.parse(await fs.readFile(CATALOG_PATH, "utf8"));
  const entry = models.find((model: { slug: string }) => model.slug === "cx/gpt-5.5");
  return [entry.context_window, entry.max_context_window];
};

test.after(async () => {
  resetDbInstance();
  os.homedir = saved.homedir;
  for (const key of [
    "HOME",
    "CODEX_HOME",
    "DATA_DIR",
    "JWT_SECRET",
    "CLI_ALLOW_CONFIG_WRITES",
    "CLI_CODEX_BIN",
  ] as const) {
    if (saved[key] === undefined) delete process.env[key];
    else process.env[key] = saved[key];
  }
  await fs.rm(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("POST with modelCatalog writes an OmniRoute catalog and points Codex at it", async () => {
  await freshCodexDir();
  process.env.CLI_CODEX_BIN = FAKE_CODEX_OK;

  const response = await post({
    modelCatalog: true,
    modelMappings: { "gpt-5.6-sol": "kr/claude-sonnet" },
  });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.success, true);
  assert.equal(body.catalogPath, CATALOG_PATH);
  assert.equal(body.catalogWarning, undefined);
  assert.ok(body.catalogModelCount >= 2);

  const config = await fs.readFile(CONFIG_PATH, "utf8");
  assert.equal(parse(config).model_catalog_json, CATALOG_PATH.replace(/\\/g, "/"));
  assert.match(config, /^model = "cx\/gpt-5\.5"$/m);

  // The child ran against the same Codex home OmniRoute writes into
  assert.equal(await fs.readFile(SEEN_CODEX_HOME, "utf8"), CODEX_DIR);

  const catalog = JSON.parse(await fs.readFile(CATALOG_PATH, "utf8"));
  const listedSlugs = catalog.models
    .filter((m: { visibility: string }) => m.visibility === "list")
    .map((m: { slug: string }) => m.slug);
  // The models picked in this Apply lead the picker
  assert.deepEqual(listedSlugs.slice(0, 2), ["cx/gpt-5.5", "kr/claude-sonnet"]);
  const bundledCopy = catalog.models.find((m: { slug: string }) => m.slug === "gpt-5.5");
  assert.equal(bundledCopy.visibility, "hide");
  // The API key never lands in the catalog
  assert.ok(!JSON.stringify(catalog).includes("sk-test-only"));
});

test("Codex profiles restore their selected model's context window and can return to the default", async () => {
  await freshCodexDir();
  process.env.CLI_CODEX_BIN = FAKE_CODEX_OK;

  assert.equal((await post({ modelCatalog: true, contextWindow: 950000 })).status, 200);
  assert.deepEqual(await selectedCatalogWindow(), [950000, 950000]);
  assert.match(await fs.readFile(CONFIG_PATH, "utf8"), /^model_context_window = 950000$/m);
  assert.equal((await profileRequest("POST", { name: "Long context" })).status, 200);

  assert.equal((await post({ contextWindow: null })).status, 200);
  assert.deepEqual(await selectedCatalogWindow(), [272000, 400000]);
  assert.doesNotMatch(await fs.readFile(CONFIG_PATH, "utf8"), /^model_context_window\s*=/m);
  assert.equal((await profileRequest("POST", { name: "Model default" })).status, 200);

  const saved = await (await profileRequest("GET")).json();
  assert.deepEqual(
    saved.profiles.map(({ id, contextWindow }: { id: string; contextWindow: number | null }) => [
      id,
      contextWindow,
    ]),
    [
      ["long-context", 950000],
      ["model-default", null],
    ]
  );

  assert.equal((await profileRequest("PUT", { profileId: "long-context" })).status, 200);
  assert.deepEqual(await selectedCatalogWindow(), [950000, 950000]);
  assert.equal((await profileRequest("PUT", { profileId: "model-default" })).status, 200);
  assert.deepEqual(await selectedCatalogWindow(), [272000, 400000]);
});

test("editing a saved profile applies its window only on activation", async () => {
  await freshCodexDir();
  process.env.CLI_CODEX_BIN = FAKE_CODEX_OK;

  assert.equal((await post({})).status, 200);
  assert.equal((await profileRequest("POST", { name: "Editable" })).status, 200);
  const edit = (contextWindow: unknown) =>
    profileRequest("PATCH", { profileId: "editable", contextWindow });
  const activate = () => profileRequest("PUT", { profileId: "editable" });

  assert.equal((await edit(256000)).status, 200);
  assert.equal((await edit(256000.5)).status, 400);
  assert.equal(await exists(CATALOG_PATH), false);
  const applied = await activate();
  assert.equal(applied.status, 200);
  assert.equal((await applied.json()).daemonRestarted, true);
  assert.equal(await fs.readFile(SEEN_DAEMON_RESTART, "utf8"), CODEX_DIR);
  assert.deepEqual(await selectedCatalogWindow(), [256000, 256000]);

  assert.equal((await edit(null)).status, 200);
  assert.deepEqual(await selectedCatalogWindow(), [256000, 256000]);
  assert.equal((await activate()).status, 200);
  assert.doesNotMatch(
    await fs.readFile(CONFIG_PATH, "utf8"),
    /^model_(context_window|catalog_json)\s*=/m
  );
});

test("POST without modelCatalog leaves Codex's catalog untouched", async () => {
  await freshCodexDir();
  process.env.CLI_CODEX_BIN = FAKE_CODEX_OK;

  const response = await post({});
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.catalogPath, undefined);
  assert.equal(body.catalogWarning, undefined);
  assert.doesNotMatch(await fs.readFile(CONFIG_PATH, "utf8"), /model_catalog_json/);
  assert.equal(await exists(CATALOG_PATH), false);
  assert.equal(await exists(SEEN_CODEX_HOME), false, "codex must not be spawned");
});

test("POST with modelCatalog: false leaves Codex's catalog untouched", async () => {
  await freshCodexDir();
  process.env.CLI_CODEX_BIN = FAKE_CODEX_OK;

  const response = await post({ modelCatalog: false });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.catalogPath, undefined);
  assert.doesNotMatch(await fs.readFile(CONFIG_PATH, "utf8"), /model_catalog_json/);
  assert.equal(await exists(CATALOG_PATH), false);
  assert.equal(await exists(SEEN_CODEX_HOME), false, "codex must not be spawned");
});

test("POST fails open with catalogWarning when Codex cannot dump its catalog", async () => {
  await freshCodexDir();
  process.env.CLI_CODEX_BIN = FAKE_CODEX_BROKEN;

  const response = await post({ modelCatalog: true });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.success, true);
  assert.equal(typeof body.catalogWarning, "string");
  assert.equal(body.catalogPath, undefined);

  const config = await fs.readFile(CONFIG_PATH, "utf8");
  assert.doesNotMatch(config, /model_catalog_json/);
  assert.match(config, /^model_provider = "omniroute"$/m);
  assert.equal(await exists(CATALOG_PATH), false);
});

test("DELETE removes the catalog key and file only when the key points to OmniRoute's file", async () => {
  await freshCodexDir();
  process.env.CLI_CODEX_BIN = FAKE_CODEX_OK;
  assert.equal((await post({ modelCatalog: true })).status, 200);
  assert.equal(await exists(CATALOG_PATH), true);

  assert.equal((await reset()).status, 200);
  assert.doesNotMatch(await fs.readFile(CONFIG_PATH, "utf8"), /model_catalog_json/);
  assert.equal(await exists(CATALOG_PATH), false);

  // A user-owned catalog is left alone
  const userCatalog = path.join(CODEX_DIR, "my-models.json").replace(/\\/g, "/");
  await fs.writeFile(
    CONFIG_PATH,
    `model_catalog_json = "${userCatalog}"\nmodel = "cx/gpt-5.5"\nmodel_provider = "omniroute"\n`
  );
  assert.equal((await reset()).status, 200);
  assert.equal(parse(await fs.readFile(CONFIG_PATH, "utf8")).model_catalog_json, userCatalog);
});

const nativeCatalog = path.join(TEST_ROOT, "native-catalog.json");
const nativeAuth = '{\r\n  "auth_mode": "chatgpt", "tokens": {}\r\n}\r\n';
const seedNativeRouting = async () => {
  await freshCodexDir();
  process.env.CLI_CODEX_BIN = FAKE_CODEX_OK;
  await fs.mkdir(CODEX_DIR, { recursive: true });
  await fs.writeFile(nativeCatalog, '{"models":[]}');
  const config = [
    'model_provider = "openai"',
    'openai_base_url = "http://[::1]:30128/custom/v1"',
    'model = "native/default"',
    "model_reasoning_effort = 'medium'",
    `model_catalog_json = "${tomlPath(nativeCatalog)}"`,
    "",
    "[notice.model_migrations]",
    '"native/old" = "native/default"',
    "",
    "[profiles.alternate]",
    'model_reasoning_effort = "low"',
    "",
  ].join("\n");
  await fs.writeFile(CONFIG_PATH, config);
  await fs.writeFile(AUTH_PATH, nativeAuth);
  return config;
};

test("GET reports an external native route and effective official login", async () => {
  await seedNativeRouting();
  const result = await status();
  assert.equal(result.externalRoutingProtected, true);
  assert.equal(result.keepOfficialLogin, true);
  assert.equal(result.reasoningEffort, "medium");
});

test("POST saves protected reasoning without the dashboard route fields", async () => {
  const before = parse(await seedNativeRouting());
  const response = await postBody({ externalRoutingProtected: true, reasoningEffort: "high" });
  assert.equal(response.status, 200);
  before.model_reasoning_effort = "high";
  assert.deepEqual(parse(await fs.readFile(CONFIG_PATH, "utf8")), before);
  assert.deepEqual(await fs.readFile(AUTH_PATH), Buffer.from(nativeAuth));
  assert.equal((await status()).reasoningEffort, "high");
  const omitted = await postBody({ externalRoutingProtected: true });
  assert.equal(omitted.status, 400);
  assert.equal((await status()).reasoningEffort, "high");
});

test("POST refuses a stale protection flag after the active profile changes", async () => {
  const config = await seedNativeRouting();
  assert.equal((await status()).externalRoutingProtected, true);
  const changed = config.replace("http://[::1]:30128", "https://example.test");
  await fs.writeFile(CONFIG_PATH, changed);
  const response = await postBody({ externalRoutingProtected: true, reasoningEffort: "high" });
  assert.equal(response.status, 409);
  assert.equal(await fs.readFile(CONFIG_PATH, "utf8"), changed);
  assert.deepEqual(await fs.readFile(AUTH_PATH), Buffer.from(nativeAuth));
});

test("POST and DELETE refuse a config that becomes protected during backup", async (t) => {
  const config = await seedNativeRouting();
  const unprotected = config.replace("http://[::1]:30128", "https://example.test");
  const copyFile = fs.copyFile;
  t.mock.method(fs, "copyFile", async (...args: Parameters<typeof copyFile>) => {
    await copyFile(...args);
    if (args[0] === CONFIG_PATH) await fs.writeFile(CONFIG_PATH, config);
  });
  for (const change of [() => post({ keepOfficialLogin: false }), reset]) {
    await fs.writeFile(CONFIG_PATH, unprotected);
    assert.equal((await change()).status, 409);
    assert.equal(await fs.readFile(CONFIG_PATH, "utf8"), config);
    assert.deepEqual(await fs.readFile(AUTH_PATH), Buffer.from(nativeAuth));
  }
});

test("POST changes only reasoning effort on a native route with an external catalog", async () => {
  const before = parse(await seedNativeRouting());
  for (const keepOfficialLogin of [false, true]) {
    const reasoningEffort = keepOfficialLogin ? "low" : "high";
    const response = await post({
      baseUrl: "https://example.test/v1",
      keepOfficialLogin,
      reasoningEffort,
      modelCatalog: true,
      modelMappings: { "native/old": "another/model" },
    });
    assert.equal(response.status, 200);
    assert.equal((await response.json()).externalRoutingProtected, true);
    before.model_reasoning_effort = reasoningEffort;
    assert.deepEqual(parse(await fs.readFile(CONFIG_PATH, "utf8")), before);
    assert.deepEqual(await fs.readFile(AUTH_PATH), Buffer.from(nativeAuth));
    assert.equal(await fs.readFile(nativeCatalog, "utf8"), '{"models":[]}');
    assert.equal(await exists(CATALOG_PATH), false);
    assert.equal(await exists(SEEN_CODEX_HOME), false);
  }
  assert.equal((await post({ keepOfficialLogin: false })).status, 200);
  assert.equal(parse(await fs.readFile(CONFIG_PATH, "utf8")).model_reasoning_effort, "low");
  assert.equal((await post({ reasoningEffort: "none" })).status, 200);
  assert.equal(parse(await fs.readFile(CONFIG_PATH, "utf8")).model_reasoning_effort, undefined);
  const savedConfig = await fs.readFile(CONFIG_PATH, "utf8");
  assert.equal((await post({ reasoningEffort: "unsupported" })).status, 400);
  assert.equal(await fs.readFile(CONFIG_PATH, "utf8"), savedConfig);
});

test("DELETE refuses to reset a native route with an external catalog", async () => {
  const config = await seedNativeRouting();
  assert.equal((await reset()).status, 409);
  assert.equal(await fs.readFile(CONFIG_PATH, "utf8"), config);
  assert.deepEqual(await fs.readFile(AUTH_PATH), Buffer.from(nativeAuth));
  assert.equal(await fs.readFile(nativeCatalog, "utf8"), '{"models":[]}');
});

test("GET leaves native remote routing and the dashboard catalog unprotected", async () => {
  const config = await seedNativeRouting();
  await fs.writeFile(CONFIG_PATH, config.replace("http://[::1]:30128", "https://example.test"));
  assert.equal((await status()).externalRoutingProtected, false);
  await fs.writeFile(CONFIG_PATH, config.replace(tomlPath(nativeCatalog), tomlPath(CATALOG_PATH)));
  assert.equal((await status()).externalRoutingProtected, false);
});
