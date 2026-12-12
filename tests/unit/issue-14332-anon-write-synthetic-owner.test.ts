/**
 * Historical regression test for #14332, updated for #21012 (Option A).
 *
 * #14332 originally stamped anonymous writes to `/v1/files` and `/v1/batches`
 * with `ANONYMOUS_OWNER_ID` instead of `NULL`. #21012 supersedes that policy on
 * state-mutating `/v1/*` resource routes: unauthenticated callers MUST fail
 * closed with 401 ("Authentication required") even when `REQUIRE_API_KEY=false`,
 * creating zero rows and never reusing legacy `ANONYMOUS_OWNER_ID` rows.
 *
 * Tenant-isolation invariants for `ANONYMOUS_OWNER_ID` (now scoped solely to
 * ephemeral keyless video-generation media caching under `REQUIRE_API_KEY=false`)
 * and `resolveEffectiveApiKeyId()`'s session-only -> `null` contract remain
 * locked below.
 *
 * Self-isolating: DATA_DIR points at a fresh temp dir BEFORE any @/lib/db/*
 * module loads.
 */
import { describe, it, after } from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "issue-14332-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "issue-14332-api-secret";
process.env.JWT_SECRET = "issue-14332-jwt-secret";
process.env.REQUIRE_API_KEY = "false";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getFile, createFile, countFiles } = await import("../../src/lib/db/files.ts");
const { countBatches } = await import("../../src/lib/db/batches.ts");
const { ANONYMOUS_OWNER_ID } = await import("../../src/shared/constants/anonymousOwner.ts");
const { canAccessOwnedRecord, resolveEffectiveApiKeyId } =
  await import("../../src/app/api/v1/_helpers/apiKeyScope.ts");
const filesRoute = await import("../../src/app/api/v1/files/route.ts");
const fileByIdRoute = await import("../../src/app/api/v1/files/[id]/route.ts");
const batchesRoute = await import("../../src/app/api/v1/batches/route.ts");

const params = (id: string) => ({ params: Promise.resolve({ id }) });

async function anonUpload() {
  const form = new FormData();
  form.set(
    "file",
    new File([JSON.stringify({ prompt: "hi" })], "anon-upload.jsonl", {
      type: "application/jsonl",
    })
  );
  form.set("purpose", "batch");
  const res = await filesRoute.POST(
    new Request("http://localhost/api/v1/files", { method: "POST", body: form })
  );
  const body = await res.json();
  return { res, body };
}

describe("issue #14332 / #21012 — anonymous writes fail closed with 401 and ANONYMOUS_OWNER_ID stays isolated", () => {
  after(() => {
    resetDbInstance();
    fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
  });

  it("POST /v1/files with NO credential (anonymous, REQUIRE_API_KEY=false) fails closed with 401 and creates no row", async () => {
    const before = countFiles({});
    const { res, body } = await anonUpload();

    assert.strictEqual(
      res.status,
      401,
      `#21012: anonymous file upload must fail closed with 401: ${JSON.stringify(body)}`
    );
    assert.strictEqual(body.error?.message, "Authentication required");
    assert.strictEqual(body.error?.type, "authentication_error");
    assert.strictEqual(countFiles({}), before, "no file row may be persisted anonymously");
  });

  it("an anonymous caller cannot read or delete a legacy ANONYMOUS_OWNER_ID file", async () => {
    const legacy = createFile({
      filename: "legacy-anon.jsonl",
      purpose: "batch",
      bytes: 12,
      content: Buffer.from("legacy-bytes"),
      apiKeyId: ANONYMOUS_OWNER_ID,
    });

    const getRes = await fileByIdRoute.GET(
      new Request(`http://localhost/api/v1/files/${legacy.id}`),
      params(legacy.id)
    );
    assert.strictEqual(
      getRes.status,
      404,
      "#21012: anonymous GET must not match legacy ANONYMOUS_OWNER_ID files"
    );

    const delRes = await fileByIdRoute.DELETE(
      new Request(`http://localhost/api/v1/files/${legacy.id}`, { method: "DELETE" }),
      params(legacy.id)
    );
    assert.strictEqual(delRes.status, 401, "#21012: anonymous DELETE must fail closed with 401");
    assert.ok(getFile(legacy.id), "legacy file must not be deleted anonymously");
  });

  it("POST /v1/batches with NO credential (anonymous, REQUIRE_API_KEY=false) fails closed with 401", async () => {
    const legacy = createFile({
      filename: "legacy-batch-input.jsonl",
      purpose: "batch",
      bytes: 12,
      content: Buffer.from("{}"),
      apiKeyId: ANONYMOUS_OWNER_ID,
    });
    const before = countBatches();

    const res = await batchesRoute.POST(
      new Request("http://localhost/api/v1/batches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input_file_id: legacy.id,
          endpoint: "/v1/chat/completions",
          completion_window: "24h",
        }),
      })
    );
    const body = await res.json();
    assert.strictEqual(
      res.status,
      401,
      `#21012: anonymous batch creation must fail closed with 401: ${JSON.stringify(body)}`
    );
    assert.strictEqual(body.error?.message, "Authentication required");
    assert.strictEqual(countBatches(), before, "no batch row may be created anonymously");
  });

  it("resolveEffectiveApiKeyId() resolves a session-only caller (no key) to null, NOT the anonymous sentinel", () => {
    const effective = resolveEffectiveApiKeyId({ apiKeyId: null, isSessionAuth: true }, null);
    assert.strictEqual(
      effective,
      null,
      "a dashboard-session caller with no key must not be folded into the shared anonymous owner " +
        "(that would make session-created rows readable by any anonymous caller)"
    );
  });

  it("tenant isolation: an authenticated tenant's key can never read/delete the anonymous owner's file", () => {
    const anonFile = createFile({
      filename: "anon.jsonl",
      purpose: "batch",
      bytes: 10,
      apiKeyId: ANONYMOUS_OWNER_ID,
    });

    const tenantScope = { isSessionAuth: false, apiKeyId: "tenant-a-real-key-id" };
    assert.strictEqual(
      canAccessOwnedRecord(tenantScope, anonFile.apiKeyId),
      false,
      "an authenticated tenant key must never be authorized against the anonymous owner's file"
    );
  });

  it("tenant isolation: the anonymous owner can never read/delete an authenticated tenant's file", () => {
    const tenantFile = createFile({
      filename: "tenant.jsonl",
      purpose: "batch",
      bytes: 10,
      apiKeyId: "tenant-a-real-key-id",
    });

    const anonScope = { isSessionAuth: false, apiKeyId: ANONYMOUS_OWNER_ID };
    assert.strictEqual(
      canAccessOwnedRecord(anonScope, tenantFile.apiKeyId),
      false,
      "the shared anonymous owner must never be authorized against an authenticated tenant's file"
    );
  });
});
