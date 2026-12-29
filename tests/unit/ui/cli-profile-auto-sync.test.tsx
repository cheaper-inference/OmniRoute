import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import CliProfileAutoSyncToggles from "@/app/(dashboard)/dashboard/cli-code/components/CliProfileAutoSyncToggles";

vi.mock("next-intl", () => {
  const translate = (key: string) => key;
  return { useTranslations: () => translate };
});
vi.mock("@/shared/components", () => ({
  Toggle: ({
    label,
    checked,
    disabled,
    onChange,
  }: {
    label: string;
    checked: boolean;
    disabled: boolean;
    onChange: (value: boolean) => void;
  }) => (
    <input
      type="checkbox"
      aria-label={label}
      checked={checked}
      disabled={disabled}
      onChange={(event) => onChange(event.target.checked)}
    />
  ),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("uses the first matching value and accepts only supported text values", async () => {
  const flags = [
    { key: "OMNIROUTE_AUTO_SYNC_CODEX_PROFILES", effectiveValue: true },
    { key: "OMNIROUTE_AUTO_SYNC_CODEX_PROFILES", effectiveValue: "true" },
    { key: "OMNIROUTE_AUTO_SYNC_CLAUDE_PROFILES", effectiveValue: "yes" },
  ];
  vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockResolvedValue(Response.json({ flags })));
  render(<CliProfileAutoSyncToggles />);
  await waitFor(() =>
    expect(screen.getByRole("checkbox", { name: "claudeProfiles", checked: true })).toBeTruthy()
  );
  expect(screen.getByRole("checkbox", { name: "codexProfiles", checked: false })).toBeTruthy();
});

it("shows the translated load fallback for a non-Error rejection", async () => {
  vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockRejectedValue({ message: "offline" }));
  render(<CliProfileAutoSyncToggles />);
  expect(await screen.findByText("profileSyncLoadFailed")).toBeTruthy();
});

it("restores the enabled flag when saving rejects without an Error", async () => {
  const flags = [{ key: "OMNIROUTE_AUTO_SYNC_CODEX_PROFILES", effectiveValue: "1" }];
  const request = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json({ flags }))
    .mockRejectedValueOnce(null);
  vi.stubGlobal("fetch", request);
  render(<CliProfileAutoSyncToggles />);
  fireEvent.click(await screen.findByRole("checkbox", { name: "codexProfiles", checked: true }));
  expect(await screen.findByText("failedSave")).toBeTruthy();
  expect(screen.getByRole("checkbox", { name: "codexProfiles", checked: true })).toBeTruthy();
  expect(request.mock.calls[1]?.[1]?.method).toBe("PUT");
});

it("reports a null flag entry as a load error", async () => {
  vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockResolvedValue(Response.json({ flags: [null] })));
  render(<CliProfileAutoSyncToggles />);
  expect(await screen.findByText(/Cannot read properties of null/)).toBeTruthy();
});
