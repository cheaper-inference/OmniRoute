// A renewed ChatGPT Web login must not overwrite a newer one saved while its turn ran:
// the write is fenced on the stored login and compared inside the update's transaction.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-chatgpt-web-login-cas-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET ||= "chatgpt-web-login-cas-test-secret";
process.env.STORAGE_ENCRYPTION_KEY = "chatgpt-web-login-cas-synthetic-key";
process.env.APP_LOG_TO_FILE = "false";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const { updateProviderCredentials } = await import("../../src/sse/services/tokenRefresh.ts");

const login = (value: string) => ({
  cookies: [
    {
      name: "__Secure-next-auth.session-token",
      value,
      domain: ".chatgpt.com",
      path: "/",
      expires: 1_900_000_000,
      httpOnly: true,
      secure: true,
      sameSite: "Lax",
    },
  ],
  origins: [],
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function storedRow(id: string): Promise<Record<string, unknown>> {
  const row = (await providers.getProviderConnectionById(id)) as Record<string, unknown> | null;
  assert.ok(row, "the connection must remain stored");
  return row;
}

test("a renewed apiKey login replaces the stored one only while it is still the one opened", async () => {
  const created = (await providers.createProviderConnection({
    provider: "chatgpt-web",
    authType: "apikey",
    name: "ChatGPT Web login fence",
    apiKey: JSON.stringify(login("opened")),
  })) as { id: string };
  const id = String(created.id);

  // The operator saves a newer login while the turn runs.
  await providers.updateProviderConnection(id, { apiKey: JSON.stringify(login("operator")) });
  const stale = await updateProviderCredentials(
    id,
    { apiKey: JSON.stringify(login("renewed")), testStatus: "active" },
    undefined,
    "chatgpt-web",
    { expectedApiKey: JSON.stringify(login("opened")) }
  );
  assert.equal(stale, false);
  assert.equal((await storedRow(id)).apiKey, JSON.stringify(login("operator")));

  // A turn that opened the stored login saves its renewal.
  const applied = await updateProviderCredentials(
    id,
    { apiKey: JSON.stringify(login("renewed")), testStatus: "active" },
    undefined,
    "chatgpt-web",
    { expectedApiKey: JSON.stringify(login("operator")) }
  );
  assert.equal(applied, true);
  assert.equal((await storedRow(id)).apiKey, JSON.stringify(login("renewed")));
});

test("a renewed login kept in providerSpecificData is fenced the same way", async () => {
  const opened = { storageState: login("opened"), locale: "en-GB" };
  const created = (await providers.createProviderConnection({
    provider: "chatgpt-web",
    authType: "cookie",
    name: "ChatGPT Web provider data login fence",
    providerSpecificData: opened,
  })) as { id: string };
  const id = String(created.id);
  await providers.updateProviderConnection(id, {
    providerSpecificData: { ...opened, storageState: login("operator") },
  });
  const stale = await updateProviderCredentials(
    id,
    { providerSpecificData: { ...opened, storageState: login("renewed") } },
    undefined,
    "chatgpt-web",
    { expectedProviderSpecificData: opened }
  );
  assert.equal(stale, false);
  assert.deepEqual((await storedRow(id)).providerSpecificData, {
    ...opened,
    storageState: login("operator"),
  });

  const current = { ...opened, storageState: login("operator") };
  const applied = await updateProviderCredentials(
    id,
    { providerSpecificData: { ...current, storageState: login("renewed") } },
    undefined,
    "chatgpt-web",
    { expectedProviderSpecificData: current }
  );
  assert.equal(applied, true);
  assert.deepEqual((await storedRow(id)).providerSpecificData, {
    ...opened,
    storageState: login("renewed"),
  });
});
