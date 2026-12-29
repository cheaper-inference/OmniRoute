import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-env-model-lockout-"));
const testEnv = {
  DATA_DIR: TEST_DATA_DIR,
  GROQ_API_KEY: "groq-model-lockout-test-key",
  CLOUDFLARE_AI_API_KEY: "cloudflare-model-lockout-test-key",
  OMNIROUTE_PROVIDER_ENV_KEYS: "true",
};
const previousEnv = new Map(Object.keys(testEnv).map((name) => [name, process.env[name]]));
Object.assign(process.env, testEnv);

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getProviderCredentials, markAccountUnavailable } =
  await import("../../src/sse/services/auth.ts");
const { clearModelLock, getModelLockoutInfo, recordModelLockoutFailure } =
  await import("../../open-sse/services/accountFallback.ts");
const { bindDispatchedApiKeyFailure, captureApiKeyDispatch, markApiKeyDispatch } =
  await import("../../open-sse/handlers/chatCore/keyHealth.ts");
const { runWithApiKeyFailureFence } =
  await import("../../open-sse/handlers/chatCore/apiKeyFailureFence.ts");

const provider = "groq";
const connectionId = "env:GROQ_API_KEY";
const model = "openai/gpt-oss-20b";
const sibling = "openai/gpt-oss-120b";

function selectModel(requestedModel: string) {
  return getProviderCredentials(provider, null, null, requestedModel);
}

function selectedConnectionId(result: Awaited<ReturnType<typeof selectModel>>) {
  return result && "connectionId" in result ? result.connectionId : null;
}

test.afterEach(() => {
  clearModelLock(provider, connectionId, model);
});

test.after(() => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
  for (const [name, value] of previousEnv) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
});

test("an env key reports model cooldown until the lock expires", async (t) => {
  assert.equal(selectedConnectionId(await selectModel(model)), connectionId);

  const now = Date.now();
  const clock = t.mock.method(Date, "now", () => now);
  const lockout = recordModelLockoutFailure(
    provider,
    connectionId,
    model,
    "server_error",
    502,
    60_000
  );
  const result = await selectModel(model);

  assert.equal(result && "allRateLimited" in result && result.allRateLimited, true);
  assert.ok("cooldownScope" in result && "cooldownModel" in result && "retryAfter" in result);
  assert.equal(result.cooldownScope, "model");
  assert.equal(result.cooldownModel, model);
  assert.ok(typeof result.retryAfter === "string");
  assert.equal(Date.parse(result.retryAfter), now + lockout.cooldownMs);
  assert.equal(selectedConnectionId(await selectModel(sibling)), connectionId);

  clock.mock.mockImplementation(() => now + lockout.cooldownMs + 1);
  assert.equal(selectedConnectionId(await selectModel(model)), connectionId);
});

test("an env key skips a Groq model rejected upstream", async (t) => {
  const now = Date.now();
  t.mock.method(Date, "now", () => now);
  const failure = await markAccountUnavailable(
    connectionId,
    404,
    '{"error":{"message":"The model `openai/gpt-oss-20b` does not exist.","code":"model_not_found"}}',
    provider,
    model
  );

  assert.ok(failure.cooldownMs > 0);
  assert.equal(selectedConnectionId(await selectModel(model)), null);
  assert.equal(selectedConnectionId(await selectModel(sibling)), connectionId);
});

for (const id of ["env:CLOUDFLARE_AI_API_KEY", "deleted-connection"]) {
  const locks = id.startsWith("env:");
  test(`a dispatched 403 from ${locks ? "an env key locks its model" : "a deleted connection locks nothing"}`, async () => {
    const paid = "@cf/zai-org/glm-5.3";
    const selected = await getProviderCredentials("cloudflare-ai", null, null, paid);
    assert.equal(selectedConnectionId(selected), "env:CLOUDFLARE_AI_API_KEY");
    const creds = { ...(selected as Record<string, unknown>), connectionId: id };
    const dispatch = captureApiKeyDispatch(creds);
    assert.ok(dispatch);
    markApiKeyDispatch(dispatch);
    const body = JSON.stringify({
      errors: [{ code: 5035, message: `Model ${paid} is not available on the Workers Free plan` }],
    });
    const response = new Response(body, { status: 403 });
    bindDispatchedApiKeyFailure(response, dispatch, creds, undefined, undefined, body);
    try {
      await runWithApiKeyFailureFence(response, () =>
        markAccountUnavailable(id, 403, body, "cloudflare-ai", paid)
      );
      assert.equal(getModelLockoutInfo("cloudflare-ai", id, paid) !== null, locks);
    } finally {
      clearModelLock("cloudflare-ai", id, paid);
    }
  });
}
