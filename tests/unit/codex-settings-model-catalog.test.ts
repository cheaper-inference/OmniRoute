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
const BIN_DIR = path.join(TEST_ROOT, "bin");
const CODEX_DIR = path.join(TEST_HOME, ".codex");
const CONFIG_PATH = path.join(CODEX_DIR, "config.toml");
const CATALOG_PATH = path.join(CODEX_DIR, "omniroute-models.json");
const BUNDLED_PATH = path.join(TEST_ROOT, "bundled.json");
const SEEN_CODEX_HOME = path.join(TEST_ROOT, "seen-codex-home.txt");
const SEEN_DAEMON_RESTART = path.join(TEST_ROOT, "seen-daemon-restart.txt");
const windows = process.platform === "win32";
const FAKE_CODEX_OK = path.join(BIN_DIR, windows ? "codex-ok.cmd" : "codex-ok");
const FAKE_CODEX_BROKEN = path.join(BIN_DIR, windows ? "codex-broken.cmd" : "codex-broken");
const tomlPath = (file: string) => file.replaceAll("\\", "/");

const saved = {
  homedir: os.homedir,
  HOME: process.env.HOME,
  JWT_SECRET: process.env.JWT_SECRET,
  CLI_ALLOW_CONFIG_WRITES: process.env.CLI_ALLOW_CONFIG_WRITES,
  CLI_CODEX_BIN: process.env.CLI_CODEX_BIN,
};

os.homedir = () => TEST_HOME;
process.env.HOME = TEST_HOME;
process.env.CLI_ALLOW_CONFIG_WRITES = "true";

await fs.mkdir(BIN_DIR, { recursive: true });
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
await fs.writeFile(
  FAKE_CODEX_OK,
  windows
    ? `@echo off\r\nif "%1"=="--version" (echo codex-cli 0.160.0 & exit /b 0)\r\nif "%*"=="debug models --bundled" (\r\n  >"${SEEN_CODEX_HOME}" echo %CODEX_HOME%\r\n  type "${BUNDLED_PATH}"\r\n  exit /b 0\r\n)\r\nif "%*"=="app-server daemon version" (echo {"appServer":{"status":"running"}} & exit /b 0)\r\nif "%*"=="app-server daemon restart" (\r\n  >"${SEEN_DAEMON_RESTART}" echo %CODEX_HOME%\r\n  exit /b 0\r\n)\r\nexit /b 2\r\n`
    : `#!/bin/sh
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
await fs.writeFile(
  FAKE_CODEX_BROKEN,
  windows ? "@echo off\r\nexit /b 1\r\n" : "#!/bin/sh\nexit 1\n",
  { mode: 0o755 }
);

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

const post = async (body: Record<string, unknown>) =>
  route.POST(
    new Request("http://localhost/api/cli-tools/codex-settings", {
      method: "POST",
      headers: { cookie: await authCookie(), "Content-Type": "application/json" },
      body: JSON.stringify({
        baseUrl: "http://localhost:20128/v1",
        apiKey: "sk-test-only",
        model: "cx/gpt-5.5",
        ...body,
      }),
    })
  );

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
  return response.json();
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
  for (const key of ["HOME", "JWT_SECRET", "CLI_ALLOW_CONFIG_WRITES", "CLI_CODEX_BIN"] as const) {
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
  assert.equal(parse(config).model_catalog_json, tomlPath(CATALOG_PATH));
  assert.match(config, /^model = "cx\/gpt-5\.5"$/m);

  // The child ran against the same Codex home OmniRoute writes into
  assert.equal((await fs.readFile(SEEN_CODEX_HOME, "utf8")).trim(), CODEX_DIR);
  assert.equal((await status()).modelCatalogEnabled, true);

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
  assert.equal((await fs.readFile(SEEN_DAEMON_RESTART, "utf8")).trim(), CODEX_DIR);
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

test("POST with modelCatalog: false detaches the OmniRoute catalog and preserves other catalogs", async () => {
  await freshCodexDir();
  process.env.CLI_CODEX_BIN = FAKE_CODEX_OK;

  assert.equal((await post({ modelCatalog: true })).status, 200);
  const contents = await fs.readFile(CATALOG_PATH, "utf8");
  await fs.rm(SEEN_CODEX_HOME);
  const response = await post({ modelCatalog: false });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.catalogPath, undefined);
  assert.doesNotMatch(await fs.readFile(CONFIG_PATH, "utf8"), /model_catalog_json/);
  assert.equal(await fs.readFile(CATALOG_PATH, "utf8"), contents);
  assert.equal(await exists(SEEN_CODEX_HOME), false, "codex must not be spawned");
  assert.equal((await status()).modelCatalogEnabled, false);

  const custom = tomlPath(path.join(CODEX_DIR, "my-models.json"));
  await fs.writeFile(CONFIG_PATH, `model_catalog_json = "${custom}"\n`);
  assert.equal((await post({ modelCatalog: false })).status, 200);
  assert.equal(parse(await fs.readFile(CONFIG_PATH, "utf8")).model_catalog_json, custom);
});

test("the selected custom context has a catalog until the user returns to the model default", async () => {
  await freshCodexDir();
  process.env.CLI_CODEX_BIN = FAKE_CODEX_OK;

  assert.equal((await post({ modelCatalog: false, contextWindow: 950000 })).status, 200);
  assert.deepEqual(await selectedCatalogWindow(), [950000, 950000]);
  assert.equal((await status()).modelCatalogEnabled, true);

  assert.equal((await post({ modelCatalog: false, contextWindow: null })).status, 200);
  const doc = parse(await fs.readFile(CONFIG_PATH, "utf8"));
  assert.equal(doc.model_context_window, undefined);
  assert.equal(doc.model_catalog_json, undefined);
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
  const userCatalog = tomlPath(path.join(CODEX_DIR, "my-models.json"));
  await fs.writeFile(
    CONFIG_PATH,
    `model_catalog_json = "${userCatalog}"\nmodel = "cx/gpt-5.5"\nmodel_provider = "omniroute"\n`
  );
  assert.equal((await reset()).status, 200);
  assert.equal(parse(await fs.readFile(CONFIG_PATH, "utf8")).model_catalog_json, userCatalog);
});
