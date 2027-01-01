import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const testDataDir = mkdtempSync(join(tmpdir(), "omniroute-codebuddy-22504-"));
process.env.DATA_DIR = testDataDir;

test.after(async () => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  resetDbInstance();
  rmSync(testDataDir, { recursive: true, force: true });
});
import {
  getProviderErrorRuleMatch,
  isCodeBuddyAccountRestriction,
  isCodeBuddyIntlRequestIllegal403,
  shouldAbortFallbackOnCodeBuddyRestriction,
} from "../../open-sse/config/providerErrorRules.ts";
import { shouldSkipCredentialRefresh } from "../../open-sse/handlers/chatCore/skipCredentialRefresh.ts";
import { checkFallbackError } from "../../open-sse/services/accountFallback.ts";
import { runProviderExecutionPipeline } from "../../open-sse/handlers/chatCore/providerExecutionPipeline.ts";
import { parseUpstreamError } from "../../open-sse/utils/error.ts";

const RESTRICTION_11140_JSON = JSON.stringify({
  code: 11140,
  msg: "Your account has been restricted due to unusual activity",
});
const RESTRICTION_11140_NESTED = JSON.stringify({
  error: {
    code: "11140",
    message: "11140:Your account has been restricted due to unusual activity",
  },
});
const REQUEST_ILLEGAL_BODY = JSON.stringify({
  code: 11128,
  msg: "11128:request illegal",
});

test("Tencent 11140 restriction is recognized on both HTTP 400 and HTTP 403", () => {
  for (const status of [400, 403]) {
    for (const body of [RESTRICTION_11140_JSON, RESTRICTION_11140_NESTED]) {
      assert.equal(isCodeBuddyAccountRestriction("codebuddy-intl", status, body), true);
      assert.equal(isCodeBuddyAccountRestriction("cbai", status, body), true);
      assert.equal(isCodeBuddyAccountRestriction("codebuddy-cn", status, body), true);
      assert.equal(shouldAbortFallbackOnCodeBuddyRestriction("codebuddy-intl", status, body), true);
      assert.ok(getProviderErrorRuleMatch("codebuddy-intl", status, {}, body));
    }
  }
  assert.equal(isCodeBuddyAccountRestriction("openai", 403, RESTRICTION_11140_JSON), false);
  assert.equal(isCodeBuddyAccountRestriction("codebuddy-intl", 429, RESTRICTION_11140_JSON), false);
});

test("shouldSkipCredentialRefresh suppresses OAuth refresh for CodeBuddy 11140 (400/403) and 403 request illegal", async () => {
  for (const status of [400, 403]) {
    const res = new Response(RESTRICTION_11140_JSON, { status });
    assert.equal(await shouldSkipCredentialRefresh("codebuddy-intl", res), true);
    // Response body remains readable for downstream error preservation
    assert.equal(await res.text(), RESTRICTION_11140_JSON);
  }
  const reqIllegal403 = new Response(REQUEST_ILLEGAL_BODY, { status: 403 });
  assert.equal(isCodeBuddyIntlRequestIllegal403("codebuddy-intl", 403, REQUEST_ILLEGAL_BODY), true);
  assert.equal(await shouldSkipCredentialRefresh("codebuddy-intl", reqIllegal403), true);

  // Legitimate HTTP 401 token expiry still allows refresh
  const expired401 = new Response(JSON.stringify({ error: "token_expired" }), { status: 401 });
  assert.equal(await shouldSkipCredentialRefresh("codebuddy-intl", expired401), false);
});

test("checkFallbackError halts fallback for codebuddy-intl 11140 on 400/403 and preserves 429/5xx recovery", () => {
  for (const status of [400, 403]) {
    const r = checkFallbackError(
      status,
      RESTRICTION_11140_JSON,
      0,
      "deepseek-v4.1-flash",
      "codebuddy-intl"
    );
    assert.equal(r.shouldFallback, false);
    assert.equal(r.cooldownMs, 0);
  }
  const r403Cn = checkFallbackError(
    403,
    RESTRICTION_11140_JSON,
    0,
    "deepseek-v4.1-flash",
    "codebuddy-cn"
  );
  assert.equal(r403Cn.shouldFallback, false);
  assert.equal(r403Cn.cooldownMs, 0);

  // Standard 429 and 503 recovery remain unaffected
  const r429 = checkFallbackError(
    429,
    '{"error":"rate limit"}',
    0,
    "deepseek-v4.1-flash",
    "codebuddy-intl"
  );
  assert.equal(r429.shouldFallback, true);
  const r503 = checkFallbackError(
    503,
    '{"error":"service unavailable"}',
    0,
    "deepseek-v4.1-flash",
    "codebuddy-intl"
  );
  assert.equal(r503.shouldFallback, true);
});

test("runProviderExecutionPipeline performs 1 upstream attempt and 0 OAuth refreshes on CodeBuddy 403/400 11140", async () => {
  for (const status of [400, 403]) {
    let upstreamAttempts = 0;
    let refreshAttempts = 0;
    const outcome = await runProviderExecutionPipeline({
      policy: { allowAccountRotation: true, allowModelFallback: true },
      target: {
        provider: "codebuddy-intl",
        requestedModel: "deepseek-v4.1-flash",
        sourceFormat: "claude",
        targetFormat: "openai",
        stream: true,
      },
      connection: {
        initialConnectionId: "conn-1",
        getCurrentConnectionId: () => "conn-1",
        getCredentials: () => ({ accessToken: "tok-1", refreshToken: "ref-1" }),
        replaceCredentials: () => {},
        onCredentialsRefreshed: async () => {},
        refreshCredentials: async () => {
          refreshAttempts++;
          return { accessToken: "tok-2" };
        },
        assertManagedLeaseFence: () => {},
        getProviderCredentials: async () => null as never,
      },
      wire: {
        body: { model: "deepseek-v4.1-flash" },
        currentModel: "deepseek-v4.1-flash",
        triedModels: new Set(["deepseek-v4.1-flash"]),
        setBodyAndModel: () => {},
      },
      state: {
        updatePendingStage: () => {},
        recordRateLimitHeaders: () => {},
        recordRateLimitBody: () => {},
        writeTerminalStatus: async () => {},
        persistConnectionPatch: async () => ({}) as never,
        setConnectionRateLimitedUntil: async () => {},
        lockModel: () => {},
        recordAntigravityQuotaState: async () => {},
        markAccountSemaphoreBlocked: () => {},
        isolateProbeFailures: async () => false,
      },
      sendProviderAttempt: async () => {
        upstreamAttempts++;
        return {
          response: new Response(RESTRICTION_11140_JSON, {
            status,
            headers: { "content-type": "application/json" },
          }),
          url: "https://example.invalid/v1/chat/completions",
          headers: {},
          transformedBody: {},
        };
      },
    });

    assert.equal(upstreamAttempts, 1, `status ${status}: expected exactly 1 upstream attempt`);
    assert.equal(refreshAttempts, 0, `status ${status}: expected 0 OAuth refresh attempts`);
    assert.equal(outcome.kind, "error");
    assert.equal(outcome.authRefreshAttempted, false);
    assert.equal(outcome.result.status, status);
    assert.match(outcome.result.error, /restricted due to unusual activity|11140/i);
  }
});

test("runProviderExecutionPipeline marks authRefreshAttempted on legitimate 401 so streamingResponse cannot duplicate refresh", async () => {
  let upstreamAttempts = 0;
  let refreshAttempts = 0;
  let activeToken = "expired-tok";

  // Case A: legitimate 401 where refresh succeeds and retry returns 200
  const okOutcome = await runProviderExecutionPipeline({
    policy: { allowAccountRotation: false, allowModelFallback: false },
    target: {
      provider: "codebuddy-intl",
      requestedModel: "deepseek-v4.1-flash",
      sourceFormat: "claude",
      targetFormat: "openai",
      stream: true,
    },
    connection: {
      initialConnectionId: "conn-401-ok",
      getCurrentConnectionId: () => "conn-401-ok",
      getCredentials: () => ({ accessToken: activeToken, refreshToken: "ref-1" }),
      replaceCredentials: (next) => {
        if (typeof next.accessToken === "string") activeToken = next.accessToken;
      },
      onCredentialsRefreshed: async () => {},
      refreshCredentials: async () => {
        refreshAttempts++;
        return { accessToken: "fresh-tok" };
      },
      assertManagedLeaseFence: () => {},
      getProviderCredentials: async () => null as never,
    },
    wire: {
      body: { model: "deepseek-v4.1-flash" },
      currentModel: "deepseek-v4.1-flash",
      triedModels: new Set(["deepseek-v4.1-flash"]),
      setBodyAndModel: () => {},
    },
    state: {
      updatePendingStage: () => {},
      recordRateLimitHeaders: () => {},
      recordRateLimitBody: () => {},
      writeTerminalStatus: async () => {},
      persistConnectionPatch: async () => ({}) as never,
      setConnectionRateLimitedUntil: async () => {},
      lockModel: () => {},
      recordAntigravityQuotaState: async () => {},
      markAccountSemaphoreBlocked: () => {},
      isolateProbeFailures: async () => false,
    },
    sendProviderAttempt: async () => {
      upstreamAttempts++;
      if (activeToken === "expired-tok") {
        return {
          response: new Response('{"error":"token_expired"}', { status: 401 }),
          url: "https://example.invalid/v1/chat/completions",
          headers: {},
          transformedBody: {},
        };
      }
      return {
        response: new Response('{"id":"ok"}', { status: 200 }),
        url: "https://example.invalid/v1/chat/completions",
        headers: {},
        transformedBody: {},
      };
    },
  });
  assert.equal(okOutcome.kind, "response");
  assert.equal(upstreamAttempts, 2);
  assert.equal(refreshAttempts, 1);
  assert.equal(okOutcome.authRefreshAttempted, true);

  // Case B: 401 where retry ALSO returns 401 -> authRefreshAttempted is true so downstream skips 2nd refresh
  let failAttempts = 0;
  let failRefreshes = 0;
  const failOutcome = await runProviderExecutionPipeline({
    policy: { allowAccountRotation: false, allowModelFallback: false },
    target: {
      provider: "codebuddy-intl",
      requestedModel: "deepseek-v4.1-flash",
      sourceFormat: "claude",
      targetFormat: "openai",
      stream: true,
    },
    connection: {
      initialConnectionId: "conn-401-fail",
      getCurrentConnectionId: () => "conn-401-fail",
      getCredentials: () => ({ accessToken: "tok", refreshToken: "ref" }),
      replaceCredentials: () => {},
      onCredentialsRefreshed: async () => {},
      refreshCredentials: async () => {
        failRefreshes++;
        return { accessToken: "tok-2" };
      },
      assertManagedLeaseFence: () => {},
      getProviderCredentials: async () => null as never,
    },
    wire: {
      body: { model: "deepseek-v4.1-flash" },
      currentModel: "deepseek-v4.1-flash",
      triedModels: new Set(["deepseek-v4.1-flash"]),
      setBodyAndModel: () => {},
    },
    state: {
      updatePendingStage: () => {},
      recordRateLimitHeaders: () => {},
      recordRateLimitBody: () => {},
      writeTerminalStatus: async () => {},
      persistConnectionPatch: async () => ({}) as never,
      setConnectionRateLimitedUntil: async () => {},
      lockModel: () => {},
      recordAntigravityQuotaState: async () => {},
      markAccountSemaphoreBlocked: () => {},
      isolateProbeFailures: async () => false,
    },
    sendProviderAttempt: async () => {
      failAttempts++;
      return {
        response: new Response('{"error":"still_unauthorized"}', { status: 401 }),
        url: "https://example.invalid/v1/chat/completions",
        headers: {},
        transformedBody: {},
      };
    },
  });
  assert.equal(failOutcome.kind, "error");
  assert.equal(failRefreshes, 1);
  assert.equal(failAttempts, 2);
  assert.equal(failOutcome.authRefreshAttempted, true);
});

test("markAccountUnavailable disables only the restricted CodeBuddy connection and never falls back to 5 sibling accounts", async () => {
  const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
  const { createProviderConnection, getProviderConnectionById } =
    await import("../../src/lib/db/providers.ts");
  const { updateSettings } = await import("../../src/lib/db/settings.ts");
  // The restricted account is switched off only when the operator asked for it (#21725).
  await updateSettings({ autoDisableBannedAccounts: true });

  const provider = "codebuddy-intl";
  const ids: string[] = [];
  for (let i = 0; i < 6; i++) {
    const conn = await createProviderConnection({
      provider,
      authType: "oauth",
      name: `Synthetic CodeBuddy ${i + 1}`,
      accessToken: `synthetic-tok-${i + 1}`,
      refreshToken: `synthetic-ref-${i + 1}`,
      isActive: true,
    });
    assert.ok(conn?.id);
    ids.push(conn.id);
  }

  const res = await markAccountUnavailable(
    ids[0],
    403,
    RESTRICTION_11140_JSON,
    provider,
    "deepseek-v4.1-flash"
  );
  assert.equal(res.shouldFallback, false);
  assert.equal(res.cooldownMs, 0);

  // Calling again when already terminal must STILL return shouldFallback: false (no sibling cascade)
  const repeat = await markAccountUnavailable(
    ids[0],
    403,
    RESTRICTION_11140_JSON,
    provider,
    "deepseek-v4.1-flash"
  );
  assert.equal(repeat.shouldFallback, false);
  assert.equal(repeat.cooldownMs, 0);

  const first = await getProviderConnectionById(ids[0]);
  assert.equal(first?.isActive, false);
  assert.equal(first?.testStatus, "banned");
  assert.equal(first?.rateLimitedUntil ?? null, null);

  for (let i = 1; i < 6; i++) {
    const sibling = await getProviderConnectionById(ids[i]);
    assert.equal(sibling?.isActive, true, `unaffected sibling ${i + 1} must stay active`);
    assert.notEqual(
      sibling?.testStatus,
      "banned",
      `unaffected sibling ${i + 1} must not be banned`
    );
  }
});

const CODEBUDDY_MODEL_RE = /^(codebuddy-intl|cbai|codebuddy-cn|cbcn)\//;

async function runRestrictedCombo(
  models: string[],
  status: number,
  config: Record<string, unknown>,
  otherProviderResponse: () => Response
) {
  const { handleComboChat } = await import("../../open-sse/services/combo.ts");
  const dispatchedModels: string[] = [];
  const name = `combo-codebuddy-${status}-${models.length}-${dispatchCounter++}`;
  const combo = { id: name, name, strategy: "priority", models, config };
  const response = await handleComboChat({
    body: { model: combo.name, messages: [{ role: "user", content: "hi" }] },
    combo,
    handleSingleModel: async (_body, modelStr) => {
      dispatchedModels.push(modelStr);
      if (CODEBUDDY_MODEL_RE.test(modelStr)) {
        return new Response(RESTRICTION_11140_JSON, {
          status,
          headers: { "content-type": "application/json" },
        });
      }
      return otherProviderResponse();
    },
    isModelAvailable: async () => true,
    log: { info: () => {}, warn: () => {}, error: () => {}, debug: () => {} },
    settings: {},
    allCombos: [combo],
  });
  return { response, dispatchedModels };
}

let dispatchCounter = 0;

function servedResponse() {
  return new Response(JSON.stringify({ choices: [{ message: { content: "served" } }] }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

test("a CodeBuddy-only combo stops on 403/400 11140 without trying the sibling CodeBuddy targets", async () => {
  for (const status of [400, 403]) {
    const { response, dispatchedModels } = await runRestrictedCombo(
      [
        "codebuddy-intl/deepseek-v4.1-flash",
        "cbai/deepseek-v4.1-flash",
        "codebuddy-cn/deepseek-v4.1-flash",
      ],
      status,
      { maxRetries: 2, retryDelayMs: 0 },
      servedResponse
    );
    assert.deepEqual(dispatchedModels, ["codebuddy-intl/deepseek-v4.1-flash"]);
    assert.equal(response.status, status);
    const body = await response.text();
    assert.match(body, /11140|restricted due to unusual activity/i);
  }
});

test("a mixed combo skips every CodeBuddy target after 11140 and still serves from another provider", async () => {
  for (const status of [400, 403]) {
    const { response, dispatchedModels } = await runRestrictedCombo(
      [
        "codebuddy-intl/deepseek-v4.1-flash",
        "codebuddy-cn/deepseek-v4.1-flash",
        "openai/gpt-4o-mini",
      ],
      status,
      { maxRetries: 2, retryDelayMs: 0 },
      servedResponse
    );
    assert.deepEqual(dispatchedModels, [
      "codebuddy-intl/deepseek-v4.1-flash",
      "openai/gpt-4o-mini",
    ]);
    assert.equal(response.status, 200);
  }
});

test("set retries after an 11140 never dispatch a CodeBuddy target again", async () => {
  const { dispatchedModels } = await runRestrictedCombo(
    ["codebuddy-intl/deepseek-v4.1-flash", "cbai/deepseek-v4.1-flash", "groq/llama-3.1-8b-instant"],
    403,
    { maxRetries: 0, retryDelayMs: 0, maxSetRetries: 2, setRetryDelayMs: 0 },
    () =>
      new Response(JSON.stringify({ error: { message: "upstream unavailable" } }), {
        status: 500,
        headers: { "content-type": "application/json" },
      })
  );
  const codeBuddyDispatches = dispatchedModels.filter((m) => CODEBUDDY_MODEL_RE.test(m));
  assert.deepEqual(codeBuddyDispatches, ["codebuddy-intl/deepseek-v4.1-flash"]);
  assert.ok(
    dispatchedModels.filter((m) => m === "groq/llama-3.1-8b-instant").length >= 2,
    `the set retry reached the other provider again: ${dispatchedModels.join(", ")}`
  );
});

test("the order of the targets never decides: an 11140 keeps the set retry on the other provider", async () => {
  const codeBuddy = "codebuddy-intl/deepseek-v4.1-flash";
  const openai = "openai/gpt-4o-mini";
  for (const models of [
    [openai, codeBuddy],
    [codeBuddy, openai],
  ]) {
    const { response, dispatchedModels } = await runRestrictedCombo(
      models,
      403,
      { maxRetries: 0, retryDelayMs: 0, maxSetRetries: 1, setRetryDelayMs: 0 },
      () =>
        new Response(JSON.stringify({ error: { message: "upstream unavailable" } }), {
          status: 500,
          headers: { "content-type": "application/json" },
        })
    );
    const order = models.join(" → ");
    assert.equal(
      dispatchedModels.filter((m) => m === codeBuddy).length,
      1,
      `${order}: CodeBuddy is dispatched once: ${dispatchedModels.join(", ")}`
    );
    assert.equal(
      dispatchedModels.filter((m) => m === openai).length,
      2,
      `${order}: the set retry tries openai again: ${dispatchedModels.join(", ")}`
    );
    assert.ok(
      response.headers.get("x-omniroute-combo-attempted") !== null,
      `${order}: the client gets the combo's aggregated error, not the raw 11140 response`
    );
    const body = (await response.json()) as { diagnostics?: unknown };
    assert.ok(body.diagnostics, `${order}: the aggregated error carries the combo diagnostics`);
  }
});

test("runProviderExecutionPipeline leaseMismatch returns managed_lease_connection_mismatch cleanly", async () => {
  const outcome = await runProviderExecutionPipeline({
    policy: {
      allowAccountRotation: false,
      allowModelFallback: false,
      expectedConnectionId: "conn-expected",
    },
    target: {
      provider: "codebuddy-intl",
      requestedModel: "deepseek-v4.1-flash",
      retryAfterHeaderMaxMs: 60_000,
    },
    connection: {
      getCredentials: () => ({ connectionId: "conn-other", accessToken: "tok-1" }),
      getCurrentConnectionId: () => "conn-other",
      replaceCredentials: () => {},
      onCredentialsRefreshed: async () => {},
      getProviderCredentials: async () => null,
    },
    wire: {
      currentModel: "deepseek-v4.1-flash",
      setModel: () => {},
    },
    state: {
      isolateProbeFailures: async () => false,
      recordRateLimitHeaders: () => {},
      recordRateLimitBody: () => {},
      recordAntigravityByopFailure: () => {},
      recordProviderFailure: () => {},
    },
    sendProviderAttempt: async () => {
      throw new Error("should not dispatch when lease mismatches before send");
    },
  });
  assert.equal(outcome.kind, "error");
  assert.equal(outcome.result.errorCode, "LEASE_CONNECTION_MISMATCH");
  assert.equal(outcome.authRefreshAttempted, false);
});

test("parseUpstreamError and markAccountUnavailable detect nested err_code / data.code 11140 payloads", async () => {
  for (const payload of [
    { err_code: 11140, message: "Forbidden" },
    { data: { code: 11140 }, msg: "Forbidden" },
    { data: { err_code: "11140" }, message: "Forbidden" },
  ]) {
    const parsed = await parseUpstreamError(
      new Response(JSON.stringify(payload), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      }),
      "codebuddy-intl"
    );
    assert.equal(parsed.errorCode, "11140");
  }

  const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
  const { createProviderConnection, getProviderConnectionById } =
    await import("../../src/lib/db/providers.ts");

  const { updateSettings } = await import("../../src/lib/db/settings.ts");
  await updateSettings({ autoDisableBannedAccounts: true });
  const conn = await createProviderConnection({
    provider: "codebuddy-intl",
    authType: "oauth",
    name: "Synthetic Nested Payload Account",
    accessToken: "synthetic-nested-tok",
    refreshToken: "synthetic-nested-ref",
    isActive: true,
  });
  assert.ok(conn?.id);

  const res = await markAccountUnavailable(
    conn.id,
    403,
    "Forbidden",
    "codebuddy-intl",
    "deepseek-v4.1-flash",
    null,
    { upstreamErrorBody: { data: { err_code: 11140 }, msg: "Forbidden" } }
  );
  assert.equal(res.shouldFallback, false);
  assert.equal(res.cooldownMs, 0);
  const updated = await getProviderConnectionById(conn.id);
  assert.equal(updated?.isActive, false);
  assert.equal(updated?.testStatus, "banned");
});
