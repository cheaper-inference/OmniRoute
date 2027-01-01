// @vitest-environment jsdom
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import QuotaPage from "@/app/(dashboard)/dashboard/quota/page";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({}),
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("@/shared/components", () => ({ CardSkeleton: () => null }));
vi.mock("@/app/(dashboard)/dashboard/quota/DailyCreditCheckIn", () => ({ default: () => null }));
vi.mock("@/app/(dashboard)/dashboard/usage/components/ProviderLimits", () => ({
  default: ({ autoRefreshInterval }: { autoRefreshInterval: number }) => (
    <output>{autoRefreshInterval}</output>
  ),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  [true, 45, 45],
  [true, "45", 180],
  ["true", 45, 0],
  [false, 45, 0],
] as const)(
  "applies quota refresh enabled=%j and interval=%j",
  async (enabled, interval, expected) => {
    const request = vi.fn().mockResolvedValue(
      Response.json({
        autoRefreshProviderQuota: enabled,
        autoRefreshProviderQuotaInterval: interval,
      })
    );
    vi.stubGlobal("fetch", request);
    await act(async () => {
      render(<QuotaPage />);
    });
    expect(request).toHaveBeenCalledWith("/api/settings");
    expect(screen.getByRole("status").textContent).toBe(String(expected));
  }
);
