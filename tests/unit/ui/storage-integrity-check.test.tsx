import React, { type PropsWithChildren } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import StorageIntegrityCheckControl from "@/app/(dashboard)/dashboard/settings/components/StorageIntegrityCheckControl";

vi.mock("next-intl", () => ({
  useLocale: () => "en-US",
  useTranslations: () => (key: string) => key,
}));
vi.mock("@/shared/components", () => ({
  Card: { Section: ({ children }: PropsWithChildren) => <section>{children}</section> },
  Button: ({ children, onClick }: PropsWithChildren<{ onClick: () => void }>) => (
    <button onClick={onClick}>{children}</button>
  ),
}));
vi.mock("@/shared/components/Notice", () => ({
  default: ({ children }: PropsWithChildren) => <div role="alert">{children}</div>,
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

async function runCheck(response: Response) {
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(
      Response.json({
        stats: { integrityCheck: "ok", lastIntegrityCheckAt: "2026-01-01T00:00:00Z" },
      })
    )
    .mockResolvedValueOnce(response);
  vi.stubGlobal("fetch", fetchMock);
  render(<StorageIntegrityCheckControl />);
  await screen.findByText("storageIntegrityOk");
  expect(screen.getByText(/storageIntegrityLastCheck/)).toBeTruthy();
  fireEvent.click(screen.getByRole("button"));
  expect(fetchMock).toHaveBeenLastCalledWith("/api/settings/database/integrity-check", {
    method: "POST",
  });
}
it("replaces stored stats with the direct result and hides invalid dates", async () => {
  await runCheck(Response.json({ integrityCheck: "error", lastIntegrityCheckAt: "invalid" }));
  await screen.findByText("storageIntegrityError");
  expect(screen.queryByText(/storageIntegrityLastCheck/)).toBeNull();
});
it("shows an unknown state for malformed successful responses", async () => {
  await runCheck(new Response("{"));
  await screen.findByText("storageIntegrityNotChecked");
});
it("retains stored stats when a manual check fails", async () => {
  await runCheck(Response.json({ error: "Check unavailable" }, { status: 503 }));
  expect((await screen.findByRole("alert")).textContent).toBe("Check unavailable");
  expect(screen.getByText("storageIntegrityOk")).toBeTruthy();
});

it("keeps a numeric timestamp visible when the check status is unrecognized", async () => {
  await runCheck(Response.json({ integrityCheck: "other", lastIntegrityCheckAt: 1700000000000 }));
  await screen.findByText(/storageIntegrityNotChecked/);
  expect(screen.getByText(/storageIntegrityLastCheck/)).toBeTruthy();
});
