// A Mistral Vibe connection stores four settings no sign-in returns: the transport (ACP or
// HTTP, which decides the Mistral budget that pays), the HTTP attribution opt-in, the
// vibe-acp location and VIBE_HOME. Signing in again on the same connection, or importing the
// key from `.env` again, must keep them.

import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "omni-mvibe-relogin-"));
const vibeHome = path.join(root, "vibe-home");
fs.mkdirSync(vibeHome);
const previousVibeHome = process.env.VIBE_HOME;
process.env.DATA_DIR = path.join(root, "data");
process.env.VIBE_HOME = vibeHome;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
process.env.JWT_SECRET = "synthetic-mvibe-relogin-management";
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-mvibe-relogin-storage";

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { rememberVibeSignIn } = await import("../../src/lib/oauth/utils/vibeSignInStore.ts");
const oauthRoute = await import("../../src/app/api/oauth/[provider]/[action]/route.ts");
const autoImportRoute = await import("../../src/app/api/oauth/mistral-vibe/auto-import/route.ts");
await updateSettings({ requireLogin: true, password: "synthetic-configured-password-hash" });

const vibeSettings = {
  transportMode: "http",
  httpCallSourceAttribution: true,
  acpBinary: "/usr/local/bin/vibe-acp",
  vibeHome: "/srv/fixture-vibe-home",
};

type Row = Record<string, unknown>;

async function createVibeConnection(accessToken: string): Promise<string> {
  const created = await providers.createProviderConnection({
    provider: "mistral-vibe",
    authType: "oauth",
    name: "Vibe fixture",
    accessToken,
    providerSpecificData: { authKind: "vibe-signin", vibePlanType: "api", ...vibeSettings },
  });
  assert.ok(created && typeof created.id === "string");
  return created.id;
}

async function assertSettingsKept(connectionId: string, accessToken: string): Promise<void> {
  const saved = (await providers.getProviderConnectionById(connectionId)) as Row | null;
  assert.equal(saved?.accessToken, accessToken, "the key comes from the new sign-in");
  const stored = saved?.providerSpecificData as Row;
  assert.equal(stored.vibePlanType, "chat", "the plan comes from the new sign-in");
  for (const [key, value] of Object.entries(vibeSettings)) {
    assert.deepEqual(stored[key], value, `${key} must survive`);
  }
}

test.after(() => {
  core.resetDbInstance();
  if (previousVibeHome === undefined) delete process.env.VIBE_HOME;
  else process.env.VIBE_HOME = previousVibeHome;
  fs.rmSync(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("signing in again on a Mistral Vibe connection keeps its transport and other settings", async (t) => {
  const connectionId = await createVibeConnection("vk-old-1");
  rememberVibeSignIn(
    "p-relogin",
    "https://console.mistral.ai/api/vibe/sign-in/p-relogin",
    Date.now() + 60_000
  );
  t.mock.method(globalThis, "fetch", async (input: unknown) => {
    const url = String(input);
    if (url.endsWith("/api/vibe/sign-in/p-relogin")) {
      return Response.json({ status: "completed", exchange_token: "exch-1" });
    }
    if (url.endsWith("/p-relogin/exchange")) return Response.json({ api_key: "vk-new-1" });
    if (url.endsWith("/api/vibe/whoami")) {
      return Response.json({ plan_type: "chat", plan_name: "PRO" });
    }
    return new Response("{}", { status: 404 });
  });

  const response = await oauthRoute.POST(
    await makeManagementSessionRequest("http://localhost/api/oauth/mistral-vibe/poll", {
      method: "POST",
      body: { deviceCode: "p-relogin", codeVerifier: "verifier-1", connectionId },
    }),
    { params: Promise.resolve({ provider: "mistral-vibe", action: "poll" }) }
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { success: boolean; connection: { id: string } };
  assert.equal(body.success, true);
  assert.equal(body.connection.id, connectionId, "the same connection is updated");
  await assertSettingsKept(connectionId, "vk-new-1");
});

test("importing the key from .env again keeps the settings of the Mistral Vibe connection", async (t) => {
  const connectionId = await createVibeConnection("vk-old-2");
  fs.writeFileSync(path.join(vibeHome, ".env"), "MISTRAL_API_KEY=vk-new-2\n", "utf8");
  t.mock.method(globalThis, "fetch", async (input: unknown) =>
    String(input).endsWith("/api/vibe/whoami")
      ? Response.json({ plan_type: "chat", plan_name: "PRO" })
      : new Response("{}", { status: 404 })
  );

  const response = await autoImportRoute.POST(
    await makeManagementSessionRequest("http://localhost/api/oauth/mistral-vibe/auto-import", {
      method: "POST",
      body: { connectionId },
    })
  );
  assert.equal(response.status, 200);
  await assertSettingsKept(connectionId, "vk-new-2");
});
