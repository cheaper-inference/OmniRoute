// @vitest-environment jsdom
import React from "react";
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import LendingBadge from "@/app/(dashboard)/dashboard/costs/quota-share/components/LendingBadge";
import { LENDING_UNTIL_MAX_MS, LENDING_UNTIL_MIN_MS } from "@/shared/constants/quotaLending";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: { percent: number; date?: string }) =>
    [key, values?.percent, values?.date].filter((value) => value !== undefined).join(" "),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it.each([LENDING_UNTIL_MIN_MS, LENDING_UNTIL_MAX_MS])(
  "preserves the exact UTC deadline at %i if locale formatting fails",
  (until) => {
    vi.spyOn(Date.prototype, "toLocaleString").mockImplementation(() => {
      throw new RangeError("Unsupported date format");
    });
    const view = render(<LendingBadge percent={35} until={until} nowMs={null} />);
    const expected = `lendingBadgeUntil 35 ${new Date(until).toISOString()}`;
    expect(view.getByTitle(expected).textContent).toBe(expected);
  }
);

it("caps an open-ended share at 100 percent without displaying a deadline", () => {
  const view = render(<LendingBadge percent={125} until={null} nowMs={null} />);
  expect(view.getByTitle("lendingBadge 100").textContent).toBe("lendingBadge 100");
});
