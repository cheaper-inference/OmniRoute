import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterAll, beforeAll, expect, it, vi } from "vitest";
import ProviderCard from "@/app/(dashboard)/dashboard/providers/components/ProviderCard";
import { useProviderRoutingSkips } from "@/app/(dashboard)/dashboard/providers/hooks/useProviderRoutingSkips";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: () => {} }) }));
vi.mock("@/shared/components/ProviderTestSlideOver", () => ({ default: () => null }));

beforeAll(() => vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true));
afterAll(() => vi.unstubAllGlobals());

it("shows the skipped account and failure time on the provider card until recovery", async () => {
  vi.useFakeTimers({
    toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "performance"],
  });
  const visibility = vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  const card = document.createElement("div");
  document.body.append(card);
  const root = createRoot(card);
  const failedAt = "2026-10-22T12:00:00.000Z";
  const generatedAt = "2026-10-22T12:00:05.000Z";
  const connectionId = "internal-connection-id";
  const name = "first-account@private.example";
  const healthy = { isActive: true, status: "healthy", cooldownRemainingMs: 0, lockouts: [] };
  const failed = {
    ...healthy,
    id: connectionId,
    name,
    status: "model_locked",
    lockouts: [
      { model: "gemini-2.5-pro", lockedAt: failedAt, until: Date.parse(generatedAt) + 1_000 },
    ],
  };
  const fetchCooldowns = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({
      generatedAt,
      connections: [failed, { ...healthy, id: "backup-1" }, { ...healthy, id: "backup-2" }],
    }),
  });
  const originalFetch = globalThis.fetch;
  vi.stubGlobal("fetch", fetchCooldowns);

  function CardWithRoutingSkips() {
    const skips = useProviderRoutingSkips(true);
    return (
      <ProviderCard
        providerId="antigravity"
        provider={{ name: "Antigravity" }}
        stats={{ total: 3, connected: 3, routingSkips: [...skips.values()] }}
        authType="oauth"
        onToggle={() => {}}
      />
    );
  }

  try {
    await act(async () => root.render(<CardWithRoutingSkips />));
    const warning = card.querySelector("details");
    expect(warning?.querySelector("summary")?.textContent).toBe("1 connection temporarily skipped");
    expect(warning?.querySelector("time")?.dateTime).toBe(failedAt);
    expect(warning?.textContent).toMatch(/fir\*+@\*+ple/);
    expect(warning?.textContent).toContain("gemini-2.5-pro");
    expect(card.innerHTML).not.toContain(connectionId);
    expect(card.innerHTML).not.toContain(name);

    await act(async () => vi.advanceTimersByTimeAsync(1_000));
    expect(card.querySelector("details")).toBeNull();
    expect(fetchCooldowns).toHaveBeenCalledTimes(1);
  } finally {
    await act(async () => root.unmount());
    vi.stubGlobal("fetch", originalFetch);
    visibility.mockRestore();
    vi.useRealTimers();
    card.remove();
  }
});
