// @vitest-environment node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";
import { afterAll, expect, it } from "vitest";
import messages from "@/i18n/messages/en.json";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-activity-apikey-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET ||= "activity-test-api-key-secret";

const core = await import("@/lib/db/core");
const apiKeys = await import("@/lib/db/apiKeys");
const { initAuditLog } = await import("@/lib/compliance");
const auditRoute = await import("@/app/api/compliance/audit-log/route");
const { default: ActivityFeed } =
  await import("@/app/(dashboard)/dashboard/activity/components/ActivityFeed");
const { createManagementSessionHeaders } = await import("../../helpers/managementSession");

afterAll(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

it("lists every API key event without ever showing the key value", async () => {
  initAuditLog();
  const created = await apiKeys.createApiKey("activity-key", "machine1234567890");
  const id = created.id;
  const regenerated = await apiKeys.regenerateApiKey(id);
  await apiKeys.updateApiKeyPermissions(id, { isBanned: true, isActive: false });
  await apiKeys.updateApiKeyPermissions(id, { isBanned: false, isActive: true });
  await apiKeys.updateApiKeyPermissions(id, { scopes: ["manage"] });
  await apiKeys.updateApiKeyPermissions(id, { scopes: [] });
  await apiKeys.updateApiKeyPermissions(id, { scopes: ["read:usage"] });
  await apiKeys.deleteApiKey(id);

  const headers = await createManagementSessionHeaders();
  const res = await auditRoute.GET(
    new Request("http://localhost/api/compliance/audit-log?level=high&limit=200", {
      headers: Object.fromEntries(headers.entries()),
    })
  );
  expect(res.status).toBe(200);
  const body = await res.text();
  const entries = JSON.parse(body);
  expect([...new Set(entries.map((e: { action: string }) => e.action))].sort()).toEqual(
    [
      "apiKey.activate",
      "apiKey.ban",
      "apiKey.create",
      "apiKey.deactivate",
      "apiKey.delete",
      "apiKey.regenerate",
      "apiKey.scopes.grant",
      "apiKey.scopes.revoke",
      "apiKey.scopes.update",
      "apiKey.unban",
    ].sort()
  );

  const screenHtml = renderToStaticMarkup(
    <NextIntlClientProvider locale="en" messages={messages}>
      <ActivityFeed entries={entries} referenceNowMs={Date.now()} />
    </NextIntlClientProvider>
  );
  expect(screenHtml).toContain(id);

  // Key layout: sk-{machineId}-{keyId}-{crc}; the last two parts are the secret.
  for (const key of [created.key, regenerated!.key]) {
    const [, , keyId, crc] = key.split("-");
    expect(keyId.length).toBeGreaterThanOrEqual(6);
    expect(crc.length).toBeGreaterThanOrEqual(8);
    for (const secret of [key, keyId, crc]) {
      expect(body.includes(secret)).toBe(false);
      expect(screenHtml.includes(secret)).toBe(false);
    }
  }
});
