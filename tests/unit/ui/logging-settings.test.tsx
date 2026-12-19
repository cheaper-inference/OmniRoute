// @vitest-environment jsdom
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import DebugModeCard from "@/app/(dashboard)/dashboard/settings/components/DebugModeCard";
import LogToolSourcesCard from "@/app/(dashboard)/dashboard/settings/components/LogToolSourcesCard";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

for (const [Card, field, label, initial] of [
  [DebugModeCard, "debugMode", "debugToggle", true],
  [LogToolSourcesCard, "logToolSources", "logToolSourcesToggle", false],
] as const) {
  it(`loads ${field}, sends only that field and restores its value on failure`, async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json({ [field]: !initial }))
      .mockResolvedValueOnce(new Response(null, { status: 500 }));
    vi.stubGlobal("fetch", fetchMock);
    const view = render(<Card />);
    const toggle = view.getByRole("switch", { name: label });
    expect(toggle.getAttribute("aria-checked")).toBe(String(initial));
    await waitFor(() => expect(toggle.getAttribute("aria-checked")).toBe(String(!initial)));
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-checked")).toBe(String(initial));
    expect(fetchMock).toHaveBeenLastCalledWith(
      "/api/settings",
      expect.objectContaining({ method: "PATCH", body: JSON.stringify({ [field]: initial }) })
    );
    await waitFor(() => expect(toggle.getAttribute("aria-checked")).toBe(String(!initial)));
  });
}
