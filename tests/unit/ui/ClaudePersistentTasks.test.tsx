// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ClaudePersistentTasks from "@/app/(dashboard)/dashboard/cli-code/components/ClaudePersistentTasks";

const endpoint = "/api/cli-tools/claude-settings?persistentTasks=1";
const runId = "e206bcd8-223b-4531-afc7-c573b3318555";
function report(state = "active", reason = "started") {
  return {
    runId,
    project: "Subtitle export",
    controller: "checklist",
    state,
    reason,
    healthy: true,
    updatedAt: Date.now(),
    deadline: Date.now() + 1800000,
    verified: state === "verified" ? 5 : 1,
    total: 5,
    followUps: 1,
    maxFollowUps: 6,
    tokens: null,
    maxTokens: 100000,
  };
}
async function mount(snapshot: unknown) {
  const request = vi.fn().mockImplementation(async () => Response.json(snapshot));
  vi.stubGlobal("fetch", request);
  await act(async () => {
    render(<ClaudePersistentTasks />);
  });
  return request;
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

it("saves only the launcher preference and waits for an explicit run", async () => {
  const request = await mount({ enabled: false, status: null });
  const toggle = screen.getByRole("switch", { name: /launch/i });
  expect(toggle.getAttribute("aria-checked")).toBe("false");
  expect(screen.getByText("Off")).toBeTruthy();
  expect(screen.getByText(/2\.1\.346/)).toBeTruthy();
  expect(screen.getByText(/^\/goal Complete/)).toBeTruthy();
  request.mockResolvedValueOnce(Response.json({ enabled: true, status: null }));
  await act(async () => {
    fireEvent.click(toggle);
  });
  expect(request).toHaveBeenCalledWith(
    endpoint,
    expect.objectContaining({
      method: "POST",
      cache: "no-store",
      body: JSON.stringify({ enabled: true }),
    })
  );
  expect(screen.getByText("Inactive")).toBeTruthy();
  expect(screen.queryByText(/^\/goal Complete/)).toBeNull();
  expect(toggle.getAttribute("aria-checked")).toBe("true");
});

it.each([
  ["active", "Active"],
  ["paused", "Paused"],
  ["blocked", "Blocked"],
  ["quota", "Quota limited"],
  ["verified", "Verified"],
  ["cancelled", "Cancelled"],
  ["waiting", "Waiting"],
])("shows %s independently of the next-launch preference", async (state, label) => {
  await mount({ enabled: false, status: report(state) });
  expect(screen.getByText(label)).toBeTruthy();
  expect(screen.getByText("Subtitle export")).toBeTruthy();
  expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe(
    state === "verified" ? "5" : "1"
  );
  expect(screen.getByText(/Unknown/)).toBeTruthy();
  expect(screen.queryByText(/^\/goal Complete/)).toBeNull();
});

it("shows the actual controller and distinguishes local token limits from provider quota", async () => {
  await mount({ enabled: true, status: { ...report("quota", "token_limit"), tokens: 100020 } });
  expect(screen.getByText(/local token limit/i)).toBeTruthy();
  expect(screen.getByText(/Verified checklist/)).toBeTruthy();
  expect(screen.getByText("omniroute launch claude --task-control status")).toBeTruthy();
  expect(screen.getByText("omniroute launch claude --task-control cancel:" + runId)).toBeTruthy();
});

it("shows no checklist action for Claude Code's goal evaluator", async () => {
  await mount({ enabled: true, status: { ...report(), controller: "goal" } });
  expect(screen.getByText(/Built-in goal/)).toBeTruthy();
  expect(screen.queryByText(/pause:/)).toBeNull();
  expect(screen.queryByText(/^\/goal Complete/)).toBeNull();
});

it("stops reporting activity when a deadline passes between refreshes", async () => {
  vi.useFakeTimers();
  await mount({ enabled: true, status: { ...report(), deadline: Date.now() + 500 } });
  expect(screen.getByText("Active")).toBeTruthy();
  await act(async () => {
    await vi.advanceTimersByTimeAsync(1000);
  });
  expect(screen.getByText("Inactive")).toBeTruthy();
});

it("surfaces a failed write without enabling the switch", async () => {
  const request = await mount({ enabled: false, status: null });
  request.mockResolvedValueOnce(new Response(null, { status: 403 }));
  await act(async () => {
    fireEvent.click(screen.getByRole("switch"));
  });
  expect(screen.getByRole("alert").textContent).toMatch(/local dashboard/i);
  expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("false");
});

it("replaces a running snapshot on the next refresh and removes pause from a stopped run", async () => {
  vi.useFakeTimers();
  const request = await mount({ enabled: true, status: report() });
  expect(screen.getByText(/pause:/)).toBeTruthy();
  expect(screen.getByText("Show local status")).toBeTruthy();
  expect(screen.getByText("Pause this run")).toBeTruthy();
  expect(screen.getByText("Cancel this run")).toBeTruthy();
  request.mockResolvedValueOnce(
    Response.json({ enabled: true, status: report("paused", "user_paused") })
  );
  await act(async () => {
    await vi.advanceTimersByTimeAsync(15_000);
  });
  expect(screen.getByText("Paused")).toBeTruthy();
  expect(screen.queryByText(/pause:/)).toBeNull();
});

it("warns at 80 percent without claiming the provider quota has run out", async () => {
  await mount({ enabled: true, status: { ...report(), tokens: 80000 } });
  expect(screen.getByText(/At least 80%/)).toBeTruthy();
  expect(screen.getByText("Active")).toBeTruthy();
  expect(screen.queryByText("Quota limited")).toBeNull();
});

it("shows a recoverable error rather than opt-in controls for an unreadable response", async () => {
  const request = await mount({ installed: true });
  expect(screen.getByRole("alert").textContent).toMatch(/Couldn’t read/);
  request.mockResolvedValueOnce(Response.json({ enabled: false, status: null }));
  await act(async () => {
    fireEvent.click(screen.getByText("Reload"));
  });
  expect(screen.getByText("Off")).toBeTruthy();
});
