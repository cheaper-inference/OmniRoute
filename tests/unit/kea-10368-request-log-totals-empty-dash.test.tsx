import React from "react";
import { cleanup, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it } from "vitest";

import type { CallLogTotals } from "../../src/lib/usage/callLogQuery";
import RequestLogTotals from "../../src/shared/components/RequestLogTotals";
import messages from "../../src/i18n/messages/en.json";

const totalsT = messages.requestLogger.filteredTotals;

function mount(totals: CallLogTotals) {
  const { container } = render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <RequestLogTotals totals={totals} />
    </NextIntlClientProvider>
  );
  return Object.fromEntries(
    Array.from(container.querySelectorAll("dl > div")).map((row) => [
      row.querySelector("dt")?.textContent,
      row.querySelector("dd")?.textContent,
    ])
  );
}

afterEach(() => cleanup());

// KEA-10368: the strip showed an empty duration as "-" while the empty cost showed "—".
it("renders every empty value of the filtered totals strip as an em dash", () => {
  const values = mount({
    count: 3,
    inputTokens: 0,
    outputTokens: 0,
    cacheReadTokens: 0,
    cacheWriteTokens: 0,
    durationMs: 0,
    averageDurationMs: null,
    averageTtftMs: null,
    buyerCostMicro: 0,
    buyerCostCount: 0,
    retentionDays: 7,
  });

  expect(values[totalsT.duration]).toBe("—");
  expect(values[totalsT.averageDuration]).toBe("—");
  expect(values[totalsT.averageTtft]).toBe("—");
  expect(values[totalsT.providerCost]).toBe("—");
  expect(Object.values(values)).not.toContain("-");
});

it("keeps measured durations and token zeros as values", () => {
  const values = mount({
    count: 2,
    inputTokens: 0,
    outputTokens: 12,
    cacheReadTokens: 0,
    cacheWriteTokens: 0,
    durationMs: 3_000,
    averageDurationMs: 1_500,
    averageTtftMs: 250,
    buyerCostMicro: 0,
    buyerCostCount: 0,
    retentionDays: 7,
  });

  expect(values[totalsT.input]).toBe("0");
  expect(values[totalsT.output]).toBe("12");
  expect(values[totalsT.duration]).toBe("3.0s");
  expect(values[totalsT.averageDuration]).toBe("1.5s");
  expect(values[totalsT.averageTtft]).toBe("250ms");
});
