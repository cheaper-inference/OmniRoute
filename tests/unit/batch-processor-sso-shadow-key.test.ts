/**
 * Batch items owned by an SSO identity must dispatch with that user's
 * shadow-key credential.
 *
 * `getApiKeyById()` redacts SSO secrets (`redactSsoSecret`) — a documented
 * security invariant. Before the fix, the batch worker resolved the owner key
 * only through that helper, so an SSO-owned batch dispatched every item with
 * no Authorization at all: 401 across the board with REQUIRE_API_KEY on,
 * anonymous inference (no group/budget policy, no attribution) with it off.
 * The worker must resolve the shadow secret through the same
 * lifecycle-checked path the policy layer uses, without weakening public
 * redaction — and a deprovisioned user's batch must still fail closed.
 */
import { after, before, beforeEach, describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT, exportJWK, generateKeyPair, type CryptoKey } from "jose";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-batch-sso-shadow-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "batch-sso-shadow-test-secret";
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-batch-sso-shadow-key-0001";

const ISSUER = "https://auth.example.com/realms/batch";
const DISCOVERY_URL = `${ISSUER}/.well-known/openid-configuration`;
const JWKS_URI = `${ISSUER}/protocol/openid-connect/certs`;
const AUDIENCE = "omniroute-inference";
const KID = "batch-sso-key";
const ENTRA_TENANT = "0f138355-4f40-4d38-b6bd-c2bf7b64b937";
const ENTRA_GROUP = "13e77712-e05b-4a28-b661-1e6ee521708a";
const ENTRA_USER = "56ab45d2-583f-457d-ad4f-b8fea708a10b";
const ENTRA_ISSUER = `https://login.microsoftonline.com/${ENTRA_TENANT}/v2.0`;

const realFetch = globalThis.fetch;
let signingKey: CryptoKey;
let jwksKeys: Record<string, unknown>[];

const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const { addGroupPermission, createKeyGroup, removeKeyFromGroup } =
  await import("../../src/lib/db/apiKeyGroups.ts");
const { createFile, getFileContent } = await import("../../src/lib/db/files.ts");
const { getBatch, createBatch } = await import("../../src/lib/db/batches.ts");
const { getSsoIdentity, getSsoShadowSecret, setSsoKeyActive } =
  await import("../../src/lib/db/ssoIdentities.ts");
const { createApiKey, getApiKeyById } = await import("../../src/lib/db/apiKeys.ts");
const { evaluateOidcInferenceAuth, resetOidcInferenceResolutionCache, oidcInferenceIdentityKey } =
  await import("../../src/server/authz/oidcInference/evaluate.ts");
const { resetOidcDiscoveryCache } = await import("../../src/server/authz/oidcInference/config.ts");
const { evaluateSsoAuth } = await import("../../src/server/authz/entra/evaluate.ts");
const { entraJwksUri } = await import("../../src/server/authz/entra/config.ts");
const { dispatch } = await import("../../src/lib/batches/dispatch.ts");
const { enforceApiKeyPolicy } = await import("../../src/shared/utils/apiKeyPolicy.ts");
const batchProcessor = await import("../../open-sse/services/batchProcessor.ts");

function installFetchStub(): void {
  globalThis.fetch = async (input, init) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    if (url === DISCOVERY_URL) {
      return new Response(
        JSON.stringify({
          issuer: ISSUER,
          authorization_endpoint: `${ISSUER}/protocol/openid-connect/auth`,
          token_endpoint: `${ISSUER}/protocol/openid-connect/token`,
          jwks_uri: JWKS_URI,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
    if (url === JWKS_URI || url === entraJwksUri(ENTRA_TENANT)) {
      return new Response(JSON.stringify({ keys: jwksKeys }), {
        status: 200,
        headers: { "Content-Type": "application/json" } as Record<string, string>,
      });
    }
    if (new URL(url).pathname === "/v1/moderations") {
      // Exercise the real worker's Bearer dispatch through the endpoint's model policy.
      const request = new Request(input, init);
      const { model } = (await request.clone().json()) as { model: string };
      const policy = await enforceApiKeyPolicy(request, model);
      assert.ok(policy.apiKeyInfo, "dispatch must resolve the batch owner's key");
      return policy.rejection ?? Response.json({ results: [] });
    }
    throw new Error(`Unexpected fetch in test: ${url}`);
  };
}

async function mintToken(sub: string): Promise<string> {
  return new SignJWT({
    iss: ISSUER,
    aud: AUDIENCE,
    sub,
    preferred_username: "batch-user",
    typ: "Bearer",
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 300,
    realm_access: { roles: ["omniroute"] },
  })
    .setProtectedHeader({ alg: "RS256", kid: KID, typ: "JWT" })
    .sign(signingKey);
}

let keyGroupId: string;

before(async () => {
  const pair = await generateKeyPair("RS256", { extractable: true });
  signingKey = pair.privateKey;
  const publicJwk = await exportJWK(pair.publicKey);
  jwksKeys = [{ ...publicJwk, kid: KID, alg: "RS256", use: "sig" }];
  installFetchStub();

  keyGroupId = createKeyGroup("batch-sso-group", "role omniroute").id;
  addGroupPermission(keyGroupId, "omni-moderation-latest", "allow");
  await updateSettings({
    oidcInferenceEnabled: true,
    oidcInferenceIssuer: ISSUER,
    oidcInferenceAudience: AUDIENCE,
    oidcInferenceRoleMappings: [{ role: "omniroute", keyGroupId }],
    oidcInferenceDefaultKeyGroupId: null,
  });
  invalidateDbCache("settings");
});

beforeEach(() => {
  mock.restoreAll();
  resetOidcInferenceResolutionCache();
  resetOidcDiscoveryCache();
});

after(() => {
  mock.restoreAll();
  globalThis.fetch = realFetch;
  batchProcessor.stopBatchProcessor?.();
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

const BATCH_ITEM = {
  method: "POST",
  url: "/v1/chat/completions",
  body: { model: "gpt-4", messages: [{ role: "user", content: "hi" }] },
};

async function seedSsoOwnedBatch(sub: string): Promise<string> {
  const verdict = await evaluateOidcInferenceAuth(await mintToken(sub));
  assert.ok(verdict.ok, "SSO auth must succeed to seed a shadow key");
  const identity = getSsoIdentity(oidcInferenceIdentityKey(ISSUER, sub));
  assert.ok(identity, "identity must be provisioned");
  return seedBatch(identity.apiKeyId, BATCH_ITEM.url, [BATCH_ITEM]);
}

async function seedBatch(apiKeyId: string, endpoint: string, items: object[]): Promise<string> {
  const content = Buffer.from(items.map((item) => JSON.stringify(item)).join("\n") + "\n");
  const file = await createFile({
    bytes: content.length,
    filename: "batch_input.jsonl",
    purpose: "batch_input",
    content,
  });
  const batch = await createBatch({
    endpoint,
    status: "validating",
    apiKeyId,
    inputFileId: file.id,
    completionWindow: "24h",
  });
  return batch.id;
}

async function runBatchToCompletion(batchId: string): Promise<void> {
  await batchProcessor.processPendingBatches();
  for (let i = 0; i < 80; i++) {
    const b = await getBatch(batchId);
    if (b?.status === "completed" || b?.status === "failed") return;
    await new Promise((r) => setTimeout(r, 50));
  }
  throw new Error("batch did not finish within timeout");
}

function okResponse(): Response {
  return new Response(
    JSON.stringify({
      id: "chatcmpl-batch",
      choices: [{ message: { content: "hello" } }],
      usage: { prompt_tokens: 10, completion_tokens: 5 },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

describe("batch worker resolves SSO shadow credentials", () => {
  it("dispatches SSO-owned batch items with the shadow-key credential", async () => {
    const batchId = await seedSsoOwnedBatch("batch-sso-user");
    const identity = getSsoIdentity(oidcInferenceIdentityKey(ISSUER, "batch-sso-user"))!;
    const expectedSecret = getSsoShadowSecret(identity.oid);
    assert.ok(expectedSecret, "shadow secret must resolve for a live identity");

    // Public redaction contract stays intact in the same scenario.
    const redacted = await getApiKeyById(identity.apiKeyId);
    assert.equal((redacted as { key?: string }).key, "");

    let capturedApiKey: string | null | undefined;
    mock.method(dispatch, "dispatchBatchApiRequest", async (args: { apiKey?: string }) => {
      capturedApiKey = args?.apiKey;
      return okResponse();
    });

    await runBatchToCompletion(batchId);

    assert.equal(capturedApiKey, expectedSecret);
    const finished = await getBatch(batchId);
    assert.equal(finished?.status, "completed");
  });

  it("fails closed after the shadow key is deactivated (no credential escapes)", async () => {
    const batchId = await seedSsoOwnedBatch("deprovisioned-user");
    const identity = getSsoIdentity(oidcInferenceIdentityKey(ISSUER, "deprovisioned-user"))!;
    setSsoKeyActive(identity.apiKeyId, false);
    assert.equal(getSsoShadowSecret(identity.oid), null);

    let capturedApiKey: string | null | undefined = "unset";
    mock.method(dispatch, "dispatchBatchApiRequest", async (args: { apiKey?: string }) => {
      capturedApiKey = args?.apiKey;
      return okResponse();
    });

    await runBatchToCompletion(batchId);

    assert.ok(!capturedApiKey, "deprovisioned identity must not yield a credential");
  });
});

describe("batch worker applies model permissions for SSO shadow keys", () => {
  async function assertBatchModelPermissions(oid: string): Promise<void> {
    const identity = getSsoIdentity(oid);
    assert.ok(identity);
    const models = ["omni-moderation-latest", "text-moderation-latest"];
    const endpoint = "/v1/moderations";
    const batchId = await seedBatch(
      identity.apiKeyId,
      endpoint,
      models.map((model) => ({
        custom_id: model,
        method: "POST",
        url: endpoint,
        body: { model, input: "example" },
      }))
    );
    await runBatchToCompletion(batchId);

    const completed = await getBatch(batchId);
    assert.equal(completed?.requestCountsCompleted, 1);
    assert.equal(completed?.requestCountsFailed, 1);
    for (const [model, fileId, status] of [
      [models[0], completed?.outputFileId, 200],
      [models[1], completed?.errorFileId, 403],
    ] as const) {
      assert.ok(fileId);
      const content = getFileContent(fileId)?.toString("utf8");
      assert.ok(content);
      const result = JSON.parse(content);
      assert.equal(result.custom_id, model);
      assert.equal(result.response.status_code, status);
    }
  }

  it("allows only the model granted to the OIDC owner by its key group", async () => {
    const sub = "oidc-moderation-batch";
    const verdict = await evaluateOidcInferenceAuth(await mintToken(sub));
    assert.ok(verdict.ok);
    await assertBatchModelPermissions(oidcInferenceIdentityKey(ISSUER, sub));
  });

  it("rejects the next OIDC batch item after its last group membership is removed", async () => {
    const sub = "oidc-moderation-group-removed";
    const verdict = await evaluateOidcInferenceAuth(await mintToken(sub));
    assert.ok(verdict.ok);
    const identity = getSsoIdentity(oidcInferenceIdentityKey(ISSUER, sub));
    assert.ok(identity);

    const endpoint = "/v1/moderations";
    const batchId = await seedBatch(
      identity.apiKeyId,
      endpoint,
      ["before-removal", "after-removal"].map((id) => ({
        custom_id: id,
        method: "POST",
        url: endpoint,
        body: { model: "omni-moderation-latest", input: "example" },
      }))
    );

    const dispatchItem = dispatch.dispatchBatchApiRequest;
    const statuses: number[] = [];
    mock.method(
      dispatch,
      "dispatchBatchApiRequest",
      async (args: Parameters<typeof dispatchItem>[0]) => {
        const response = await dispatchItem(args);
        statuses.push(response.status);
        if (statuses.length === 1) {
          assert.ok(removeKeyFromGroup(identity.apiKeyId, keyGroupId));
        }
        return response;
      }
    );

    await runBatchToCompletion(batchId);

    assert.deepEqual(statuses, [200, 403]);
    const completed = await getBatch(batchId);
    assert.equal(completed?.requestCountsCompleted, 1);
    assert.equal(completed?.requestCountsFailed, 1);
    assert.ok(completed?.errorFileId);
    const content = getFileContent(completed.errorFileId)?.toString("utf8");
    assert.ok(content);
    const result = JSON.parse(content);
    assert.equal(result.custom_id, "after-removal");
    assert.equal(result.response.status_code, 403);
    assert.equal(result.response.body.error.message, "SSO group binding is unavailable");
  });

  it("allows a regular API key without group membership", async () => {
    const key = await createApiKey("ungrouped-moderation-key", "test-machine");
    const request = new Request("http://localhost/v1/moderations", {
      method: "POST",
      headers: { Authorization: `Bearer ${key.key}` },
    });
    const policy = await enforceApiKeyPolicy(request, "omni-moderation-latest");
    assert.equal(policy.apiKeyInfo?.id, key.id);
    assert.equal(policy.rejection, null);
  });

  it("applies Entra group permissions with OIDC inference disabled", async () => {
    const group = createKeyGroup("entra-batch-group", "Entra moderation");
    addGroupPermission(group.id, "omni-moderation-latest", "allow");
    await updateSettings({
      oidcInferenceEnabled: false,
      entraSsoEnabled: true,
      entraTenantId: ENTRA_TENANT,
      entraApiAudience: AUDIENCE,
      entraGroupMappings: [{ groupId: ENTRA_GROUP, keyGroupId: group.id }],
    });
    invalidateDbCache("settings");
    const token = await new SignJWT({
      oid: ENTRA_USER,
      tid: ENTRA_TENANT,
      groups: [ENTRA_GROUP],
      scp: "inference",
    })
      .setProtectedHeader({ alg: "RS256", kid: KID })
      .setIssuer(ENTRA_ISSUER)
      .setAudience(AUDIENCE)
      .setExpirationTime("5m")
      .sign(signingKey);
    const verdict = await evaluateSsoAuth(token);
    assert.ok(verdict.ok, JSON.stringify(verdict));
    await assertBatchModelPermissions(verdict.oid);
  });
});
