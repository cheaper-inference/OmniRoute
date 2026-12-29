// @vitest-environment node
import { expect, it, vi } from "vitest";
import { testChatGptConnection } from "@/app/api/providers/[id]/test/chatgptTest";

const discover = vi.hoisted(() => vi.fn());
vi.mock("@/lib/providerModels/chatgptDiscovery", () => ({
  discoverChatGptModels: discover,
  ChatGptDiscoveryError: class extends Error {},
}));

it("passes the original connection to catalog discovery", async () => {
  const connection = { id: "sample", testStatus: "pending" };
  discover.mockResolvedValueOnce([]);
  const result = await testChatGptConnection(connection);
  expect(discover.mock.lastCall?.[0]).toBe(connection);
  expect(result).toMatchObject({ valid: true, diagnosis: { type: "ok" } });
});

it("retains an expired diagnosis without exposing unexpected discovery failures", async () => {
  discover.mockRejectedValueOnce({ message: "internal detail" });
  const result = await testChatGptConnection({ id: "sample", testStatus: "expired" });
  expect(result).toMatchObject({
    valid: false,
    statusCode: 503,
    error: "ChatGPT live catalog is temporarily unavailable.",
    diagnosis: { type: "token_expired", code: "expired" },
  });
  expect(JSON.stringify(result)).not.toContain("internal detail");
});
