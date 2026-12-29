import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-codex-runtime-key-refresh-"));
process.env.DATA_DIR = dataDir;
process.env.APP_LOG_TO_FILE = "false";

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const tokenRefresh = await import("../../src/sse/services/tokenRefresh.ts");
const { decodeChatGptWebCodexSecrets, encodeChatGptWebCodexSecrets } =
  await import("../../open-sse/executors/chatgpt-web-codex/credentials.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("an in-flight browser refresh preserves a newly rotated runtime key", async () => {
  const connection = await providers.createProviderConnection({
    provider: "chatgpt-web-codex",
    authType: "apikey",
    apiKey: encodeChatGptWebCodexSecrets({
      storageState: { cookies: [], origins: [] },
      runtimeKey: "runtime-key-a",
    }),
    isActive: true,
    testStatus: "active",
    providerSpecificData: { tunnelId: "tunnel_one" },
  });

  await providers.updateProviderConnection(connection.id, {
    apiKey: encodeChatGptWebCodexSecrets({
      storageState: { cookies: [], origins: [] },
      runtimeKey: "runtime-key-b",
    }),
  });

  await tokenRefresh.updateProviderCredentials(
    connection.id,
    {
      apiKey: encodeChatGptWebCodexSecrets({
        storageState: { cookies: [{ name: "session", value: "fresh" }], origins: [] },
        runtimeKey: "runtime-key-a",
      }),
    },
    undefined,
    "chatgpt-web-codex"
  );

  const updated = await providers.getProviderConnectionById(connection.id);
  const secrets = decodeChatGptWebCodexSecrets(updated.apiKey);
  assert.equal(secrets.runtimeKey, "runtime-key-b");
  assert.deepEqual(secrets.storageState, {
    cookies: [{ name: "session", value: "fresh" }],
    origins: [],
  });
});
