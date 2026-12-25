import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { afterEach, expect, it, vi } from "vitest";

import RadarPage from "@/app/(dashboard)/dashboard/radar/page";
import en from "@/i18n/messages/en.json";
import { ReferralDisclosure } from "@/shared/components/referral/ReferralDisclosure";

vi.unmock("next-intl");
vi.mock("@/shared/components", async () => ({
  Card: (await import("@/shared/components/Card")).default,
}));
vi.mock("@/app/(dashboard)/dashboard/radar/RadarCatalogTable", () => ({
  RadarCatalogTable: () => null,
}));

const officialUrl = "https://provider.example/signup";
const referralUrl = "https://provider.example/signup?ref=project";
const termsUrl = "https://provider.example/terms";

function mount(children: ReactNode) {
  return render(
    <NextIntlClientProvider
      locale="en"
      timeZone="UTC"
      messages={{
        radarPage: en.radarPage,
        referralDisclosure: en.referralDisclosure,
        starInvite: en.starInvite,
      }}
    >
      {children}
    </NextIntlClientProvider>
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each(["official", "referral"] as const)(
  "discloses the referral beside both links with %s primary",
  (primary) => {
    const { container } = mount(
      <ReferralDisclosure
        officialUrl={officialUrl}
        referral={{ url: referralUrl, termsUrl }}
        primary={primary}
      />
    );
    const official = screen.getByRole("link", { name: "Official page (no referral)" });
    const signup = screen.getByRole("link", { name: "Sign up" });
    const terms = screen.getByRole("link", { name: "Program terms" });
    const label = screen.getByText("Referral link", { exact: true });
    expect(label.parentElement).toBe(signup.parentElement);
    expect(label.classList.contains("text-xs")).toBe(true);
    expect(label.className).not.toMatch(/opacity|\/70|text-\[10px\]/);
    expect(official.getAttribute("href")).toBe(officialUrl);
    expect(signup.getAttribute("href")).toBe(referralUrl);
    expect(terms.getAttribute("href")).toBe(termsUrl);
    expect(screen.getAllByRole("link")[0]).toBe(primary === "official" ? official : signup);
    expect(official.classList.contains("ci-button--default")).toBe(primary === "official");
    expect(signup.classList.contains("ci-button--default")).toBe(primary === "referral");
    expect(signup.getAttribute("rel")).toBe("sponsored noopener noreferrer");
    for (const link of [official, terms]) {
      expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    }
    expect(container.textContent).not.toMatch(/receives usage credits|You get|\$|\d/);
  }
);

it("shows only the official link without a referral", () => {
  mount(<ReferralDisclosure officialUrl={officialUrl} referral={null} primary="official" />);
  expect(screen.getAllByRole("link")).toEqual([
    screen.getByRole("link", { name: "Official page (no referral)" }),
  ]);
  expect(screen.queryByText("Referral link", { exact: true })).toBeNull();
});

function stubRadar() {
  const legacy = {
    provider: "Legacy provider",
    url: "https://legacy.example/",
    requiredAction: "Create an account",
  };
  const fixed = {
    provider: "Disclosed provider",
    requiredAction: `Referral link · Prefer no referral? ${officialUrl}`,
    url: referralUrl,
    officialUrl,
    userBenefit: null,
    projectBenefit: { en: "Private benefit $123" },
    termsUrl,
  };
  const direct = {
    provider: "Direct provider",
    url: officialUrl,
    requiredAction: "No referral · Create an account",
  };
  const campaign = {
    ...fixed,
    provider: "Campaign provider",
    officialUrl: undefined,
    termsUrl: undefined,
    userBenefit: { en: "Bonus trial" },
  };
  const responses: Record<string, unknown> = {
    "/api/radar/settings": { optIn: true },
    "/api/radar/status": {},
    "/api/radar/catalog": {
      entries: [],
      meta: { version: "test", fetchedAt: new Date().toISOString() },
    },
    "/api/radar/referrals": { fixed: [legacy, fixed, direct], campaigns: [campaign] },
  };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => Response.json(responses[url]))
  );
}

it("the Free credits tab discloses classified links and keeps the legacy card's action and link", async () => {
  stubRadar();
  mount(<RadarPage />);
  fireEvent.click(await screen.findByRole("tab", { name: "Free credits" }));
  const legacy = within((await screen.findByText("Legacy provider")).parentElement!);
  expect(legacy.getByText(/Create an account/)).toBeTruthy();
  expect(legacy.getAllByRole("link")).toEqual([
    legacy.getByRole("link", { name: "Claim credits" }),
  ]);
  expect(legacy.getByRole("link").getAttribute("href")).toBe("https://legacy.example/");

  const disclosed = within(screen.getByText("Disclosed provider").parentElement!);
  expect(disclosed.getByText("Referral link", { exact: true })).toBeTruthy();
  expect(disclosed.getAllByRole("link")[0].textContent).toBe("Official page (no referral)");
  expect(disclosed.queryByText(/Private benefit|Prefer no referral\?/)).toBeNull();

  const direct = within(screen.getByText("Direct provider").parentElement!);
  expect(direct.getAllByRole("link")).toEqual([
    direct.getByRole("link", { name: "Official page (no referral)" }),
  ]);
  expect(direct.getByText(/Create an account/)).toBeTruthy();

  const campaign = within(screen.getByText("Campaign provider").parentElement!);
  expect(campaign.getAllByRole("link")[0].textContent).toBe("Sign up");
  expect(
    campaign.getByRole("link", { name: "Official page (no referral)" }).getAttribute("href")
  ).toBe(officialUrl);
  expect(campaign.queryByRole("link", { name: "Program terms" })).toBeNull();
});
