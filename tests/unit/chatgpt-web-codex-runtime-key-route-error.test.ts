import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

// PUT /api/providers/[id] with a new tunnel runtime key: when the stored
// credential cannot take the key, the 400 carries the reason through
// sanitizeErrorMessage() (Hard Rule #12), like the route's other error branches.

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-codex-runtime-key-route-"));
process.env.DATA_DIR = dataDir;
process.env.APP_LOG_TO_FILE = "false";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.STORAGE_ENCRYPTION_KEY = "codex-runtime-key-route-synthetic-storage-key";
process.env.JWT_SECRET = "codex-runtime-key-route-synthetic-management-secret";

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const detailRoute = await import("../../src/app/api/providers/[id]/route.ts");
const { sanitizeErrorMessage } = await import("../../open-sse/utils/error.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a runtime key the stored credential cannot take returns a sanitized 400", async () => {
  const connection = await providers.createProviderConnection({
    provider: "chatgpt-web-codex",
    authType: "apikey",
    apiKey: JSON.stringify({ version: 1, cookie: "   " }),
    isActive: true,
    testStatus: "active",
    providerSpecificData: { tunnelId: "tunnel_one" },
  });

  const response = await detailRoute.PUT(
    await makeManagementSessionRequest(`http://localhost/api/providers/${connection.id}`, {
      method: "PUT",
      body: { providerSpecificData: { tunnelId: "tunnel_one", runtimeKey: "runtime-key-new" } },
    }),
    { params: Promise.resolve({ id: connection.id }) }
  );

  assert.equal(response.status, 400);
  const body = (await response.json()) as { error: string };
  assert.equal(body.error, sanitizeErrorMessage("ChatGPT Cookie is missing"));
  assert.doesNotMatch(body.error, /runtime-key-new/);
});
