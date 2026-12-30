import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, expect, it, vi } from "vitest";
import RoutingStrategyCard from "@/app/(dashboard)/dashboard/settings/components/RoutingStrategyCard";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, args?: { limit: number }) =>
    args ? key + "=" + args.limit : key,
}));
vi.mock("@/shared/components/Icon", () => ({ default: () => null }));
vi.mock("@/shared/components/IconChip", () => ({ default: () => null }));
vi.mock("@/shared/components", () => ({
  Card: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Toggle: ({
    ariaLabel,
    checked,
    disabled,
    onChange,
  }: {
    ariaLabel: string;
    checked: boolean;
    disabled: boolean;
    onChange: () => void;
  }) => (
    <input
      type="checkbox"
      aria-label={ariaLabel}
      checked={checked}
      disabled={disabled}
      onChange={onChange}
    />
  ),
  NumberInput: (props: {
    "aria-label": string;
    value: number | null;
    onValueChange: (value: number) => void;
    onValueCommit: (value: number) => void;
  }) => (
    <input
      aria-label={props["aria-label"]}
      onChange={(event) => props.onValueChange(Number(event.target.value))}
      onBlur={(event) => props.onValueCommit(Number(event.target.value))}
      value={props.value ?? ""}
    />
  ),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("keeps numeric field conversion separate from integer summary parsing", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>().mockResolvedValue(
      Response.json({
        fallbackStrategy: "round-robin",
        stickyRoundRobinLimit: "7x",
        comboStrategy: "round-robin",
        comboStickyRoundRobinLimit: 4,
      })
    )
  );
  render(<RoutingStrategyCard />);
  expect(await screen.findByRole("textbox", { name: "stickyLimit" })).toHaveProperty("value", "");
  expect(screen.getByRole("textbox", { name: "comboStickyLimit" })).toHaveProperty("value", "4");
  expect(
    screen.getByText(/routingStrategyAccountSummary=7routingStrategyComboSummary=4/)
  ).toBeTruthy();
});

it("uses the requested account strategy when a patch omits it", async () => {
  const request = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json(null))
    .mockResolvedValueOnce(Response.json({}));
  vi.stubGlobal("fetch", request);
  render(<RoutingStrategyCard />);
  fireEvent.click(
    await screen.findByRole("checkbox", { name: "accountRoundRobin", checked: false })
  );
  expect(await screen.findByRole("textbox", { name: "stickyLimit" })).toHaveProperty("value", "3");
  expect(request.mock.calls[1]?.[1]?.body).toBe(
    JSON.stringify({ fallbackStrategy: "round-robin" })
  );
});

it("keeps malformed limits empty and applies independent summary defaults", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>().mockResolvedValue(
      Response.json({
        fallbackStrategy: "round-robin",
        stickyRoundRobinLimit: false,
        comboStrategy: "round-robin",
        comboStickyRoundRobinLimit: {},
      })
    )
  );
  render(<RoutingStrategyCard />);
  expect(
    await screen.findByText(/routingStrategyAccountSummary=3routingStrategyComboSummary=1/)
  ).toBeTruthy();
  for (const field of screen.getAllByRole("textbox")) expect(field).toHaveProperty("value", "");
});

it("saves combo defaults before the strategy and uses the returned sticky limit", async () => {
  const request = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json({}))
    .mockResolvedValueOnce(new Response(null, { status: 204 }))
    .mockResolvedValueOnce(Response.json({ comboStrategy: "round-robin" }))
    .mockResolvedValueOnce(Response.json({ comboStickyRoundRobinLimit: "12" }));
  vi.stubGlobal("fetch", request);
  render(<RoutingStrategyCard />);
  fireEvent.click(await screen.findByRole("checkbox", { name: "comboRoundRobin", checked: false }));
  const field = await screen.findByRole("textbox", { name: "comboStickyLimit" });
  expect(field).toHaveProperty("value", "1");
  expect(request.mock.calls[1]?.[0]).toBe("/api/settings/combo-defaults");
  expect(request.mock.calls[2]?.[0]).toBe("/api/settings");
  fireEvent.change(field, { target: { value: "1010" } });
  expect(field).toHaveProperty("value", "1010");
  fireEvent.blur(field);
  expect(await screen.findByText(/routingStrategyComboSummary=12/)).toBeTruthy();
  expect(request.mock.calls[3]?.[1]?.body).toBe(
    JSON.stringify({ comboStickyRoundRobinLimit: 1000 })
  );
  expect(field).toHaveProperty("value", "12");
});
