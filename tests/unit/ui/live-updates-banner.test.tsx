import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";

import { LiveUpdatesBanner } from "@/app/(dashboard)/dashboard/free-tiers/LiveUpdatesBanner";

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

it.each([200, 503, "network"] as const)(
  "opts in before syncing and reloads after sync (%s)",
  async (result) => {
    const sync = Promise.withResolvers<Response>();
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 200 }))
      .mockReturnValueOnce(sync.promise);
    vi.stubGlobal("fetch", fetcher);
    const onActivated = vi.fn();
    const { container } = render(<LiveUpdatesBanner visible onActivated={onActivated} />);
    expect(container.textContent).not.toMatch(/US\$|\$\s?\d/);

    await userEvent.click(screen.getByRole("button", { name: "Keep it updated" }));
    expect(fetcher.mock.calls.map(([url, init]) => [url, init.method, init.body])).toEqual([
      ["/api/radar/settings", "POST", JSON.stringify({ optIn: true })],
      ["/api/radar/sync-all", "POST", "{}"],
    ]);
    expect(onActivated).not.toHaveBeenCalled();
    expect(
      (screen.getByRole("button", { name: "Keep it updated" }) as HTMLButtonElement).disabled
    ).toBe(true);
    if (result === "network") sync.reject(new Error("offline"));
    else sync.resolve(new Response(null, { status: result }));
    await waitFor(() => expect(onActivated).toHaveBeenCalledOnce());
  }
);

it("keeps consent pending after an opt-in failure and never starts sync", async () => {
  const fetcher = vi.fn().mockResolvedValue(new Response(null, { status: 503 }));
  vi.stubGlobal("fetch", fetcher);
  const onActivated = vi.fn();
  render(<LiveUpdatesBanner visible onActivated={onActivated} />);

  await userEvent.click(screen.getByRole("button", { name: "Keep it updated" }));
  expect(
    await screen.findByText("Couldn't turn on updates. Try again from the Radar page.")
  ).toBeTruthy();
  expect(fetcher).toHaveBeenCalledOnce();
  expect(onActivated).not.toHaveBeenCalled();
});

it("remembers a refusal locally and stays hidden when consent is unavailable", async () => {
  const onActivated = vi.fn();
  const view = render(<LiveUpdatesBanner visible={false} onActivated={onActivated} />);
  expect(view.container.innerHTML).toBe("");
  view.rerender(<LiveUpdatesBanner visible onActivated={onActivated} />);
  await userEvent.click(screen.getByRole("button", { name: "Not now" }));
  expect(localStorage.getItem("omniroute-free-tiers-live-banner-dismissed-v1")).toBe("1");
  expect(view.container.innerHTML).toBe("");
  view.unmount();
  expect(render(<LiveUpdatesBanner visible onActivated={onActivated} />).container.innerHTML).toBe(
    ""
  );
  expect(onActivated).not.toHaveBeenCalled();
});
