import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { FreeTierSourceLine } from "@/app/(dashboard)/dashboard/free-tiers/FreeTierSourceLine";
import {
  resolveFreeTierSourceState,
  type RadarStatusSnapshot,
} from "@/app/(dashboard)/dashboard/free-tiers/freeTierSourceState";
import { freeTierSummary } from "../../fixtures/free-tier-dashboard-summary";

const radar = freeTierSummary.source;
const release = { ...radar, kind: "release" as const, version: null, generatedAt: "2026-11-09" };
const enabled: RadarStatusSnapshot = {
  httpStatus: 200,
  body: { settings: { optIn: true }, feeds: { catalog: { available: true } } },
};
const unavailable = { httpStatus: 404, body: null };

it("shows the signed feed version and localized build age", () => {
  render(
    <FreeTierSourceLine
      state={resolveFreeTierSourceState({ source: radar, radarStatus: enabled })}
      source={radar}
      locale="en"
    />
  );
  expect(
    screen.getByText("Live from Radar · feed 2026.11.20.520 · built 2 hours ago")
  ).toBeTruthy();
});

it.each(["2026-11-18T10:00:00Z", "2026-11-10T10:00:00Z"])(
  "warns about an old feed and offers refresh only with opt-in",
  async (generatedAt) => {
    const source = { ...radar, generatedAt };
    const onRefresh = vi.fn();
    const { rerender } = render(
      <FreeTierSourceLine
        state={resolveFreeTierSourceState({ source, radarStatus: enabled })}
        source={source}
        locale="en"
        onRefresh={onRefresh}
      />
    );
    expect(
      screen
        .getByText(/Last update.*Showing the last signed copy\./)
        .closest('[data-variant="warning"]')
    ).not.toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Update now" }));
    expect(onRefresh).toHaveBeenCalledOnce();
    rerender(
      <FreeTierSourceLine
        state={resolveFreeTierSourceState({ source, radarStatus: unavailable })}
        source={source}
        locale="en"
        onRefresh={onRefresh}
      />
    );
    expect(screen.queryByRole("button", { name: "Update now" })).toBeNull();
  }
);

it("shows the signed-copy warning when its date is unknown", () => {
  const source = { ...radar, generatedAt: null };
  render(
    <FreeTierSourceLine
      state={resolveFreeTierSourceState({ source, radarStatus: enabled })}
      source={source}
      locale="en"
    />
  );
  expect(
    screen.getByText("The last update date is unknown. Showing the last signed copy.")
  ).toBeTruthy();
});

it("shows the release date and explains when the release wins over the cache", () => {
  const { rerender } = render(
    <FreeTierSourceLine
      state={resolveFreeTierSourceState({ source: release, radarStatus: unavailable })}
      source={release}
      locale="en"
    />
  );
  expect(screen.getByText("Catalog shipped with this version · curated Nov 9, 2026")).toBeTruthy();
  rerender(
    <FreeTierSourceLine
      state={resolveFreeTierSourceState({ source: release, radarStatus: enabled })}
      source={release}
      locale="en"
    />
  );
  expect(
    screen.getByText(
      "This version's catalog is newer than the last Radar update, so it is shown instead."
    )
  ).toBeTruthy();
  expect(screen.getByText("Catalog shipped with this version · curated Nov 9, 2026")).toBeTruthy();
});
