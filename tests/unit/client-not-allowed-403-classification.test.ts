// #22785: relay "official clients only" 403s classify to null — no cooldown,
// no record, retry loop re-selects same target forever.
// #22914: command-code Go-plan 403 ("can only be used in the Command Code
// harness") likewise unclassified; dashboard shows green connection rejecting
// 100% of requests. Both are client/plan-scoped refusals on healthy
// credentials -> PROJECT_ROUTE_ERROR (recorded, never banned), plus
// connection cooldown exclusion in handleProjectRouteFailure.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  classifyProviderError,
  isClientNotAllowedRefusal,
  PROVIDER_ERROR_TYPES,
} from "../../open-sse/services/errorClassifier.ts";
import { isAccountDeactivated } from "../../open-sse/services/accountFallback.ts";

// Verbatim bodies captured in #22785 (relay provider).
const RELAY_BODY_1 = JSON.stringify({
  error: {
    code: "client_not_allowed",
    message:
      "本站仅支持最新版官方编程客户端使用（Codex、Claude Code、OpenCode 1.x/2.x、ZCode、DeepSeek Harness、Cursor、pi/omp、Kilo、Cline、Roo、Trae、GitHub Copilot、Grok CLI）。破坏缓存的客户端（Hermes、WorkBuddy、Minis、Qoder、伪装旧版）及脚本直连暂不支持",
  },
});
const RELAY_BODY_2 = JSON.stringify({
  error: {
    message:
      "本站 OpenAI 模型仅支持最新交互式官方编程客户端使用（Codex Desktop/TUI/VSCode、Codex CLI >=0.150、OpenCode 1.x/2.x、DeepSeek Harness、ZCode、pi/omp、Cursor、Kilo/Cline/Roo、Trae、GitHub Copilot、Grok CLI）。不支持 Claude Code 跨协议调用、旧版 Codex CLI (<0.150)、无头批处理（codex exec / Batch / SDK）及破坏缓存的客户端",
  },
});
const RELAY_BODY_3 = JSON.stringify({
  error: { message: "This site only supports the latest official clients" },
});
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

describe("#22785 relay official-clients-only 403s", () => {
  it("classifies code=client_not_allowed body as PROJECT_ROUTE_ERROR", () => {
    assert.equal(
      classifyProviderError(403, RELAY_BODY_1, "openai-compatible"),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
    );
  });
  it("classifies Chinese official-client wording without code as PROJECT_ROUTE_ERROR", () => {
    assert.equal(
      classifyProviderError(403, RELAY_BODY_2, "openai-compatible"),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
    );
  });
  it("classifies English official-clients wording as PROJECT_ROUTE_ERROR", () => {
    assert.equal(
      classifyProviderError(403, RELAY_BODY_3, "openai-compatible"),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
    );
  });
  it("predicate matches all three relay wordings", () => {
    assert.equal(isClientNotAllowedRefusal(RELAY_BODY_1), true);
    assert.equal(isClientNotAllowedRefusal(RELAY_BODY_2), true);
    assert.equal(isClientNotAllowedRefusal(RELAY_BODY_3), true);
  });
  it("predicate is status-agnostic text matching; classifier gates on 403", () => {
    assert.equal(
      classifyProviderError(401, RELAY_BODY_1, "openai-compatible"),
      PROVIDER_ERROR_TYPES.UNAUTHORIZED
    );
    assert.equal(
      classifyProviderError(500, RELAY_BODY_1, "openai-compatible"),
      PROVIDER_ERROR_TYPES.SERVER_ERROR
    );
  });
  it("keeps plain upstream auth 403 on apikey provider unclassified (null)", () => {
    assert.equal(classifyProviderError(403, AUTH_BODY, "openai-compatible"), null);
    assert.equal(isClientNotAllowedRefusal(AUTH_BODY), false);
  });
  it("does not fire on benign prose mentioning official clients", () => {
    assert.equal(
      isClientNotAllowedRefusal("Use the official client for the best experience"),
      false
    );
    assert.equal(
      classifyProviderError(
        403,
        "Use the official client for the best experience",
        "openai-compatible"
      ),
      null
    );
  });
  it("rejects empty/null bodies", () => {
    assert.equal(isClientNotAllowedRefusal(""), false);
    assert.equal(classifyProviderError(403, "", "openai-compatible"), null);
  });
});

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
  it("classifies plan-restriction wording on any provider (generic harness rule)", () => {
    assert.equal(
      classifyProviderError(403, GO_PLAN_BODY, "openai-compatible"),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
    );
  });
  it("predicate rejects plain auth and benign harness prose", () => {
    assert.equal(isClientNotAllowedRefusal(AUTH_BODY), false);
    assert.equal(isClientNotAllowedRefusal("your harness is misconfigured"), false);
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
