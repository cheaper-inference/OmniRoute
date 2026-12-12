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
  } finally {
    act(() => root.unmount());
    host.remove();
    vi.unstubAllGlobals();
  }
});
