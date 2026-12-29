// @vitest-environment node
import { expect, it, vi } from "vitest";
import { computeAnalytics } from "@/lib/usageAnalytics";
vi.mock("@/lib/db/settings", () => ({ getPricingForModel: async (): Promise<null> => null }));

it("keeps provider totals separate while grouping short names and renamed keys", async () => {
  const common = {
    timestamp: "2025-02-01T12:00:00Z",
    model: "models/chat",
    connectionId: "c",
    apiKeyId: "id",
  };
  const result = await computeAnalytics(
    [
      {
        ...common,
        provider: "alpha",
        tokens: { input: 0, prompt_tokens: 90, output: 2 },
        apiKeyName: "first",
      },
      {
        ...common,
        provider: "beta",
        tokens: { prompt_tokens: 5, completion_tokens: 3 },
        apiKeyName: "second",
      },
    ],
    "all",
    { c: "Work" }
  );
  expect(result.byModel.map((m) => [m.provider, m.pct])).toEqual([
    ["beta", "80.0"],
    ["alpha", "20.0"],
  ]);
  expect(result.byProvider.map((p) => p.totalTokens)).toEqual([8, 2]);
  expect(result.byAccount).toEqual([{ account: "Work", requests: 2, cost: 0, totalTokens: 10 }]);
  expect(result.byApiKey).toMatchObject([
    { apiKeyId: "id", historicalApiKeyNames: ["first", "second"], totalTokens: 10 },
  ]);
  expect(result.dailyTrend).toMatchObject([{ requests: 2, promptTokens: 5, completionTokens: 5 }]);
  expect(result.dailyByModel).toMatchObject([{ chat: 10 }]);
});
