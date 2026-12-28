// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { CliproxyProviderExposureCard } from "@/app/(dashboard)/dashboard/providers/services/components/CliproxyProviderExposureCard";
import { NinerouterProviderExposureCard } from "@/app/(dashboard)/dashboard/providers/services/components/NinerouterProviderExposureCard";

const mutate = vi.fn();
vi.mock("@/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus", () => ({
  useServiceStatus: () => ({ data: { providerExpose: false }, mutate }),
}));
vi.mock("next-intl", () => ({
  useTranslations: (namespace: string) =>
    Object.assign((key: string) => namespace + "." + key, {
      rich: (key: string, { prefix }: { prefix: (text: string) => React.ReactNode }) => prefix(key),
    }),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it.each([
  ["cliproxy", "cliproxyProviderExposure.title", "description", CliproxyProviderExposureCard],
  [
    "9router",
    "embeddedServices.providerExposure",
    "providerExposureDescription",
    NinerouterProviderExposureCard,
  ],
] as const)(
  "renders %s labels and submits the next toggle state",
  async (service, title, description, Component) => {
    const request = vi.fn(async () => new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", request);
    render(<Component />);
    expect(screen.getByText(description)).toBeTruthy();
    fireEvent.click(screen.getByRole("switch", { name: title, checked: false }));
    await waitFor(() => expect(mutate).toHaveBeenCalledTimes(1));
    expect(request).toHaveBeenCalledWith(
      `/api/services/${service}/provider-expose`,
      expect.objectContaining({ method: "POST", body: JSON.stringify({ enabled: true }) })
    );
  }
);
