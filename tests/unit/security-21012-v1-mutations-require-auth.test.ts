/**
 * Security regression test for #21012 (Option A):
 * State-mutating `/v1/*` resource routes MUST require authentication (valid API
 * key OR authenticated dashboard session) and fail closed with 401 even when
 * `REQUIRE_API_KEY=false`, while preserving local-first keyless inference.
 *
 * Self-isolating: DATA_DIR points at a fresh temp dir BEFORE any @/lib/db/*
 * module loads.
 */
import { describe, it, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";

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
const { createApiKey, resetApiKeyState } = await import("../../src/lib/db/apiKeys.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { createFile, getFile, countFiles } = await import("../../src/lib/db/files.ts");
const { createBatch, getBatch, countBatches } = await import("../../src/lib/db/batches.ts");
const { ANONYMOUS_OWNER_ID } = await import("../../src/shared/constants/anonymousOwner.ts");
const { clientApiPolicy, isAuthRequiredClientMutation } =
  await import("../../src/server/authz/policies/clientApi.ts");

const filesRoute = await import("../../src/app/api/v1/files/route.ts");
const fileByIdRoute = await import("../../src/app/api/v1/files/[id]/route.ts");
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
