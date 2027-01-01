import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";
import Ajv2020, { type AnySchemaObject } from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { load } from "js-yaml";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "key-import-five-hour-"));
Object.assign(process.env, {
  DATA_DIR: dataDir,
  JWT_SECRET: "synthetic-import-five-hour-jwt-secret",
  API_KEY_SECRET: "synthetic-import-five-hour-api-key-secret",
  STORAGE_ENCRYPTION_KEY: "synthetic-import-five-hour-storage-key",
  OMNIROUTE_DISABLE_REDIS_AUTH_CACHE: "1",
  DISABLE_SQLITE_AUTO_BACKUP: "true",
  INITIAL_PASSWORD: "synthetic-import-five-hour-password",
  CLOUD_URL: "http://cloud.example.invalid",
});
delete process.env.OMNIROUTE_API_KEY;
delete process.env.ROUTER_API_KEY;
const core = await import("../../../src/lib/db/core.ts");
const keys = await import("../../../src/lib/db/apiKeys.ts");
const settings = await import("../../../src/lib/db/settings.ts");
const tokens = await import("../../../src/lib/db/accessTokens.ts");
const route = await import("../../../src/app/api/keys/import/route.ts");
const originalFetch = globalThis.fetch;
const openapi = load(
  fs.readFileSync(new URL("../../../docs/openapi.yaml", import.meta.url), "utf8")
) as { components: { schemas: { ImportedApiKey: AnySchemaObject } } };
const validateResponse = addFormats(new Ajv2020({ allowUnionTypes: true })).compile(
  openapi.components.schemas.ImportedApiKey
);

let admin: string;

test.before(async () => {
  globalThis.fetch = async () => {
    throw new Error("Outbound network forbidden in import tests");
  };
  await settings.updateSettings({ requireLogin: true, cloudEnabled: false });
  admin = tokens.createAccessToken({ name: "synthetic-import-admin", scope: "admin" }).secret;
});
test.after(() => {
  globalThis.fetch = originalFetch;
  keys.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

function importKey(extra: Record<string, unknown>, key = `sk-${randomUUID().replaceAll("-", "")}`) {
  return route.POST(
    new Request("http://localhost/api/keys/import", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${admin}` },
      body: JSON.stringify({
        name: "imported with caps",
        key,
        usageLimitEnabled: true,
        ...extra,
      }),
    })
  );
}

test("an imported key keeps its 5-hour USD limit next to the daily and weekly limits", async () => {
  const secret = `sk-${randomUUID().replaceAll("-", "")}`;
  const res = await importKey(
    { dailyUsageLimitUsd: 10, weeklyUsageLimitUsd: 50, fiveHourUsageLimitUsd: 2 },
    secret
  );
  assert.equal(res.status, 201);
  const body = await res.json();
  const row = core
    .getDbInstance()
    .prepare(
      "SELECT daily_usage_limit_usd d, weekly_usage_limit_usd w, five_hour_usage_limit_usd f FROM api_keys WHERE id = ?"
    )
    .get(body.id) as { d: number; w: number; f: number | null };
  assert.deepEqual({ d: row.d, w: row.w, f: row.f }, { d: 10, w: 50, f: 2 });
  assert.equal(body.fiveHourUsageLimitUsd, 2, "the response shows the stored 5-hour limit");
  assert.equal(validateResponse(body), true, JSON.stringify(validateResponse.errors));
  const metadata = await keys.getApiKeyMetadata(secret);
  assert.equal(metadata?.fiveHourUsageLimitUsd, 2, "the enforcer reads the stored 5-hour limit");
});

test("an imported key without a 5-hour limit has none", async () => {
  const res = await importKey({ dailyUsageLimitUsd: 10 });
  assert.equal(res.status, 201);
  const body = await res.json();
  assert.equal(body.fiveHourUsageLimitUsd, null);
  assert.equal(validateResponse(body), true, JSON.stringify(validateResponse.errors));
});
