// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it } from "vitest";

import messages from "../../../src/i18n/messages/en.json";
import RequestLogTotals from "../../../src/shared/components/RequestLogTotals";

afterEach(cleanup);

it.each([
  [1, "Requests are kept for up to 1 day."],
  [7, "Requests are kept for up to 7 days."],
  [90, "Requests are kept for up to 90 days."],
])("says how long the listed requests are kept (%i)", (retentionDays, notice) => {
  render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <RequestLogTotals
        totals={{
          count: 2,
          inputTokens: 0,
          outputTokens: 0,
          cacheReadTokens: 0,
          cacheWriteTokens: 0,
          durationMs: 0,
          averageDurationMs: null,
          averageTtftMs: null,
          buyerCostMicro: 0,
          buyerCostCount: 0,
          retentionDays,
        }}
      />
    </NextIntlClientProvider>
  );

  expect(screen.getByText("2 stored entries across all pages")).toBeTruthy();
  expect(
    screen.getByText(`${notice} Usage and cost totals on other pages can include older ones.`)
  ).toBeTruthy();
});
