// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

it("keeps a welcome dismissal for the current page when browser storage is disabled", async () => {
  const blocked = () => {
    throw new DOMException("Storage disabled", "SecurityError");
  };
  const getItem = vi.fn(blocked);
  const setItem = vi.fn(blocked);
  vi.stubGlobal("localStorage", { getItem, setItem });
  const plan = await import("@/shared/utils/chatgptPlanUi");

  expect(plan.shouldWelcomeChatGptPlan(true)).toBe(false);
  expect(getItem).not.toHaveBeenCalled();
  expect(plan.shouldWelcomeChatGptPlan(false)).toBe(true);
  plan.acknowledgeChatGptPlan();
  expect(setItem).toHaveBeenCalledOnce();
  expect(plan.shouldWelcomeChatGptPlan(false)).toBe(false);
  expect(getItem).toHaveBeenCalledOnce();

  vi.resetModules();
  const nextPage = await import("@/shared/utils/chatgptPlanUi");
  expect(nextPage.shouldWelcomeChatGptPlan(false)).toBe(true);
});

it("recognizes a saved acknowledgement on a fresh page without rewriting it", async () => {
  const setItem = vi.fn();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => (key === "omniroute.chatgpt.plan-welcome.v1" ? "acknowledged" : null),
    setItem,
  });
  const { shouldWelcomeChatGptPlan } = await import("@/shared/utils/chatgptPlanUi");
  expect(shouldWelcomeChatGptPlan(false)).toBe(false);
  expect(setItem).not.toHaveBeenCalled();
});

it("stops showing the quota notice at the exact reset time or when the time is missing", async () => {
  const { hasChatGptUsageLimit } = await import("@/shared/utils/chatgptPlanUi");
  const connection = {
    provider: "chatgpt",
    testStatus: "unavailable",
    lastErrorType: "quota_exhausted",
  };
  const reset = Date.UTC(2026, 0, 1);
  const timed = { ...connection, rateLimitedUntil: new Date(reset).toISOString() };
  expect(hasChatGptUsageLimit(timed, reset - 1)).toBe(true);
  expect(hasChatGptUsageLimit(timed, reset)).toBe(false);
  expect(hasChatGptUsageLimit(connection, reset)).toBe(false);
});
