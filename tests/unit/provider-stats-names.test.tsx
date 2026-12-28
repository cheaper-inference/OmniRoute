// @vitest-environment node
import { expect, it, vi } from "vitest";
import { GET } from "@/app/api/provider-stats/route";
import type { ProviderCallStat, ModelCallStat } from "@/lib/db/providerStats";

const { providers, models } = vi.hoisted(() => ({
  providers: vi.fn<() => ProviderCallStat[]>(),
  models: vi.fn<() => ModelCallStat[]>(),
}));
vi.mock("@/lib/db/providerStats", () => ({
  getProviderCallStats: providers,
  getModelCallStats: models,
  buildProviderStatsSince: () => "2026-01-01",
  PROVIDER_STATS_WINDOW_DAYS: 7,
  PROVIDER_STATS_MAX_WINDOW_DAYS: 365,
}));
vi.mock("@/lib/usage/analyticsResponseCache", () => ({
  serveAnalyticsCached: (_key: string, load: () => Promise<Response>) => load(),
}));
vi.mock("@/shared/constants/providers", () => ({
  AI_PROVIDERS: { known: { name: "Catalog name" } },
}));
vi.mock("@omniroute/open-sse/services/comboMetrics.ts", () => ({ getAllComboMetrics: () => ({}) }));
vi.mock("@/shared/utils/requestTelemetry", () => ({ getTelemetrySummary: () => ({}) }));
vi.mock("@omniroute/open-sse/services/toolLatencyTracker", () => ({
  getToolLatencyByProvider: () => ({}),
}));

it.each([
  ["known", "  Local node  ", "Local node"],
  ["known", "  ", "Catalog name"],
  ["custom", null, "custom"],
])(
  "resolves %s with node %s consistently across provider and model rows",
  async (provider, nodeName, expected) => {
    const common: Pick<
      ModelCallStat,
      "provider" | "nodeName" | "successfulRequests" | "avgLatencyMs"
    > = { provider, nodeName, successfulRequests: 2, avgLatencyMs: null };
    const aggregate: ProviderCallStat = {
      ...common,
      totalRequests: 3,
      totalTokensIn: 0,
      totalTokensOut: null,
    };
    const model = { ...common, model: "sample", requests: 3 };
    providers.mockReturnValue([aggregate]);
    models.mockReturnValue([model]);
    const response = await GET(new Request("http://localhost/api/provider-stats"));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({
      providers: [{ ...aggregate, provider: expected }],
      models: [{ ...model, provider: expected }],
    });
  }
);
