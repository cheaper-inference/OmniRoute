import { afterEach, expect, it, vi } from "vitest";

import {
  detectVolumeSignals,
  recommendStrategyOverride,
} from "../../open-sse/services/volumeDetector";

const getSettings = vi.hoisted(() => vi.fn(async () => ({ adaptiveVolumeRouting: true })));
vi.mock("@/lib/db/settings", () => ({ getSettings }));

afterEach(() => {
  vi.restoreAllMocks();
});

it.each([
  [500, "trivial", "low"],
  [2000, "low", "medium"],
  [10000, "medium", "high"],
] as const)("changes complexity only above %i estimated tokens", (threshold, at, above) => {
  // A JSON array containing a single string adds four characters.
  const text = "x".repeat(threshold * 4 - 4);
  expect(detectVolumeSignals({ input: [text] })).toMatchObject({
    estimatedTokens: threshold,
    complexity: at,
  });
  expect(detectVolumeSignals({ input: [text + "x"] })).toMatchObject({
    estimatedTokens: threshold + 1,
    complexity: above,
  });
});

it("keeps the active cost strategy when a low-complexity batch reaches ten items", async () => {
  const low = detectVolumeSignals({ input: Array(10).fill("x".repeat(220)) });
  expect(low.complexity).toBe("low");
  expect(await recommendStrategyOverride({ ...low, batchSize: 9 }, "priority")).toMatchObject({
    shouldOverride: false,
    preferEconomy: false,
  });
  expect(await recommendStrategyOverride(low, "priority")).toMatchObject({
    shouldOverride: true,
    strategy: "cost-optimized",
    preferEconomy: true,
  });
  expect(await recommendStrategyOverride(low, "cost-optimized")).toMatchObject({
    shouldOverride: false,
    strategy: "cost-optimized",
    preferEconomy: true,
  });
});

it("distributes a batch of fifty even when browser tools would otherwise force premium", async () => {
  const signals = detectVolumeSignals({ input: Array(49).fill("Screenshot"), tools: [{}, {}] });
  expect(signals).toMatchObject({ batchSize: 49, hasImages: true, complexity: "critical" });
  expect(await recommendStrategyOverride(signals, "weighted")).toMatchObject({
    strategy: "priority",
    forcePremium: true,
    preferEconomy: false,
  });
  expect(await recommendStrategyOverride({ ...signals, batchSize: 50 }, "weighted")).toMatchObject({
    strategy: "round-robin",
    forcePremium: false,
    preferEconomy: true,
  });
});

it("leaves routing unchanged when disabled or when settings cannot load", async () => {
  const signals = detectVolumeSignals({ input: Array(50).fill("x") });
  getSettings.mockResolvedValueOnce({ adaptiveVolumeRouting: false });
  const disabled = await recommendStrategyOverride(signals, "priority");
  expect(disabled).toMatchObject({
    shouldOverride: false,
    strategy: null,
    preferEconomy: false,
    forcePremium: false,
  });
  const failure = new Error("Settings unavailable");
  getSettings.mockRejectedValueOnce(failure);
  const report = vi.spyOn(console, "error").mockImplementation(() => {});
  expect(await recommendStrategyOverride(signals, "priority")).toEqual(disabled);
  expect(report).toHaveBeenCalledWith(expect.stringContaining("adaptiveVolumeRouting"), failure);
});
