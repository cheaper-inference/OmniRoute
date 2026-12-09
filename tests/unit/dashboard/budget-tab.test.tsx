import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, test, vi } from "vitest";
import BudgetTab from "../../../src/app/(dashboard)/dashboard/usage/components/BudgetTab";
import messages from "../../../src/i18n/messages/en.json";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("shows a secondary budget refusal and its reset in the dashboard", async () => {
  const reason = "Weekly budget cannot be enforced: a model without a price was used this period";
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => {
      if (url === "/api/keys") return Response.json([{ id: "key-1", name: "Budgeted key" }]);
      if (url !== "/api/usage/budget/bulk") return Response.json({});
      return Response.json({
        budgets: {
          "key-1": {
            dailyLimitUsd: 100,
            weeklyLimitUsd: 10,
            activeLimitUsd: 100,
            totalCostPeriod: 0,
            budgetResetAt: Date.UTC(2026, 2, 12),
            budgetCheck: { allowed: false, reason, blockedUntil: Date.UTC(2026, 2, 16) },
          },
        },
      });
    })
  );
  render(
    <NextIntlClientProvider locale="en-US" messages={messages} timeZone="UTC">
      <BudgetTab />
    </NextIntlClientProvider>
  );

  const row = await screen.findByRole("button", { name: "Budgeted key key-1" });
  await act(async () => {
    fireEvent.click(row);
  });

  expect.soft(screen.queryByText("Blocked", { selector: '[data-slot="badge"]' })).not.toBeNull();
  expect.soft(screen.queryByText(reason)).not.toBeNull();
  expect.soft(screen.queryByText(/Mar 16, 2026/)).not.toBeNull();
  expect(screen.queryByText(/Mar 12, 2026/)).toBeNull();
});
