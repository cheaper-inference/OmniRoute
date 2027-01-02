// @vitest-environment jsdom
//
// ProviderQuotaWidget lists the same quota rows as the Usage page, so a balance carries its
// currency, a Claude monthly spend is only a number when it was reported, the rows an
// operator hid on the Usage page stay hidden, and "Updated" is the time of the readings.
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-intl", async () => {
  const { default: en } = await import("../../../src/i18n/messages/en.json");
  const messages = en.usage as unknown as Record<string, string>;
  const t = (key: string, values: Record<string, unknown> = {}) =>
    (messages[key] ?? key).replace(/\{(\w+)\}/g, (_match, name: string) => String(values[name]));
  return { useTranslations: () => t, useLocale: () => "en" };
});

import ProviderQuotaWidget from "../../../src/app/(dashboard)/home/ProviderQuotaWidget";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

type Account = { id: string; provider: string; cache: Record<string, unknown> };

let container: HTMLDivElement;
let root: ReturnType<typeof createRoot>;

function jsonResponse(body: unknown) {
  return Promise.resolve({ ok: true, status: 200, json: async () => body }) as Promise<Response>;
}

function installFetch(accounts: Account[], quotaVisibility: Record<string, { hidden: string[] }>) {
  const fetchMock = vi.fn((input: RequestInfo | URL) => {
    const url = String(input);
    if (url.startsWith("/api/usage/provider-limits")) {
      return jsonResponse({ caches: Object.fromEntries(accounts.map((a) => [a.id, a.cache])) });
    }
    if (url.startsWith("/api/settings")) return jsonResponse({ quotaVisibility });
    return jsonResponse({
      connections: accounts.map(({ id, provider }) => ({
        id,
        provider,
        authType: provider === "deepseek" ? "apikey" : "oauth",
        name: id,
      })),
    });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

async function renderCard() {
  await act(async () => {
    root.render(<ProviderQuotaWidget />);
  });
  for (let i = 0; i < 100 && !container.querySelector("section"); i++) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 20));
    });
  }
}

/** Renders the card and returns the text of each account, keyed by account id. */
async function renderAccounts(
  accounts: Account[],
  quotaVisibility: Record<string, { hidden: string[] }> = {}
) {
  const fetchMock = installFetch(accounts, quotaVisibility);
  await renderCard();
  const text = Object.fromEntries(
    accounts.map(({ id }) => {
      const label = [...container.querySelectorAll("p")].find((p) => p.textContent === id);
      return [id, label?.parentElement?.textContent ?? ""];
    })
  );
  return { text, fetchMock };
}

const WINDOWS = {
  "session (5h)": { used: 20, total: 100, remainingPercentage: 80 },
  "weekly (7d)": { used: 40, total: 100, remainingPercentage: 60 },
};

function claude(id: string, extraUsage?: Record<string, unknown>): Account {
  return {
    id,
    provider: "claude",
    cache: {
      quotas: WINDOWS,
      ...(extraUsage
        ? { extraUsage: { is_enabled: true, currency: "USD", decimal_places: 2, ...extraUsage } }
        : {}),
    },
  };
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

describe("ProviderQuotaWidget Claude monthly spend", () => {
  it.each([
    ["no monthly cap was reported", { used_credits: 1000 }],
    ["the cap was reported and the amount used was not", { monthly_limit: 5000 }],
  ])("says Not reported when %s", async (_case, extraUsage) => {
    const { text } = await renderAccounts([claude("main", extraUsage)]);
    expect(text.main).toContain("Monthly spend remainingNot reported");
    expect(text.main).not.toContain("Extra Usage");
  });

  it("shows what is left of the cap, with its currency", async () => {
    const { text } = await renderAccounts([
      claude("main", { monthly_limit: 5000, used_credits: 1000, utilization: 20 }),
    ]);
    expect(text.main).toContain("Monthly spend remaining$40.00");
    expect(text.main).not.toContain("Extra Usage");
  });
});

describe("ProviderQuotaWidget balances", () => {
  it("shows a balance in the currency of the account", async () => {
    const { text } = await renderAccounts([
      {
        id: "wallet",
        provider: "deepseek",
        cache: { quotas: { credits_cny: { remaining: 12.5, currency: "CNY" } } },
      },
    ]);
    expect(text.wallet).toContain("¥12.50");
  });

  it("counts reset credits without a currency and keeps percentages", async () => {
    const { text } = await renderAccounts([
      { ...claude("main"), cache: { quotas: WINDOWS, bankedResetCredits: 2 } },
    ]);
    expect(text.main).toContain("80% left");
    expect(text.main).toContain("60% left");
    expect(text.main).toMatch(/Reset Credits2$/);
  });
});

describe("ProviderQuotaWidget update time", () => {
  const at = (day: number, hour: number, minute: number) =>
    new Date(2026, 11, day, hour, minute).toISOString();
  const readAt = (id: string, fetchedAt?: string): Account => ({
    id,
    provider: "claude",
    cache: { quotas: WINDOWS, ...(fetchedAt ? { fetchedAt } : {}) },
  });
  const updated = () => container.querySelector("h2")?.parentElement?.textContent ?? "";

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2026, 11, 20, 12, 0));
  });
  afterEach(() => vi.useRealTimers());

  it("shows the oldest reading among the accounts on the card", async () => {
    const accounts = [readAt("one", at(20, 9, 40)), readAt("two", at(20, 8, 15)), readAt("three")];
    await renderAccounts(accounts);
    expect(updated()).toMatch(/Updated 08:15$/);
  });

  it("ignores stored quotas of accounts that are not on the card", async () => {
    const shown = readAt("one", at(20, 9, 40));
    const fetchMock = installFetch([shown], {});
    const answer = fetchMock.getMockImplementation()!;
    const caches = { one: shown.cache, gone: { quotas: WINDOWS, fetchedAt: at(20, 7, 5) } };
    fetchMock.mockImplementation((input) =>
      String(input).startsWith("/api/usage/provider-limits")
        ? jsonResponse({ caches })
        : answer(input)
    );
    await renderCard();
    expect(updated()).toMatch(/Updated 09:40$/);
  });

  it("adds the date when that reading is from another day", async () => {
    await renderAccounts([readAt("one", at(20, 9, 40)), readAt("two", at(18, 14, 0))]);
    const date = new Date(2026, 11, 18).toLocaleDateString([], { month: "short", day: "numeric" });
    expect(updated()).toContain(`Updated ${date}`);
    expect(updated()).toMatch(/14:00$/);
  });

  it("shows no time when no account has a stored reading", async () => {
    await renderAccounts([readAt("one"), { id: "two", provider: "claude", cache: {} }]);
    expect(updated()).toBe("Provider Quota");
  });

  it("follows the new readings after Refresh now", async () => {
    const { fetchMock } = await renderAccounts([
      readAt("one", at(20, 8, 15)),
      readAt("two", at(20, 9, 40)),
    ]);
    expect(updated()).toMatch(/Updated 08:15$/);
    // "two" could not be read again, so its earlier time is now the oldest one.
    const answer = fetchMock.getMockImplementation()!;
    fetchMock.mockImplementation((input) =>
      String(input).startsWith("/api/usage/provider-limits")
        ? jsonResponse({
            caches: {
              one: { quotas: WINDOWS, fetchedAt: at(20, 11, 59) },
              two: { quotas: WINDOWS, fetchedAt: at(20, 9, 40) },
            },
          })
        : answer(input)
    );
    await act(async () => {
      container.querySelector("button")?.click();
    });
    expect(updated()).toMatch(/Updated 09:40$/);
  });
});

describe("ProviderQuotaWidget rows hidden on the Usage page", () => {
  it("omits the hidden row for that account only", async () => {
    const { text, fetchMock } = await renderAccounts([claude("one"), claude("two")], {
      one: { hidden: ["weekly (7d)"] },
    });
    expect(text.one).toContain("80% left");
    expect(text.one).not.toContain("60% left");
    expect(text.two).toContain("60% left");
    // One read for the whole card, whatever the number of accounts.
    const settingsReads = fetchMock.mock.calls.filter(([url]) => String(url) === "/api/settings");
    expect(settingsReads).toHaveLength(1);
  });

  it("counts only visible rows behind the show-more button", async () => {
    const quotas = Object.fromEntries(
      [90, 80, 70, 60, 50].map((left, i) => [
        `window ${i}`,
        { used: 100 - left, total: 100, remainingPercentage: left },
      ])
    );
    const { text } = await renderAccounts(
      ["one", "two"].map((id) => ({ id, provider: "claude", cache: { quotas } })),
      { one: { hidden: ["window 0"] } }
    );
    expect(text.one).toContain("Show 1 more");
    expect(text.two).toContain("Show 2 more");
  });

  it("names the hidden rows instead of reporting no data when all are hidden", async () => {
    const { text } = await renderAccounts(
      [claude("one"), { id: "two", provider: "claude", cache: { quotas: {} } }],
      { one: { hidden: ["session (5h)", "weekly (7d)"] } }
    );
    expect(text.one).toMatch(/^oneHidden: Session.*, Weekly/);
    expect(text.one).not.toContain("No quota data");
    expect(text.two).toContain("No quota data");
  });

  it("omits every row of a hidden Antigravity model group", async () => {
    const quotas = {
      gemini_session: { used: 10, total: 100, remainingPercentage: 90 },
      claude_gpt_session: { used: 70, total: 100, remainingPercentage: 30 },
    };
    const { text } = await renderAccounts(
      [
        { id: "one", provider: "antigravity", cache: { quotas } },
        { id: "two", provider: "antigravity", cache: { quotas } },
      ],
      { one: { hidden: ["quota-group:claude_gpt"] } }
    );
    expect(text.one).toContain("90% left");
    expect(text.one).not.toContain("30% left");
    expect(text.two).toContain("30% left");
  });
});
