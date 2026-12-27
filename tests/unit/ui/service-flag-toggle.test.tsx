// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { AutoRestartAdoptedToggle } from "@/app/(dashboard)/dashboard/providers/services/components/AutoRestartAdoptedToggle";
import { AutoStartToggle } from "@/app/(dashboard)/dashboard/providers/services/components/AutoStartToggle";

const mutate = vi.fn();
vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus", () => ({
  useServiceStatus: () => ({ data: { autoStart: true, autoRestartAdopted: false }, mutate }),
}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it.each([
  ["auto-start", "Start with server", true],
  ["auto-restart-adopted", "autoRestartAdopted", false],
] as const)("writes only the selected %s flag", async (endpoint, label, checked) => {
  const request = vi.fn(async () => new Response(null, { status: 204 }));
  vi.stubGlobal("fetch", request);
  render(
    <>
      <AutoStartToggle name="cliproxy" label="Start with server" description="Custom description" />
      <AutoRestartAdoptedToggle name="cliproxy" />
    </>
  );
  expect(screen.getByText("Custom description")).toBeTruthy();
  const toggle = screen.getByRole("switch", { name: label, checked });
  fireEvent.click(toggle);
  expect(toggle.hasAttribute("disabled")).toBe(true);
  await waitFor(() => expect(mutate).toHaveBeenCalledTimes(1));
  expect(toggle.hasAttribute("disabled")).toBe(false);
  expect(request).toHaveBeenCalledTimes(1);
  expect(request).toHaveBeenCalledWith(
    `/api/services/cliproxy/${endpoint}`,
    expect.objectContaining({ method: "POST", body: JSON.stringify({ enabled: !checked }) })
  );
});
