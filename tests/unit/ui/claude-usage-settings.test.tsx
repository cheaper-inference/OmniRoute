import React from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ProviderLimits from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits";
import messages from "@/i18n/messages/en.json";
import { resetDbInstance } from "@/lib/db/core";
import {
  deleteProviderLimitsCache,
  getProviderLimitsCache,
  setProviderLimitsCache,
} from "@/lib/db/providerLimits";
import { toProviderLimitsCacheEntry } from "@/lib/usage/providerLimitsCache";
import { getProviderLimitsDisplayMap } from "@/lib/usage/quotaDisplay";

import QuotaCard from "../../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/QuotaCard";
import { parseQuotaData } from "../../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/quotaParsing";

vi.unmock("next-intl");

const CLAUDE_USAGE_URL = "https://claude.ai/settings/usage";
type DisplayUsage = NonNullable<React.ComponentProps<typeof QuotaCard>["quota"]>["raw"];
const localeMessages = Object.fromEntries(
  Object.entries(messages).filter(([namespace]) => namespace !== "compliance")
);

function Locale({ children }: { children: React.ReactNode }) {
  return (
    <NextIntlClientProvider locale="en" messages={localeMessages} timeZone="UTC">
      {children}
    </NextIntlClientProvider>
  );
}

function renderCard({
  provider = "claude",
  authType = "oauth",
  monthlyLimit,
  usedCredits,
  showExtraUsage = true,
  error = null,
  bankedResetCredits,
}: {
  provider?: string;
  authType?: string;
  monthlyLimit?: number | null;
  usedCredits?: number | null;
  showExtraUsage?: boolean;
  error?: string | null;
  bankedResetCredits?: number;
} = {}): Document {
  const raw = {
    quotas: {},
    bankedResetCredits,
    extraUsage: showExtraUsage
      ? {
          is_enabled: true,
          monthly_limit: monthlyLimit,
          used_credits: usedCredits,
          decimal_places: 2,
          currency: "USD",
        }
      : undefined,
  };
  return renderRawCard(raw, { provider, authType, error });
}

function renderRawCard(
  raw: DisplayUsage,
  { provider = "claude", authType = "oauth", error = null as string | null } = {}
): Document {
  const html = renderToStaticMarkup(
    <Locale>
      <QuotaCard
        connection={{ id: "connection-1", provider, authType }}
        quota={{ quotas: parseQuotaData(provider, raw), raw }}
        loading={false}
        error={error}
        emailsVisible={false}
        providerLabel={provider}
        now={Date.now()}
        onRefresh={() => {}}
        onOpenCutoff={() => {}}
        onOpenResetCredits={() => {}}
        onToggleActive={() => {}}
        togglingActive={false}
      />
    </Locale>
  );
  return new DOMParser().parseFromString(html, "text/html");
}

describe("Claude OAuth usage settings in Provider Limits", () => {
  it("labels the remaining monthly spend instead of presenting it as a balance", () => {
    const card = renderCard({ monthlyLimit: 6000, usedCredits: 1500 });
    expect(card.body.textContent).toContain("Monthly spend remaining");
    expect(card.body.textContent).toContain("$45.00");
  });

  it.each([
    { monthlyLimit: null, usedCredits: 1500 },
    { monthlyLimit: 6000, usedCredits: undefined },
  ])("holds back a number when an input is missing: %j", (amounts) => {
    const card = renderCard(amounts);
    expect(card.body.textContent).toContain("Monthly spend remaining");
    expect(card.body.textContent).toContain("Not reported");
    expect(card.body.textContent).not.toMatch(/\$\d+\.\d{2}/);
  });

  it("retains a reported zero monthly spend cap", () => {
    const card = renderCard({ monthlyLimit: 0, usedCredits: 0 });
    expect(card.body.textContent).toContain("Monthly spend remaining");
    expect(card.body.textContent).toContain("$0.00");
  });

  it("links to the provider when the quota reading is unavailable", () => {
    const card = renderCard({ showExtraUsage: false, error: "Usage unavailable" });
    const link = card.querySelector<HTMLAnchorElement>(`a[href="${CLAUDE_USAGE_URL}"]`);
    expect(link?.textContent).toBe("Open Claude usage settings");
    expect(link?.getAttribute("target")).toBe("_blank");
    expect(link?.relList.contains("noopener")).toBe(true);
    expect(link?.relList.contains("noreferrer")).toBe(true);
  });

  it.each([
    { provider: "claude", authType: "apikey" },
    { provider: "codex", authType: "oauth" },
  ])("omits Claude settings for an unrelated connection: %j", (connection) => {
    const card = renderCard(connection);
    expect(card.querySelector(`a[href="${CLAUDE_USAGE_URL}"]`)).toBeNull();
  });

  it("keeps the existing reset-credit control for a reported grant", () => {
    const card = renderCard({ bankedResetCredits: 1 });
    expect(
      Array.from(card.querySelectorAll("button")).some((button) =>
        button.textContent?.includes("View credits")
      )
    ).toBe(true);
  });
});

const connection = {
  id: "claude-monthly-spend-fixture",
  provider: "claude",
  name: "Claude spending fixture",
  authType: "oauth",
  isActive: true,
};
const testNow = "2026-12-06T08:00:00.000Z";
const quota = { quotas: { session: { remainingPercentage: 90 } } };
const extraUsage = {
  is_enabled: true,
  monthly_limit: 6000,
  used_credits: 1500,
  currency: "USD",
  decimal_places: 2,
  utilization: 25,
};
const liveUsage = { ...quota, extraUsage: { ...extraUsage, queued: true } };

function writeUsage(usage: Record<string, unknown>) {
  setProviderLimitsCache(connection.id, toProviderLimitsCacheEntry(usage, "manual", testNow));
}

function readDisplayUsage() {
  return getProviderLimitsDisplayMap()[connection.id];
}

function simulateUsageRequests() {
  const fetch = vi.fn(async (input: RequestInfo | URL) => {
    switch (String(input)) {
      case "/api/providers/client":
        return Response.json({ connections: [connection] });
      case "/api/usage/provider-limits":
        return Response.json({ caches: getProviderLimitsDisplayMap() });
      case `/api/usage/${connection.id}`:
        writeUsage(liveUsage);
        return Response.json(liveUsage);
      case "/api/resilience/cooldowns":
      case "/api/usage/availability":
        return Response.json({ generatedAt: testNow, connections: [] });
      default:
        return Response.json({});
    }
  });
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

async function mountDashboard() {
  await act(async () => {
    render(
      <Locale>
        <ProviderLimits />
      </Locale>
    );
  });
}

describe("Claude monthly spend through the Provider Limits cache", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(testNow));
    vi.spyOn(document, "visibilityState", "get").mockReturnValue("visible");
    localStorage.setItem("omniroute:limits:layoutMode", "full");
  });

  afterEach(() => {
    cleanup();
    localStorage.removeItem("omniroute:limits:layoutMode");
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
    try {
      deleteProviderLimitsCache(connection.id);
    } finally {
      resetDbInstance();
    }
  });

  it("keeps the allowance after the next cache-only poll following a live refresh", async () => {
    writeUsage(quota);
    const fetch = simulateUsageRequests();
    await mountDashboard();
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Refresh now" })));
    expect(screen.getByText("$45.00")).toBeTruthy();
    fetch.mockClear();

    await act(async () => vi.advanceTimersByTimeAsync(5000));

    expect(fetch).toHaveBeenCalledWith("/api/usage/provider-limits", expect.anything());
    expect(fetch.mock.calls.map(([url]) => String(url))).not.toContain(
      `/api/usage/${connection.id}`
    );
    expect(screen.getByText("$45.00")).toBeTruthy();
  });

  it("loads the cached allowance on a fresh page without another live refresh", async () => {
    writeUsage(liveUsage);
    const fetch = simulateUsageRequests();
    await mountDashboard();

    expect(screen.getByText("$45.00")).toBeTruthy();
    expect(fetch.mock.calls.map(([url]) => String(url))).not.toContain(
      `/api/usage/${connection.id}`
    );
    expect(toProviderLimitsCacheEntry(liveUsage, "manual").extraUsage).toEqual(extraUsage);
    expect(getProviderLimitsCache(connection.id)?.extraUsage).toEqual(extraUsage);
  });

  it("distinguishes a reported zero from an unknown amount or a disabled allowance", () => {
    writeUsage({ ...quota, extraUsage: { ...extraUsage, used_credits: 6000 } });
    expect(renderRawCard(readDisplayUsage()).body.textContent).toContain("$0.00");

    writeUsage({ ...quota, extraUsage: { ...extraUsage, used_credits: null } });
    const unknown = renderRawCard(readDisplayUsage());
    expect(unknown.body.textContent).toContain("Not reported");
    expect(unknown.body.textContent).not.toContain("$0.00");

    writeUsage({ ...quota, extraUsage: { ...extraUsage, is_enabled: false } });
    expect(getProviderLimitsCache(connection.id)?.extraUsage?.is_enabled).toBe(false);
    expect(renderRawCard(readDisplayUsage()).body.textContent).not.toContain(
      "Monthly spend remaining"
    );
  });

  it("continues to render an older cache entry without an allowance", () => {
    writeUsage(quota);
    const card = renderRawCard(readDisplayUsage());
    expect(card.body.textContent).not.toContain("Monthly spend remaining");
    expect(card.querySelector(`a[href="${CLAUDE_USAGE_URL}"]`)).not.toBeNull();
  });
});
