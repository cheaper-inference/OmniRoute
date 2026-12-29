// @vitest-environment jsdom
//
// The last check of the token health badge and the last sync of the settings sync row were
// formatted without a locale, so they followed the browser and not the dashboard language.
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactElement } from "react";
import { afterEach, expect, it, vi } from "vitest";
import CloudSyncStatus from "@/shared/components/CloudSyncStatus";
import TokenHealthBadge from "@/shared/components/TokenHealthBadge";
import messages from "@/i18n/messages/en.json";

// The setup file replaces next-intl with an English-only copy; the language matters here.
vi.unmock("next-intl");
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

// 15:04 in the zone of the machine: "3:04:05 PM" in English, "15:04:05" in German.
const at = new Date(2026, 11, 23, 15, 4, 5);

function show(locale: string, element: ReactElement, answer: unknown) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(JSON.stringify(answer), { status: 200 }))
  );
  render(
    <NextIntlClientProvider locale={locale} timeZone="UTC" messages={messages}>
      {element}
    </NextIntlClientProvider>
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const languages = [
  ["en", /(?<!\d)3:04:05\sPM/],
  ["de", /(?<!\d)15:04:05(?!\sPM)/],
] as const;

it.each(languages)("token health badge: last check in %s", async (locale, time) => {
  show(locale, <TokenHealthBadge />, {
    total: 1,
    healthy: 1,
    errored: 0,
    warning: 0,
    status: "healthy",
    lastCheckAt: at.toISOString(),
  });
  fireEvent.click(await screen.findByRole("button", { name: "All tokens healthy" }));
  expect((await screen.findByRole("dialog")).textContent).toMatch(time);
});

it.each(languages)("settings sync row: last sync in %s", async (locale, time) => {
  show(locale, <CloudSyncStatus />, {
    enabled: true,
    connected: true,
    lastSync: at.toISOString(),
  });
  // The kit shows the button title as a tooltip, after a delay.
  fireEvent.pointerMove(await screen.findByRole("button"), { pointerType: "mouse" });
  await act(async () => {});
  const tooltip = await screen.findByRole("tooltip", {}, { timeout: 5000 });
  expect(tooltip.textContent).toMatch(time);
});
