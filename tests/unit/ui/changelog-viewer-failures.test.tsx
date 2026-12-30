// @vitest-environment jsdom
import type { ReactNode } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import ChangelogViewer from "@/app/(dashboard)/dashboard/changelog/components/ChangelogViewer";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/components", () => ({
  Card: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Button: ({ children }: { children: ReactNode }) => <button>{children}</button>,
}));
vi.mock("@/shared/components/Icon", () => ({ default: () => null }));
vi.mock("@/shared/components/Loading", () => ({ Spinner: () => null }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("replaces the loading status with the release heading", async () => {
  vi.stubGlobal(
    "fetch",
    vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response("## [3.8.56] - 2026-12-01\n\nRelease notes"))
  );
  render(<ChangelogViewer />);
  expect(screen.getByRole("status").textContent).toContain("loading");
  expect(await screen.findByRole("heading", { name: "3.8.56" })).toBeTruthy();
  expect(screen.queryByRole("status")).toBeNull();
});

it.each(["http", "rejection"])("offers retry after a load failure (%s)", async (kind) => {
  const request = vi.fn<typeof fetch>();
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  if (kind === "http") request.mockResolvedValue(new Response(null, { status: 503 }));
  else request.mockRejectedValue("offline");
  vi.stubGlobal("fetch", request);
  render(<ChangelogViewer />);
  expect(await screen.findByText("changelogLoadFailed")).toBeTruthy();
  expect(screen.getByRole("button", { name: "retry" })).toBeTruthy();
  expect(screen.queryByRole("status")).toBeNull();
  expect(log).toHaveBeenCalledWith(
    kind === "http" ? new Error("Changelog fetch failed with 503") : "offline"
  );
});
