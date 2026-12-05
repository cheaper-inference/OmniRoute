import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";

import { PromotionCard } from "@/app/(dashboard)/dashboard/radar/offers/components/PromotionCard";
import en from "@/i18n/messages/en.json";
import { parseRadarPromotionsFeed } from "@/lib/radar/promotionsSchema";
import canonical from "../../fixtures/radar-promotions-canonical.json";

vi.unmock("next-intl");

const parsed = parseRadarPromotionsFeed(canonical);
if (!parsed) throw new Error("Invalid canonical promotions fixture");
const [promotion] = parsed.feed.promotions;
const feedback = {
  works: 12,
  ended: 3,
  since: canonical.generatedAt,
  reviewPending: true,
};

function mount(withFeedback = true) {
  return render(
    <NextIntlClientProvider
      locale="en-US"
      timeZone="UTC"
      messages={{ radarOffersPage: en.radarOffersPage, referralDisclosure: en.referralDisclosure }}
    >
      <PromotionCard promotion={withFeedback ? { ...promotion, feedback } : promotion} />
    </NextIntlClientProvider>
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  localStorage.clear();
});

it("card shows counters and the review notice", () => {
  mount();
  for (const name of ["Works (12)", "Ended (3)"]) {
    expect(screen.getByRole("button", { name }).getAttribute("aria-pressed")).toBe("false");
  }
  expect(screen.getByText("People reported this may have ended. We're checking.")).toBeTruthy();
});

it("no feedback renders no buttons", () => {
  mount(false);
  expect(screen.queryAllByRole("button")).toEqual([]);
});

it("a vote marks the chosen button", async () => {
  const fetch = vi.fn(async () => Response.json({ ok: true, kind: "ended" }));
  vi.stubGlobal("fetch", fetch);
  const { unmount } = mount();
  const ended = screen.getByRole("button", { name: "Ended (3)" });
  fireEvent.click(ended);
  await waitFor(() => expect(ended.getAttribute("aria-pressed")).toBe("true"));
  expect(fetch).toHaveBeenCalledWith(`/api/radar/promotions/${promotion.id}/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind: "ended" }),
  });
  expect(screen.getByRole("button", { name: "Works (12)" }).getAttribute("aria-pressed")).toBe(
    "false"
  );
  unmount();
  mount();
  expect(screen.getByRole("button", { name: "Ended (3)" }).getAttribute("aria-pressed")).toBe(
    "true"
  );
});

it("409 shows the sync hint", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(null, { status: 409 }))
  );
  mount();
  const works = screen.getByRole("button", { name: "Works (12)" });
  fireEvent.click(works);
  expect(await screen.findByText("Turn on Radar sync to vote.")).toBeTruthy();
  expect(works.getAttribute("aria-pressed")).toBe("false");
});

it("shows a generic message when submission fails", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(null, { status: 503 }))
  );
  mount();
  fireEvent.click(screen.getByRole("button", { name: "Ended (3)" }));
  expect(await screen.findByText("Your vote didn't go through. Try again later.")).toBeTruthy();
});
