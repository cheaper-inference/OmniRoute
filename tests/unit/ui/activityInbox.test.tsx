// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { NextIntlClientProvider } from "next-intl";
import { expect, it, vi } from "vitest";
import messages from "../../../src/i18n/messages/en.json";
import { useActivityInbox } from "@/app/(dashboard)/dashboard/orchestration/hooks/useActivityInbox";
import { ActivityTab } from "@/app/(dashboard)/dashboard/orchestration/tabs/ActivityTab";
import {
  applyActivities,
  blankInbox,
} from "@/app/(dashboard)/dashboard/orchestration/model/activityInbox";

it("renders local handoffs, incomplete cancellations and safe unknown reasons without dispatching", async () => {
  const host = document.createElement("div");
  host.dir = "rtl";
  host.style.width = "390px";
  document.body.append(host);
  const root = createRoot(host);
  const row = {
    source: "launcher",
    runId: "one",
    scheduled: false,
    project: "نمونه",
    revision: 1,
    updatedAt: "2026-12-12T00:00:00Z",
  } as const;
  const inbox = applyActivities(blankInbox("a".repeat(32)), [
    { ...row, status: "waiting_input" },
    { ...row, runId: "two", status: "interrupted" },
    {
      ...row,
      runId: "three",
      status: "blocked",
      reason: "denied",
      action: "write",
      completedSteps: 2,
    },
    { ...row, runId: "four", status: "cancel_requested" },
  ]);
  const onChange = vi.fn();
  const open = vi.fn();
  const fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
  try {
    await act(async () =>
      root.render(
        <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
          <ActivityTab inbox={inbox} onChange={onChange} onOpen={open} local={true} />
        </NextIntlClientProvider>
      )
    );
    expect(host.textContent).toContain("/omni-questions");
    expect(host.textContent).toContain("Reason unavailable");
    expect(host.textContent).toContain("Cancellation requested");
    expect(host.textContent).toContain("Write files");
    expect(host.querySelectorAll("h3.ci-heading[data-size]")).toHaveLength(1);
    expect(host.querySelector("h3")?.textContent).toContain(row.project);
    const status = host.querySelector('select[name="status"]') as HTMLSelectElement;
    await act(async () => {
      status.value = "waiting_input";
      status.dispatchEvent(new Event("change", { bubbles: true }));
    });
    expect(host.textContent).not.toContain("Reason unavailable");
    expect(host.textContent).toContain("/omni-questions");
    const pin = Array.from(host.querySelectorAll("button")).find((b) => b.textContent === "Pin");
    await act(async () => pin!.click());
    expect(onChange).toHaveBeenCalledOnce();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(open).not.toHaveBeenCalled();
  } finally {
    act(() => root.unmount());
    host.remove();
    vi.unstubAllGlobals();
  }
});

it("restores marks after reconnect and isolates owner changes even on identical project names", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  let hook: ReturnType<typeof useActivityInbox>;
  function Probe() {
    hook = useActivityInbox();
    return null;
  }
  const inbox = {
    owner: "a".repeat(32),
    local: true,
    unavailable: false,
    events: [
      {
        runId: "q",
        revision: 1,
        updatedAt: "2026-12-12T00:00:00Z",
        scheduled: false,
        project: "shared",
        status: "waiting_input",
      },
    ],
  };
  try {
    await act(async () => root.render(<Probe />));
    act(() => hook.ingest(inbox, []));
    act(() =>
      hook.onChange({
        ...hook.inbox,
        quiet: true,
        items: hook.inbox.items.map((row) => ({ ...row, unread: false, pinned: true })),
      })
    );
    act(() => hook.ingest({ ...inbox, owner: "b".repeat(32) }, []));
    expect(hook!.inbox.items[0].pinned).toBe(false);
    expect(hook!.inbox.quiet).toBe(false);
    act(() => hook.ingest(inbox, []));
    expect(hook!.inbox.items[0].pinned).toBe(true);
    expect(hook!.inbox.items[0].unread).toBe(false);
    expect(hook!.inbox.notices).toBe(0);
    act(() => hook.ingest({ ...inbox, local: false }, []));
    expect(hook!.inbox.items).toEqual([]);
  } finally {
    act(() => root.unmount());
    host.remove();
    localStorage.clear();
  }
});

const review = {
  runId: "c".repeat(32),
  revision: 3,
  updatedAt: "2026-12-12T00:00:00Z",
  scheduled: true,
  project: "shared",
  status: "waiting_approval",
  reason: "review",
  review: true,
  result: { evidenceId: "c".repeat(32) },
} as const;
const source = { owner: "d".repeat(32), local: true, unavailable: false };
const snapshot = (generation: number, events: unknown[]) => ({
  ...source,
  events,
  snapshot: { version: 1, generation, count: events.length },
});

it("refreshes two tabs after a review, rejects delayed polls and restores the same owner's marks", async () => {
  const tabs = [
    createRoot(document.createElement("div")),
    createRoot(document.createElement("div")),
  ];
  const views: ReturnType<typeof useActivityInbox>[] = [];
  function Probe({ index }: { index: number }) {
    views[index] = useActivityInbox();
    return null;
  }
  const pending = snapshot(1, [review]);
  const resolved = snapshot(2, [{ ...review, revision: 4, resolved: true }]);
  const key = "omniroute:activity:v1:local:" + source.owner;
  try {
    await act(async () => tabs.forEach((tab, index) => tab.render(<Probe index={index} />)));
    act(() => views[0].ingest(pending, []));
    expect(views[0].inbox.items).toHaveLength(1);
    act(() =>
      views[0].onChange({
        ...views[0].inbox,
        quiet: true,
        items: views[0].inbox.items.map((row) => ({ ...row, pinned: true })),
      })
    );
    act(() => views[1].ingest(pending, []));
    expect(views[1].inbox.items[0].pinned).toBe(true);
    for (const partial of [
      undefined,
      { ...source, events: [] },
      { ...source, unavailable: true, events: [] },
      { ...resolved, events: [] },
    ]) {
      act(() => views[0].ingest(partial, []));
      expect(views[0].inbox.items[0]?.resolved).toBeUndefined();
      expect(views[0].inbox.items).toHaveLength(1);
    }
    act(() => views[0].ingest(resolved, []));
    expect(views[0].inbox.items[0].resolved).toBe(true);
    const stored = localStorage.getItem(key);
    act(() => window.dispatchEvent(new StorageEvent("storage", { key, newValue: stored })));
    act(() => views[1].ingest(pending, []));
    expect(views[1].inbox.items[0].resolved).toBe(true);
    expect(views[1].inbox.notices).toBe(0);
    act(() => views[1].ingest({ ...resolved, owner: "e".repeat(32), events: [] }, []));
    expect(views[1].inbox.items).toHaveLength(0);
    act(() => views[1].ingest({ ...pending, owner: "e".repeat(32) }, []));
    expect(views[1].inbox.items[0].resolved).toBeUndefined();
    expect(views[1].inbox.items[0].pinned).toBe(false);
    act(() => views[1].ingest(pending, []));
    expect(views[1].inbox.items[0].resolved).toBe(true);
    expect(views[1].inbox.items[0].pinned).toBe(true);
  } finally {
    act(() => tabs.forEach((tab) => tab.unmount()));
    localStorage.clear();
  }
});

it("resets only local active rows missing from a newer complete snapshot after offline eviction", async () => {
  const root = createRoot(document.createElement("div"));
  let hook: ReturnType<typeof useActivityInbox>;
  function Probe() {
    hook = useActivityInbox();
    return null;
  }
  const remote = { ...review, source: "conductor" as const };
  try {
    await act(async () => root.render(<Probe />));
    act(() => hook.ingest(snapshot(1, [review]), [remote]));
    expect(hook!.inbox.items).toHaveLength(2);
    act(() => hook.ingest(snapshot(400, [{ ...review, runId: "other" }]), []));
    act(() => hook.ingest(snapshot(1, [review]), []));
    const archived = hook!.inbox.items.find(
      (row) => row.source === "launcher" && row.runId === review.runId
    );
    expect(archived?.archived).toBe(true);
    expect(archived?.status).toBe("waiting_approval");
    expect(hook!.inbox.items.find((row) => row.source === "conductor")?.archived).toBeUndefined();
  } finally {
    act(() => root.unmount());
    localStorage.clear();
  }
});

it("loads approved evidence on demand and hides actions for a closed review", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const detail = {
    id: review.runId,
    at: 1800000000000,
    started: 1799999998000,
    status: "waiting_approval",
    reason: "review",
    dry: false,
    noChange: false,
    changedFiles: 3,
    tests: "passed",
    tokens: 17,
    credits: 0.25,
  };
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(Response.json(detail))
    .mockResolvedValueOnce(new Response(null, { status: 404 }))
    .mockResolvedValueOnce(Response.json({ ...detail, id: "b".repeat(32), tokens: 999 }));
  vi.stubGlobal("fetch", fetchMock);
  const inbox = applyActivities(blankInbox(source.owner), [
    { ...review, source: "launcher", revision: 4, resolved: true },
  ]);
  try {
    await act(async () =>
      root.render(
        <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
          <ActivityTab inbox={inbox} onChange={vi.fn()} onOpen={vi.fn()} local />
        </NextIntlClientProvider>
      )
    );
    expect(host.textContent).toContain("Review closed");
    expect(host.textContent).not.toContain("Review the pending approval");
    expect(fetchMock).not.toHaveBeenCalled();
    const show = () =>
      Array.from(host.querySelectorAll("button")).find(
        (button) => button.textContent === "View evidence"
      );
    expect(show()).toBeDefined();
    await act(async () => show()!.click());
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/jobs/projects?evidence=" + review.runId,
      expect.objectContaining({ cache: "no-store" })
    );
    for (const field of [
      "3 files changed",
      "Tests passed",
      "17 tokens used",
      "0.25 credits reported",
    ])
      expect(host.textContent).toContain(field);
    const hide = Array.from(host.querySelectorAll("button")).find(
      (button) => button.textContent === "Hide evidence"
    );
    await act(async () => hide!.click());
    await act(async () => show()!.click());
    expect(host.textContent).toContain("no longer available");
    await act(async () => show()!.click());
    expect(host.textContent).toContain("Could not load");
    expect(host.textContent).not.toContain("999");
  } finally {
    act(() => root.unmount());
    host.remove();
    vi.unstubAllGlobals();
  }
});
