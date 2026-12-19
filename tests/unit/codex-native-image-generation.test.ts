/**
 * Codex Desktop's imagegen skill calls `/v1/images/generations` with the bare
 * id `gpt-image-2`. That id is also an OpenAI API model, so the default scan
 * must keep billing those clients on OpenAI. Opting in (codex-settings
 * `nativeImages`, or OMNIROUTE_CODEX_NATIVE_IMAGES for `omniroute launch`)
 * sends the bare id through Codex OAuth and points the image subprocess at
 * this gateway. Qualified ids keep their prefix.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-codex-native-images-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
fs.mkdirSync(TEST_HOME, { recursive: true });

const originalHome = os.homedir;
const originalDataDir = process.env.DATA_DIR;
const originalJwtSecret = process.env.JWT_SECRET;
const originalWriteFlag = process.env.CLI_ALLOW_CONFIG_WRITES;

os.homedir = () => TEST_HOME;
process.env.DATA_DIR = path.join(TEST_ROOT, "data");
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "codex-native-images-api-secret";
process.env.CLI_ALLOW_CONFIG_WRITES = "true";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const imageRoute = await import("../../src/app/api/v1/images/generations/route.ts");
const settingsRoute = await import("../../src/app/api/cli-tools/codex-settings/route.ts");
const { parseImageModel } = await import("../../open-sse/config/imageRegistry.ts");
const { buildSafeCliLaunchEnv } = await import("../../bin/cli/launch-env.mjs");
const adapter = (await import("../../bin/cli/launch/adapters/codex.mjs")).default;
const { fixtureCtx } = await import("./cli/launch/_helpers/fixtureCtx.mjs");

const OPENAI_KEY = "sk-openai-live";
const CODEX_KEY = "codex-oauth-token";
const IMAGES_BASE = "https://chatgpt.com/backend-api/codex/images/generations";
const OPENAI_IMAGES = "https://api.openai.com/v1/images/generations";

type Captured = { url: string; authorization: string | null };

const originalFetch = globalThis.fetch;

function captureFetch(calls: Captured[]) {
  globalThis.fetch = async (url, options: RequestInit = {}) => {
    const headers = new Headers(options.headers);
    calls.push({ url: String(url), authorization: headers.get("authorization") });
    return new Response(JSON.stringify({ created: 1790000000, data: [{ b64_json: "aGVsbG8=" }] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };
}

async function authCookie(): Promise<string> {
  process.env.JWT_SECRET = "codex-native-images-jwt";
  const token = await new SignJWT({ authenticated: true, sub: "codex-native-images" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  return `auth_token=${token}`;
}

async function postSettings(body: Record<string, unknown>) {
  return settingsRoute.POST(
    new Request("http://localhost/api/cli-tools/codex-settings", {
      method: "POST",
      headers: {
        cookie: await authCookie(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        baseUrl: "http://localhost:20128/v1",
        apiKey: CODEX_KEY,
        model: "gpt-5.6-sol",
        ...body,
      }),
    })
  );
}

async function postImage(model: string) {
  const calls: Captured[] = [];
  captureFetch(calls);
  const response = await imageRoute.POST(
    new Request("http://localhost/api/v1/images/generations", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model, prompt: "a ceramic teacup" }),
    })
  );
  return { response, calls };
}

function imageCall(calls: Captured[]) {
  return calls.find((call) => call.url.includes("/images"));
}

test.before(async () => {
  await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "openai-image",
    apiKey: OPENAI_KEY,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  await providersDb.createProviderConnection({
    provider: "codex",
    authType: "apikey",
    name: "codex-chatgpt",
    apiKey: CODEX_KEY,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
});

test.after(() => {
  globalThis.fetch = originalFetch;
  os.homedir = originalHome;
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  if (originalJwtSecret === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = originalJwtSecret;
  if (originalWriteFlag === undefined) delete process.env.CLI_ALLOW_CONFIG_WRITES;
  else process.env.CLI_ALLOW_CONFIG_WRITES = originalWriteFlag;
  core.resetDbInstance();
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("bare gpt-image-2 stays on OpenAI until native images are enabled", () => {
  assert.deepEqual(parseImageModel("gpt-image-2"), { provider: "openai", model: "gpt-image-2" });
  assert.deepEqual(parseImageModel("gpt-image-2", { preferProvider: "codex" }), {
    provider: "codex",
    model: "gpt-image-2",
  });
  assert.deepEqual(parseImageModel("openai/gpt-image-2", { preferProvider: "codex" }), {
    provider: "openai",
    model: "gpt-image-2",
  });
  assert.deepEqual(parseImageModel("cx/gpt-image-2", { preferProvider: "codex" }), {
    provider: "codex",
    model: "gpt-image-2",
  });
  assert.deepEqual(parseImageModel("codex/gpt-image-2", { preferProvider: "codex" }), {
    provider: "codex",
    model: "gpt-image-2",
  });
});

test("enabling native images dispatches the bare id to Codex and keeps qualified ids", async () => {
  const before = await postImage("gpt-image-2");
  assert.equal(before.response.status, 200);
  assert.equal(imageCall(before.calls)?.url, OPENAI_IMAGES);
  assert.equal(imageCall(before.calls)?.authorization, `Bearer ${OPENAI_KEY}`);

  const enabled = await postSettings({ nativeImages: true });
  assert.equal(enabled.status, 200);

  const bare = await postImage("gpt-image-2");
  assert.equal(bare.response.status, 200, JSON.stringify(await bare.response.clone().json()));
  assert.equal(imageCall(bare.calls)?.url, IMAGES_BASE);
  assert.equal(imageCall(bare.calls)?.authorization, `Bearer ${CODEX_KEY}`);

  const qualifiedOpenAI = await postImage("openai/gpt-image-2");
  assert.equal(qualifiedOpenAI.response.status, 200);
  assert.equal(imageCall(qualifiedOpenAI.calls)?.url, OPENAI_IMAGES);
  assert.equal(imageCall(qualifiedOpenAI.calls)?.authorization, `Bearer ${OPENAI_KEY}`);

  const qualifiedCodex = await postImage("cx/gpt-image-2");
  assert.equal(qualifiedCodex.response.status, 200);
  assert.equal(imageCall(qualifiedCodex.calls)?.url, IMAGES_BASE);
  assert.equal(imageCall(qualifiedCodex.calls)?.authorization, `Bearer ${CODEX_KEY}`);

  const configPath = path.join(TEST_HOME, ".codex", "config.toml");
  const agentsPath = path.join(TEST_HOME, ".codex", "AGENTS.md");
  const config = fs.readFileSync(configPath, "utf8");
  const agents = fs.readFileSync(agentsPath, "utf8");
  assert.match(config, /OPENAI_BASE_URL\s*=\s*"http:\/\/localhost:20128\/v1"/);
  assert.match(config, new RegExp(`OPENAI_API_KEY\\s*=\\s*"${CODEX_KEY}"`));
  assert.match(agents, /omniroute:codex-native-images/);
  assert.match(agents, /image_gen\.py/);

  const again = await postSettings({ nativeImages: true });
  assert.equal(again.status, 200);
  const rewritten = fs.readFileSync(agentsPath, "utf8");
  assert.equal(rewritten.split("<!-- omniroute:codex-native-images -->").length - 1, 1);

  const disabled = await postSettings({ nativeImages: false });
  assert.equal(disabled.status, 200);
  const after = await postImage("gpt-image-2");
  assert.equal(after.response.status, 200);
  assert.equal(imageCall(after.calls)?.url, OPENAI_IMAGES);
  assert.equal(
    fs.readFileSync(agentsPath, "utf8").includes("omniroute:codex-native-images"),
    false
  );
});

test("launch forwards gateway image env to the Codex child only when native images are on", () => {
  const view = adapter.capabilities.modelList.view;
  const planFor = (env: Record<string, string>) =>
    adapter.plan(fixtureCtx({ tool: adapter.id, viewSpec: view, env })) as {
      env: { set: Record<string, string>; unset: string[] };
      argv: string[];
      notes: string[];
      secretSites: Array<{ kind: string; key: string }>;
    };

  const off = planFor({});
  assert.equal(off.env.set.OPENAI_API_KEY, undefined);
  assert.equal(off.env.set.OPENAI_BASE_URL, undefined);
  assert.ok(off.env.unset.includes("OPENAI_API_KEY"));
  assert.ok(off.env.unset.includes("OPENAI_BASE_URL"));

  const filtered = buildSafeCliLaunchEnv({
    PATH: "/bin",
    OMNIROUTE_CODEX_NATIVE_IMAGES: "1",
    OPENAI_API_KEY: "stale-openai-key",
  });
  assert.equal(filtered.OMNIROUTE_CODEX_NATIVE_IMAGES, "1");
  assert.equal(filtered.OPENAI_API_KEY, undefined);

  const on = planFor({ OMNIROUTE_CODEX_NATIVE_IMAGES: "1" });
  assert.equal(on.env.set.OMNIROUTE_API_KEY, "${TOKEN}");
  assert.equal(on.env.set.OPENAI_API_KEY, "${TOKEN}");
  assert.equal(on.env.set.OPENAI_BASE_URL, "http://127.0.0.1:20128/v1");
  assert.equal(on.env.unset.includes("OPENAI_API_KEY"), false);
  assert.equal(on.env.unset.includes("OPENAI_BASE_URL"), false);
  assert.ok(on.env.unset.includes("OPENAI_ORG_ID"));
  assert.ok(on.env.unset.includes("CODEX_API_KEY"));
  assert.ok(
    on.argv.some(
      (arg) => arg === 'shell_environment_policy.set.OPENAI_BASE_URL="http://127.0.0.1:20128/v1"'
    )
  );
  // The key is only in the child env: process arguments are readable by other users.
  assert.equal(
    on.argv.some((arg) => arg.includes("OPENAI_API_KEY") || arg.includes("${TOKEN}")),
    false
  );
  assert.ok(on.secretSites.some((site) => site.kind === "env" && site.key === "OPENAI_API_KEY"));
  assert.ok(on.notes.some((note) => note.includes("OPENAI_BASE_URL")));
});
