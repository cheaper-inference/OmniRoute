// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import RadarSubpageHeader from "@/app/(dashboard)/dashboard/radar/RadarSubpageHeader";

afterEach(cleanup);

it("links back to Radar with the supplied label and keeps actions optional", () => {
  const props = { title: "Offers", description: "Weekly updates", backLabel: "Back to Radar" };
  const { rerender } = render(<RadarSubpageHeader {...props} />);
  expect(screen.getByRole("link", { name: /Back to Radar/ }).getAttribute("href")).toBe(
    "/dashboard/radar"
  );
  expect(screen.getByRole("heading", { name: "Offers" })).toBeTruthy();
  expect(screen.getByText("Weekly updates")).toBeTruthy();
  expect(screen.queryByRole("button")).toBeNull();
  const refresh = vi.fn();
  rerender(<RadarSubpageHeader {...props} actions={<button onClick={refresh}>Refresh</button>} />);
  fireEvent.click(screen.getByRole("button", { name: "Refresh" }));
  expect(refresh).toHaveBeenCalledTimes(1);
});
