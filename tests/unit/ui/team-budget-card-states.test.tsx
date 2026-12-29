// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import TeamBudgetCard from "@/app/(dashboard)/dashboard/costs/teams/TeamBudgetCard";
import type { Detail } from "@/app/(dashboard)/dashboard/costs/teams/helpers";

vi.mock("next-intl", () => ({
  useLocale: () => "en-US",
  useTranslations: () => (key: string) => key,
}));

it.each([
  ["active", null, "unlimited"],
  ["active", 10, "budgetUnavailable"],
  ["archived", 10, "archivedBudget"],
] as const)(
  "shows the %s team budget with limit %s when usage is missing",
  (status, maxBudgetUsd, message) => {
    const detail: Detail = {
      team: {
        id: "team",
        name: "Team",
        description: "",
        status,
        maxBudgetUsd,
        budgetDuration: maxBudgetUsd === null ? null : "1d",
        budgetResetAt: null,
        createdAt: "",
        updatedAt: "",
        archivedAt: null,
      },
      members: [],
      budgetStatus: null,
    };
    const html = renderToStaticMarkup(<TeamBudgetCard detail={detail} />);
    expect(html).toContain(message);
    expect(html).not.toContain('role="progressbar"');
  }
);
