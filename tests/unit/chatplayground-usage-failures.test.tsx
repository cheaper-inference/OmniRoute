// @vitest-environment node
import { afterEach, expect, test, vi } from "vitest";
import { getChatPlaygroundUsage } from "../../open-sse/services/usage/chatplayground.ts";

vi.mock("../../open-sse/services/chatplaygroundAuth.ts", () => ({
  resolveChatPlaygroundAuth: async () => ({ headers: {} }),
}));

afterEach(() => {
  vi.unstubAllGlobals();
});

test.each([
  { label: "Error", reason: new Error("offline") },
  { label: "string", reason: "offline" },
])(
  "ChatPlayground returns the fallback plan after rejection with type $label",
  async ({ reason }) => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(reason));
    await expect(getChatPlaygroundUsage()).resolves.toEqual({
      plan: "ChatPlayground",
      message: "ChatPlayground quota fetch failed: offline",
    });
  }
);

test("ChatPlayground removes local paths from quota request failures", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue("connection failed at /private/path"));
  const result = await getChatPlaygroundUsage();
  expect(result.message).toContain("connection failed");
  expect(result.message).not.toContain("/private/path");
});
