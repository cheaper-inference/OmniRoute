import { act } from "react";
import { createRoot } from "react-dom/client";
import { NextIntlClientProvider } from "next-intl";
import { expect, test, vi } from "vitest";
import messages from "@/i18n/messages/en.json";
import MediaProviderPageClient from "@/app/(dashboard)/dashboard/media-providers/[kind]/[id]/MediaProviderPageClient";

test("media settings toggle one service and lock globally disabled accounts", async () => {
  const fetchMock = vi.fn(async (url: string) => {
    if (url === "/api/providers?provider=codex")
      return Response.json({
        connections: [
          { id: "one", provider: "codex", name: "Primary", isActive: true },
          { id: "two", provider: "codex", name: "Disabled", isActive: false },
        ],
      });
    if (url === "/api/providers/one")
      return Response.json({
        connection: {
          id: "one",
          isActive: true,
          providerSpecificData: { disabledKinds: ["image"] },
        },
      });
    return Response.json({ models: [] });
  });
  vi.stubGlobal("fetch", fetchMock);
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  try {
    await act(async () => {
      root.render(
        <NextIntlClientProvider locale="en" messages={messages} timeZone="UTC">
          <MediaProviderPageClient
            providerId="codex"
            providerName="Codex"
            activeKind="image"
            kindLabel="Image"
          />
        </NextIntlClientProvider>
      );
    });

    const enabled = container.querySelector<HTMLInputElement>(
      '[aria-label="Use Primary for Image"]'
    );
    const disabled = container.querySelector<HTMLInputElement>(
      '[aria-label="Use Disabled for Image"]'
    );
    expect(enabled?.checked).toBe(true);
    expect(disabled?.checked).toBe(false);
    expect(disabled?.disabled).toBe(true);
    await act(async () => disabled?.click());
    expect(fetchMock.mock.calls.some(([url]) => url === "/api/providers/two")).toBe(false);
    await act(async () => enabled?.click());
    expect(fetchMock).toHaveBeenCalledWith("/api/providers/one", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mediaService: { kind: "image", enabled: false } }),
    });
    expect(enabled?.checked).toBe(false);
  } finally {
    await act(async () => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
  }
});
