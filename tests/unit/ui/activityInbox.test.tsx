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
