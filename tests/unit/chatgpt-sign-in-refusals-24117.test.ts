import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-siwc-24117-"));
process.env.DATA_DIR = dataDir;
process.env.STORAGE_ENCRYPTION_KEY = "siwc-24117-example";
process.env.JWT_SECRET = "siwc-24117-dashboard-example";

const { POST } = await import("../../src/app/api/oauth/chatgpt/session/route.ts");
const { chatGptRefusalKey } = await import("../../src/shared/utils/chatgptSignInRefusal.ts");
const { mintDashboardSessionToken } =
  await import("../../src/shared/utils/dashboardSessionToken.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const core = await import("../../src/lib/db/core.ts");

test.after(() => {
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const token = await mintDashboardSessionToken(new TextEncoder().encode(process.env.JWT_SECRET));

/** Starts a sign-in from a dashboard open at `origin`; `host` is what the server receives. */
async function start(origin: string, { host = new URL(origin).host, signedIn = true } = {}) {
  const headers: Record<string, string> = { host, origin, "content-type": "application/json" };
  if (signedIn) headers.cookie = `auth_token=${token}`;
  const response = await POST(
    new Request(`${origin}/api/oauth/chatgpt/session`, {
      method: "POST",
      headers,
      body: JSON.stringify({ action: "start", port: 1455 }),
    })
  );
  const body = await response.json();
  const refusal = { status: response.status, code: body.error?.code };
  return { status: response.status, authUrl: body.authUrl, refusal, dashboard: new URL(origin) };
}

test("ChatGPT sign-in starts on loopback and over HTTPS", async () => {
  for (const origin of [
    "http://127.0.0.1:20128",
    "http://localhost:20128",
    "http://[::1]:20128",
    "https://router.example",
  ]) {
    const { status, authUrl } = await start(origin);
    assert.equal(status, 200, origin);
    assert.equal(new URL(authUrl).host, "auth.openai.com", origin);
  }
});

test("a dashboard opened over plain HTTP on the network says which address to use", async () => {
  const { status, refusal, dashboard } = await start("http://192.168.0.50:20128");
  assert.equal(status, 403);
  assert.equal(chatGptRefusalKey(refusal, dashboard), "insecureAddress");
});

test("a proxy that replaces the Host header is named as the cause", async () => {
  for (const origin of ["https://router.example", "http://localhost:20128"]) {
    const { status, refusal, dashboard } = await start(origin, { host: "omniroute:20128" });
    assert.equal(status, 403, origin);
    assert.equal(chatGptRefusalKey(refusal, dashboard), "hostMismatch", origin);
  }
});

test("a dashboard without a login session asks for one", async () => {
  await updateSettings({ requireLogin: false });
  try {
    const { status, refusal, dashboard } = await start("http://127.0.0.1:20128", {
      signedIn: false,
    });
    assert.equal(status, 401);
    assert.equal(chatGptRefusalKey(refusal, dashboard), "loginRequired");
  } finally {
    await updateSettings({ requireLogin: true });
  }
});

test("disabled encryption is named as the cause", async () => {
  const key = process.env.STORAGE_ENCRYPTION_KEY;
  delete process.env.STORAGE_ENCRYPTION_KEY;
  try {
    const { status, refusal, dashboard } = await start("http://127.0.0.1:20128");
    assert.equal(status, 503);
    assert.equal(chatGptRefusalKey(refusal, dashboard), "encryptionDisabled");
  } finally {
    process.env.STORAGE_ENCRYPTION_KEY = key;
  }
});

test("other failures keep the message of the server", () => {
  const dashboard = new URL("http://192.168.0.50:20128");
  for (const refusal of [
    { status: 503 },
    { status: 400, code: "client_id_mismatch" },
    { status: 403, code: "LOCAL_ONLY" },
  ]) {
    assert.equal(chatGptRefusalKey(refusal, dashboard), null, JSON.stringify(refusal));
  }
});
