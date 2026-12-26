import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { buildComboHealthDashboardResponse } from "@/lib/usage/comboHealthDashboard";

const builders = vi.hoisted(() => ({
  forecast: vi.fn(),
  autopilot: vi.fn(),
  scoring: vi.fn(),
}));

vi.mock("@/lib/db/combos", () => ({ getCombos: vi.fn() }));
vi.mock("@/lib/usage/comboHealth", () => ({
  buildComboHealthResponse: async () => ({ combos: [] }),
}));
vi.mock("@/lib/usage/comboForecast", () => ({ buildComboForecastResponse: builders.forecast }));
vi.mock("@/lib/monitoring/comboHealthAutopilot", () => ({
  buildComboHealthAutopilotReport: builders.autopilot,
}));
vi.mock("@/lib/usage/comboScoringInspector", () => ({
  buildComboScoringInspectorResponse: builders.scoring,
}));

function loadDashboard() {
  return buildComboHealthDashboardResponse({ range: "24h", horizon: "7d", combos: [] });
}

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  builders.forecast.mockResolvedValue({ combos: [] });
  builders.autopilot.mockResolvedValue({ summary: { comboCount: 0 } });
  builders.scoring.mockResolvedValue({ combos: [] });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

test("forecast rejection preserves health and skips dependent reports", async () => {
  builders.forecast.mockRejectedValueOnce("offline");
  const result = await loadDashboard();
  expect(result.health).toEqual({ combos: [] });
  expect(result.forecast).toBeNull();
  expect(result.errors).toEqual({
    forecast: "Failed to fetch combo forecast data",
    autopilot: "Combo forecast data unavailable",
    scoring: "Combo forecast data unavailable",
  });
  expect(builders.autopilot).not.toHaveBeenCalled();
  expect(builders.scoring).not.toHaveBeenCalled();
});

test("autopilot failure leaves scoring available without a second autopilot attempt", async () => {
  builders.autopilot.mockRejectedValueOnce(null);
  const result = await loadDashboard();
  expect(result.autopilot).toBeNull();
  expect(result.errors).toEqual({ autopilot: "Failed to fetch combo health autopilot data" });
  expect(result.scoring).toEqual({ combos: [] });
  expect(builders.scoring).toHaveBeenCalledWith(expect.objectContaining({ skipAutopilot: true }));
});

test("scoring failure retains the forecast and autopilot report", async () => {
  builders.scoring.mockRejectedValueOnce({ reason: "unavailable" });
  const result = await loadDashboard();
  expect(result.scoring).toBeNull();
  expect(result.errors).toEqual({ scoring: "Failed to fetch intelligent scoring inspector data" });
  expect(result.forecast).toEqual({ combos: [] });
  expect(result.autopilot).toEqual({ summary: { comboCount: 0 } });
});
