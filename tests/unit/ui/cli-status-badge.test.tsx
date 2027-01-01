// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import CliStatusBadge from "@/app/(dashboard)/dashboard/cli-code/components/CliStatusBadge";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string, values?: { count?: number }) =>
    values?.count === undefined ? key : key + " " + values.count,
}));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

it("prefers the effective status and hides the missing timestamp for absent tools", () => {
  const { container } = render(
    <CliStatusBadge
      effectiveConfigStatus="not_installed"
      batchStatus={{ configStatus: "configured" }}
    />
  );
  expect(container.textContent).toBe("notInstalled");
});

it("falls back to the batch status and handles unfamiliar values", () => {
  const { getByText, rerender } = render(
    <CliStatusBadge effectiveConfigStatus={null} batchStatus={{ configStatus: "other" }} />
  );
  getByText("custom");
  getByText("never");
  rerender(
    <CliStatusBadge effectiveConfigStatus={null} batchStatus={{ configStatus: "future" }} />
  );
  getByText("unknown");
});

it("shows elapsed minutes even without a status", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-01-01T00:02:00Z"));
  const { getByText } = render(
    <CliStatusBadge
      effectiveConfigStatus={null}
      batchStatus={null}
      lastConfiguredAt="2026-01-01T00:00:00Z"
    />
  );
  getByText("minutesAgoShort 2");
});
