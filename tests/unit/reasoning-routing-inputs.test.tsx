// @vitest-environment node
import { expect, it, vi } from "vitest";
import { resolveReasoningRoutingRule } from "@/lib/reasoningRouting/policy";
import {
  applyReasoningRouting,
  applyConnectionReasoningRule,
} from "@/sse/handlers/reasoningRouting";

vi.mock("@/sse/services/model", () => ({ getComboForModel: async () => ({ id: "combo" }) }));
vi.mock("@/shared/utils/apiKeyPolicy", () => ({}));
vi.mock("@/sse/utils/logger", () => ({}));
vi.mock("@/lib/reasoningRouting/policy", () => ({
  resolveReasoningRoutingRule: vi.fn().mockResolvedValue(null),
}));

it("passes normalized tags to the rule resolver and preserves an unmatched body", async () => {
  const body = { metadata: { tags: [" Work ", "work", 5, "Batch"], tag_match_mode: "ALL" } };
  const result = await applyReasoningRouting({
    request: new Request("https://example.test/"),
    body,
    modelStr: "model",
    policy: {},
    apiKeyInfo: null,
    reasoningIntent: {
      model: "model",
      effort: null,
      sourceEffort: "missing",
      hasReasoningSignal: false,
      hasThinkingBudget: false,
    },
  });
  expect(resolveReasoningRoutingRule).toHaveBeenCalledWith(
    expect.objectContaining({ comboId: "combo", requestTags: ["work", "batch"] })
  );
  expect(result.requestRoutingTags).toEqual({ tags: ["work", "batch"], matchMode: "all" });
  expect(result.body).toBe(body);
  expect(result.response).toBeNull();
});

it("passes a connection request through by reference when no intent is present", async () => {
  const requestBody = { messages: [{ role: "user", content: "hello" }] };
  const result = await applyConnectionReasoningRule({
    requestBody,
    provider: "example",
    effectiveModel: "model",
    credentials: {},
    apiKeyInfo: null,
  });
  expect(result.body).toBe(requestBody);
  expect(result.response).toBeNull();
});
