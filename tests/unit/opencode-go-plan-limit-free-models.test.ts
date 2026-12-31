import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";
import {
  OPENCODE_GO_PLAN_LIMIT_LAST_ERROR,
  isOpencodeGoFreeModel,
  isOpencodeGoPlanLimitCooldown,
  isOpencodeGoPlanLimitExemptForModel,
} from "../../open-sse/config/opencodeGoFreeModels.ts";
import {
  getExhaustedTargetSkipReason,
  getRepeatAwareExhaustedSkipReason,
} from "../../open-sse/services/combo/comboPredicates.ts";
import type { ResolvedComboTarget } from "../../open-sse/services/combo/types.ts";

const harness = await createChatPipelineHarness("go-plan-limit-free-models");
const { buildOpenAIResponse, buildRequest, combosDb, handleChat, seedConnection } = harness;

const planLimitResponse = (window = "monthly, resets in 9d 7h") =>
  Response.json(
    { error: { message: `OpenCode Go usage limit reached (${window}). Turn on Use balance.` } },
    { status: 429 }
  );

function makeTarget(modelStr: string, connectionId = "conn-go-1"): ResolvedComboTarget {
  return {
    provider: "opencode-go",
    modelStr,
    executionKey: `${modelStr}#${connectionId}`,
    connectionId,
  } as ResolvedComboTarget;
}

test.beforeEach(async () => {
  await harness.resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

test("isOpencodeGoFreeModel recognizes live-verified and registry Go free models (with or without -free suffix)", () => {
  assert.equal(isOpencodeGoFreeModel("opencode-go", "iceman-contributor-free"), true);
  assert.equal(isOpencodeGoFreeModel("opencode-go", "opencode-go/iceman-contributor-free"), true);
  assert.equal(isOpencodeGoFreeModel("opencode-go", "beam-contributor"), true);
  assert.equal(isOpencodeGoFreeModel("opencode-go", "opencode-go/beam-contributor"), true);
  assert.equal(isOpencodeGoFreeModel("opencode-go", "mimo-v2.6-flash-free"), true);
  assert.equal(isOpencodeGoFreeModel("opencode-go", "ox-alpha-free"), true);

  assert.equal(isOpencodeGoFreeModel("opencode-go", "deepseek-v4.1-flash"), false);
  assert.equal(isOpencodeGoFreeModel("opencode-go", "glm-5.2"), false);
  assert.equal(isOpencodeGoFreeModel("opencode-go", "kimi-k3.1-pro"), false);
  assert.equal(isOpencodeGoFreeModel("opencode-zen", "iceman-contributor-free"), false);
  assert.equal(isOpencodeGoFreeModel("openai", "beam-contributor"), false);
});

test("isOpencodeGoPlanLimitExemptForModel exempts only free Go models under Go plan-limit cooldown", () => {
  const planLimitedConn = {
    provider: "opencode-go",
    lastErrorType: "quota_exhausted",
    lastError: OPENCODE_GO_PLAN_LIMIT_LAST_ERROR,
  };
  const authFailedConn = {
    provider: "opencode-go",
    lastErrorType: "unauthorized",
    lastError: "Invalid API key",
  };
  const otherProviderConn = {
    provider: "openrouter",
    lastErrorType: "quota_exhausted",
    lastError: "Account quota exhausted (openrouter)",
  };

  assert.equal(isOpencodeGoPlanLimitCooldown(planLimitedConn, "opencode-go"), true);
  assert.equal(isOpencodeGoPlanLimitCooldown(authFailedConn, "opencode-go"), false);
  assert.equal(isOpencodeGoPlanLimitCooldown(otherProviderConn, "openrouter"), false);

  assert.equal(
    isOpencodeGoPlanLimitExemptForModel(planLimitedConn, "opencode-go", "iceman-contributor-free"),
    true
  );
  assert.equal(
    isOpencodeGoPlanLimitExemptForModel(planLimitedConn, "opencode-go", "beam-contributor"),
    true
  );
  assert.equal(
    isOpencodeGoPlanLimitExemptForModel(planLimitedConn, "opencode-go", "deepseek-v4.1-flash"),
    false
  );
  assert.equal(
    isOpencodeGoPlanLimitExemptForModel(authFailedConn, "opencode-go", "iceman-contributor-free"),
    false
  );
});

test("getExhaustedTargetSkipReason skips paid Go targets under plan limit while keeping free targets eligible", () => {
  const paidTarget = makeTarget("opencode-go/deepseek-v4.1-flash");
  const freeSuffixTarget = makeTarget("opencode-go/iceman-contributor-free");
  const freeNoSuffixTarget = makeTarget("opencode-go/beam-contributor");
  const siblingPaidTarget = makeTarget("opencode-go/deepseek-v4.1-flash", "conn-go-2");

  const planLimited = new Set(["opencode-go:conn-go-1"]);
  const empty = new Set<string>();

  assert.match(
    getExhaustedTargetSkipReason(paidTarget, empty, empty, planLimited) ?? "",
    /OpenCode Go plan limit/
  );
  assert.equal(getExhaustedTargetSkipReason(freeSuffixTarget, empty, empty, planLimited), null);
  assert.equal(getExhaustedTargetSkipReason(freeNoSuffixTarget, empty, empty, planLimited), null);
  assert.equal(getExhaustedTargetSkipReason(siblingPaidTarget, empty, empty, planLimited), null);

  assert.match(
    getRepeatAwareExhaustedSkipReason(
      paidTarget,
      1,
      [makeTarget("opencode-go/deepseek-v4.1-flash", "conn-go-0"), paidTarget],
      empty,
      empty,
      planLimited
    ) ?? "",
    /OpenCode Go plan limit/
  );
  assert.equal(
    getRepeatAwareExhaustedSkipReason(
      freeNoSuffixTarget,
      1,
      [paidTarget, freeNoSuffixTarget],
      empty,
      empty,
      planLimited
    ),
    null
  );

  assert.match(
    getExhaustedTargetSkipReason(
      freeSuffixTarget,
      empty,
      new Set(["opencode-go:conn-go-1"]),
      planLimited
    ) ?? "",
    /had connection error/
  );
});

for (const mode of ["dynamic", "pinned"] as const) {
  test(`priority combo (${mode}): paid Go plan-limit 429 skips paid until reset while free model succeeds`, async () => {
    const conn = await seedConnection("opencode-go", {
      name: `go-${mode}`,
      apiKey: `key-${mode}`,
      priority: 1,
    });
    const freeModel = mode === "dynamic" ? "iceman-contributor-free" : "beam-contributor";
    const models =
      mode === "dynamic"
        ? ["opencode-go/deepseek-v4.1-flash", `opencode-go/${freeModel}`]
        : [
            { model: "opencode-go/deepseek-v4.1-flash", connectionId: conn.id },
            { model: `opencode-go/${freeModel}`, connectionId: conn.id },
          ];

    await combosDb.createCombo({
      name: `go-free-${mode}`,
      strategy: "priority",
      config: { maxRetries: 0, queueTimeoutMs: 200 },
      models,
    });

    const calledModels: string[] = [];
    globalThis.fetch = async (_input, init) => {
      const body = JSON.parse(String(init?.body ?? "{}")) as { model?: string };
      calledModels.push(String(body.model));
      if (body.model === "deepseek-v4.1-flash") return planLimitResponse();
      return buildOpenAIResponse("free-served", freeModel);
    };

    const ask = (content: string) =>
      handleChat(
        buildRequest({
          body: {
            model: `go-free-${mode}`,
            stream: false,
            messages: [{ role: "user", content }],
          },
        })
      );

    // First request: paid hits plan limit, free serves in the SAME request.
    const first = await ask("first");
    assert.equal(first.status, 200, await first.clone().text());
    assert.deepEqual(calledModels.splice(0), ["deepseek-v4.1-flash", freeModel]);

    // Second request: paid stays skipped until reset, free serves directly.
    const second = await ask("second");
    assert.equal(second.status, 200, await second.clone().text());
    assert.deepEqual(calledModels.splice(0), [freeModel]);
  });
}
