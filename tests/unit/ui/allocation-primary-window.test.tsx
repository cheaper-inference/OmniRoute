// @vitest-environment jsdom
import React from "react";
import { cleanup, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import AllocationTable from "@/app/(dashboard)/dashboard/costs/quota-share/components/AllocationTable";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => "en",
}));

afterEach(cleanup);

it("distinguishes zero usage from a missing primary record even when a later window has usage", () => {
  const secondary = "secondary-only";
  const view = render(
    <AllocationTable
      consentMode={false}
      allocations={[
        { apiKeyId: secondary, weight: 50, policy: "burst" },
        { apiKeyId: "primary", weight: 50, policy: "soft" },
      ]}
      keyLabels={{ primary: "First window" }}
      usage={{
        poolId: "demo",
        generatedAt: "2026-03-01T00:00:00Z",
        dimensions: [
          {
            unit: "requests",
            window: "hourly",
            limit: 100,
            consumedTotal: 0,
            perKey: [
              { apiKeyId: "primary", consumed: 0, fairShare: 0, deficit: 0, borrowing: false },
            ],
          },
          {
            unit: "requests",
            window: "daily",
            limit: 200,
            consumedTotal: 150,
            perKey: [
              { apiKeyId: secondary, consumed: 150, fairShare: 100, deficit: 50, borrowing: true },
            ],
          },
        ],
      }}
    />
  );
  const cells = (name: RegExp) =>
    within(view.getByRole("row", { name }))
      .getAllByRole("cell")
      .map((cell) => cell.textContent);
  expect(cells(/First window/)).toEqual([
    "First window",
    "50%",
    "0",
    "0(fairShareShort: 0)",
    "policySoft",
  ]);
  expect(cells(/secondary-on…/)).toEqual(["secondary-on…", "50%", "—", "—", "policyBurst"]);
  expect(view.queryByText("borrowingIndicator")).toBeNull();
});
