// @vitest-environment jsdom
/**
 * Endpoints page: the header total has to match the counts on the cards.
 *
 * `/api/search/providers` is a catalog: every web search and page-fetch provider, set up or
 * not. The Web Search card used to count all of it, while the header left it out, so an empty
 * instance read "0 models across 4 endpoints" above "Web Search, 37 models".
 */
import { act, cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";

import messages from "../../../src/i18n/messages/en.json";
import EndpointPageClient from "../../../src/app/(dashboard)/dashboard/endpoint/EndpointPageClient";

vi.unmock("next-intl");
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => "/dashboard/endpoint",
  useSearchParams: () => new URLSearchParams(),
}));

const CATALOG = [
  { id: "duckduckgo-free", kind: "search", status: "missing", keyless: true },
  { id: "serper-search", kind: "search", status: "missing", keyless: false },
  { id: "firecrawl", kind: "fetch", status: "missing" },
];
const withStatus = (id: string, status: string) =>
  CATALOG.map((provider) => (provider.id === id ? { ...provider, status } : provider));

async function renderPage(answers: Record<string, unknown>) {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>(async (input) => {
      const path = String(input).split("?")[0];
      return new Response(JSON.stringify(answers[path] ?? {}), { status: 200 });
    })
  );
  await act(async () => {
    render(
      <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
        <EndpointPageClient machineId="" />
      </NextIntlClientProvider>
    );
  });
}

/** The count printed on the card, next to its title. */
async function webSearchCount() {
  const title = await screen.findByText(messages.endpoint.webSearch);
  return title.parentElement!.nextElementSibling!.textContent;
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Endpoints page totals", () => {
  it("counts only the search provider that needs no credential on an empty instance", async () => {
    await renderPage({
      "/v1/models": { data: [] },
      "/api/search/providers": { providers: CATALOG },
    });

    expect(await webSearchCount()).toBe("1 model");
    expect(await screen.findByText("1 models across 6 endpoints")).toBeTruthy();
  });

  it.each(["configured", "rate_limited"])("counts a %s search provider in both", async (status) => {
    await renderPage({
      "/v1/models": { data: [{ id: "openai/gpt-4o" }, { id: "openai/gpt-4o-mini" }] },
      "/api/search/providers": { providers: withStatus("serper-search", status) },
    });

    expect(await webSearchCount()).toBe("2 models");
    expect(await screen.findByText("4 models across 10 endpoints")).toBeTruthy();
  });

  it("leaves a page-fetch provider out even when it has a credential", async () => {
    await renderPage({
      "/v1/models": { data: [] },
      "/api/search/providers": { providers: withStatus("firecrawl", "configured") },
    });

    expect(await webSearchCount()).toBe("1 model");
  });
});
