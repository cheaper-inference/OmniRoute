import test from "node:test";
import assert from "node:assert/strict";

import {
  hasDistinctMediaFallback,
  isTargetLocalMediaStatus,
  isTerminalMediaFailure,
  narrowMediaConnectionScope,
  pinnedConnectionIds,
} from "../../../open-sse/services/mediaComboFallback.ts";
import { runImageComboTargets } from "../../../open-sse/services/imageCombo.ts";
import { sanitizeImageProviderError } from "../../../open-sse/handlers/imageGeneration.ts";
import {
  imageFallbackClassification,
  imageDispatchFallbackClassification,
  rememberImageDispatchFallbackClassification,
  inheritImageDispatchFallbackClassification,
} from "../../../open-sse/handlers/imageGeneration/fallbackClassification.ts";

test("private classification preserves discarded policy evidence in truncated arrays", () => {
  const safe = sanitizeImageProviderError(
    JSON.stringify({
      code: "rate_limit_exceeded",
      details: [...Array(32).fill({ status: "ok" }), { reason: "SAFETY" }],
    })
  );
  assert.equal(imageFallbackClassification(safe), "blocked");
});

test("plain text sanitizer cannot erase policy evidence and leave a replayable quota", () => {
  const safe = sanitizeImageProviderError("Rate limit reached" + " ".repeat(4500) + "SAFETY");
  assert.equal(imageFallbackClassification(safe), "blocked");
});

test("private classifier retains exact quota identifiers that public projection removes", () => {
  const safe = sanitizeImageProviderError(
    JSON.stringify({ error: { reason: "usage_limit_reached" } })
  );
  assert.equal(imageFallbackClassification(safe), "quota");
});

test("400/401/403 are target-local upstream statuses", () => {
  assert.equal(isTargetLocalMediaStatus(400), true);
  assert.equal(isTargetLocalMediaStatus(401), true);
  assert.equal(isTargetLocalMediaStatus(403), true);
  assert.equal(isTargetLocalMediaStatus(422), false);
  assert.equal(isTargetLocalMediaStatus(429), false);
  assert.equal(isTargetLocalMediaStatus(500), false);
});

test("target-local failure advances to a distinct provider", () => {
  assert.equal(
    hasDistinctMediaFallback({
      currentProvider: "openrouter",
      currentConnectionId: "or-account-a",
      remaining: [
        { target: { connectionId: null }, provider: "fal-ai" },
        { target: { connectionId: null }, provider: "openrouter" },
      ],
    }),
    true
  );
});

test("target-local failure advances to an explicitly distinct account on the same provider", () => {
  assert.equal(
    hasDistinctMediaFallback({
      currentProvider: "openrouter",
      currentConnectionId: "or-account-a",
      remaining: [{ target: { connectionId: "or-account-b" }, provider: "openrouter" }],
    }),
    true
  );
});

test("target-local failure remains terminal for the same or unpinned same-provider account", () => {
  assert.equal(
    hasDistinctMediaFallback({
      currentProvider: "openrouter",
      currentConnectionId: "or-account-a",
      remaining: [
        { target: { connectionId: "or-account-a" }, provider: "openrouter" },
        { target: {}, provider: "openrouter" },
      ],
    }),
    false
  );
});

test("credential selection honors exact combo account pins and allowlists", () => {
  assert.deepEqual(
    pinnedConnectionIds({ connectionId: "account-b", allowedConnectionIds: ["account-a"] }),
    ["account-b"]
  );
  assert.deepEqual(pinnedConnectionIds({ allowedConnectionIds: ["account-a", "account-b"] }), [
    "account-a",
    "account-b",
  ]);
  assert.equal(pinnedConnectionIds({}), null);
});

test("target account pins only narrow the caller key connection scope", () => {
  assert.deepEqual(narrowMediaConnectionScope(["account-a", "account-b"], ["account-b"]), [
    "account-b",
  ]);
  assert.deepEqual(narrowMediaConnectionScope(null, ["account-b"]), ["account-b"]);
  assert.deepEqual(narrowMediaConnectionScope(["account-a"], null), ["account-a"]);
  assert.deepEqual(narrowMediaConnectionScope(["account-a"], ["account-b"]), [
    "__omniroute_key_scope_no_connection__",
  ]);
});

test("image combo advances a target-local auth failure to a distinct provider", async () => {
  const dispatched: string[] = [];
  const result = await runImageComboTargets(
    [
      { modelStr: "openrouter/model-a", connectionId: "or-a" },
      { modelStr: "fal-ai/model-b", connectionId: "fal-b" },
    ],
    {
      resolveProvider: (target) => ({
        provider: target.modelStr.split("/")[0],
        model: target.modelStr.slice(target.modelStr.indexOf("/") + 1),
      }),
      resolveCredentials: async (_provider, target) => ({ connectionId: target.connectionId }),
      isRateLimited: () => false,
      dispatch: async ({ provider }) => {
        dispatched.push(provider);
        return provider === "openrouter"
          ? { success: false, status: 401, error: "expired account" }
          : { success: true, data: { data: [{ b64_json: "image" }] } };
      },
    }
  );

  assert.equal(result.outcome, "success");
  assert.deepEqual(dispatched, ["openrouter", "fal-ai"]);
  assert.equal(result.fallbackCount, 1);
});

test("image combo never replays an ambiguous paid image submission", async () => {
  const dispatched: string[] = [];
  const result = await runImageComboTargets(
    [
      { modelStr: "codex/gpt-image-2", connectionId: "codex-a" },
      { modelStr: "fal-ai/model-b", connectionId: "fal-b" },
    ],
    {
      resolveProvider: (target) => ({
        provider: target.modelStr.split("/")[0],
        model: target.modelStr.slice(target.modelStr.indexOf("/") + 1),
      }),
      resolveCredentials: async (_provider, target) => ({ connectionId: target.connectionId }),
      isRateLimited: () => false,
      requestedImageCount: 2,
      dispatch: async ({ provider }) => {
        dispatched.push(provider);
        return {
          success: false,
          status: 401,
          error: "interrupted image batch",
          submissionState: "ambiguous",
        };
      },
    }
  );

  assert.equal(result.outcome, "terminal");
  assert.deepEqual(dispatched, ["codex"]);
});

test("image combo tries the next target after an ambiguous single-image submission (#22696)", async () => {
  const dispatched: string[] = [];
  const result = await runImageComboTargets(
    [
      { modelStr: "codex/gpt-image-2", connectionId: "codex-a" },
      { modelStr: "fal-ai/model-b", connectionId: "fal-b" },
    ],
    {
      resolveProvider: (target) => ({
        provider: target.modelStr.split("/")[0],
        model: target.modelStr.slice(target.modelStr.indexOf("/") + 1),
      }),
      resolveCredentials: async (_provider, target) => ({ connectionId: target.connectionId }),
      isRateLimited: () => false,
      dispatch: async ({ provider }) => {
        dispatched.push(provider);
        return provider === "codex"
          ? {
              success: false,
              status: 502,
              error: "image request interrupted",
              submissionState: "ambiguous",
            }
          : { success: true, data: { data: [{ b64_json: "image" }] } };
      },
    }
  );

  assert.equal(result.outcome, "success");
  assert.equal(result.fallbackCount, 1);
  assert.deepEqual(dispatched, ["codex", "fal-ai"]);
});

test("image combo keeps a target-local auth failure terminal without a distinct account", async () => {
  let dispatchCount = 0;
  const result = await runImageComboTargets(
    [{ modelStr: "openrouter/model-a", connectionId: "or-a" }, { modelStr: "openrouter/model-b" }],
    {
      resolveProvider: (target) => ({ provider: "openrouter", model: target.modelStr }),
      resolveCredentials: async (_provider, target) => ({ connectionId: target.connectionId }),
      isRateLimited: () => false,
      dispatch: async () => {
        dispatchCount += 1;
        return { success: false, status: 403, error: "account forbidden" };
      },
    }
  );

  assert.equal(result.outcome, "terminal");
  assert.equal(dispatchCount, 1);
});

test("isTerminalMediaFailure only continues on target-local status with a distinct later target", () => {
  const remainingDistinct = [{ target: { connectionId: null }, provider: "fal-ai" }];
  const remainingSame = [{ target: { connectionId: null }, provider: "openrouter" }];
  const base = {
    provider: "openrouter",
    credentials: { connectionId: "or-account-a" },
    target: { connectionId: null },
  };

  // target-local status + distinct later provider -> keep going
  assert.equal(
    isTerminalMediaFailure({ ...base, status: 403, remaining: remainingDistinct }),
    false
  );
  // target-local status + only the same unpinned provider left -> terminal
  assert.equal(isTerminalMediaFailure({ ...base, status: 403, remaining: remainingSame }), true);
  // target-local status + nothing left -> terminal
  assert.equal(isTerminalMediaFailure({ ...base, status: 401, remaining: [] }), true);
  // non target-local status is never terminal here (the caller already treats it as retryable)
  assert.equal(isTerminalMediaFailure({ ...base, status: 503, remaining: [] }), false);
  // credential connection id wins over the target pin; a different pinned account continues
  assert.equal(
    isTerminalMediaFailure({
      ...base,
      status: 400,
      remaining: [{ target: { connectionId: "or-account-b" }, provider: "openrouter" }],
    }),
    false
  );
});

for (const [status, error, expected] of [
  [400, "Image edit failed", "terminal"],
  [403, "moderation_blocked", "terminal"],
  [429, "safety system refused", "terminal"],
  [502, "ResponseAborted", "terminal"],
  [429, "usage_limit_reached", "success"],
] as const) {
  test("Agnes quota-only combo: " + status + " " + error, async () => {
    let calls = 0;
    const result = await runImageComboTargets(
      [{ modelStr: "codex/primary" }, { modelStr: "agnes/agnes-image-2.5-flash" }],
      {
        quotaOnlyFallback: true,
        resolveProvider: (target) => ({
          provider: target.modelStr.split("/")[0],
          model: target.modelStr.split("/")[1],
        }),
        resolveCredentials: async () => ({ connectionId: "test" }),
        isRateLimited: () => false,
        dispatch: async () =>
          ++calls === 1
            ? { success: false, status, error }
            : { success: true, data: { data: [{ b64_json: "image" }] } },
      }
    );
    assert.equal(result.outcome, expected);
    assert.equal(calls, expected === "terminal" ? 1 : 2);
  });
}

for (const [label, failure, expected] of [
  [
    "nested quota code",
    { status: 429, error: { error: { code: "usage_limit_reached", message: "Try again later" } } },
    "success",
  ],
  [
    "flat rate-limit type",
    { status: 429, error: { type: "rate_limit_error", message: "Request rejected" } },
    "success",
  ],
  [
    "structured policy overrides quota",
    { status: 429, error: { error: { code: "content_filter", message: "Rate limit reached" } } },
    "terminal",
  ],
  [
    "raw OpenAI policy reason overrides quota",
    {
      status: 429,
      error: JSON.stringify({ error: { code: "rate_limit_exceeded", reason: "content_filter" } }),
    },
    "terminal",
  ],
  [
    "flat policy status overrides quota",
    { status: 429, error: { code: "rate_limit_exceeded", status: "SAFETY" } },
    "terminal",
  ],
  [
    "nested policy diagnostic overrides quota",
    {
      status: 429,
      error: { error: { code: "rate_limit_exceeded", details: [{ reason: "SAFETY" }] } },
    },
    "terminal",
  ],
  [
    "request metadata is not a policy diagnostic",
    {
      status: 429,
      error: { error: { code: "rate_limit_exceeded", request: { reason: "SAFETY" } } },
    },
    "success",
  ],
  [
    "raw known quota reason",
    { status: 429, error: JSON.stringify({ error: { reason: "usage_limit_reached" } }) },
    "success",
  ],
  [
    "raw known quota status",
    { status: 429, error: JSON.stringify({ error: { status: "quota_exhausted" } }) },
    "success",
  ],
  [
    "quota reason is not inferred from arbitrary prose",
    { status: 429, error: { reason: "rate limit mentioned but not actually reached" } },
    "terminal",
  ],
  [
    "policy outside array scan budget",
    {
      status: 429,
      error: {
        code: "rate_limit_exceeded",
        details: [...Array(32).fill({ status: "ok" }), { reason: "SAFETY" }],
      },
    },
    "terminal",
  ],
  [
    "policy outside depth scan budget",
    {
      status: 429,
      error: {
        code: "rate_limit_exceeded",
        details: {
          details: {
            details: { details: { details: { details: { details: { reason: "SAFETY" } } } } },
          },
        },
      },
    },
    "terminal",
  ],
  [
    "unknown truncated diagnostic",
    { status: 429, error: { code: "rate_limit_exceeded", details: "[truncated]" } },
    "terminal",
  ],
  [
    "normalized policy alias",
    { status: 429, error: { code: "rate_limit_exceeded", error_reason: "SAFETY" } },
    "terminal",
  ],
  [
    "known OpenRouter guardrail reason",
    {
      status: 429,
      error: { code: "rate_limit_exceeded", reason: "openrouter_prompt_injection_block" },
    },
    "terminal",
  ],
  [
    "provider response error envelope",
    {
      status: 429,
      error: { code: "rate_limit_exceeded", response: { error: { reason: "SAFETY" } } },
    },
    "terminal",
  ],
  [
    "raw nonaffirmative rate limit mention",
    { status: 429, error: "This failure is not caused by a rate limit." },
    "terminal",
  ],
  [
    "rate limit reached mentioned but disclaimed",
    { status: 429, error: { message: "Rate limit reached is not the reason for this failure" } },
    "terminal",
  ],
  [
    "known quota code contradicted by diagnostic text",
    {
      status: 429,
      error: {
        code: "rate_limit_exceeded",
        message: "This failure is not caused by a rate limit.",
      },
    },
    "terminal",
  ],
  [
    "unknown structured diagnostic alongside quota",
    { status: 429, error: { code: "rate_limit_exceeded", blocked_reason: "SAFETY" } },
    "terminal",
  ],
  [
    "unknown envelope beside quota",
    { status: 429, error: { code: "rate_limit_exceeded", metadata: { denial: "SAFETY" } } },
    "terminal",
  ],
  [
    "unsupported diagnostic type alongside quota",
    { status: 429, error: { code: "rate_limit_exceeded", reason: true } },
    "terminal",
  ],
  [
    "affirmative native Antigravity quota message",
    {
      status: 429,
      error: {
        status: "RESOURCE_EXHAUSTED",
        message:
          "Individual quota reached. Contact your administrator to enable overages. Resets in 164h27m24s.",
      },
    },
    "success",
  ],
  [
    "confirmed Codex structured quota with known reset metadata",
    {
      status: 429,
      error: {
        error: {
          type: "usage_limit_reached",
          message: "limit reached",
          plan_type: "plus",
          resets_at: 1700000000,
          resets_in_seconds: 45,
        },
      },
    },
    "success",
  ],
  [
    "unknown 429",
    { status: 429, error: { error: { code: "unknown_error", message: "Rejected" } } },
    "terminal",
  ],
  [
    "ambiguous quota",
    { status: 429, error: { code: "usage_limit_reached" }, submissionState: "ambiguous" as const },
    "terminal",
  ],
  [
    "429 quota metadata only",
    { status: 429, error: { code: "unknown_error", request: { prompt: "quota" } } },
    "terminal",
  ],
] as const) {
  test(`Agnes quota-only combo preserves ${label}`, async () => {
    const dispatched: string[] = [];
    const result = await runImageComboTargets(
      [{ modelStr: "codex/primary" }, { modelStr: "agnes/agnes-image-2.5-flash" }],
      {
        quotaOnlyFallback: true,
        resolveProvider: (target) => ({
          provider: target.modelStr.split("/")[0],
          model: target.modelStr.split("/")[1],
        }),
        resolveCredentials: async () => ({ connectionId: "test" }),
        isRateLimited: () => false,
        dispatch: async ({ provider }) => {
          dispatched.push(provider);
          return provider === "codex"
            ? { success: false, ...failure }
            : { success: true, data: { data: [{ b64_json: "image" }] } };
        },
      }
    );
    assert.equal(result.outcome, expected);
    assert.deepEqual(dispatched, expected === "success" ? ["codex", "agnes"] : ["codex"]);
  });
}

for (const [name, failure, count, expected] of [
  [
    "known not-submitted",
    { status: 400, error: "Codex paid plan required", submissionState: "not-submitted" as const },
    1,
    "success",
  ],
  [
    "local proxy not-submitted",
    { status: 503, error: "Assigned proxy unavailable", submissionState: "not-submitted" as const },
    1,
    "success",
  ],
  ["unproven proxy 503", { status: 503, error: "Assigned proxy unavailable" }, 1, "success"],
  [
    "local unsupported reference count",
    {
      status: 422,
      error: "Unsupported reference count",
      submissionState: "not-submitted" as const,
    },
    1,
    "success",
  ],
  ["unproven upstream 422", { status: 422, error: "Unsupported reference count" }, 1, "success"],
  [
    "marked 422 with policy refusal",
    { status: 422, error: "Safety policy refusal", submissionState: "not-submitted" as const },
    1,
    "success",
  ],
  ["unknown 400", { status: 400, error: "Codex paid plan required" }, 1, "success"],
  [
    "unknown multi-slot quota",
    { status: 429, error: { code: "usage_limit_reached" } },
    2,
    "success",
  ],
  [
    "definitive multi-slot quota",
    {
      status: 429,
      error: { code: "usage_limit_reached" },
      submissionState: "definitive-failure" as const,
    },
    2,
    "success",
  ],
  ["policy refusal", { status: 403, error: "safety policy violation" }, 1, "success"],
] as const) {
  test(`Agnes quota-only combo safeguards ${name}`, async () => {
    const dispatched: string[] = [];
    const result = await runImageComboTargets(
      [
        { modelStr: "codex/primary" },
        { modelStr: "openai/backup" },
        { modelStr: "agnes/agnes-image-2.5-flash" },
      ],
      {
        quotaOnlyFallback: true,
        requestedImageCount: count,
        resolveProvider: (target) => ({
          provider: target.modelStr.split("/")[0],
          model: target.modelStr.split("/")[1],
        }),
        resolveCredentials: async () => ({ connectionId: "test" }),
        isRateLimited: () => false,
        dispatch: async ({ provider }) => {
          dispatched.push(provider);
          return provider === "codex"
            ? { success: false, ...failure }
            : { success: true, data: { data: [{ b64_json: "image" }] } };
        },
      }
    );
    assert.equal(result.outcome, expected);
    assert.deepEqual(dispatched, expected === "success" ? ["codex", "openai"] : ["codex"]);
  });
}

for (const status of [401, 502, 503]) {
  for (const layout of ["before", "between", "after"] as const) {
    test(`non-Agnes edit fallback preserves ${status} (${layout} Agnes)`, async () => {
      const modelStrs =
        layout === "before"
          ? ["agnes/backup", "codex/primary", "openai/backup"]
          : layout === "between"
            ? ["codex/primary", "agnes/backup", "openai/backup"]
            : ["codex/primary", "openai/backup", "agnes/backup"];
      const dispatched: string[] = [];
      const result = await runImageComboTargets(
        modelStrs.map((modelStr) => ({ modelStr })),
        {
          quotaOnlyFallback: true,
          resolveProvider: (target) => ({
            provider: target.modelStr.split("/")[0],
            model: target.modelStr,
          }),
          resolveCredentials: async (provider) =>
            provider === "agnes" && layout === "before" ? null : { connectionId: provider },
          isRateLimited: () => false,
          dispatch: async ({ provider }) => {
            dispatched.push(provider);
            if (provider === "codex") return { success: false, status, error: "Provider failed" };
            return { success: true, data: {} };
          },
        }
      );
      assert.equal(result.outcome, "success");
      assert.deepEqual(dispatched, ["codex", "openai"]);
    });
  }
}

test("a later non-Agnes quota failure never erases an earlier nonquota refusal of Agnes", async () => {
  const dispatched: string[] = [];
  const result = await runImageComboTargets(
    ["codex/primary", "openai/backup", "agnes/backup"].map((modelStr) => ({ modelStr })),
    {
      quotaOnlyFallback: true,
      resolveProvider: (target) => ({
        provider: target.modelStr.split("/")[0],
        model: target.modelStr,
      }),
      resolveCredentials: async (provider) => ({ connectionId: provider }),
      isRateLimited: () => false,
      dispatch: async ({ provider }) => {
        dispatched.push(provider);
        if (provider === "codex") return { success: false, status: 502, error: "Provider failed" };
        if (provider === "openai")
          return { success: false, status: 429, error: "usage_limit_reached" };
        return { success: true, data: {} };
      },
    }
  );
  assert.notEqual(result.outcome, "success");
  assert.deepEqual(dispatched, ["codex", "openai"]);
});

for (const [label, primaryPin, current, backup, failure, expected, strict] of [
  [
    "exclusive account allowlist",
    "a",
    "a",
    { modelStr: "agnes/backup", allowedConnectionIds: ["b", "c"] },
    "local",
    "success",
    true,
  ],
  [
    "overlapping account allowlist",
    "a",
    "a",
    { modelStr: "agnes/backup", allowedConnectionIds: ["a", "b"] },
    "local",
    "terminal",
    true,
  ],
  [
    "empty account allowlist",
    "a",
    "a",
    { modelStr: "agnes/backup", allowedConnectionIds: [] },
    "local",
    "terminal",
    true,
  ],
  ["unpinned target", "a", "a", { modelStr: "agnes/backup" }, "local", "terminal", true],
  [
    "same explicit pin overrides disjoint allowlist",
    "a",
    "a",
    { modelStr: "agnes/backup", connectionId: "a", allowedConnectionIds: ["b"] },
    "local",
    "terminal",
    true,
  ],
  [
    "distinct explicit pin overrides overlapping allowlist",
    "a",
    "a",
    { modelStr: "agnes/backup", connectionId: "b", allowedConnectionIds: ["a"] },
    "local",
    "success",
    true,
  ],
  [
    "actual selected credential overrides target pin",
    "stale",
    "a",
    { modelStr: "agnes/backup", allowedConnectionIds: ["a"] },
    "local",
    "terminal",
    true,
  ],
  [
    "actual selected credential permits a different account",
    "stale",
    "a",
    { modelStr: "agnes/backup", allowedConnectionIds: ["stale"] },
    "local",
    "success",
    true,
  ],
  [
    "unknown credential cannot prove distinct account",
    "a",
    undefined,
    { modelStr: "agnes/backup", allowedConnectionIds: ["b"] },
    "local",
    "terminal",
    true,
  ],
  [
    "distinct provider remains eligible",
    "a",
    undefined,
    { modelStr: "codex/backup" },
    "local",
    "success",
    true,
  ],
  [
    "unknown upstream proxy 503 remains terminal",
    "a",
    "a",
    { modelStr: "agnes/backup", allowedConnectionIds: ["b"] },
    "unknown",
    "terminal",
    true,
  ],
  [
    "ambiguous proxy 503 remains terminal",
    "a",
    "a",
    { modelStr: "agnes/backup", allowedConnectionIds: ["b"] },
    "ambiguous",
    "terminal",
    true,
  ],
  [
    "policy evidence remains terminal",
    "a",
    "a",
    { modelStr: "agnes/backup", allowedConnectionIds: ["b"] },
    "policy",
    "terminal",
    true,
  ],
  [
    "legacy marked 503 overlapping allowlist remains eligible",
    "a",
    "a",
    { modelStr: "agnes/backup", allowedConnectionIds: ["a", "b"] },
    "local",
    "success",
    false,
  ],
  [
    "legacy marked 503 empty allowlist remains eligible",
    "a",
    "a",
    { modelStr: "agnes/backup", allowedConnectionIds: [] },
    "local",
    "success",
    false,
  ],
  [
    "legacy unmarked 503 behavior unchanged",
    "a",
    "a",
    { modelStr: "agnes/backup", allowedConnectionIds: ["b"] },
    "unknown",
    "success",
    false,
  ],
] as const) {
  for (const status of strict ? [400, 401, 503] : [503]) {
    test(`Agnes predispatch account fallback ${status}: ${label}`, async () => {
      const dispatched: string[] = [];
      const result = await runImageComboTargets(
        [
          { modelStr: "agnes/primary", connectionId: primaryPin },
          {
            ...backup,
            allowedConnectionIds:
              "allowedConnectionIds" in backup ? [...backup.allowedConnectionIds] : undefined,
          },
        ],
        {
          quotaOnlyFallback: strict,
          resolveProvider: (target) => ({
            provider: target.modelStr.split("/")[0],
            model: target.modelStr.split("/")[1],
          }),
          resolveCredentials: async (_provider, target) => ({
            connectionId:
              target.modelStr === "agnes/primary" ? current : pinnedConnectionIds(target)?.[0],
          }),
          isRateLimited: () => false,
          dispatch: async ({ target }) => {
            dispatched.push(target.modelStr);
            return target.modelStr === "agnes/primary"
              ? {
                  success: false,
                  status,
                  error:
                    failure === "policy"
                      ? "Safety policy refusal"
                      : status === 400
                        ? "Codex image editing requires a paid ChatGPT/Codex plan"
                        : status === 401
                          ? "Codex credentials missing accessToken — reconnect the Codex provider"
                          : "Assigned proxy unavailable",
                  submissionState:
                    failure === "unknown"
                      ? undefined
                      : failure === "ambiguous"
                        ? "ambiguous"
                        : "not-submitted",
                }
              : { success: true, data: {} };
          },
        }
      );
      assert.equal(result.outcome, expected);
      if (result.outcome === "terminal") assert.equal(result.status, status);
      assert.deepEqual(
        dispatched,
        expected === "success" ? ["agnes/primary", backup.modelStr] : ["agnes/primary"]
      );
    });
  }
}

for (const [label, submissionState, error, expected] of [
  ["local capability rejection", "not-submitted", "Unsupported reference count", "success"],
  ["upstream rejection", undefined, "Unsupported reference count", "terminal"],
  ["ambiguous rejection", "ambiguous", "Unsupported reference count", "terminal"],
  ["policy evidence", "not-submitted", "Safety policy refusal", "terminal"],
] as const) {
  test(`Agnes predispatch capability 422: ${label}`, async () => {
    const dispatched: string[] = [];
    const result = await runImageComboTargets(
      [
        { modelStr: "firefly/model-a", connectionId: "a" },
        { modelStr: "agnes/model-b", connectionId: "a" },
      ],
      {
        quotaOnlyFallback: true,
        resolveProvider: (target) => ({
          provider: target.modelStr.split("/")[0],
          model: target.modelStr,
        }),
        resolveCredentials: async () => ({ connectionId: "a" }),
        isRateLimited: () => false,
        dispatch: async ({ target }) => {
          dispatched.push(target.modelStr);
          return target.modelStr === "firefly/model-a"
            ? { success: false, status: 422, error, submissionState }
            : { success: true, data: {} };
        },
      }
    );
    assert.equal(result.outcome, expected);
    if (result.outcome === "terminal") assert.equal(result.status, 422);
    assert.deepEqual(
      dispatched,
      expected === "success" ? ["firefly/model-a", "agnes/model-b"] : ["firefly/model-a"]
    );
  });
}

for (const [label, raw, message, expected] of [
  [
    "quota behind an adapter prefix",
    { error: { code: "quota_exceeded" } },
    "Provider HTTP 429: quota response",
    "success",
  ],
  [
    "quota-looking message with policy code",
    { error: { message: "Quota exceeded", code: "content_policy_violation" } },
    "Quota exceeded",
    "terminal",
  ],
  [
    "unknown raw diagnosis cannot become quota",
    { error: { code: "unknown" } },
    "Quota exceeded",
    "terminal",
  ],
  [
    "public policy wins over raw quota",
    { error: { code: "quota_exceeded" } },
    "Safety policy refusal",
    "terminal",
  ],
  [
    "truncated raw section fails closed",
    { error: { message: "Quota exceeded", details: Array(33).fill("ok") } },
    "Quota exceeded",
    "terminal",
  ],
] as const) {
  test(`Private dispatch evidence: ${label}`, async () => {
    const exception = rememberImageDispatchFallbackClassification(new Error(message), raw);
    const result = inheritImageDispatchFallbackClassification(exception, {
      success: false,
      status: 429,
      error: message,
    });
    assert.deepEqual(result, { success: false, status: 429, error: message });
    assert.equal(
      imageDispatchFallbackClassification(result),
      expected === "success" ? "quota" : "blocked"
    );
    const called: string[] = [];
    const run = await runImageComboTargets(
      [{ modelStr: "one/primary" }, { modelStr: "agnes/backup" }],
      {
        quotaOnlyFallback: true,
        resolveProvider: (target) => ({
          provider: target.modelStr.split("/")[0],
          model: target.modelStr,
        }),
        resolveCredentials: async () => ({ connectionId: "account" }),
        isRateLimited: () => false,
        dispatch: async ({ provider }) => {
          called.push(provider);
          return provider === "one" ? result : { success: true, data: {} };
        },
      }
    );
    assert.equal(run.outcome, expected);
    assert.deepEqual(called, expected === "success" ? ["one", "agnes"] : ["one"]);
    if (run.outcome === "terminal") assert.equal(run.error, message);
  });
}
