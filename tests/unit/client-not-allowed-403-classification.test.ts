// #22914: command-code Go-plan 403 ("can only be used in the Command Code
// harness") was unclassified; the dashboard showed a green connection rejecting
// 100% of requests. Relay client-allowlist wording (#22785) is owned by #23006
// (tests/unit/relay-client-allowlist-403-22785.test.ts); this file covers only the
// plan-harness wording, its API-key gate, and the user_inactive signals.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  classifyProviderError,
  isPlanHarnessRefusal,
  PROVIDER_ERROR_TYPES,
} from "../../open-sse/services/errorClassifier.ts";
import { isAccountDeactivated } from "../../open-sse/services/accountFallback.ts";

// Verbatim #22914 (command-code Go plan) — user-facing wrapped form and raw upstream form.
const GO_PLAN_WRAPPED =
  "[command-code/deepseek/deepseek-v4.1-flash] [403]: This method is not allowed. The $1 Go plan can only be used in the Command Code harness: the Command Code CLI, the desktop app and the VS Code extension. Use your subscription in Command Code, upgrade to GOAT or above for API access from other harnesses, or use MOAT to use the API without usage limits, anywhere. See https://commandcode.ai/pricing (reset after 3s)";
const GO_PLAN_BODY = JSON.stringify({
  error: {
    message:
      "This method is not allowed. The $1 Go plan can only be used in the Command Code harness: the Command Code CLI, the desktop app and the VS Code extension.",
  },
});
const AUTH_BODY = JSON.stringify({ error: { message: "invalid api key", type: "auth_error" } });

describe("#22914 command-code Go plan 403", () => {
  it("classifies wrapped user-facing form as PROJECT_ROUTE_ERROR", () => {
    assert.equal(
      classifyProviderError(403, GO_PLAN_WRAPPED, "command-code"),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
    );
  });
  it("classifies raw upstream body as PROJECT_ROUTE_ERROR", () => {
    assert.equal(
      classifyProviderError(403, GO_PLAN_BODY, "command-code"),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
    );
  });
  it("is limited to API-key providers: an OAuth provider keeps FORBIDDEN", () => {
    assert.equal(
      classifyProviderError(403, GO_PLAN_BODY, "claude"),
      PROVIDER_ERROR_TYPES.FORBIDDEN
    );
  });
  it("OAuth ban notice wording stays FORBIDDEN, not project_route_error", () => {
    const ban = JSON.stringify({
      error: { message: "Your account has been banned: only official clients are allowed" },
    });
    assert.equal(classifyProviderError(403, ban, "claude"), PROVIDER_ERROR_TYPES.FORBIDDEN);
  });
  it("account penalty wins over plan-harness wording", () => {
    const body =
      "Your account has been banned. The Go plan can only be used in the Command Code harness.";
    assert.equal(isPlanHarnessRefusal(body), false);
  });
  it("rejects plain auth and benign harness prose", () => {
    assert.equal(isPlanHarnessRefusal(AUTH_BODY), false);
    assert.equal(isPlanHarnessRefusal("your harness is misconfigured"), false);
    assert.equal(classifyProviderError(403, AUTH_BODY, "command-code"), null);
  });
  it("relay allowlist wording is not a plan-harness refusal (no 24h cooldown)", () => {
    const body = "Only official clients are allowed";
    assert.equal(isPlanHarnessRefusal(body), false);
    assert.equal(
      classifyProviderError(403, body, "openai-compatible"),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
    );
  });
});

describe("#22785 smaller item: USER_INACTIVE 401 wording", () => {
  it("401 USER_INACTIVE classifies as ACCOUNT_DEACTIVATED", () => {
    const body = JSON.stringify({ code: "USER_INACTIVE", message: "User account is not active" });
    assert.equal(
      classifyProviderError(401, body, "openai-compatible"),
      PROVIDER_ERROR_TYPES.ACCOUNT_DEACTIVATED
    );
    assert.equal(isAccountDeactivated(body), true);
  });
  it("plain 401 stays UNAUTHORIZED", () => {
    assert.equal(
      classifyProviderError(401, AUTH_BODY, "openai-compatible"),
      PROVIDER_ERROR_TYPES.UNAUTHORIZED
    );
  });
});
