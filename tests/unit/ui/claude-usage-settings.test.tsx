import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

import QuotaCard from "../../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/QuotaCard";
import { parseQuotaData } from "../../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/quotaParsing";

const CLAUDE_USAGE_URL = "https://claude.ai/settings/usage";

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
  const html = renderToStaticMarkup(
    <QuotaCard
      connection={{ id: "connection-1", provider, authType }}
      quota={{ quotas: parseQuotaData(provider, raw), raw }}
      loading={false}
      error={error}
      emailsVisible={false}
      providerLabel={provider}
      onRefresh={() => {}}
      onOpenCutoff={() => {}}
      onOpenResetCredits={() => {}}
      onToggleActive={() => {}}
      togglingActive={false}
    />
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
