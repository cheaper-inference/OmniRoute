// @vitest-environment node
import { NextRequest } from "next/server";
import { expect, it, vi } from "vitest";

import { GET } from "@/app/api/gamification/stream/route";
import { getTopN } from "@/lib/gamification/leaderboard";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/gamification/leaderboard", () => ({ getTopN: vi.fn() }));

async function firstFrame(requested: string) {
  const response = await GET(
    new NextRequest(`http://localhost/api/gamification/stream?scope=${requested}`)
  );
  const reader = response.body?.getReader();
  if (!reader) throw new Error("Missing leaderboard stream");
  try {
    const { value } = await reader.read();
    return new TextDecoder().decode(value);
  } finally {
    await reader.cancel();
  }
}

it.each([
  ["global", "global"],
  ["monthly", "monthly"],
  ["contributions", "contributions"],
  ["weekly", "weekly"],
  ["tokens_shared", "tokens_shared"],
  ["unknown", "global"],
  ["", "global"],
])("streams a leaderboard snapshot for scope '%s'", async (requested, scope) => {
  vi.mocked(getTopN).mockResolvedValueOnce([]);
  const frame = await firstFrame(requested);
  expect(getTopN).toHaveBeenLastCalledWith(scope, 50);
  expect(frame).toBe(`data: ${JSON.stringify({ type: "leaderboard", scope, entries: [] })}\n\n`);
});

it("sanitizes a non-Error rejection before sending an SSE error", async () => {
  vi.mocked(getTopN).mockRejectedValueOnce(
    "Leaderboard unavailable\n    at load (/tmp/leaderboard.ts:1:2)"
  );
  const frame = await firstFrame("");
  expect(frame).toBe('event: error\ndata: {"error":"Leaderboard unavailable"}\n\n');
});
