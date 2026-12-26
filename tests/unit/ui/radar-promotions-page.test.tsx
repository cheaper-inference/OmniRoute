import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";

import RadarOffersPage from "@/app/(dashboard)/dashboard/radar/offers/page";
import en from "@/i18n/messages/en.json";
import type { RadarPromotion } from "@/lib/radar/promotionsSchema";

vi.unmock("next-intl");
vi.mock("@/shared/components", async () => ({
  Card: (await import("@/shared/components/Card")).default,
}));

const official = "https://provider.example/offer";
const verifiedAt = "2026-12-02T00:00:00.000Z";
const expiresAt = "2099-12-31T00:00:00.000Z";
const basePromotion: RadarPromotion = {
  id: "token-offer",
  provider: "test-provider",
  category: "time_limited_promo",
  title: { en: "API trial" },
  scope: "api",
  conditions: { en: "Create an account to activate the trial." },
  amount: { kind: "tokens", count: 2_000_000, period: "one-time" },
  models: [],
  gates: ["card", "new-accounts-only"],
  startsAt: null,
  validUntil: expiresAt,
  verified: true,
  evidence: { url: official, observedAt: verifiedAt, quote: { en: "Trial" }, method: "page-quote" },
  links: { official },
  lastVerifiedAt: verifiedAt,
  discovery: "manual",
};

function mount(promotions: readonly unknown[], optIn = false, gate?: "locked" | "announced") {
  const fetch = vi.fn(async (url: string) => {
    switch (url) {
      case "/api/radar/settings":
        return Response.json({ optIn });
      case "/api/radar/status":
        return Response.json({
          star: gate ? { state: gate, enforceAfter: "2099-12-01T00:00:00Z" } : undefined,
        });
      case "/api/radar/promotions/sync":
        return Response.json({ status: gate === "locked" ? "star_required" : "updated" });
      case "/api/radar/promotions":
        return Response.json({ promotions, meta: null });
      default:
        return new Response(null, { status: 500 });
    }
  });
  vi.stubGlobal("fetch", fetch);
  render(
    <NextIntlClientProvider
      locale="en-US"
      timeZone="UTC"
      messages={{
        radarOffersPage: en.radarOffersPage,
        referralDisclosure: en.referralDisclosure,
        starUnlock: en.starUnlock,
      }}
    >
      <RadarOffersPage />
    </NextIntlClientProvider>
  );
  return fetch;
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each(["locked", "announced"] as const)("shows the star gate when %s", async (gate) => {
  await act(async () => {
    mount([basePromotion], true, gate);
  });
  expect(screen.getByRole("button", { name: "Unlock with GitHub" })).toBeTruthy();
  expect(screen.queryByText(en.radarOffersPage.loadFailed)).toBeNull();
  if (gate === "locked") {
    expect(screen.queryByRole("article", { name: "API trial" })).toBeNull();
  } else {
    expect(screen.getByRole("article", { name: "API trial" })).toBeTruthy();
  }
});

it("loads the promotions cache and shows verification, gates, dates and tokens", async () => {
  const fetch = mount([
    basePromotion,
    { ...basePromotion, id: "expired", title: { en: "Expired trial" }, validUntil: verifiedAt },
  ]);
  expect(screen.getByRole("heading", { name: "Promotions" })).toBeTruthy();
  expect(
    screen.getByText(
      "Limited-time offers from AI providers. A person checks each one before it shows up here."
    )
  ).toBeTruthy();
  expect(
    screen.getByText(
      "New free offers and promotions are added every week. Watch the real number grow on the Radar."
    )
  ).toBeTruthy();
  const card = within(await screen.findByRole("article", { name: "API trial" }));
  expect(fetch).toHaveBeenCalledWith("/api/radar/promotions");
  expect(fetch).not.toHaveBeenCalledWith("/api/radar/offers");
  expect(screen.queryByText("Expired trial")).toBeNull();
  for (const label of [
    "Card required",
    "New accounts only",
    "No referral",
    "~2M tokens",
    "Verified on the provider's page",
    "Checked on the provider's page on 12/2/2026",
    "Ends 12/31/2099",
  ]) {
    expect(card.getByText(label)).toBeTruthy();
  }
  expect(card.getByRole("link", { name: "Official page (no referral)" }).getAttribute("href")).toBe(
    official
  );
  expect(document.body.textContent).not.toMatch(/supporter key|contributor|support the project/i);
});

it("keeps dollar credit in dollars and shows the manual check, scope and start date", async () => {
  const { verified: _verified, ...withoutVerification } = basePromotion;
  mount([
    {
      ...withoutVerification,
      title: { en: "Tool trial" },
      category: "signup_credit",
      scope: "tool",
      amount: { kind: "credit", currency: "USD", amountMinor: 1500, period: "monthly" },
      startsAt: "2099-12-01T00:00:00.000Z",
      validUntil: null,
      evidence: { ...basePromotion.evidence, method: "manual" },
    },
  ]);
  const card = within(await screen.findByRole("article", { name: "Tool trial" }));
  for (const label of [
    "$15.00",
    "per month",
    "Only inside the tool",
    "Not verified",
    "Checked manually on 12/2/2026",
    "Starts 12/1/2099",
    "No end date",
  ]) {
    expect(card.getByText(label)).toBeTruthy();
  }
});

it("shows the official and referral links together without exposing benefit text", async () => {
  const termsUrl = "https://provider.example/terms";
  const url = "https://provider.example/offer?ref=project";
  mount([
    {
      ...basePromotion,
      links: { official, referral: { url, termsUrl, userBenefit: { en: "Bonus value $20" } } },
    },
  ]);
  const card = within(await screen.findByRole("article", { name: "API trial" }));
  expect(card.getByText("Referral link", { exact: true })).toBeTruthy();
  expect(card.getByRole("link", { name: "Official page (no referral)" }).getAttribute("href")).toBe(
    official
  );
  expect(card.getByRole("link", { name: "Program terms" }).getAttribute("href")).toBe(termsUrl);
  expect(card.getAllByRole("link")[0].getAttribute("href")).toBe(url);
  expect(card.queryByText(/Bonus value|You get|receives usage credits/)).toBeNull();
  expect(card.queryByText("No referral", { exact: true })).toBeNull();
});

it("shows the empty state and refreshes via the local promotions sync route", async () => {
  const fetch = mount([]);
  expect(await screen.findByText("No active promotions right now.")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Refresh promotions" }));
  expect(fetch).toHaveBeenCalledWith("/api/radar/promotions/sync", { method: "POST" });
  await screen.findByRole("button", { name: "Refresh promotions" });
});
