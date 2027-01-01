// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { getAdobeModels } from "@/app/api/providers/[id]/models/adobeFireflyDiscovery";
import { maybeHandleDevinDesktopModelDiscovery } from "@/app/api/providers/[id]/models/devinDesktopDiscovery";

vi.mock("@/shared/network/safeOutboundFetch", () => ({}));
vi.mock("@/shared/network/outboundUrlGuardPolicy", () => ({}));
const { firefly, devin } = vi.hoisted(() => ({ firefly: vi.fn(), devin: vi.fn() }));
vi.mock("@omniroute/open-sse/services/adobeFireflyClient.ts", () => ({
  resolveAdobeAccessToken: async () => "test",
  discoverAdobeFireflyModels: firefly,
}));
vi.mock("@omniroute/open-sse/services/devinDesktopModels.ts", () => ({
  DEVIN_MODEL_CATALOG: [{ id: "local" }],
  discoverDevinDesktopModels: devin,
}));

afterEach(() => {
  vi.restoreAllMocks();
});

it.each([new Error("offline"), "offline"])(
  "falls back to Firefly models for %s",
  async (reason) => {
    firefly.mockRejectedValueOnce(reason);
    const result = await getAdobeModels(undefined, undefined, {});
    expect(result.source).toBe("local_catalog");
    expect(result.warning).toBe("Adobe Firefly discovery unavailable: offline");
    expect(result.failure).toEqual({});
    expect(result.models.length).toBeGreaterThan(0);
  }
);

it.each([new Error("offline"), "offline"])(
  "falls back to curated Devin models for %s",
  async (reason) => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    devin.mockRejectedValueOnce(reason);
    const response = await maybeHandleDevinDesktopModelDiscovery({
      provider: "devin-desktop",
      connectionId: "example",
      apiKey: undefined,
      accessToken: "test",
      maybeReturnCachedDiscovery: () => null,
      maybeReturnAutoFetchDisabled: () => null,
      buildDiscoveryFallbackResponse: () => null,
      buildResponse: (payload) => Response.json(payload),
      buildApiDiscoveryResponse: async () => {
        throw new Error("unexpected live catalog");
      },
    });
    expect(await response?.json()).toMatchObject({
      source: "local_catalog",
      models: [{ id: "local" }],
      warning: expect.stringContaining("discovery failed (offline)"),
    });
  }
);
