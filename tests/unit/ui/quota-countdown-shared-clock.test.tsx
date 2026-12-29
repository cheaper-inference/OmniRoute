import React from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import QuotaCard from "../../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/QuotaCard";
import QuotaCardGrid from "../../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/QuotaCardGrid";

const T0 = Date.parse("2026-11-10T10:00:00.000Z");
const MINUTE = 60_000;
const RESET_AT = "2026-11-10T12:00:00.000Z";

// The card must render the countdown from the `now` prop the page owns, so a manual refresh
// (single provider or refresh all) advances the clock and recomputes the text at once. A card
// that keeps its own clock ignores the shared value and stays stale until its next 30s tick.
function card(now: number) {
  return (
    <QuotaCard
      connection={{ id: "conn-1", provider: "claude", authType: "oauth", isActive: true }}
      quota={{
        quotas: [
          { name: "weekly", resetAt: RESET_AT, remainingPercentage: 80, total: 100, used: 20 },
        ],
      }}
      loading={false}
      error={null}
      emailsVisible={false}
      providerLabel="Claude"
      now={now}
      onRefresh={() => {}}
      onOpenCutoff={() => {}}
      onToggleActive={() => {}}
      togglingActive={false}
    />
  );
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("quota countdown follows the page clock passed to the card", () => {
  it("recomputes the 'Resets in' text when the parent advances the clock without remounting", () => {
    vi.spyOn(Date, "now").mockReturnValue(T0);
    const view = render(card(T0));
    expect(view.container.textContent).toContain("2h 0m");

    // 90 minutes pass; the parent refresh advances the shared clock and re-renders the card.
    view.rerender(card(T0 + 90 * MINUTE));
    expect(view.container.textContent).toContain("0h 30m");
  });

  it.each([
    { layout: "provider sections", compact: false },
    { layout: "compact grid", compact: true },
  ])("threads the page clock through the $layout layout", async ({ compact }) => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json({}))
    );
    vi.spyOn(Date, "now").mockReturnValue(T0);
    const grid = (now: number) => (
      <QuotaCardGrid
        connections={[{ id: "conn-1", provider: "claude", authType: "oauth", isActive: true }]}
        quotaData={{
          "conn-1": {
            quotas: [
              { name: "weekly", resetAt: RESET_AT, remainingPercentage: 80, total: 100, used: 20 },
            ],
          },
        }}
        loading={{}}
        errors={{}}
        lastRefreshedAt={{}}
        emailsVisible={false}
        providerLabels={{ claude: "Claude" }}
        now={now}
        compact={compact}
        onRefresh={() => {}}
        onOpenCutoff={() => {}}
        onToggleActive={() => {}}
        togglingActiveId={null}
      />
    );
    const view = render(grid(T0));
    await act(async () => {});
    expect(view.container.textContent).toContain("2h 0m");

    view.rerender(grid(T0 + 90 * MINUTE));
    expect(view.container.textContent).toContain("0h 30m");
  });
});
