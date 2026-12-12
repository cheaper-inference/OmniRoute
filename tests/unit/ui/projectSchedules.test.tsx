// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { NextIntlClientProvider } from "next-intl";
import { expect, it, vi } from "vitest";
import messages from "../../../src/i18n/messages/en.json";
import { ProjectSchedules } from "@/app/(dashboard)/dashboard/orchestration/ProjectSchedules";

it("opens on demand, previews a project and requires approval before saving", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const owner = "a".repeat(32);
  const grant = {
    owner,
    project: "b".repeat(32),
    label: "نمونه",
    runner: "git",
    current: false,
    model: null,
    connection: null,
    limit: 0,
  };
  const mock = vi.fn(async (_url: string, init?: RequestInit) => {
    const input = init?.body ? JSON.parse(String(init.body)) : {};
    return Response.json(
      input.action === "preview"
        ? { times: [Date.now()] }
        : { owner, grants: [grant], schedules: [] }
    );
  });
  vi.stubGlobal("fetch", mock);
  const button = (name: string) =>
    Array.from(document.querySelectorAll("button")).find((b) => b.textContent === name)!;
  try {
    await act(async () =>
      root.render(
        <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
          <ProjectSchedules />
        </NextIntlClientProvider>
      )
    );
    expect(mock).not.toHaveBeenCalled();
    await act(async () => button("Project schedules").click());
    expect(document.body.textContent).toContain(owner);
    await act(async () => button("New schedule").click());
    expect(document.body.textContent).toContain(grant.label);
    expect(button("Save schedule").disabled).toBe(true);
    await act(async () => button("Preview next runs").click());
    expect(mock).toHaveBeenCalledTimes(2);
    expect(String(mock.mock.calls[1][1]?.body)).toContain("preview");
    expect(button("Save schedule").disabled).toBe(true);
    expect(document.querySelector('option[value="current"]')).toBeNull();
    expect(document.querySelectorAll("input.ci-number-input")).toHaveLength(2);
    expect(document.querySelector<HTMLInputElement>('input[inputmode="numeric"]')?.value).toBe(
      "120"
    );
    expect(document.querySelector<HTMLInputElement>('input[inputmode="decimal"]')?.disabled).toBe(
      true
    );
  } finally {
    act(() => root.unmount());
    host.remove();
    vi.unstubAllGlobals();
  }
});

it("keeps the desktop busy after closing a pending run and clears it on completion", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  vi.useFakeTimers();
  const grant = {
    project: "a".repeat(32),
    runner: "git",
    current: false,
    model: null,
    connection: null,
    limit: 0,
  };
  const plan = {
    ...grant,
    task: "Check whitespace",
    timezone: "UTC",
    cron: "0 9 * * *",
    deadline: 60,
    credits: 0,
    workspace: "worktree",
    notify: "all",
    destination: "inbox",
    missed: "skip",
  };
  const row = { id: "s1", project: "Sample", plan, revision: 1, next: Date.now(), paused: false };
  let completed = false;
  const mock = vi.fn(async () =>
    Response.json({
      owner: "b".repeat(32),
      grants: [grant],
      schedules: [{ ...row, lease: completed ? null : { phase: "pending" } }],
    })
  );
  vi.stubGlobal("fetch", mock);
  try {
    await act(async () =>
      root.render(
        <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
          <ProjectSchedules />
        </NextIntlClientProvider>
      )
    );
    const opener = host.querySelector("button")!;
    await act(async () => opener.click());
    expect(opener.dataset.desktopBusy).toBe("true");
    const close = document.querySelector<HTMLButtonElement>("button.ci-dialog__close")!;
    expect(close).toBeTruthy();
    await act(async () => close.click());
    expect(opener.dataset.desktopBusy).toBe("true");
    completed = true;
    await act(async () => {
      await vi.advanceTimersByTimeAsync(10100);
    });
    expect(opener.dataset.desktopBusy).toBeUndefined();
    const calls = mock.mock.calls.length;
    await act(async () => {
      await vi.advanceTimersByTimeAsync(10100);
    });
    expect(mock).toHaveBeenCalledTimes(calls);
  } finally {
    act(() => root.unmount());
    host.remove();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  }
});

it("keeps a failed removal visible through a successful poll until the next change", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  vi.useFakeTimers();
  const row = {
    id: "s1",
    project: "Sample",
    revision: 1,
    next: Date.now(),
    paused: false,
    plan: {
      runner: "git",
      task: "Check",
      timezone: "UTC",
      cron: "0 9 * * *",
      deadline: 60,
      credits: 0,
      workspace: "worktree",
      notify: "all",
      destination: "inbox",
      missed: "skip",
    },
  };
  let polls = 0;
  let removals = 0;
  vi.stubGlobal("fetch", async (_url: string, init?: RequestInit) => {
    if (init?.method === "POST") {
      removals++;
      return Response.json({}, { status: removals === 1 ? 409 : 200 });
    }
    polls++;
    return Response.json({
      owner: "b".repeat(32),
      grants: [],
      schedules: removals > 1 ? [] : [row],
    });
  });
  const click = async (label: string) => {
    const matches = Array.from(document.querySelectorAll("button")).filter(
      (button) => button.textContent === label
    );
    await act(async () => matches.at(-1)!.click());
  };
  try {
    await act(async () =>
      root.render(
        <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
          <ProjectSchedules />
        </NextIntlClientProvider>
      )
    );
    await click("Project schedules");
    await click("Remove");
    expect(document.body.textContent).toContain("every process it started");
    await click("Remove");
    expect(removals).toBe(1);
    const initial = polls;
    await act(async () => {
      await vi.advanceTimersByTimeAsync(10100);
    });
    expect(polls).toBeGreaterThan(initial);
    expect(document.body.textContent).toContain(messages.orchestration.schedules.changed);
    await click("Remove");
    await click("Remove");
    expect(removals).toBe(2);
    expect(document.body.textContent).not.toContain(messages.orchestration.schedules.changed);
  } finally {
    act(() => root.unmount());
    host.remove();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  }
});

it("holds an interrupted project for review before allowing another run", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const grant = {
    project: "a".repeat(32),
    runner: "git",
    current: true,
    model: null,
    connection: null,
    limit: 0,
  };
  const plan = {
    ...grant,
    task: "Inspect whitespace",
    cron: "0 9 * * *",
    timezone: "UTC",
    deadline: 60,
    credits: 0,
    workspace: "current",
    notify: "all",
    destination: "inbox",
    missed: "skip",
  };
  const row = {
    id: "s1",
    project: "Sample",
    revision: 1,
    next: Date.now(),
    plan,
    paused: true,
    last: { id: "c".repeat(32), status: "interrupted" },
    review: { worker: 1085 },
  };
  let decision: unknown;
  vi.stubGlobal("fetch", async (_url: string, init?: RequestInit) => {
    if (init?.method === "POST") {
      decision = JSON.parse(String(init.body));
      return Response.json({ id: row.id });
    }
    return Response.json({ owner: "b".repeat(32), grants: [grant], schedules: [row] });
  });
  const button = (text: string) =>
    Array.from(document.querySelectorAll("button")).find((el) => el.textContent === text)!;
  const labels = messages.orchestration.schedules;
  try {
    await act(async () =>
      root.render(
        <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
          <ProjectSchedules />
        </NextIntlClientProvider>
      )
    );
    await act(async () => button(labels.title).click());
    expect(button(labels.edit).disabled).toBe(true);
    expect(button(labels.test).disabled).toBe(true);
    expect(button(labels.title).dataset.desktopBusy).toBe("true");
    expect(button(labels.resume).disabled).toBe(false);
    await act(async () => button(labels.resume).click());
    expect(document.body.textContent).toContain("every process it started");
    const approve = Array.from(document.querySelectorAll("button"))
      .filter((el) => el.textContent === labels.resume)
      .at(-1)!;
    await act(async () => approve.click());
    expect(decision).toEqual({
      action: "resume",
      id: row.id,
      revision: row.revision,
      reviewId: row.last.id,
      approved: true,
    });
  } finally {
    act(() => root.unmount());
    host.remove();
    vi.unstubAllGlobals();
  }
});
