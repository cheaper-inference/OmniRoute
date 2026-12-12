/**
 * Headless API-key providers accept `{CANONICAL_ID}_API_KEY` when no usable
 * dashboard connection exists. The secret stays in process memory: catalog
 * responses, log lines, and SQLite must not contain it.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { installOfflineCatalogNetwork } from "../_helpers/offlineCatalogNetwork.ts";

const network = installOfflineCatalogNetwork();

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-env-apikey-"));
const TRACKED_ENV = [
  "GROQ_API_KEY",
  "DEEPSEEK_API_KEY",
  "DS_API_KEY",
  "CLAUDE_API_KEY",
  "OPENAI_API_KEY",
  "OMNIROUTE_API_KEY",
  "ROUTER_API_KEY",
  "GEMINI_API_KEY",
  "GOOGLE_API_KEY",
  "JINA_AI_API_KEY",
  "JINA_API_KEY",
  "NVIDIA_API_KEY",
] as const;

const savedEnv = new Map<string, string | undefined>();
for (const name of TRACKED_ENV) savedEnv.set(name, process.env[name]);

process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.REQUIRE_API_KEY = "false";
process.env.API_KEY_SECRET = "provider-env-apikey-test-secret";
process.env.APP_LOG_TO_FILE = "true";
process.env.APP_LOG_FILE_PATH = path.join(TEST_DATA_DIR, "logs", "app.log");
for (const name of TRACKED_ENV) delete process.env[name];
// The generic <ID>_API_KEY fallback is opt-in; these tests exercise it enabled.
process.env.OMNIROUTE_PROVIDER_ENV_KEYS = "true";

const GROQ_SECRET = "groq-env-fake-value";
const GROQ_DASHBOARD_SECRET = "groq-dashboard-fake-value";
const DEEPSEEK_SECRET = "deepseek-env-fake-value";
const OPENAI_INGRESS_SECRET = "openai-ingress-fake-value";
const GEMINI_SECRET = "gemini-env-fake-value";
const JINA_SECRET = "jina-env-fake-value";
const CLAUDE_SECRET = "claude-env-should-not-route";
const GROQ_MODEL_ID = "groq/openai/gpt-oss-20b";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { getProviderCredentials } = await import("../../src/sse/services/auth.ts");
const catalog = await import("../../src/app/api/v1/models/catalog.ts");
const { buildInferenceEnvCredentials, isProviderEnvKeyFallbackEnabled, providerEnvApiKeyName } =
  await import("../../src/lib/providers/envApiKey.ts");

network.activate();

function restoreTrackedEnv(): void {
  for (const name of TRACKED_ENV) {
    const previous = savedEnv.get(name);
    if (previous === undefined) delete process.env[name];
    else process.env[name] = previous;
  }
}

function clearTrackedEnv(): void {
  for (const name of TRACKED_ENV) delete process.env[name];
}

type CredentialShape = {
  apiKey?: unknown;
  connectionId?: unknown;
  authType?: unknown;
  allRateLimited?: unknown;
  allExpired?: unknown;
};

function asCredentials(value: unknown): CredentialShape | null {
  if (!value || typeof value !== "object") return null;
  return value as CredentialShape;
}

async function clearProvider(provider: string): Promise<void> {
  await providersDb.deleteProviderConnectionsByProvider(provider);
}

function requireConnectionId(created: { id?: unknown }): string {
  if (typeof created.id !== "string" || created.id.length === 0) {
    throw new Error("provider connection was not created");
  }
  return created.id;
}

async function readAppLogContaining(snippet: string): Promise<string> {
  const logPath = process.env.APP_LOG_FILE_PATH;
  if (!logPath) return "";
  const started = Date.now();
  let text = "";
  while (Date.now() - started < 2500) {
    if (fs.existsSync(logPath)) text = fs.readFileSync(logPath, "utf8");
    if (text.includes(snippet)) return text;
    await new Promise((resolve) => setTimeout(resolve, 40));
  }
  return text;
}

function dataDirContains(secret: string): boolean {
  const needle = Buffer.from(secret);
  const pending = [TEST_DATA_DIR];
  while (pending.length > 0) {
    const dir = pending.pop();
    if (!dir || !fs.existsSync(dir)) continue;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        pending.push(full);
        continue;
      }
      if (!entry.isFile()) continue;
      if (fs.readFileSync(full).includes(needle)) return true;
    }
  }
  return false;
}

async function catalogIds(): Promise<{ status: number; ids: Set<string>; body: string }> {
  catalog.__resetCatalogBuilderRunsForTest();
  const response = await catalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models")
  );
  const body = await response.text();
  const parsed = JSON.parse(body) as { data?: Array<{ id?: string }> };
  const ids = new Set((parsed.data ?? []).map((model) => model.id).filter((id) => Boolean(id)));
  return { status: response.status, ids, body };
}

test.before(async () => {
  await updateSettings({ hideAutoCombos: true, blockedProviders: [] });
});

test.after(async () => {
  try {
    await catalog.__flushCatalogBackgroundRefreshForTest();
    clearTrackedEnv();
    await clearProvider("groq");
    await clearProvider("deepseek");
    await clearProvider("openai");
    core.resetDbInstance();
    restoreTrackedEnv();
    fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  } finally {
    await network.restore();
  }
});

test("provider env names preserve canonical normalization and reserved names", () => {
  const separators = "_".repeat(4096);
  assert.equal(
    providerEnvApiKeyName(` \t${separators}deep${separators}seek-v2__ `),
    "DEEP_SEEK_V2_API_KEY"
  );
  assert.equal(providerEnvApiKeyName(`ß${separators}v2`), "SS_V2_API_KEY");
  assert.equal(providerEnvApiKeyName(separators), null);
  assert.equal(providerEnvApiKeyName("__router__"), null);
});

test("the generic env key fallback is off unless OMNIROUTE_PROVIDER_ENV_KEYS is set", () => {
  assert.equal(isProviderEnvKeyFallbackEnabled({}), false);
  assert.equal(isProviderEnvKeyFallbackEnabled({ OMNIROUTE_PROVIDER_ENV_KEYS: "false" }), false);
  assert.equal(isProviderEnvKeyFallbackEnabled({ OMNIROUTE_PROVIDER_ENV_KEYS: "1" }), true);
  const previous = process.env.OMNIROUTE_PROVIDER_ENV_KEYS;
  process.env.GROQ_API_KEY = GROQ_SECRET;
  delete process.env.OMNIROUTE_PROVIDER_ENV_KEYS;
  try {
    assert.equal(buildInferenceEnvCredentials("groq"), null);
  } finally {
    process.env.OMNIROUTE_PROVIDER_ENV_KEYS = previous;
    delete process.env.GROQ_API_KEY;
  }
});

test("groq routes a headless GROQ_API_KEY when no dashboard connection exists", async () => {
  clearTrackedEnv();
  await clearProvider("groq");
  process.env.GROQ_API_KEY = GROQ_SECRET;

  const creds = asCredentials(await getProviderCredentials("groq"));
  assert.ok(creds);
  assert.equal(creds.apiKey, GROQ_SECRET);
  assert.equal(creds.connectionId, "env:GROQ_API_KEY");
  assert.equal(creds.authType, "apikey");

  const logText = await readAppLogContaining("env:GROQ_API_KEY");
  assert.equal(logText.includes("using env:GROQ_API_KEY env fallback"), true);
  assert.equal(logText.includes(GROQ_SECRET), false);

  const stored = await providersDb.getProviderConnections({ provider: "groq" });
  assert.equal(stored.length, 0);
  assert.equal(dataDirContains(GROQ_SECRET), false);
});

test("whitespace and a missing groq key do not invent credentials", async () => {
  clearTrackedEnv();
  await clearProvider("groq");
  assert.equal(await getProviderCredentials("groq"), null);

  process.env.GROQ_API_KEY = "   ";
  assert.equal(await getProviderCredentials("groq"), null);
});

test("catalog lists a groq model for an env key and hides the secret", async () => {
  clearTrackedEnv();
  await clearProvider("groq");
  await updateSettings({ hideAutoCombos: true, blockedProviders: [] });
  process.env.GROQ_API_KEY = GROQ_SECRET;

  const listed = await catalogIds();
  assert.equal(listed.status, 200);
  assert.equal(listed.ids.has(GROQ_MODEL_ID), true);
  assert.equal(listed.body.includes(GROQ_SECRET), false);
  assert.equal(dataDirContains(GROQ_SECRET), false);

  delete process.env.GROQ_API_KEY;
  const hidden = await catalogIds();
  assert.equal(hidden.status, 200);
  assert.equal(hidden.ids.has(GROQ_MODEL_ID), false);
});

test("a blocked groq provider stays out of the catalog even with an env key", async () => {
  clearTrackedEnv();
  await clearProvider("groq");
  process.env.GROQ_API_KEY = GROQ_SECRET;
  await updateSettings({ hideAutoCombos: true, blockedProviders: ["groq"] });
  try {
    const listed = await catalogIds();
    assert.equal(listed.status, 200);
    assert.equal(listed.ids.has(GROQ_MODEL_ID), false);
    assert.equal(listed.body.includes(GROQ_SECRET), false);
  } finally {
    await updateSettings({ blockedProviders: [] });
  }
});

test("an active dashboard groq connection wins over GROQ_API_KEY", async () => {
  clearTrackedEnv();
  await clearProvider("groq");
  process.env.GROQ_API_KEY = GROQ_SECRET;
  const created = await providersDb.createProviderConnection({
    provider: "groq",
    authType: "apikey",
    name: "Groq dashboard",
    apiKey: GROQ_DASHBOARD_SECRET,
  });
  try {
    const creds = asCredentials(await getProviderCredentials("groq"));
    assert.ok(creds);
    assert.equal(creds.apiKey, GROQ_DASHBOARD_SECRET);
    assert.equal(creds.connectionId, requireConnectionId(created));
    assert.equal(dataDirContains(GROQ_SECRET), false);
  } finally {
    await clearProvider("groq");
  }
});

test("a rate-limited dashboard groq account is not replaced by the env key", async () => {
  clearTrackedEnv();
  await clearProvider("groq");
  process.env.GROQ_API_KEY = GROQ_SECRET;
  const created = await providersDb.createProviderConnection({
    provider: "groq",
    authType: "apikey",
    name: "Groq cooling",
    apiKey: GROQ_DASHBOARD_SECRET,
  });
  await providersDb.updateProviderConnection(requireConnectionId(created), {
    rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
    testStatus: "unavailable",
  });
  try {
    const creds = asCredentials(await getProviderCredentials("groq"));
    assert.ok(creds);
    assert.equal(creds.allRateLimited, true);
    assert.notEqual(creds.apiKey, GROQ_SECRET);
  } finally {
    await clearProvider("groq");
  }
});

test("a banned dashboard groq account blocks env routing and catalog models", async () => {
  clearTrackedEnv();
  await clearProvider("groq");
  process.env.GROQ_API_KEY = GROQ_SECRET;
  const created = await providersDb.createProviderConnection({
    provider: "groq",
    authType: "apikey",
    name: "Groq banned",
    apiKey: GROQ_DASHBOARD_SECRET,
  });
  await providersDb.updateProviderConnection(requireConnectionId(created), {
    isActive: false,
    testStatus: "banned",
  });
  try {
    const creds = asCredentials(await getProviderCredentials("groq"));
    assert.ok(creds);
    assert.equal(creds.allExpired, true);
    assert.notEqual(creds.apiKey, GROQ_SECRET);

    const listed = await catalogIds();
    assert.equal(listed.status, 200);
    assert.equal(listed.ids.has(GROQ_MODEL_ID), false, "catalog advertised an unroutable model");
  } finally {
    await clearProvider("groq");
  }
});

test("an inactive non-terminal groq row still allows the env key", async () => {
  clearTrackedEnv();
  await clearProvider("groq");
  process.env.GROQ_API_KEY = GROQ_SECRET;
  const created = await providersDb.createProviderConnection({
    provider: "groq",
    authType: "apikey",
    name: "Groq inactive",
    apiKey: GROQ_DASHBOARD_SECRET,
  });
  await providersDb.updateProviderConnection(requireConnectionId(created), { isActive: false });
  try {
    const creds = asCredentials(await getProviderCredentials("groq"));
    assert.ok(creds);
    assert.equal(creds.apiKey, GROQ_SECRET);
    assert.equal(creds.connectionId, "env:GROQ_API_KEY");

    const listed = await catalogIds();
    assert.equal(listed.status, 200);
    assert.equal(listed.ids.has(GROQ_MODEL_ID), true);
  } finally {
    await clearProvider("groq");
  }
});

test("forced, allowed, and excluded connection filters apply to the env key", async () => {
  clearTrackedEnv();
  await clearProvider("groq");
  process.env.GROQ_API_KEY = GROQ_SECRET;

  const forced = asCredentials(
    await getProviderCredentials("groq", null, null, null, {
      forcedConnectionId: "dashboard-other",
    })
  );
  assert.equal(forced, null);

  const excluded = asCredentials(await getProviderCredentials("groq", "env:GROQ_API_KEY"));
  assert.equal(excluded, null);

  const denied = asCredentials(await getProviderCredentials("groq", null, ["dashboard-other"]));
  assert.equal(denied, null);

  const allowed = asCredentials(await getProviderCredentials("groq", null, ["env:GROQ_API_KEY"]));
  assert.ok(allowed);
  assert.equal(allowed.apiKey, GROQ_SECRET);
  assert.equal(allowed.connectionId, "env:GROQ_API_KEY");
});

test("deepseek reads DEEPSEEK_API_KEY and ignores the ds alias name", async () => {
  clearTrackedEnv();
  await clearProvider("deepseek");
  process.env.DS_API_KEY = DEEPSEEK_SECRET;
  assert.equal(await getProviderCredentials("deepseek"), null);
  assert.equal(await getProviderCredentials("ds"), null);

  process.env.DEEPSEEK_API_KEY = DEEPSEEK_SECRET;
  const creds = asCredentials(await getProviderCredentials("ds"));
  assert.ok(creds);
  assert.equal(creds.apiKey, DEEPSEEK_SECRET);
  assert.equal(creds.connectionId, "env:DEEPSEEK_API_KEY");
  assert.equal(dataDirContains(DEEPSEEK_SECRET), false);
});

test("oauth claude ignores CLAUDE_API_KEY", async () => {
  clearTrackedEnv();
  process.env.CLAUDE_API_KEY = CLAUDE_SECRET;
  const creds = asCredentials(await getProviderCredentials("claude"));
  assert.equal(creds?.apiKey, undefined);
  assert.notEqual(creds?.connectionId, "env:CLAUDE_API_KEY");
  assert.equal(String(creds?.connectionId ?? "").startsWith("env:"), false);
});

test("a provider key equal to the proxy ingress key is ignored", async () => {
  clearTrackedEnv();
  await clearProvider("openai");
  process.env.OMNIROUTE_API_KEY = OPENAI_INGRESS_SECRET;
  process.env.OPENAI_API_KEY = OPENAI_INGRESS_SECRET;
  assert.equal(await getProviderCredentials("openai"), null);

  process.env.ROUTER_API_KEY = OPENAI_INGRESS_SECRET;
  process.env.OPENAI_API_KEY = OPENAI_INGRESS_SECRET;
  delete process.env.OMNIROUTE_API_KEY;
  assert.equal(await getProviderCredentials("openai"), null);
});

test("gemini and jina keep their dedicated env connection ids", async () => {
  clearTrackedEnv();
  process.env.GOOGLE_API_KEY = GEMINI_SECRET;
  const gemini = asCredentials(await getProviderCredentials("gemini"));
  assert.ok(gemini);
  assert.equal(gemini.apiKey, GEMINI_SECRET);
  assert.equal(gemini.connectionId, "env:GEMINI_API_KEY");

  delete process.env.GOOGLE_API_KEY;
  delete process.env.GEMINI_API_KEY;
  process.env.JINA_AI_API_KEY = JINA_SECRET;
  const jina = asCredentials(await getProviderCredentials("jina-reader"));
  assert.ok(jina);
  assert.equal(jina.apiKey, JINA_SECRET);
  assert.equal(jina.connectionId, "env:JINA_AI_API_KEY");
  assert.equal(dataDirContains(GEMINI_SECRET), false);
  assert.equal(dataDirContains(JINA_SECRET), false);
});
