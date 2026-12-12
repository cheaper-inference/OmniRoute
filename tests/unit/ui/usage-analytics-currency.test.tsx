import { act, cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import UsageAnalytics from "@/shared/components/UsageAnalytics";
import messages from "@/i18n/messages/en.json";
import { pickMessages } from "@/i18n/pickMessages";
import namespaces from "@/i18n/routeNamespaces.generated.json";

vi.unmock("next-intl");

const analyticsMessages = pickMessages(messages, namespaces.sections.analytics);

const analytics = {
  summary: { totalCost: 0.2, totalRequests: 2000 },
  byProvider: [{ provider: "openai", cost: 0.1 }],
  byApiKey: [{ apiKeyId: "key-1", apiKeyName: "Test key", cost: 0.01 }],
  byModel: [{ model: "example-model", cost: 0.02 }],
  byServiceTier: [{ serviceTier: "flex", requests: 1, cost: 0.03, savings: 0.04 }],
};

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it.each([
  ["zh-CN", "¥1.44", "¥0.000720", ["¥0.7200", "¥0.0720", "¥0.1440", "¥0.2160", "¥0.2880"]],
  ["zh-TW", "¥1.44", "¥0.000720", ["¥0.7200", "¥0.0720", "¥0.1440", "¥0.2160", "¥0.2880"]],
  ["en", "$0.2000", "$0.000100", ["$0.1000", "$0.0100", "$0.0200", "$0.0300", "$0.0400"]],
])("renders Analytics costs for the %s UI locale", async (locale, total, perRequest, breakdown) => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  vi.stubGlobal(
    "fetch",
    vi.fn().mockImplementation(() => Promise.resolve(Response.json(analytics)))
  );

  const { container } = render(
    <NextIntlClientProvider locale={locale} messages={analyticsMessages} timeZone="UTC">
      <UsageAnalytics />
    </NextIntlClientProvider>
  );

  await act(async () => {
    await vi.advanceTimersByTimeAsync(0);
  });

  expect(screen.getByText("Est. Cost")).toBeTruthy();
  expect(container.textContent).toContain(total);
  expect(container.textContent).toContain(perRequest);
  for (const value of breakdown) expect(container.textContent).toContain(value);
});
