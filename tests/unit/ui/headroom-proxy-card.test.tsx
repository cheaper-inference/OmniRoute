import { cleanup, render, screen } from "@testing-library/react";
import type { ComponentPropsWithoutRef, PropsWithChildren } from "react";
import { afterEach, expect, it, vi } from "vitest";
import HeadroomProxyCard from "@/app/(dashboard)/dashboard/settings/components/HeadroomProxyCard";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/components", () => ({
  Card: ({ children }: PropsWithChildren) => <div>{children}</div>,
  Button: ({ children, disabled, onClick }: ComponentPropsWithoutRef<"button">) => (
    <button type="button" disabled={disabled} onClick={onClick}>
      {children}
    </button>
  ),
  Input: () => null,
}));
vi.mock("@/shared/components/Icon", () => ({ default: () => null }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  { managedPid: null, statusLabel: "headroomProxyRunningExternal", canStop: false },
  { managedPid: 12345, statusLabel: "headroomProxyRunningManaged", canStop: true },
])("shows ownership and enables Stop only for a managed proxy ($statusLabel)", async (example) => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) =>
      Response.json(
        url === "/api/headroom/status"
          ? { localUrl: true, canStart: true, running: true, managedPid: example.managedPid }
          : { headroomUrl: "http://localhost:8787" }
      )
    )
  );

  render(<HeadroomProxyCard />);

  expect(await screen.findByText(example.statusLabel)).toBeTruthy();
  const stop = screen.getByRole<HTMLButtonElement>("button", { name: "headroomProxyStop" });
  expect(stop.disabled).toBe(!example.canStop);
});
