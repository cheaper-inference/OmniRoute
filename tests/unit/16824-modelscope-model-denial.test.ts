import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { ComboExhaustionSets } from "../../open-sse/services/combo/targetExhaustion.ts";

const testDataDir = mkdtempSync(join(tmpdir(), "omniroute-16824-"));
process.env.DATA_DIR = testDataDir;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection, getProviderConnectionById } =
  await import("../../src/lib/db/providers.ts");
const { setConnectionAuthFailedSinkForTesting } =
  await import("../../src/lib/webhooks/connectionAuthFailed.ts");
const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
const { clearAllModelLockouts, isModelLocked } =
  await import("../../open-sse/services/accountFallback.ts");
const { isModelScopedAccessDenial } =
  await import("../../open-sse/services/accountFallback/modelScopedAccessDenial.ts");
const { classifyProviderError, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");
const { applyComboTargetExhaustion } =
  await import("../../open-sse/services/combo/targetExhaustion.ts");

const codeOnlyBody = '{"error":{"code":"invalid_model"}}';
const modelDenialMessage = "The model does not exist or you do not have access to it.";

test.after(() => {
  clearAllModelLockouts();
  resetDbInstance();
  rmSync(testDataDir, { recursive: true, force: true });
});

test("#16824: OpenAI 401 with the exact invalid_model code is model-scoped", () => {
  assert.equal(isModelScopedAccessDenial("openai", 401, codeOnlyBody), true);
  assert.equal(
    classifyProviderError(401, codeOnlyBody, "openai"),
    PROVIDER_ERROR_TYPES.MODEL_NOT_FOUND
  );
});

test("#16824: OpenAI 403 with the model-access phrase alone is model-scoped", () => {
  assert.equal(isModelScopedAccessDenial("openai", 403, modelDenialMessage), true);
  assert.equal(
    classifyProviderError(403, modelDenialMessage, "openai"),
    PROVIDER_ERROR_TYPES.MODEL_NOT_FOUND
  );
});

for (const provider of ["modelscope", "openai"]) {
  test(`#16824: ${provider} credential failures and a bare 401 stay auth-scoped`, () => {
    for (const message of ["Invalid API key", "Authentication expired", "Revoked API key"]) {
      assert.equal(isModelScopedAccessDenial(provider, 401, message), false, message);
      assert.equal(
        isModelScopedAccessDenial(provider, 401, message, { code: "invalid_model" }),
        false,
        message
      );
      assert.equal(
        classifyProviderError(401, message, provider),
        PROVIDER_ERROR_TYPES.UNAUTHORIZED
      );
    }
    assert.equal(isModelScopedAccessDenial(provider, 401, ""), false);
    assert.equal(classifyProviderError(401, "", provider), PROVIDER_ERROR_TYPES.UNAUTHORIZED);
  });
}

test("#16824: ModelScope invalid_model does not mark a valid credential expired", () => {
  const body =
    '{"error":{"code":"invalid_model","type":"invalid_request_error","message":"The model does not exist or you do not have access to it."}}';
  assert.equal(isModelScopedAccessDenial("modelscope", 401, body), true);
  assert.equal(
    classifyProviderError(401, body, "modelscope"),
    PROVIDER_ERROR_TYPES.MODEL_NOT_FOUND
  );
  assert.equal(
    isModelScopedAccessDenial("modelscope", 403, "upstream", { code: "invalid_model" }),
    true
  );
  assert.equal(isModelScopedAccessDenial("modelscope", 401, "Invalid API key"), false);
  assert.equal(
    isModelScopedAccessDenial("modelscope", 401, "Invalid API key: invalid_model"),
    false
  );
  assert.equal(
    isModelScopedAccessDenial("modelscope", 403, "generic upstream error", {
      code: "invalid_model",
      message: "Invalid API key",
    }),
    false,
    "structured authentication failures must not be mistaken for model-only access errors"
  );
  assert.equal(
    classifyProviderError(401, "Invalid API key", "modelscope"),
    PROVIDER_ERROR_TYPES.UNAUTHORIZED
  );
});

test("#16824: an OpenAI model denial leaves the connection active and locks only that model", async (t) => {
  setConnectionAuthFailedSinkForTesting(() => {});
  t.after(() => setConnectionAuthFailedSinkForTesting(null));
  const connection = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "test-openai-key",
    isActive: true,
    testStatus: "active",
  });
  const connectionId = String(connection.id);
  const deniedModel = "model-a";

  await markAccountUnavailable(connectionId, 401, codeOnlyBody, "openai", deniedModel);

  const afterDenial = await getProviderConnectionById(connectionId);
  assert.equal(afterDenial?.testStatus, "active");
  assert.equal(isModelLocked("openai", connectionId, deniedModel), true);
  assert.equal(isModelLocked("openai", connectionId, "model-b"), false);

  await markAccountUnavailable(connectionId, 401, "Invalid API key", "openai", "model-b");

  const afterAuthFailure = await getProviderConnectionById(connectionId);
  assert.equal(afterAuthFailure?.testStatus, "expired");
});

test("#16824: combo preserves sibling models when ModelScope denies one model", () => {
  const sets: ComboExhaustionSets = {
    exhaustedProviders: new Set(),
    exhaustedConnections: new Set(),
    transientRateLimitedProviders: new Set(),
  };
  const target = {
    kind: "model",
    executionKey: "modelscope/model-a",
    modelStr: "modelscope/model-a",
    provider: "modelscope",
    providerId: null,
    connectionId: "conn-modelscope",
  } as Parameters<typeof applyComboTargetExhaustion>[0];
  const log = { info() {}, warn() {}, error() {}, debug() {} };
  const base = {
    fallbackResult: {},
    rawModel: "model-a",
    isTokenLimitBreach: false,
    allAccountsRateLimited: false,
    requestScopedFailure: false,
    sets,
    log,
    tag: "COMBO",
    exhaustedLogLevel: "info" as const,
  };
  for (let attempt = 0; attempt < 5; attempt++) {
    const decision = applyComboTargetExhaustion(target, {
      ...base,
      result: { status: 401 },
      errorText: '{"error":{"code":"invalid_model"}}',
      structuredError: { code: "invalid_model", type: "invalid_request_error" },
    });
    assert.equal(decision.providerExhausted, false);
    assert.equal(sets.exhaustedConnections.size, 0);
    assert.equal(sets.exhaustedProviders.size, 0);
  }
  const auth = applyComboTargetExhaustion(target, {
    ...base,
    result: { status: 401 },
    errorText: "Invalid API key",
  });
  assert.equal(auth.providerExhausted, true);
  assert.equal(sets.exhaustedConnections.has("modelscope:conn-modelscope"), true);
});
