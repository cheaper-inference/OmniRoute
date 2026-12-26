// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { trackDashboardActivity } from "@/shared/utils/dashboardActivity";
import { DASHBOARD_ACTIVITY_COOKIE } from "@/shared/utils/oidcSession";

let written: string[] = [];
let stop: () => void;

beforeEach(() => {
  vi.useFakeTimers();
  written = [];
  vi.spyOn(document, "cookie", "set").mockImplementation((value) => void written.push(value));
  stop = trackDashboardActivity();
});

afterEach(() => {
  stop();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("trackDashboardActivity", () => {
  it("stays silent while nobody touches the page", () => {
    vi.advanceTimersByTime(10 * 60_000);
    expect(written).toEqual([]);
  });

  it("renews a short-lived cookie on input, but not on every event", () => {
    window.dispatchEvent(new Event("pointerdown"));
    window.dispatchEvent(new Event("keydown"));
    expect(written).toHaveLength(1);
    expect(written[0]).toContain(`${DASHBOARD_ACTIVITY_COOKIE}=1`);
    expect(written[0]).toContain("max-age=60");

    vi.advanceTimersByTime(10_000);
    window.dispatchEvent(new Event("wheel"));
    expect(written).toHaveLength(2);
  });

  it("stops after cleanup", () => {
    stop();
    window.dispatchEvent(new Event("pointerdown"));
    expect(written).toEqual([]);
  });
});
