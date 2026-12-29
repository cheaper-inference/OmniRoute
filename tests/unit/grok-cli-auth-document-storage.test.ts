/**
 * Grok Build imports keep only the fields the executor reads. The pasted auth.json document
 * is not stored in providerSpecificData, is not echoed by the providers API or written to an
 * audit record, and a one-time migration removes it from connections imported before.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  BETTER_SQLITE3_SKIP_REASON,
  loadBetterSqlite3,
} from "./_helpers/betterSqlite3Availability.ts";

const { grokCli } = await import("../../src/lib/oauth/providers/grok-cli.ts");
const { sanitizeProviderSpecificDataForResponse } =
  await import("../../src/lib/providers/requestDefaults.ts");
const { summarizeProviderConnectionForAudit } =
  await import("../../src/lib/compliance/providerAudit.ts");

const b64url = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");
// Built at runtime: an unsigned JWT-shaped fixture whose payload carries the email claim.
const ACCESS = `${b64url({ alg: "ES256", typ: "JWT" })}.${b64url({ email: "test@example.com" })}.sig`;
const REFRESH = "grok-refresh-token-fixture";
const AUTH_DOCUMENT = { "https://auth.x.ai::client": { key: ACCESS, refresh_token: REFRESH } };

const migrationsDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../src/lib/db/migrations"
);
const migrationFile = fs
  .readdirSync(migrationsDir)
  .find((f) => f.endsWith("_grok_cli_drop_stored_auth_document.sql"));
const migrationSql = migrationFile
  ? fs.readFileSync(path.join(migrationsDir, migrationFile), "utf8")
  : "";
const Database = loadBetterSqlite3();
const skip = Database ? false : BETTER_SQLITE3_SKIP_REASON;

test("an imported auth.json is mapped to its tokens without keeping the document", () => {
  const mapped = grokCli.mapTokens({ accessToken: AUTH_DOCUMENT }, null);
  assert.equal(mapped.accessToken, ACCESS);
  assert.equal(mapped.refreshToken, REFRESH);
  const psd = mapped.providerSpecificData ?? {};
  assert.equal(Object.hasOwn(psd, "rawAuthJson"), false);
  assert.equal(JSON.stringify(psd).includes(REFRESH), false);
  assert.equal(JSON.stringify(psd).includes(ACCESS), false);
});

test("a document stored by an older import is not echoed in responses or audit records", () => {
  const legacy = { email: "test@example.com", autoSync: true, rawAuthJson: AUTH_DOCUMENT };

  const response = sanitizeProviderSpecificDataForResponse(legacy) as Record<string, unknown>;
  assert.equal(Object.hasOwn(response, "rawAuthJson"), false);
  assert.equal(response.email, "test@example.com");
  assert.equal(JSON.stringify(response).includes(REFRESH), false);

  const audit = summarizeProviderConnectionForAudit({
    id: "conn-1",
    provider: "grok-cli",
    providerSpecificData: legacy,
  }) as { providerSpecificData: Record<string, unknown> };
  assert.equal(Object.hasOwn(audit.providerSpecificData, "rawAuthJson"), false);
  assert.equal(audit.providerSpecificData.email, "test@example.com");
  assert.equal(JSON.stringify(audit).includes(REFRESH), false);
});

test(
  "the migration removes the stored document and leaves everything else as it was",
  { skip },
  () => {
    assert.ok(migrationFile, "expected a migration named *_grok_cli_drop_stored_auth_document.sql");
    assert.match(migrationFile, /^\d{14}_grok_cli_drop_stored_auth_document\.sql$/);
    assert.ok(Database);
    const db = new Database(":memory:");
    try {
      db.exec(
        "CREATE TABLE provider_connections (id TEXT PRIMARY KEY, provider TEXT NOT NULL, provider_specific_data TEXT, updated_at TEXT)"
      );
      const insert = db.prepare(
        "INSERT INTO provider_connections (id, provider, provider_specific_data, updated_at) VALUES (?, ?, ?, ?)"
      );
      const stamp = "2026-12-01T00:00:00.000Z";
      insert.run(
        "legacy",
        "grok-cli",
        JSON.stringify({
          email: "a@example.com",
          tier: 1,
          rawAuthJson: AUTH_DOCUMENT,
          autoSync: true,
        }),
        stamp
      );
      const clean = JSON.stringify({ email: "b@example.com", tier: 1, autoSync: true });
      insert.run("clean", "grok-cli", clean, stamp);
      const other = JSON.stringify({ baseUrl: "https://example.com/v1", tags: ["x"] });
      insert.run("other", "openai", other, stamp);
      insert.run("opaque", "grok-cli", "not json", stamp);
      insert.run("empty", "grok-cli", null, stamp);

      db.exec(migrationSql);
      db.exec(migrationSql); // idempotent

      const row = (id: string) =>
        db
          .prepare(
            "SELECT provider_specific_data AS psd, updated_at FROM provider_connections WHERE id = ?"
          )
          .get(id) as { psd: string | null; updated_at: string };

      const legacy = row("legacy");
      assert.deepEqual(JSON.parse(legacy.psd ?? "{}"), {
        email: "a@example.com",
        tier: 1,
        autoSync: true,
      });
      assert.equal(legacy.psd?.includes(REFRESH), false);
      assert.equal(legacy.updated_at, stamp);
      assert.equal(row("clean").psd, clean);
      assert.equal(row("other").psd, other);
      assert.equal(row("opaque").psd, "not json");
      assert.equal(row("empty").psd, null);
    } finally {
      db.close();
    }
  }
);
