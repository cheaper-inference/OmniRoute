// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, it, expect, vi } from "vitest";
import QuotaCardHeader from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/parts/QuotaCardHeader";
import { normalizePlanTier } from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/utils";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/components/ProviderIcon", () => ({ default: () => null }));
vi.mock("@/shared/components/ConnectionTestButton", () => ({ default: () => null }));
afterEach(cleanup);

const props = {
  providerLabel: "Example",
  cardStatus: "ok" as const,
  emailsVisible: true,
  hasStaleData: false,
  togglingActive: false,
  now: Date.parse("2026-01-01T10:00:00Z"),
};
const connection = { provider: "codex", id: "sample", displayName: "Example account" };

it("renders the provider tier, defaults to active and prioritizes OAuth expiry", () => {
  const onToggleActive = vi.fn();
  render(
    <QuotaCardHeader
      {...props}
      connection={{
        ...connection,
        authType: "oauth",
        tokenExpiresAt: "2026-01-01T11:30:00Z",
        expiresAt: "2025-01-01T10:00:00Z",
      }}
      resolvedPlan="PROLITE"
      tierMeta={normalizePlanTier("PROLITE", "codex")}
      onToggleActive={onToggleActive}
    />
  );
  expect(screen.getByText("Pro Standard")).toBeTruthy();
  expect(screen.getByText("Example account")).toBeTruthy();
  expect(screen.getByText("Token expires in 1h 30m")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: /Deactivate account/ }));
  expect(onToggleActive).toHaveBeenCalledWith(false);
});

it("uses cookie expiry for an inactive connection with no plan", () => {
  const onToggleActive = vi.fn();
  render(
    <QuotaCardHeader
      {...props}
      connection={{
        ...connection,
        isActive: false,
        providerSpecificData: { cookieExpiresAt: "2025-01-01T10:00:00Z" },
      }}
      resolvedPlan={null}
      tierMeta={normalizePlanTier(null)}
      onToggleActive={onToggleActive}
    />
  );
  expect(screen.getByText("Unknown")).toBeTruthy();
  expect(screen.getByText("Token expired")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: /Activate account/ }));
  expect(onToggleActive).toHaveBeenCalledWith(true);
});
