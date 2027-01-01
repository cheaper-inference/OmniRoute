// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import { CodexPowerControls } from "@/shared/components/CodexPowerControls";
import { selectPower } from "@/shared/reasoning/codexPower";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
afterEach(() => vi.unstubAllGlobals());

it("preserves the exact Claude model, previews a key override and disables stale options", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const model = "cx/gpt-6.3-astra";
  const onChange = vi.fn();
  const row = {
    id: "gpt-6.3-astra",
    discoverySource: "live",
    supportedThinkingEfforts: ["max", "persistent"],
    serviceTiers: [{ id: "priority" }],
  };
  let rows = [row];
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ ...selectPower(model, rows), revision: "r1" }))
  );
  const host = document.createElement("div");
  const root = createRoot(host);
  const render = (keyMode?: string) =>
    act(async () =>
      root.render(
        <CodexPowerControls
          value={model}
          pinned={false}
          onPin={() => {}}
          onChange={onChange}
          keyMode={keyMode}
        />
      )
    );
  try {
    await render();
    const [effort, speed] = Array.from(host.querySelectorAll("select"));
    expect(Array.from(effort.options, (o) => o.value)).toEqual(["", "max"]);
    expect(speed.querySelector<HTMLOptionElement>('option[value="ultrafast"]')?.disabled).toBe(
      true
    );
    await act(async () => {
      speed.value = "priority";
      speed.dispatchEvent(new Event("change", { bubbles: true }));
    });
    expect(onChange).toHaveBeenCalledWith(model + "(fast)");
    await render("default");
    expect(speed.disabled).toBe(true);
    rows = [];
    await act(async () => {
      window.dispatchEvent(new Event("focus"));
    });
    expect(effort.options.length).toBe(1);
    expect(host.textContent).toContain("unavailable");
  } finally {
    await act(async () => root.unmount());
  }
});

it("keeps the newest preview when a previous focus request finishes later", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const model = "cx/gpt-6.3-astra";
  const notices = vi.fn();
  const pending: Array<(r: Response) => void> = [];
  const preview = (revision: string) =>
    Response.json({
      ...selectPower(model, [
        { id: "gpt-6.3-astra", discoverySource: "live", serviceTiers: [{ id: "priority" }] },
      ]),
      plan: "business",
      revision,
    });
  vi.stubGlobal(
    "fetch",
    vi.fn(() => new Promise<Response>((resolve) => pending.push(resolve)))
  );
  const root = createRoot(document.createElement("div"));
  try {
    await act(async () =>
      root.render(
        <CodexPowerControls
          value={model}
          pinned={false}
          onChange={() => {}}
          onPin={() => {}}
          onPreview={notices}
        />
      )
    );
    await act(async () => {
      window.dispatchEvent(new Event("focus"));
    });
    await act(async () => pending[1](preview("new")));
    await act(async () => pending[0](preview("old")));
    expect(notices).toHaveBeenCalledTimes(1);
    expect(notices.mock.calls[0][0].revision).toBe("new");
  } finally {
    await act(async () => root.unmount());
  }
});

it("refreshes a selected connection and drops the previous account's options", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const model = "cx/gpt-6.3-astra";
  const fetchPreview = vi.fn(async (_url: string, init: RequestInit) => {
    const pin = new Headers(init.headers).get("x-omniroute-connection");
    const row = {
      id: "gpt-6.3-astra",
      discoverySource: "live",
      supportedThinkingEfforts: pin === "a" ? ["max"] : ["low"],
    };
    return Response.json({ ...selectPower(model, [row]), revision: pin });
  });
  vi.stubGlobal("fetch", fetchPreview);
  const host = document.createElement("div");
  const root = createRoot(host);
  const render = (connectionId: string, accountId: string) =>
    act(async () => {
      root.render(
        <CodexPowerControls
          value={model}
          pinned={false}
          connectionId={connectionId}
          accountId={accountId}
          onPin={() => {}}
          onChange={() => {}}
        />
      );
    });
  try {
    await render("a", "one");
    expect(host.querySelector('option[value="max"]')).toBeTruthy();
    await render("b", "two");
    expect(host.querySelector('option[value="max"]')).toBeNull();
    expect(host.querySelector('option[value="low"]')).toBeTruthy();
    await render("b", "replacement");
    expect(fetchPreview).toHaveBeenCalledTimes(3);
  } finally {
    await act(async () => root.unmount());
  }
});
