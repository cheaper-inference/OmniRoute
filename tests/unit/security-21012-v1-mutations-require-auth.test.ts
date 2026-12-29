/**
 * Security regression test for #21012 (Option A):
 * State-mutating `/v1/*` resource routes MUST require authentication (valid API
 * key OR authenticated dashboard session) and fail closed with 401 even when
 * `REQUIRE_API_KEY=false`, while preserving local-first keyless inference.
 *
 * Self-isolating: DATA_DIR points at a fresh temp dir BEFORE any @/lib/db/*
 * module loads.
 */
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT, exportJWK, generateKeyPair, type CryptoKey } from "jose";

const ORIGINAL_REQUIRE_API_KEY = process.env.REQUIRE_API_KEY;
const ORIGINAL_FAL_NATIVE_ENABLED = process.env.FAL_NATIVE_ENABLED;
const ORIGINAL_JWT_SECRET = process.env.JWT_SECRET;

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "security-21012-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "sec-21012-api-secret";
process.env.JWT_SECRET = "sec-21012-jwt-secret";
process.env.REQUIRE_API_KEY = "false";
process.env.FAL_NATIVE_ENABLED = "true";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const {
  createApiKey,
  getApiKeyMetadata,
  resetApiKeyState,
  revokeApiKey,
  setApiKeyExpiry,
  updateApiKeyPermissions,
} = await import("../../src/lib/db/apiKeys.ts");
const { createKeyGroup } = await import("../../src/lib/db/apiKeyGroups.ts");
const { getSsoIdentity, setSsoKeyActive } = await import("../../src/lib/db/ssoIdentities.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const { createFile, getFile, countFiles } = await import("../../src/lib/db/files.ts");
const { createBatch, getBatch, countBatches } = await import("../../src/lib/db/batches.ts");
const { ANONYMOUS_OWNER_ID } = await import("../../src/shared/constants/anonymousOwner.ts");
const {
  AUTHZ_HEADER_AUTH_ID,
  AUTHZ_HEADER_AUTH_KIND,
  AUTHZ_HEADER_PEER_LOCALITY,
  VIA_PROXY_HEADER,
} = await import("../../src/server/authz/headers.ts");
const { clientApiPolicy, isAuthRequiredClientMutation } =
  await import("../../src/server/authz/policies/clientApi.ts");
const { enforceClientApiMutationAuth, enforceClientApiRouteAuth } =
  await import("../../src/shared/utils/clientApiRouteAuth.ts");
const {
  canAccessOwnedRecord,
  resolveAuthenticatedItemScope,
  resolveAuthenticatedMutationScope,
  resolveListScope,
} = await import("../../src/app/api/v1/_helpers/apiKeyScope.ts");

const filesRoute = await import("../../src/app/api/v1/files/route.ts");
const fileByIdRoute = await import("../../src/app/api/v1/files/[id]/route.ts");
const fileContentRoute = await import("../../src/app/api/v1/files/[id]/content/route.ts");
const batchesRoute = await import("../../src/app/api/v1/batches/route.ts");
const batchByIdRoute = await import("../../src/app/api/v1/batches/[id]/route.ts");
const batchCancelRoute = await import("../../src/app/api/v1/batches/[id]/cancel/route.ts");
const batchDeleteCompletedRoute =
  await import("../../src/app/api/v1/batches/delete-completed/route.ts");
const falRunRoute = await import("../../src/app/api/v1/fal/run/route.ts");
const falJobByIdRoute = await import("../../src/app/api/v1/fal/jobs/[id]/route.ts");
const providerVoicesRoute =
  await import("../../src/app/api/v1/providers/[provider]/voices/route.ts");
const providerVoiceByIdRoute =
  await import("../../src/app/api/v1/providers/[provider]/voices/[voiceId]/route.ts");

// Pre-build shared test fixtures BEFORE registering tests (check:test-tla-order).
await updateSettings({ requireLogin: false });
const keyOwner = await createApiKey("sec-21012-owner", "machine-owner", []);
const keyForeign = await createApiKey("sec-21012-foreign", "machine-foreign", []);
const dashboardSessionJwt = await new SignJWT({ authenticated: true, sub: "admin" })
  .setProtectedHeader({ alg: "HS256" })
  .setExpirationTime("1h")
  .sign(new TextEncoder().encode(process.env.JWT_SECRET));
const dashboardCookie = `auth_token=${dashboardSessionJwt}`;

type ErrorEnvelope = { error?: { message?: string; type?: string; code?: string } };

const idParams = (id: string) => ({ params: Promise.resolve({ id }) });

function makeUploadForm(filename = "input.jsonl"): FormData {
  const form = new FormData();
  form.set(
    "file",
    new File([JSON.stringify({ custom_id: "r1" })], filename, { type: "application/jsonl" })
  );
  form.set("purpose", "batch");
  return form;
}

function makePolicyCtx(headers: Headers, method: string, normalizedPath: string) {
  return {
    request: { method, headers, url: `http://localhost${normalizedPath}` },
    classification: {
      routeClass: "CLIENT_API" as const,
      reason: "client_api_v1" as const,
      normalizedPath,
    },
    requestId: "req_sec_21012",
  };
}

function assertUnauthorized(
  res: Response,
  body: ErrorEnvelope,
  expectedMsg: string,
  label: string
) {
  assert.equal(
    res.status,
    401,
    `${label}: expected 401, got ${res.status} (${JSON.stringify(body)})`
  );
  assert.equal(body.error?.message, expectedMsg, `${label}: message mismatch`);
  assert.equal(body.error?.type, "authentication_error", `${label}: buildErrorBody() shape`);
  assert.equal(body.error?.code, "invalid_api_key", `${label}: buildErrorBody() code`);
}

after(() => {
  resetApiKeyState();
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_REQUIRE_API_KEY === undefined) delete process.env.REQUIRE_API_KEY;
  else process.env.REQUIRE_API_KEY = ORIGINAL_REQUIRE_API_KEY;
  if (ORIGINAL_FAL_NATIVE_ENABLED === undefined) delete process.env.FAL_NATIVE_ENABLED;
  else process.env.FAL_NATIVE_ENABLED = ORIGINAL_FAL_NATIVE_ENABLED;
  if (ORIGINAL_JWT_SECRET === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = ORIGINAL_JWT_SECRET;
});

describe("#21012 — unauthenticated state-mutating /v1/* routes fail closed with 401 under REQUIRE_API_KEY=false", () => {
  it("POST /v1/files and DELETE /v1/files/[id] return 401 without modifying state", async () => {
    const ownedFile = createFile({
      bytes: 4,
      filename: "owned-target.jsonl",
      purpose: "batch",
      content: Buffer.from("data"),
      apiKeyId: keyOwner.id,
    });
    const legacyAnonFile = createFile({
      bytes: 4,
      filename: "legacy-anon-target.jsonl",
      purpose: "batch",
      content: Buffer.from("data"),
      apiKeyId: ANONYMOUS_OWNER_ID,
    });
    const beforeFiles = countFiles({});

    const postRes = await filesRoute.POST(
      new Request("http://localhost/api/v1/files", { method: "POST", body: makeUploadForm() })
    );
    assertUnauthorized(
      postRes,
      (await postRes.json()) as ErrorEnvelope,
      "Authentication required",
      "anonymous POST /v1/files"
    );
    assert.equal(countFiles({}), beforeFiles, "no file created on anonymous POST");

    for (const targetId of [ownedFile.id, legacyAnonFile.id, "file-nonexistent"]) {
      const delRes = await fileByIdRoute.DELETE(
        new Request(`http://localhost/api/v1/files/${targetId}`, { method: "DELETE" }),
        idParams(targetId)
      );
      assertUnauthorized(
        delRes,
        (await delRes.json()) as ErrorEnvelope,
        "Authentication required",
        `anonymous DELETE /v1/files/${targetId}`
      );
    }

    assert.ok(getFile(ownedFile.id), "owned file survives anonymous DELETE");
    assert.ok(getFile(legacyAnonFile.id), "legacy anonymous file survives anonymous DELETE");
  });

  it("POST /v1/batches, POST /v1/batches/[id]/cancel, DELETE /v1/batches/[id], and DELETE /v1/batches/delete-completed return 401", async () => {
    const inputFile = createFile({
      bytes: 2,
      filename: "batch-src.jsonl",
      purpose: "batch",
      content: Buffer.from("{}"),
      apiKeyId: ANONYMOUS_OWNER_ID,
    });
    const liveBatch = createBatch({
      endpoint: "/v1/chat/completions",
      completionWindow: "24h",
      inputFileId: inputFile.id,
      status: "validating",
      apiKeyId: ANONYMOUS_OWNER_ID,
    });
    const doneBatch = createBatch({
      endpoint: "/v1/chat/completions",
      completionWindow: "24h",
      inputFileId: inputFile.id,
      status: "completed",
      apiKeyId: ANONYMOUS_OWNER_ID,
    });
    const beforeBatches = countBatches();

    const createRes = await batchesRoute.POST(
      new Request("http://localhost/api/v1/batches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input_file_id: inputFile.id,
          endpoint: "/v1/chat/completions",
          completion_window: "24h",
        }),
      })
    );
    assertUnauthorized(
      createRes,
      (await createRes.json()) as ErrorEnvelope,
      "Authentication required",
      "anonymous POST /v1/batches"
    );
    assert.equal(countBatches(), beforeBatches, "no batch created anonymously");

    const cancelRes = await batchCancelRoute.POST(
      new Request(`http://localhost/api/v1/batches/${liveBatch.id}/cancel`, { method: "POST" }),
      idParams(liveBatch.id)
    );
    assertUnauthorized(
      cancelRes,
      (await cancelRes.json()) as ErrorEnvelope,
      "Authentication required",
      "anonymous POST /v1/batches/[id]/cancel"
    );
    assert.equal(getBatch(liveBatch.id)?.status, "validating", "live batch stays untouched");

    const delRes = await batchByIdRoute.DELETE(
      new Request(`http://localhost/api/v1/batches/${doneBatch.id}`, { method: "DELETE" }),
      idParams(doneBatch.id)
    );
    assertUnauthorized(
      delRes,
      (await delRes.json()) as ErrorEnvelope,
      "Authentication required",
      "anonymous DELETE /v1/batches/[id]"
    );
    assert.ok(getBatch(doneBatch.id), "completed batch survives anonymous DELETE");

    const sweepRes = await batchDeleteCompletedRoute.DELETE(
      new Request("http://localhost/api/v1/batches/delete-completed", { method: "DELETE" })
    );
    assertUnauthorized(
      sweepRes,
      (await sweepRes.json()) as ErrorEnvelope,
      "Authentication required",
      "anonymous DELETE /v1/batches/delete-completed"
    );
    assert.ok(getBatch(doneBatch.id), "completed batch survives anonymous bulk sweep");
  });

  it("mutating /v1/fal/* and /v1/providers/fishaudio/voices* routes return 401 when unauthenticated even with requireLogin=false", async () => {
    const falRunRes = await falRunRoute.POST(
      new Request("http://localhost/api/v1/fal/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ endpoint_id: "fal-ai/fast-sdxl", input: {} }),
      })
    );
    assertUnauthorized(
      falRunRes,
      (await falRunRes.json()) as ErrorEnvelope,
      "Authentication required",
      "anonymous POST /v1/fal/run"
    );

    const falPostJobRes = await falJobByIdRoute.POST(
      new Request("http://localhost/api/v1/fal/jobs/job-missing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: {} }),
      }),
      idParams("job-missing")
    );
    assertUnauthorized(
      falPostJobRes,
      (await falPostJobRes.json()) as ErrorEnvelope,
      "Authentication required",
      "anonymous POST /v1/fal/jobs/[id]"
    );

    const falDelJobRes = await falJobByIdRoute.DELETE(
      new Request("http://localhost/api/v1/fal/jobs/job-missing", { method: "DELETE" }),
      idParams("job-missing")
    );
    assertUnauthorized(
      falDelJobRes,
      (await falDelJobRes.json()) as ErrorEnvelope,
      "Authentication required",
      "anonymous DELETE /v1/fal/jobs/[id]"
    );

    const voiceCreateRes = await providerVoicesRoute.POST(
      new Request("http://localhost/api/v1/providers/fishaudio/voices", {
        method: "POST",
        headers: { "Content-Type": "multipart/form-data; boundary=test" },
      }),
      { params: Promise.resolve({ provider: "fishaudio" }) }
    );
    assertUnauthorized(
      voiceCreateRes,
      (await voiceCreateRes.json()) as ErrorEnvelope,
      "Authentication required",
      "anonymous POST /v1/providers/fishaudio/voices"
    );

    const voicePatchRes = await providerVoiceByIdRoute.PATCH(
      new Request("http://localhost/api/v1/providers/fishaudio/voices/voice-1", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "renamed" }),
      }),
      { params: Promise.resolve({ provider: "fishaudio", voiceId: "voice-1" }) }
    );
    assertUnauthorized(
      voicePatchRes,
      (await voicePatchRes.json()) as ErrorEnvelope,
      "Authentication required",
      "anonymous PATCH /v1/providers/fishaudio/voices/[voiceId]"
    );

    const voiceDeleteRes = await providerVoiceByIdRoute.DELETE(
      new Request("http://localhost/api/v1/providers/fishaudio/voices/voice-1", {
        method: "DELETE",
      }),
      { params: Promise.resolve({ provider: "fishaudio", voiceId: "voice-1" }) }
    );
    assertUnauthorized(
      voiceDeleteRes,
      (await voiceDeleteRes.json()) as ErrorEnvelope,
      "Authentication required",
      "anonymous DELETE /v1/providers/fishaudio/voices/[voiceId]"
    );
  });

  it("invalid API key (Bearer or bare x-api-key) fails closed with 401 even alongside a dashboard session cookie", async () => {
    const origin = "https://client.example";
    for (const headers of [
      { Authorization: "Bearer sk-unknown-invalid", cookie: dashboardCookie, origin },
      { "x-api-key": "sk-unknown-invalid", cookie: dashboardCookie, origin },
    ]) {
      const uploadRes = await filesRoute.POST(
        new Request("http://localhost/api/v1/files", {
          method: "POST",
          headers,
          body: makeUploadForm("bad-key.jsonl"),
        })
      );
      assertUnauthorized(
        uploadRes,
        (await uploadRes.json()) as ErrorEnvelope,
        "Invalid API key",
        `invalid key POST /v1/files (${Object.keys(headers)[0]})`
      );
      assert.equal(uploadRes.headers.get("Access-Control-Allow-Origin"), origin);

      const sweepRes = await batchDeleteCompletedRoute.DELETE(
        new Request("http://localhost/api/v1/batches/delete-completed", {
          method: "DELETE",
          headers,
        })
      );
      assertUnauthorized(
        sweepRes,
        (await sweepRes.json()) as ErrorEnvelope,
        "Invalid API key",
        `invalid key DELETE /v1/batches/delete-completed (${Object.keys(headers)[0]})`
      );
    }
  });
});

describe("#21012 — authenticated API keys and dashboard sessions still work with strict owner scoping", () => {
  it("valid API key (Bearer and bare x-api-key) can upload, create batch, cancel, and delete own resources while foreign key is denied", async () => {
    for (const [label, ownerHeaders] of [
      ["Bearer", { Authorization: `Bearer ${keyOwner.key}` }],
      ["x-api-key", { "x-api-key": keyOwner.key }],
    ] as const) {
      const uploadRes = await filesRoute.POST(
        new Request("http://localhost/api/v1/files", {
          method: "POST",
          headers: ownerHeaders,
          body: makeUploadForm(`${label}-owned.jsonl`),
        })
      );
      assert.equal(uploadRes.status, 200, `${label}: upload succeeds`);
      const uploaded = (await uploadRes.json()) as { id: string };
      assert.equal(getFile(uploaded.id)?.apiKeyId, keyOwner.id);

      const createRes = await batchesRoute.POST(
        new Request("http://localhost/api/v1/batches", {
          method: "POST",
          headers: { "Content-Type": "application/json", ...ownerHeaders },
          body: JSON.stringify({
            input_file_id: uploaded.id,
            endpoint: "/v1/chat/completions",
            completion_window: "24h",
          }),
        })
      );
      assert.equal(createRes.status, 200, `${label}: batch create succeeds`);
      const batch = (await createRes.json()) as { id: string };
      assert.equal(getBatch(batch.id)?.apiKeyId, keyOwner.id);

      // Foreign key cannot cancel or delete owner's resources.
      const foreignCancel = await batchCancelRoute.POST(
        new Request(`http://localhost/api/v1/batches/${batch.id}/cancel`, {
          method: "POST",
          headers: { Authorization: `Bearer ${keyForeign.key}` },
        }),
        idParams(batch.id)
      );
      assert.equal(foreignCancel.status, 404, `${label}: foreign key cannot cancel batch`);

      const ownCancel = await batchCancelRoute.POST(
        new Request(`http://localhost/api/v1/batches/${batch.id}/cancel`, {
          method: "POST",
          headers: ownerHeaders,
        }),
        idParams(batch.id)
      );
      assert.equal(ownCancel.status, 200, `${label}: owner can cancel batch`);
      assert.equal(getBatch(batch.id)?.status, "cancelling");

      const foreignDelete = await fileByIdRoute.DELETE(
        new Request(`http://localhost/api/v1/files/${uploaded.id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${keyForeign.key}` },
        }),
        idParams(uploaded.id)
      );
      assert.equal(foreignDelete.status, 404, `${label}: foreign key cannot delete file`);

      const ownDelete = await fileByIdRoute.DELETE(
        new Request(`http://localhost/api/v1/files/${uploaded.id}`, {
          method: "DELETE",
          headers: ownerHeaders,
        }),
        idParams(uploaded.id)
      );
      assert.equal(ownDelete.status, 200, `${label}: owner can delete own file`);
    }
  });

  it("authenticated dashboard session (no API key) continues to work across file and batch mutations", async () => {
    const sessionHeaders = { cookie: dashboardCookie };

    const uploadRes = await filesRoute.POST(
      new Request("http://localhost/api/v1/files", {
        method: "POST",
        headers: sessionHeaders,
        body: makeUploadForm("dashboard-upload.jsonl"),
      })
    );
    assert.equal(uploadRes.status, 200, "dashboard session upload succeeds");
    const uploaded = (await uploadRes.json()) as { id: string };
    assert.equal(
      getFile(uploaded.id)?.apiKeyId,
      null,
      "session upload stores null owner, not anon sentinel"
    );

    const createRes = await batchesRoute.POST(
      new Request("http://localhost/api/v1/batches", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...sessionHeaders },
        body: JSON.stringify({
          input_file_id: uploaded.id,
          endpoint: "/v1/chat/completions",
          completion_window: "24h",
        }),
      })
    );
    assert.equal(createRes.status, 200, "dashboard session batch creation succeeds");
    const batch = (await createRes.json()) as { id: string };

    const cancelRes = await batchCancelRoute.POST(
      new Request(`http://localhost/api/v1/batches/${batch.id}/cancel`, {
        method: "POST",
        headers: sessionHeaders,
      }),
      idParams(batch.id)
    );
    assert.equal(cancelRes.status, 200, "dashboard session batch cancel succeeds");

    const deleteRes = await fileByIdRoute.DELETE(
      new Request(`http://localhost/api/v1/files/${uploaded.id}`, {
        method: "DELETE",
        headers: sessionHeaders,
      }),
      idParams(uploaded.id)
    );
    assert.equal(deleteRes.status, 200, "dashboard session file delete succeeds");
  });
});

describe("#21012 — clientApiPolicy rejects anonymous resource mutations while keeping keyless local inference intact", () => {
  it("clientApiPolicy rejects anonymous and invalid-key resource mutations under REQUIRE_API_KEY=false", async () => {
    const protectedMutations: Array<[string, string]> = [
      ["POST", "/api/v1/files"],
      ["POST", "/api/v1/FILES"],
      ["DELETE", "/api/v1/files/file-123"],
      ["POST", "/api/v1/batches"],
      ["POST", "/api/v1/batches/batch_123/cancel"],
      ["DELETE", "/api/v1/batches/batch_123"],
      ["DELETE", "/api/v1/batches/delete-completed"],
      ["POST", "/api/v1/fal/run"],
      ["POST", "/api/v1/fal/jobs/job-123"],
      ["DELETE", "/api/v1/fal/jobs/job-123"],
      ["POST", "/api/v1/providers/fishaudio/voices"],
      ["PATCH", "/api/v1/providers/fishaudio/voices/v1"],
      ["DELETE", "/api/v1/providers/fishaudio/voices/v1"],
    ];

    for (const [method, routePath] of protectedMutations) {
      assert.equal(isAuthRequiredClientMutation(routePath, method), true, `${method} ${routePath}`);

      const anonOut = await clientApiPolicy.evaluate(
        makePolicyCtx(new Headers(), method, routePath)
      );
      assert.equal(anonOut.allow, false, `anonymous ${method} ${routePath} must be rejected`);
      if (!anonOut.allow) {
        assert.equal(anonOut.status, 401);
        assert.equal(anonOut.code, "AUTH_002");
      }

      const badKeyOut = await clientApiPolicy.evaluate(
        makePolicyCtx(
          new Headers({ authorization: "Bearer sk-bogus-key-not-valid" }),
          method,
          routePath
        )
      );
      assert.equal(badKeyOut.allow, false, `invalid key ${method} ${routePath} must be rejected`);
      if (!badKeyOut.allow) {
        assert.equal(badKeyOut.status, 401);
        assert.equal(badKeyOut.code, "AUTH_002");
      }

      const validKeyOut = await clientApiPolicy.evaluate(
        makePolicyCtx(new Headers({ authorization: `Bearer ${keyOwner.key}` }), method, routePath)
      );
      assert.equal(validKeyOut.allow, true, `valid key ${method} ${routePath} must be allowed`);

      const sessionOut = await clientApiPolicy.evaluate(
        makePolicyCtx(new Headers({ cookie: dashboardCookie }), method, routePath)
      );
      assert.equal(
        sessionOut.allow,
        true,
        `dashboard session ${method} ${routePath} must be allowed`
      );
    }
  });

  it("local-first keyless inference routes stay allowed anonymously under REQUIRE_API_KEY=false", async () => {
    const inferenceRoutes: Array<[string, string]> = [
      ["POST", "/api/v1/chat/completions"],
      ["POST", "/api/v1/messages"],
      ["POST", "/api/v1/responses"],
      ["POST", "/api/v1/embeddings"],
      ["GET", "/api/v1/models"],
    ];

    for (const [method, routePath] of inferenceRoutes) {
      assert.equal(
        isAuthRequiredClientMutation(routePath, method),
        false,
        `${method} ${routePath} must remain open for local keyless inference`
      );
      const out = await clientApiPolicy.evaluate(makePolicyCtx(new Headers(), method, routePath));
      assert.equal(out.allow, true, `anonymous ${method} ${routePath} must still be admitted`);
      if (out.allow) {
        assert.equal(out.subject.kind, "anonymous");
        assert.equal(out.subject.id, "local");
      }
    }
  });
});

describe("#21012 — revoked manage key reactivated via isActive=true cannot leak manage scopes under REQUIRE_API_KEY=false", () => {
  it("rejects bare x-api-key when a revoked manage key has isActive toggled back to true while preserving active bare manage keys", async () => {
    const victimFile = createFile({
      bytes: 11,
      filename: "victim-secret.jsonl",
      purpose: "batch",
      content: Buffer.from("victim-data"),
      apiKeyId: keyOwner.id,
    });
    const victimBatch = createBatch({
      endpoint: "/v1/chat/completions",
      completionWindow: "24h",
      inputFileId: victimFile.id,
      status: "completed",
      apiKeyId: keyOwner.id,
    });

    const revokedManage = await createApiKey("sec-21012-revoked-manage", "machine-rev-mgr", [
      "manage",
    ]);
    assert.equal(await revokeApiKey(revokedManage.id), true);
    // Toggling isActive back to true leaves revoked_at intact in SQLite.
    await updateApiKeyPermissions(revokedManage.id, { isActive: true });
    const meta = await getApiKeyMetadata(revokedManage.key, { bypassCache: true });
    assert.equal(meta?.isActive, true);
    assert.ok(meta?.revokedAt, "revokedAt must remain populated after isActive=true");

    const bareRevokedHeaders = { "x-api-key": revokedManage.key };

    const getFileRes = await fileByIdRoute.GET(
      new Request(`http://localhost/api/v1/files/${victimFile.id}`, {
        headers: bareRevokedHeaders,
      }),
      idParams(victimFile.id)
    );
    assert.equal(getFileRes.status, 403, "revoked manage key cannot read foreign file metadata");
    assert.equal(((await getFileRes.json()) as { id?: string }).id, undefined);

    const getContentRes = await fileContentRoute.GET(
      new Request(`http://localhost/api/v1/files/${victimFile.id}/content`, {
        headers: bareRevokedHeaders,
      }),
      idParams(victimFile.id)
    );
    assert.equal(getContentRes.status, 403, "revoked manage key cannot download foreign file");

    const getBatchRes = await batchByIdRoute.GET(
      new Request(`http://localhost/api/v1/batches/${victimBatch.id}`, {
        headers: bareRevokedHeaders,
      }),
      idParams(victimBatch.id)
    );
    assert.equal(getBatchRes.status, 403, "revoked manage key cannot read foreign batch");

    const listFilesRes = await filesRoute.GET(
      new Request("http://localhost/api/v1/files?limit=100", { headers: bareRevokedHeaders })
    );
    assert.equal(listFilesRes.status, 403, "revoked manage key cannot list files");

    const listBatchesRes = await batchesRoute.GET(
      new Request("http://localhost/api/v1/batches?limit=100", { headers: bareRevokedHeaders })
    );
    assert.equal(listBatchesRes.status, 403, "revoked manage key cannot list batches");

    const deleteFileRes = await fileByIdRoute.DELETE(
      new Request(`http://localhost/api/v1/files/${victimFile.id}`, {
        method: "DELETE",
        headers: bareRevokedHeaders,
      }),
      idParams(victimFile.id)
    );
    assert.equal(deleteFileRes.status, 403, "revoked manage key cannot delete foreign file");
    assert.ok(getFile(victimFile.id), "victim file survives revoked manage key");

    const deleteBatchRes = await batchByIdRoute.DELETE(
      new Request(`http://localhost/api/v1/batches/${victimBatch.id}`, {
        method: "DELETE",
        headers: bareRevokedHeaders,
      }),
      idParams(victimBatch.id)
    );
    assert.equal(deleteBatchRes.status, 403, "revoked manage key cannot delete foreign batch");
    assert.ok(getBatch(victimBatch.id), "victim batch survives revoked manage key");

    // Defense-in-depth: scope helpers themselves reject revokedAt fallback metadata directly.
    const emptyScope = {
      apiKey: null,
      apiKeyId: null,
      apiKeyMetadata: null,
      keyState: "none" as const,
      rejection: null,
      isSessionAuth: false,
    };
    const revokedPolicy = {
      apiKey: revokedManage.key,
      apiKeyInfo: {
        id: revokedManage.id,
        scopes: ["manage"],
        isActive: true,
        isBanned: false,
        revokedAt: meta?.revokedAt ?? new Date().toISOString(),
      },
    };
    const itemResult = resolveAuthenticatedItemScope(emptyScope, revokedPolicy);
    assert.equal(itemResult.ok, false, "resolveAuthenticatedItemScope rejects revoked fallback");
    if (itemResult.ok === false) assert.equal(itemResult.response.status, 401);

    const mutResult = resolveAuthenticatedMutationScope(emptyScope, revokedPolicy);
    assert.equal(mutResult.ok, false, "resolveAuthenticatedMutationScope rejects revoked fallback");
    if (mutResult.ok === false) assert.equal(mutResult.response.status, 401);

    const listResult = resolveListScope(emptyScope, revokedPolicy);
    assert.equal(listResult.mode, "rejected", "resolveListScope rejects revoked fallback");

    assert.equal(
      canAccessOwnedRecord(
        {
          isSessionAuth: false,
          apiKeyId: null,
          apiKeyMetadata: revokedPolicy.apiKeyInfo,
        },
        keyOwner.id
      ),
      false,
      "canAccessOwnedRecord must never grant manage scope to revoked metadata"
    );

    // Valid (unrevoked) bare x-api-key manage keys keep instance-wide read support.
    const activeManage = await createApiKey("sec-21012-active-manage", "machine-act-mgr", [
      "manage",
    ]);
    const validFileRes = await fileByIdRoute.GET(
      new Request(`http://localhost/api/v1/files/${victimFile.id}`, {
        headers: { "x-api-key": activeManage.key },
      }),
      idParams(victimFile.id)
    );
    assert.equal(validFileRes.status, 200, "active bare manage key keeps file access");

    const validBatchRes = await batchByIdRoute.GET(
      new Request(`http://localhost/api/v1/batches/${victimBatch.id}`, {
        headers: { "x-api-key": activeManage.key },
      }),
      idParams(victimBatch.id)
    );
    assert.equal(validBatchRes.status, 200, "active bare manage key keeps batch access");
  });
});

describe("#21012 — verified SSO identities (sso_user) work through enforceClientApiMutationAuth", () => {
  // The route guard re-verifies the bearer behind every sso_user stamp, so a stamp alone is never
  // trusted. A local RSA key signs OIDC tokens and a stubbed fetch serves discovery + JWKS.
  const ssoIssuer = "https://auth.example.com/realms/sec-21012";
  const ssoJwksUri = `${ssoIssuer}/certs`;
  const ssoAudience = "omniroute-sec-21012";
  const ssoRole = "sec-21012-sso";
  const ssoKid = "sec-21012-key";
  const realFetch = globalThis.fetch;
  let ssoSigningKey: CryptoKey;

  async function mintSsoToken(sub: string): Promise<string> {
    return new SignJWT({ realm_access: { roles: [ssoRole] } })
      .setProtectedHeader({ alg: "RS256", kid: ssoKid, typ: "at+jwt" })
      .setIssuer(ssoIssuer)
      .setAudience(ssoAudience)
      .setSubject(sub)
      .setIssuedAt()
      .setExpirationTime("5m")
      .sign(ssoSigningKey);
  }

  function voicesPost(headers: Record<string, string>): Request {
    return new Request("http://localhost/api/v1/providers/fishaudio/voices", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify({}),
    });
  }

  async function assertInvalidKey(req: Request, label: string) {
    const res = await enforceClientApiMutationAuth(req);
    assert.ok(res, `${label} must fail closed`);
    assertUnauthorized(res, (await res.json()) as ErrorEnvelope, "Invalid API key", label);
  }

  before(async () => {
    const pair = await generateKeyPair("RS256", { extractable: true });
    ssoSigningKey = pair.privateKey;
    const publicJwk = {
      ...(await exportJWK(pair.publicKey)),
      kid: ssoKid,
      alg: "RS256",
      use: "sig",
    };
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
      if (url === `${ssoIssuer}/.well-known/openid-configuration`) {
        return new Response(JSON.stringify({ issuer: ssoIssuer, jwks_uri: ssoJwksUri }), {
          status: 200,
        });
      }
      if (url === ssoJwksUri) {
        return new Response(JSON.stringify({ keys: [publicJwk] }), { status: 200 });
      }
      throw new Error(`Unexpected fetch in test: ${url}`);
    }) as typeof fetch;
    const group = createKeyGroup("sec-21012-sso-group", "OIDC SSO test group");
    await updateSettings({
      entraSsoEnabled: false,
      oidcInferenceEnabled: true,
      oidcInferenceIssuer: ssoIssuer,
      oidcInferenceAudience: ssoAudience,
      oidcInferenceAllowedAzp: [],
      oidcInferenceRoleMappings: [{ role: ssoRole, keyGroupId: group.id }],
      oidcInferenceDefaultKeyGroupId: null,
    });
    invalidateDbCache("settings");
  });

  after(async () => {
    globalThis.fetch = realFetch;
    await updateSettings({ oidcInferenceEnabled: false });
    invalidateDbCache("settings");
  });

  it("admits a re-verified sso_user bearer while rejecting forged stamps and unknown, deactivated, expired, and revoked SSO credentials", async () => {
    const jwt = await mintSsoToken("sec-21012-sso-active");
    const verified = await clientApiPolicy.evaluate(
      makePolicyCtx(
        new Headers({ Authorization: `Bearer ${jwt}` }),
        "POST",
        "/api/v1/providers/fishaudio/voices"
      ) as never
    );
    assert.equal(verified.allow, true, JSON.stringify(verified));
    if (!verified.allow) return;
    assert.equal(verified.subject.kind, "sso_user");
    const oid = verified.subject.id;
    const identity = getSsoIdentity(oid);
    assert.ok(identity, "SSO identity provisioned on first verification");
    const stamp = { [AUTHZ_HEADER_AUTH_KIND]: "sso_user", [AUTHZ_HEADER_AUTH_ID]: oid };

    for (const headers of [
      { Authorization: `Bearer ${jwt}`, ...stamp },
      { Authorization: `Bearer ${jwt}`, "x-api-key": jwt, ...stamp },
    ]) {
      const req = voicesPost(headers);
      assert.equal(
        await enforceClientApiMutationAuth(req),
        null,
        "verified sso_user must pass enforceClientApiMutationAuth"
      );

      // Route-level proof: Fish Audio voice POST advances past auth to multipart validation (400, not 401).
      const voiceRes = await providerVoicesRoute.POST(req, {
        params: Promise.resolve({ provider: "fishaudio" }),
      });
      assert.equal(voiceRes.status, 400, "SSO user reaches Fish Audio handler past mutation guard");

      // Route-level proof: FAL POST advances past auth to payload validation (400, not 401).
      const falRes = await falRunRoute.POST(
        new Request("http://localhost/api/v1/fal/run", {
          method: "POST",
          headers: { "Content-Type": "application/json", ...headers },
          body: JSON.stringify({}),
        })
      );
      assert.equal(falRes.status, 400, "SSO user reaches FAL handler past mutation guard");
    }

    // enforceClientApiRouteAuth also accepts verified sso_user even under REQUIRE_API_KEY=true.
    const prevRequireKey = process.env.REQUIRE_API_KEY;
    process.env.REQUIRE_API_KEY = "true";
    try {
      const routeAuthResult = await enforceClientApiRouteAuth(
        new Request("http://localhost/api/v1/providers/fishaudio/voices", {
          method: "GET",
          headers: { Authorization: `Bearer ${jwt}`, ...stamp },
        })
      );
      assert.equal(routeAuthResult, null, "verified sso_user passes enforceClientApiRouteAuth");
    } finally {
      if (prevRequireKey === undefined) delete process.env.REQUIRE_API_KEY;
      else process.env.REQUIRE_API_KEY = prevRequireKey;
    }

    // A stamp its bearer does not back is forged: no bearer, an unverifiable JWT, or another subject.
    const fakeJwt = "eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJzZWMtMjEwMTIifQ.signature";
    await assertInvalidKey(voicesPost(stamp), "sso_user stamp without a bearer");
    await assertInvalidKey(
      voicesPost({ Authorization: `Bearer ${fakeJwt}`, ...stamp }),
      "sso_user stamp over an unverifiable JWT"
    );
    await assertInvalidKey(
      voicesPost({
        Authorization: `Bearer ${jwt}`,
        [AUTHZ_HEADER_AUTH_KIND]: "sso_user",
        [AUTHZ_HEADER_AUTH_ID]: "oid-never-provisioned",
      }),
      "unknown sso_user oid"
    );

    // Without the sso_user stamp, an unverifiable JWT is rejected as an invalid API key.
    await assertInvalidKey(voicesPost({ Authorization: `Bearer ${fakeJwt}` }), "unstamped JWT");

    const verifiedHeaders = { Authorization: `Bearer ${jwt}`, ...stamp };

    // Deactivated shadow key fails closed with 401.
    setSsoKeyActive(identity.apiKeyId, false);
    await assertInvalidKey(voicesPost(verifiedHeaders), "deactivated sso shadow key");

    // Reactivate then expire shadow key -> fails closed with 401.
    setSsoKeyActive(identity.apiKeyId, true);
    await setApiKeyExpiry(identity.apiKeyId, new Date(Date.now() - 60_000).toISOString());
    await assertInvalidKey(voicesPost(verifiedHeaders), "expired sso shadow key");

    // Clear expiry then revoke shadow key -> fails closed with 401.
    await setApiKeyExpiry(identity.apiKeyId, null);
    await revokeApiKey(identity.apiKeyId);
    await assertInvalidKey(voicesPost(verifiedHeaders), "revoked sso shadow key");
  });
});

describe("#22363 — a direct loopback caller keeps keyless resource mutations under REQUIRE_API_KEY=false", () => {
  function peerPolicyCtx(headers: Headers, method: string, normalizedPath: string, ip: string) {
    const ctx = makePolicyCtx(headers, method, normalizedPath);
    return { ...ctx, request: { ...ctx.request, ip } };
  }

  it("clientApiPolicy admits a keyless loopback mutation and keeps rejecting LAN, proxied and REQUIRE_API_KEY=true callers", async () => {
    const mutations: Array<[string, string]> = [
      ["POST", "/api/v1/files"],
      ["DELETE", "/api/v1/batches/batch_123"],
      ["POST", "/api/v1/fal/run"],
      ["POST", "/api/v1/providers/fishaudio/voices"],
    ];
    for (const [method, routePath] of mutations) {
      const loopbackOut = await clientApiPolicy.evaluate(
        peerPolicyCtx(new Headers(), method, routePath, "127.0.0.1")
      );
      assert.equal(loopbackOut.allow, true, `loopback ${method} ${routePath} must be admitted`);
      if (loopbackOut.allow) assert.equal(loopbackOut.subject.kind, "anonymous");

      const lanOut = await clientApiPolicy.evaluate(
        peerPolicyCtx(new Headers(), method, routePath, "192.168.1.20")
      );
      assert.equal(lanOut.allow, false, `LAN ${method} ${routePath} must be rejected`);
    }

    const previousToken = process.env.OMNIROUTE_PEER_STAMP_TOKEN;
    process.env.OMNIROUTE_PEER_STAMP_TOKEN = "sec-22363-stamp";
    try {
      const proxiedOut = await clientApiPolicy.evaluate(
        peerPolicyCtx(
          new Headers({ [VIA_PROXY_HEADER]: "sec-22363-stamp|1" }),
          "POST",
          "/api/v1/files",
          "127.0.0.1"
        )
      );
      assert.equal(proxiedOut.allow, false, "a loopback socket behind a reverse proxy is remote");
    } finally {
      if (previousToken === undefined) delete process.env.OMNIROUTE_PEER_STAMP_TOKEN;
      else process.env.OMNIROUTE_PEER_STAMP_TOKEN = previousToken;
    }

    process.env.REQUIRE_API_KEY = "true";
    try {
      const strictOut = await clientApiPolicy.evaluate(
        peerPolicyCtx(new Headers(), "POST", "/api/v1/files", "127.0.0.1")
      );
      assert.equal(strictOut.allow, false, "REQUIRE_API_KEY=true still needs a key on loopback");
    } finally {
      process.env.REQUIRE_API_KEY = "false";
    }
  });

  it("routes keep the anonymous owner for a stamped loopback caller and fail closed otherwise", async () => {
    const loopback = { [AUTHZ_HEADER_PEER_LOCALITY]: "loopback" };
    const postRes = await filesRoute.POST(
      new Request("http://localhost/api/v1/files", {
        method: "POST",
        headers: loopback,
        body: makeUploadForm("loopback-upload.jsonl"),
      })
    );
    assert.equal(postRes.status, 200, "loopback upload succeeds");
    const uploaded = (await postRes.json()) as { id: string };
    assert.equal(getFile(uploaded.id)?.apiKeyId, ANONYMOUS_OWNER_ID);

    const readRes = await fileByIdRoute.GET(
      new Request(`http://localhost/api/v1/files/${uploaded.id}`, { headers: loopback }),
      idParams(uploaded.id)
    );
    assert.equal(readRes.status, 200, "the loopback caller reads its own upload");

    const unstampedRead = await fileByIdRoute.GET(
      new Request(`http://localhost/api/v1/files/${uploaded.id}`),
      idParams(uploaded.id)
    );
    assert.equal(unstampedRead.status, 404, "an unstamped anonymous read stays denied");

    const remoteRes = await filesRoute.POST(
      new Request("http://localhost/api/v1/files", {
        method: "POST",
        headers: { [AUTHZ_HEADER_PEER_LOCALITY]: "remote" },
        body: makeUploadForm("remote-upload.jsonl"),
      })
    );
    assertUnauthorized(
      remoteRes,
      (await remoteRes.json()) as ErrorEnvelope,
      "Authentication required",
      "remote anonymous POST /v1/files"
    );

    assert.equal(
      await enforceClientApiMutationAuth(
        new Request("http://localhost/api/v1/fal/run", { method: "POST", headers: loopback })
      ),
      null
    );
    const remoteFal = await enforceClientApiMutationAuth(
      new Request("http://localhost/api/v1/fal/run", {
        method: "POST",
        headers: { [AUTHZ_HEADER_PEER_LOCALITY]: "remote" },
      })
    );
    assert.equal(remoteFal?.status, 401);

    process.env.REQUIRE_API_KEY = "true";
    try {
      const strictRes = await filesRoute.POST(
        new Request("http://localhost/api/v1/files", {
          method: "POST",
          headers: loopback,
          body: makeUploadForm("strict-upload.jsonl"),
        })
      );
      assert.equal(strictRes.status, 401, "REQUIRE_API_KEY=true needs a key on loopback too");
    } finally {
      process.env.REQUIRE_API_KEY = "false";
    }
  });
});
