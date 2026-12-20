// A credit phrase found anywhere in an upstream error body used to park a shared
// connection as credits_exhausted on every status except 400. Upstreams quote the
// caller's own input back in 404/413/422/403/5xx bodies too (unknown model names,
// validation errors that repeat the offending field), so the caller could choose
// that text. A credit text signal now counts only with a structured credit code,
// for a provider whose documented credit answer is message-only, or in a fixed
// provider envelope. A 402 keeps the plain text match: the status itself is the
// upstream's billing verdict. "payment required" is no longer a text signal.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-credit-text-anchor-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { COOLDOWN_MS } = await import("../../open-sse/config/constants.ts");
const { checkFallbackError, CREDITS_EXHAUSTED_SIGNALS } =
  await import("../../open-sse/services/accountFallback.ts");
const { classifyProviderError, classifyFakeSuccessBody, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");
const { resolveTerminalConnectionStatus, shouldParkCreditsExhausted } =
  await import("../../src/sse/services/authTerminalStatus.ts");
const { isCreditsExhaustedForStatus } =
  await import("../../open-sse/services/accountFallback/creditsExhaustedForStatus.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

const PROVIDER = "openai";
const MODEL = "gpt-4o-mini";
const ECHO_STATUSES = [404, 413, 422, 403, 500, 503];

const ECHO_BODIES: Record<string, string> = {
  "unknown model name": JSON.stringify({
    error: { message: "model 'insufficient balance' not found", type: "invalid_request_error" },
  }),
  "pydantic validation echoing the input": JSON.stringify({
    detail: [
      {
        type: "string_too_long",
        loc: ["body", "messages", 0, "content"],
        msg: "String should have at most 8 characters",
        input: "you are out of credits",
      },
    ],
  }),
  "bare text echo": "Invalid value for field 'exceeded your current quota'",
};

const CODED_BODY = JSON.stringify({
  error: { message: "insufficient balance", code: "insufficient_balance" },
});

function verdicts(status: number, text: string, provider = PROVIDER) {
  const result = checkFallbackError(status, text, 0, MODEL, provider);
  const classified = classifyProviderError(status, text, provider);
  return {
    gate: isCreditsExhaustedForStatus(status, provider, text),
    classified,
    fallbackCredits: result.creditsExhausted === true,
    park: shouldParkCreditsExhausted(status, {}, false, text, provider),
    terminal: resolveTerminalConnectionStatus(status, result, classified, provider, false, text),
  };
}

for (const status of ECHO_STATUSES) {
  for (const [label, text] of Object.entries(ECHO_BODIES)) {
    test(`${status} ${label}: an echoed credit phrase never parks the connection`, () => {
      const v = verdicts(status, text);
      assert.equal(v.gate, false, "isCreditsExhaustedForStatus");
      assert.notEqual(v.classified, PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED, "classifyProviderError");
      assert.equal(v.fallbackCredits, false, "checkFallbackError.creditsExhausted");
      assert.equal(v.park, false, "shouldParkCreditsExhausted");
      assert.notEqual(v.terminal, "credits_exhausted", "resolveTerminalConnectionStatus");
    });
  }

  test(`${status}: a structured credit code still parks the connection`, () => {
    const v = verdicts(status, CODED_BODY);
    assert.equal(v.gate, true, "isCreditsExhaustedForStatus");
    assert.equal(v.fallbackCredits, true, "checkFallbackError.creditsExhausted");
    assert.equal(v.park, true, "shouldParkCreditsExhausted");
    assert.equal(v.terminal, "credits_exhausted", "resolveTerminalConnectionStatus");
  });

  test(`${status}: the code also counts when only the parsed body carries it`, () => {
    const parsed = JSON.parse(CODED_BODY);
    assert.equal(
      isCreditsExhaustedForStatus(status, PROVIDER, "insufficient balance", parsed),
      true
    );
    const result = checkFallbackError(
      status,
      "insufficient balance",
      0,
      MODEL,
      PROVIDER,
      null,
      null,
      {
        code: "insufficient_balance",
      }
    );
    assert.equal(result.creditsExhausted, true);
  });
}

test("403 with a structured credit code classifies as QUOTA_EXHAUSTED", () => {
  assert.equal(
    classifyProviderError(403, CODED_BODY, PROVIDER),
    PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED
  );
});

test("402 keeps the plain text match: the status is the upstream's billing verdict", () => {
  for (const text of [
    JSON.stringify({ error: { message: "insufficient balance" } }),
    "You are out of credits",
  ]) {
    const v = verdicts(402, text);
    assert.equal(v.gate, true, text);
    assert.equal(v.classified, PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED, text);
    assert.equal(v.fallbackCredits, true, text);
    assert.equal(v.park, true, text);
    assert.equal(v.terminal, "credits_exhausted", text);
  }
});

for (const [label, text] of [
  ["JSON body", JSON.stringify({ error: { message: "Payment Required" } })],
  ["text body", "Payment Required"],
] as const) {
  test(`402 Payment Required (${label}) keeps the credits verdict and its cooldown`, () => {
    // "payment required" only counts on a 402, where it is the status's own wording.
    assert.equal(isCreditsExhaustedForStatus(402, PROVIDER, text), true);
    const result = checkFallbackError(402, text, 0, MODEL, PROVIDER);
    assert.equal(result.shouldFallback, true);
    assert.equal(result.reason, "quota_exhausted");
    assert.equal(result.creditsExhausted, true);
    assert.equal(result.cooldownMs, COOLDOWN_MS.paymentRequired);
    const v = verdicts(402, text);
    assert.equal(v.classified, PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED);
    assert.equal(v.park, true);
    assert.equal(v.terminal, "credits_exhausted");
  });
}

test('"payment required" is no longer a free-text credit signal', () => {
  assert.equal(CREDITS_EXHAUSTED_SIGNALS.includes("payment required"), false);
  // Even for a provider whose message-only credit form is trusted, a 404/422 that
  // only says "payment required" (an echoed field, a model id) is not a credit verdict.
  for (const provider of [PROVIDER, "openai-compatible-node-1", "command-code"]) {
    for (const status of [404, 422]) {
      for (const text of [
        JSON.stringify({ error: { message: "Invalid field 'payment required'" } }),
        "payment required is not a valid model ID",
      ]) {
        assert.equal(
          isCreditsExhaustedForStatus(status, provider, text),
          false,
          `${provider} ${status}`
        );
        assert.equal(
          shouldParkCreditsExhausted(status, {}, false, text, provider),
          false,
          `${provider} ${status}`
        );
      }
    }
  }
});

test("provider-anchored message-only forms keep working on their own status", () => {
  // Z.AI/GLM code 1113: HTTP 429; the extracted message is Chinese-only.
  for (const provider of ["glm", "zai"]) {
    assert.equal(
      isCreditsExhaustedForStatus(429, provider, "余额不足或无可用资源包,请充值。"),
      true
    );
  }
  // FriendliAI: HTTP 403 {"detail":"You've exhausted all your credits"}.
  assert.equal(
    isCreditsExhaustedForStatus(
      403,
      "friendliai",
      '{"detail":"You\'ve exhausted all your credits"}'
    ),
    true
  );
  // The same text from a provider outside those lists, or on another status, is not enough.
  assert.equal(
    isCreditsExhaustedForStatus(429, "openai", "余额不足或无可用资源包,请充值。"),
    false
  );
  assert.equal(isCreditsExhaustedForStatus(404, "glm", "model '余额不足' not found"), false);
  assert.equal(
    isCreditsExhaustedForStatus(404, "friendliai", "model 'exhausted all your credits' not found"),
    false
  );
});

test("a structured credit type (error.type) anchors the text like a code", () => {
  const body = JSON.stringify({
    error: { type: "insufficient_quota", message: "insufficient_quota" },
  });
  assert.equal(isCreditsExhaustedForStatus(403, "opencode-zen", body), true);
  assert.equal(
    isCreditsExhaustedForStatus(403, "openai", "insufficient_quota", {
      code: null,
      type: "insufficient_quota",
    }),
    true
  );
});

test("fixed envelopes anchor only as the whole message or at its start", () => {
  // OmniRoute's own "all connections spent" answer, relayed by a chained instance.
  const omni = "[openai] All 3 connection(s) credits exhausted — please reconnect in the dashboard";
  assert.equal(isCreditsExhaustedForStatus(401, PROVIDER, omni), true);
  assert.equal(
    isCreditsExhaustedForStatus(401, PROVIDER, JSON.stringify({ error: { message: omni } })),
    true
  );
  assert.equal(isCreditsExhaustedForStatus(404, PROVIDER, `model '${omni}' not found`), false);
  // Claude OAuth: Anthropic envelope, message starting with the fixed phrase.
  const claudeBody = (message: string) =>
    JSON.stringify({ type: "error", error: { type: "rate_limit_error", message } });
  assert.equal(
    isCreditsExhaustedForStatus(
      429,
      "claude",
      claudeBody("Your credit balance is too low. Please purchase credits.")
    ),
    true
  );
  assert.equal(
    isCreditsExhaustedForStatus(
      429,
      "claude",
      claudeBody("Unknown model 'your credit balance is too low'")
    ),
    false
  );
});

// The anchor is required only where, without it, the error would not be terminal.
// A 401 becomes "expired" and an unrecognised 403 from a provider that is not an
// API-key provider becomes "banned"; credits_exhausted (recovered on its own by
// connectionRecovery) is the milder terminal state, so the base text match stays.
const UNANCHORED_CREDIT_BODY = JSON.stringify({
  error: { message: "Your account is out of credits" },
});

function terminalPaths(status: number, text: string, provider: string) {
  const result = checkFallbackError(status, text, 0, MODEL, provider);
  const classified = classifyProviderError(status, text, provider);
  return {
    gate: isCreditsExhaustedForStatus(status, provider, text),
    classified,
    park: shouldParkCreditsExhausted(status, result, false, text, provider),
    terminal: resolveTerminalConnectionStatus(status, result, classified, provider, false, text),
  };
}

for (const provider of ["openai", "claude"]) {
  test(`401 ${provider}: an unanchored credit phrase still parks as credits_exhausted`, () => {
    const v = terminalPaths(401, UNANCHORED_CREDIT_BODY, provider);
    assert.equal(v.gate, true);
    assert.equal(v.classified, PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED);
    assert.equal(v.park, true);
    assert.equal(v.terminal, "credits_exhausted");
  });
}

for (const provider of ["claude", "codex"]) {
  test(`403 ${provider} (OAuth): an unanchored credit phrase still parks as credits_exhausted`, () => {
    const v = terminalPaths(403, UNANCHORED_CREDIT_BODY, provider);
    assert.equal(v.gate, true);
    assert.equal(v.classified, PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED);
    assert.equal(v.park, true);
    assert.equal(v.terminal, "credits_exhausted");
  });
}

test("403 openai (API key): an echoed credit phrase is neither credits_exhausted nor terminal", () => {
  for (const text of [UNANCHORED_CREDIT_BODY, ...Object.values(ECHO_BODIES)]) {
    const v = terminalPaths(403, text, "openai");
    assert.equal(v.gate, false, text);
    assert.notEqual(v.classified, PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED, text);
    assert.equal(v.park, false, text);
    assert.equal(v.terminal, null, text);
  }
});

test("anthropic-compatible-* rate_limit_error credit body keeps the base account scope", () => {
  // checkFallbackError's account-scope decision reads the base Anthropic error types
  // (invalid_request_error, billing_error): this body never parks the whole connection.
  const text = JSON.stringify({
    type: "error",
    error: {
      type: "rate_limit_error",
      message:
        "Your credit balance is too low to access the Anthropic API. Please go to Plans & Billing to upgrade or purchase credits.",
    },
  });
  for (const status of [400, 403, 429, 500, 503]) {
    const result = checkFallbackError(status, text, 0, MODEL, "anthropic-compatible-x");
    assert.notEqual(result.creditsExhausted, true, String(status));
  }
  const at429 = checkFallbackError(429, text, 0, MODEL, "anthropic-compatible-x");
  assert.equal(at429.reason, "rate_limit_exceeded");
  // Claude OAuth: the same body is a credit verdict (claude-quota-chat-ordering).
  assert.equal(isCreditsExhaustedForStatus(429, "claude", text), true);
});

// Without an anchor a credit phrase is still a NON-terminal quota verdict, as before:
// quota_exhausted with the credit cooldown, so combos that fall back only on quota
// exhaustion still advance. Only the terminal credits_exhausted state needs the anchor
// (classifyProviderError's QUOTA_EXHAUSTED is terminal in chatCore, so it stays anchored).
const OPENAI_QUOTA_TEXT = JSON.stringify({
  error: {
    message: "You exceeded your current quota, please check your plan and billing details.",
  },
});

test("429 openai quota text without a code: quota_exhausted with the credit cooldown", () => {
  const result = checkFallbackError(429, OPENAI_QUOTA_TEXT, 0, MODEL, PROVIDER);
  assert.equal(result.shouldFallback, true);
  assert.equal(result.reason, "quota_exhausted");
  assert.equal(result.cooldownMs, COOLDOWN_MS.paymentRequired);
});

test("429 openai quota text without a code: not credits_exhausted", () => {
  const result = checkFallbackError(429, OPENAI_QUOTA_TEXT, 0, MODEL, PROVIDER);
  assert.notEqual(result.creditsExhausted, true);
  const classified = classifyProviderError(429, OPENAI_QUOTA_TEXT, PROVIDER);
  assert.equal(shouldParkCreditsExhausted(429, result, false, OPENAI_QUOTA_TEXT, PROVIDER), false);
  assert.equal(
    resolveTerminalConnectionStatus(429, result, classified, PROVIDER, false, OPENAI_QUOTA_TEXT),
    null
  );
});

test("429 anthropic-compatible-* rate_limit_error credit body: same reason and cooldown as a plain 429", () => {
  const text = JSON.stringify({
    type: "error",
    error: {
      type: "rate_limit_error",
      message:
        "Your credit balance is too low to access the Anthropic API. Please go to Plans & Billing to upgrade or purchase credits.",
    },
  });
  const provider = "anthropic-compatible-x";
  const result = checkFallbackError(429, text, 0, MODEL, provider);
  const plain = checkFallbackError(429, "Rate limit exceeded", 0, MODEL, provider);
  assert.equal(result.reason, plain.reason);
  assert.equal(result.reason, "rate_limit_exceeded");
  assert.equal(result.cooldownMs, plain.cooldownMs);
  assert.notEqual(result.creditsExhausted, true);
});

test("403 API-key provider with AUTHZ_INSUFFICIENT_BALANCE parks as credits_exhausted (#10966 body)", () => {
  const text = JSON.stringify({
    error: {
      type: "AUTHZ_INSUFFICIENT_BALANCE",
      message:
        "Insufficient account balance. Top up your account at https://example.invalid/billing",
    },
  });
  assert.equal(isCreditsExhaustedForStatus(403, PROVIDER, text), true);
  const result = checkFallbackError(403, text, 0, MODEL, PROVIDER);
  assert.equal(result.creditsExhausted, true);
  const classified = classifyProviderError(403, text, PROVIDER);
  assert.equal(classified, PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED);
  assert.equal(shouldParkCreditsExhausted(403, result, false, text, PROVIDER), true);
  assert.equal(
    resolveTerminalConnectionStatus(403, result, classified, PROVIDER, false, text),
    "credits_exhausted"
  );
});

function parkVerdicts(status: number, text: string, provider: string) {
  const result = checkFallbackError(status, text, 0, MODEL, provider);
  const classified = classifyProviderError(status, text, provider);
  return {
    credits: result.creditsExhausted === true,
    park: shouldParkCreditsExhausted(status, result, false, text, provider),
    terminal: resolveTerminalConnectionStatus(status, result, classified, provider, false, text),
  };
}

// Moonshot Open Platform's empty wallet is a message-only 429. The native ids are the
// ones resolveMoonshotOrigin maps to api.moonshot.ai with no base URL: kimi, moonshot.
const MOONSHOT_EMPTY_WALLET = "You have insufficient balance, please recharge your account";
const MOONSHOT_SUSPENDED =
  "[429]: Your account org-x <ak-z> is suspended due to insufficient balance, please recharge your account or check your plan and billing details";

test("429 native Moonshot (kimi, moonshot) empty wallet parks as credits_exhausted", () => {
  for (const provider of ["kimi", "moonshot"]) {
    for (const text of [MOONSHOT_EMPTY_WALLET, MOONSHOT_SUSPENDED]) {
      const v = parkVerdicts(429, text, provider);
      assert.deepEqual(
        v,
        { credits: true, park: true, terminal: "credits_exhausted" },
        `${provider}: ${text}`
      );
    }
  }
});

test("400 native Moonshot empty-wallet text does not park (a 400 can echo caller text)", () => {
  for (const provider of ["kimi", "moonshot"]) {
    const v = parkVerdicts(400, MOONSHOT_EMPTY_WALLET, provider);
    assert.deepEqual(v, { credits: false, park: false, terminal: null }, provider);
  }
});

test("429 empty-wallet text on a provider that is not Moonshot does not park", () => {
  for (const provider of ["openai", "kimi-coding-apikey"]) {
    const v = parkVerdicts(429, MOONSHOT_EMPTY_WALLET, provider);
    assert.deepEqual(v, { credits: false, park: false, terminal: null }, provider);
  }
});

const ANTHROPIC_CREDIT_MESSAGE =
  "Your credit balance is too low to access the Anthropic API. Please go to Plans & Billing to upgrade or purchase credits.";

test("400 claude credit body, as production delivers it, does not park (same as base)", () => {
  // parseUpstreamError hands checkFallbackError and the classifier error.message, with
  // the type in structuredError; the raw JSON as text is covered too.
  const structured = { type: "invalid_request_error" };
  const raw = JSON.stringify({
    type: "error",
    error: { type: "invalid_request_error", message: ANTHROPIC_CREDIT_MESSAGE },
  });
  for (const [text, s] of [
    [ANTHROPIC_CREDIT_MESSAGE, structured],
    [raw, undefined],
  ] as const) {
    const result = checkFallbackError(400, text, 0, MODEL, "claude", null, null, s);
    const classified = classifyProviderError(400, text, "claude", undefined, s);
    assert.notEqual(result.creditsExhausted, true, text);
    assert.equal(shouldParkCreditsExhausted(400, result, false, text, "claude"), false, text);
    assert.equal(
      resolveTerminalConnectionStatus(400, result, classified, "claude", false, text),
      null,
      text
    );
  }
});

test("400 claude: the bare credit sentence, with no envelope, does not park", () => {
  assert.deepEqual(parkVerdicts(400, ANTHROPIC_CREDIT_MESSAGE, "claude"), {
    credits: false,
    park: false,
    terminal: null,
  });
});

test("fake-success 200: a short 'Payment Required' body is QUOTA_EXHAUSTED", () => {
  for (const provider of ["pollinations", "perplexity-web"]) {
    for (const text of ["Payment Required", "402 Payment Required"]) {
      assert.equal(
        classifyFakeSuccessBody(text, provider),
        PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED,
        `${provider}: ${text}`
      );
    }
  }
});

// On 400 a plan-window quota text (5h subscription, weekly) counts only with a credit
// code or type; checkFallbackError hands quotaTextSignalCountsForStatus the whole
// structuredError, so error.type counts as well as error.code.
const FIVE_HOUR_TEXT = "Usage Limit Reached. Please wait until 5h.";
const WEEKLY_TEXT = "you (acme-corp) have reached your weekly usage limit";

test("400 plan-window quota text with a credit code or type in structuredError gets the window cooldown", () => {
  for (const structured of [{ code: "insufficient_quota" }, { type: "insufficient_quota" }]) {
    const fiveHour = checkFallbackError(
      400,
      FIVE_HOUR_TEXT,
      0,
      MODEL,
      "claude",
      null,
      null,
      structured
    );
    assert.equal(fiveHour.reason, "quota_exhausted", JSON.stringify(structured));
    assert.ok(fiveHour.cooldownMs >= 5 * 60 * 1000, `5h: ${fiveHour.cooldownMs}`);
    const weekly = checkFallbackError(400, WEEKLY_TEXT, 0, MODEL, "claude", null, null, structured);
    assert.equal(weekly.reason, "quota_exhausted", JSON.stringify(structured));
    assert.equal(weekly.cooldownMs, 24 * 60 * 60 * 1000);
  }
});

test("400 plan-window quota text without a credit code or type gets no window cooldown", () => {
  for (const text of [FIVE_HOUR_TEXT, WEEKLY_TEXT]) {
    const result = checkFallbackError(400, text, 0, MODEL, "claude", null, null, {
      type: "invalid_request_error",
    });
    assert.notEqual(result.reason, "quota_exhausted", text);
    assert.ok(result.cooldownMs < 5 * 60 * 1000, `${text}: ${result.cooldownMs}`);
  }
});
