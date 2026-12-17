import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mvibe-routes-"));
const TEST_VIBE_HOME = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mvibe-home-"));
const originalDataDir = process.env.DATA_DIR;
const originalVibeHome = process.env.VIBE_HOME;
const originalApiKeySecret = process.env.API_KEY_SECRET;
const originalJwtSecret = process.env.JWT_SECRET;

process.env.DATA_DIR = TEST_DATA_DIR;
process.env.VIBE_HOME = TEST_VIBE_HOME;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = "mvibe-route-test-api-secret";
process.env.JWT_SECRET = "mvibe-route-test-jwt-secret";

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const {
  applyMistralVibeConfig,
  parseMistralVibeConfig,
  removeVibeEnvKey,
  resetMistralVibeConfig,
  upsertVibeEnvKey,
} = await import("../../src/shared/services/mistralVibeConfig.ts");
const { z } = await import("zod");
const { validateProviderSpecificData } =
  await import("../../src/shared/validation/providerSpecificData.ts");
const providerSpecificDataSchema = z
  .record(z.string(), z.unknown())
  .superRefine((data, ctx) => validateProviderSpecificData(data, ctx));
const { isLocalOnlyPath } = await import("../../src/server/authz/routeGuard.ts");
const { runAuthzPipeline } = await import("../../src/server/authz/pipeline.ts");
const { SignJWT } = await import("jose");
const { NextRequest } = await import("next/server");

const vibeSettingsRoute = await import("../../src/app/api/cli-tools/vibe-settings/route.ts");
const runtimeStatusRoute =
  await import("../../src/app/api/providers/mistral-vibe/runtime-status/route.ts");
const autoImportRoute = await import("../../src/app/api/oauth/mistral-vibe/auto-import/route.ts");

await settingsDb.updateSettings({ requireLogin: false });

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.rmSync(TEST_VIBE_HOME, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  if (originalVibeHome === undefined) delete process.env.VIBE_HOME;
  else process.env.VIBE_HOME = originalVibeHome;
  if (originalApiKeySecret === undefined) delete process.env.API_KEY_SECRET;
  else process.env.API_KEY_SECRET = originalApiKeySecret;
  if (originalJwtSecret === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = originalJwtSecret;
});

test("mistralVibeConfig round-trips TOML and .env while preserving unrelated entries", () => {
  const existingToml = `
active_model = "devstral-2"

[[providers]]
name = "mistral"
api_base = "https://api.mistral.ai/v1"
api_key_env_var = "MISTRAL_API_KEY"
api_style = "openai"
backend = "mistral"

[[models]]
name = "devstral-2"
provider = "mistral"
alias = "devstral-2"
`;

  const applied = applyMistralVibeConfig(existingToml, {
    baseUrl: "http://127.0.0.1:20128/v1",
    model: "gpt-4o",
  });
  const parsed = parseMistralVibeConfig(applied);
  assert.equal(parsed.activeModel, "omniroute");
  assert.equal(parsed.hasOmniRoute, true);
  assert.equal(parsed.provider?.api_base, "http://127.0.0.1:20128/v1");
  assert.equal(parsed.model?.name, "gpt-4o");
  assert.equal(parsed.model?.provider, "omniroute");

  const reset = resetMistralVibeConfig(applied);
  const parsedReset = parseMistralVibeConfig(reset);
  assert.equal(parsedReset.hasOmniRoute, false);
  assert.equal(parsedReset.activeModel, "devstral-2");
  assert.match(reset, /api_base = "https:\/\/api\.mistral\.ai\/v1"/);

  const envWithKey = upsertVibeEnvKey(
    "MISTRAL_API_KEY=vk-keep\n",
    "OMNIROUTE_API_KEY",
    "sk-omni-1"
  );
  assert.match(envWithKey, /MISTRAL_API_KEY=vk-keep/);
  assert.match(envWithKey, /OMNIROUTE_API_KEY="sk-omni-1"/);
  const envRemoved = removeVibeEnvKey(envWithKey, "OMNIROUTE_API_KEY");
  assert.match(envRemoved, /MISTRAL_API_KEY=vk-keep/);
  assert.doesNotMatch(envRemoved, /OMNIROUTE_API_KEY/);
});

test("resetMistralVibeConfig never leaves active_model on a model it removed", () => {
  const omniRouteEntries = `
[[providers]]
name = "omniroute"
api_base = "http://127.0.0.1:20128/v1"

[[models]]
name = "gpt-4o"
provider = "omniroute"
alias = "work"
`;
  const ownEntries = (alias: string) => `
[[providers]]
name = "mistral"
api_base = "https://api.mistral.ai/v1"

[[models]]
name = "devstral-2"
provider = "mistral"
alias = "${alias}"
`;

  // The operator renamed the alias of the OmniRoute model, or selected it by name.
  for (const active of ["work", "gpt-4o"]) {
    const onlyOmniRoute = `active_model = "${active}"\n${omniRouteEntries}`;
    assert.equal(resetMistralVibeConfig(onlyOmniRoute), "", `${active}: nothing is left`);

    const withOwnModel = `active_model = "${active}"\n${ownEntries("devstral")}${omniRouteEntries}`;
    assert.equal(
      parseMistralVibeConfig(resetMistralVibeConfig(withOwnModel)).activeModel,
      "devstral",
      `${active}: falls back to a model that still exists`
    );
  }

  // A selection that still resolves is the operator's, and stays.
  for (const [active, alias] of [
    ["devstral", "devstral"],
    ["work", "work"],
    ["some-builtin-model", "devstral"],
  ]) {
    const config = `active_model = "${active}"\n${ownEntries(alias)}${omniRouteEntries}`;
    assert.equal(parseMistralVibeConfig(resetMistralVibeConfig(config)).activeModel, active);
  }
});

test("providerSpecificData validates mistral-vibe transportMode, httpCallSourceAttribution, acpBinary, and vibeHome", () => {
  const ok = providerSpecificDataSchema.safeParse({
    transportMode: "http",
    httpCallSourceAttribution: true,
    acpBinary: "/usr/local/bin/vibe-acp",
    vibeHome: "/home/user/.vibe",
  });
  assert.equal(ok.success, true);

  const badTransport = providerSpecificDataSchema.safeParse({ transportMode: "grpc" });
  assert.equal(badTransport.success, false);

  const badBinary = providerSpecificDataSchema.safeParse({ acpBinary: "/bin/bash" });
  assert.equal(badBinary.success, false);

  const badFlag = providerSpecificDataSchema.safeParse({ httpCallSourceAttribution: "yes" });
  assert.equal(badFlag.success, false);
});

test("routeGuard enforces LOCAL_ONLY on vibe-settings, runtime-status, and auto-import even with valid JWT", async () => {
  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  const token = await new SignJWT({ authenticated: true })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(secret);

  const paths = [
    ["GET", "/api/cli-tools/vibe-settings"],
    ["GET", "/api/providers/mistral-vibe/runtime-status"],
    ["POST", "/api/oauth/mistral-vibe/auto-import"],
  ] as const;

  for (const [method, pathname] of paths) {
    assert.equal(isLocalOnlyPath(pathname, method), true, `${pathname} must be LOCAL_ONLY`);
    const req = new NextRequest(`https://public.example.com${pathname}`, {
      method,
      headers: {
        cookie: `auth_token=${token}`,
        host: "public.example.com",
        "x-forwarded-for": "203.0.113.50",
      },
    });
    const res = await runAuthzPipeline(req, { enforce: true });
    assert.equal(res.status, 403, `${pathname} must reject remote callers with 403`);
  }
});

test("vibe-settings, runtime-status, and auto-import routes work end-to-end without leaking keys", async () => {
  fs.writeFileSync(
    path.join(TEST_VIBE_HOME, ".env"),
    "MISTRAL_API_KEY=vk-secret-local-999\n",
    "utf8"
  );

  // 1. POST /api/cli-tools/vibe-settings
  const postRes = await vibeSettingsRoute.POST(
    new Request("http://127.0.0.1:20128/api/cli-tools/vibe-settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        baseUrl: "http://127.0.0.1:20128",
        apiKey: "sk-local-route-key",
        model: "devstral-2",
      }),
    })
  );
  assert.equal(postRes.status, 200);
  const postJson = (await postRes.json()) as { success: boolean };
  assert.equal(postJson.success, true);

  // 2. GET /api/cli-tools/vibe-settings
  const getRes = await vibeSettingsRoute.GET(
    new Request("http://127.0.0.1:20128/api/cli-tools/vibe-settings")
  );
  assert.equal(getRes.status, 200);
  const getJson = (await getRes.json()) as {
    hasOmniRoute: boolean;
    apiKeyConfigured: boolean;
    config: { activeModel: string; model: { name: string } };
  };
  assert.equal(getJson.hasOmniRoute, true);
  assert.equal(getJson.apiKeyConfigured, true);
  assert.equal(getJson.config.activeModel, "omniroute");
  assert.equal(getJson.config.model.name, "devstral-2");

  // 3. GET /api/providers/mistral-vibe/runtime-status never exposes MISTRAL_API_KEY
  const statusRes = await runtimeStatusRoute.GET(
    new Request("http://127.0.0.1:20128/api/providers/mistral-vibe/runtime-status")
  );
  assert.equal(statusRes.status, 200);
  const statusText = await statusRes.text();
  assert.doesNotMatch(statusText, /vk-secret-local-999/);
  const statusJson = JSON.parse(statusText) as { hasLocalEnvKey: boolean; acpBinary: string };
  assert.equal(statusJson.hasLocalEnvKey, true);
  assert.ok(statusJson.acpBinary);

  // 4. POST /api/oauth/mistral-vibe/auto-import validates via whoami and persists connection without leaking key
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({ plan_type: "chat", plan_name: "Pro", workspace_name: "Vibe Team" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    )) as typeof fetch;

  try {
    const importRes = await autoImportRoute.POST(
      new Request("http://127.0.0.1:20128/api/oauth/mistral-vibe/auto-import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      })
    );
    assert.equal(importRes.status, 200);
    const importText = await importRes.text();
    assert.doesNotMatch(importText, /vk-secret-local-999/);
    const importJson = JSON.parse(importText) as {
      success: boolean;
      imported: boolean;
      connection: { provider: string; displayName: string };
    };
    assert.equal(importJson.success, true);
    assert.equal(importJson.imported, true);
    assert.equal(importJson.connection.provider, "mistral-vibe");
    assert.equal(importJson.connection.displayName, "Vibe Team");
  } finally {
    globalThis.fetch = originalFetch;
  }

  // 5. DELETE /api/cli-tools/vibe-settings removes OmniRoute entries
  const delRes = await vibeSettingsRoute.DELETE(
    new Request("http://127.0.0.1:20128/api/cli-tools/vibe-settings", { method: "DELETE" })
  );
  assert.equal(delRes.status, 200);
  const afterDel = await vibeSettingsRoute.GET(
    new Request("http://127.0.0.1:20128/api/cli-tools/vibe-settings")
  );
  const afterDelJson = (await afterDel.json()) as { hasOmniRoute: boolean };
  assert.equal(afterDelJson.hasOmniRoute, false);
});
