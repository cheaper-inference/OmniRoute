// @vitest-environment node
import { NextRequest } from "next/server";
import { expect, it, vi } from "vitest";
import { GET } from "@/app/api/gamification/federation/leaderboard/route";

const getTopN = vi.hoisted(() => vi.fn());
vi.mock("@/lib/gamification/leaderboard", () => ({ getTopN }));
vi.mock("@/lib/db/gamification", () => ({
  getConnectedServerByKeyHash: () => ({ id: "test-server" }),
}));

it("keeps ranked scores in order and omits local row metadata", async () => {
  getTopN.mockResolvedValueOnce([
    { apiKeyId: "second", scope: "weekly", score: 42, updatedAt: 123 },
    { apiKeyId: "first", scope: "weekly", score: 0, updatedAt: 456 },
  ]);
  const response = await GET(
    new NextRequest(
      "https://example.org/api/gamification/federation/leaderboard?scope=weekly&limit=2",
      { headers: { Authorization: "Bearer fixture" } }
    )
  );
  expect(response.status).toBe(200);
  expect(getTopN).toHaveBeenCalledWith("weekly", 2);
  expect(await response.json()).toEqual({
    entries: [
      { apiKeyId: "second", score: 42 },
      { apiKeyId: "first", score: 0 },
    ],
  });
});
