import { act, cleanup, renderHook } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { useExternalLinkFlow } from "@/app/(dashboard)/dashboard/providers/[id]/hooks/useExternalLinkFlow";

vi.unmock("next-intl");
vi.mock(
  "@/app/(dashboard)/dashboard/providers/[id]/providerPageHelpers",
  () => import("@/app/(dashboard)/dashboard/providers/[id]/providerCredentialText")
);

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function renderFlow() {
  const params = {
    providerId: "sample",
    notify: { success: vi.fn(), error: vi.fn() },
    fetchConnections: vi.fn(),
  };
  return renderHook(() => useExternalLinkFlow(params), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <NextIntlClientProvider
        locale="de"
        timeZone="UTC"
        messages={{ providers: { codexExternalLinkNetworkError: "Server nicht erreichbar." } }}
      >
        {children}
      </NextIntlClientProvider>
    ),
  }).result;
}

it("uses the provider translation for network failures", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue("offline"));
  const result = renderFlow();
  await act(() => result.current.openExternalLinkFlow());
  expect(result.current.externalLinkError).toBe("Server nicht erreichbar.");
  expect(result.current.externalLinkLoading).toBe(false);
});

it("uses the creation fallback when the provider translation and server message are absent", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({}, { status: 500 })));
  const result = renderFlow();
  await act(() => result.current.openExternalLinkFlow());
  expect(result.current.externalLinkError).toBe("Failed to generate the link.");
});
