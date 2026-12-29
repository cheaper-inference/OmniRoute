// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { fireEvent } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

// Echo translation keys (plus interpolated values) so assertions stay locale-free.
vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: Record<string, unknown>) =>
    values ? `${key} ${Object.values(values).join(" ")}` : key,
  useLocale: () => "en",
}));

const notices = vi.hoisted(() => ({ error: vi.fn(), success: vi.fn(), warning: vi.fn() }));
vi.mock("@/store/notificationStore", () => ({ useNotificationStore: () => notices }));

import ComboHeaderActions from "@/app/(dashboard)/dashboard/combos/ComboHeaderActions";

const roots: Array<{ unmount: () => void }> = [];

function mount(ui: React.ReactElement): HTMLElement {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  roots.push(root);
  act(() => {
    root.render(ui);
  });
  return container;
}

async function flush() {
  await act(async () => {
    for (let i = 0; i < 20; i++) await Promise.resolve();
  });
}

function buttonByText(text: string): HTMLButtonElement {
  const button = Array.from(document.querySelectorAll("button")).find(
    (el) => el.textContent?.trim() === text
  );
  if (!button) throw new Error(`button "${text}" not found`);
  return button as HTMLButtonElement;
}

const importFile = {
  _meta: { version: "omniroute-combos-v1" },
  combos: [
    { name: "existing", models: ["openai/gpt-4o"] },
    { name: "brand-new", models: ["openai/gpt-4o"] },
  ],
};

function installFetch(
  combos: Array<{ name: string; isHidden?: unknown }> = [
    { name: "existing" },
    { name: "quota", isHidden: true },
  ]
) {
  const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    if (url === "/api/combos") {
      return Response.json({ combos });
    }
    if (url === "/api/combos/import") {
      const body = JSON.parse(String(init?.body));
      return new Response(
        JSON.stringify({
          mode: body.mode,
          created: ["brand-new"],
          skipped: ["existing"],
          removed: 0,
          warnings: [],
        })
      );
    }
    return new Response("{}", { status: 404 });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

async function selectImportFile(name = "combos.json") {
  const input = document.querySelector('input[type="file"]') as HTMLInputElement;
  const file = new File([JSON.stringify(importFile)], name, {
    type: "application/json",
  });
  Object.defineProperty(file, "text", { value: async () => JSON.stringify(importFile) });
  await act(async () => {
    fireEvent.change(input, { target: { files: [file] } });
  });
  await flush();
}

beforeEach(() => {
  vi.clearAllMocks();
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
});

afterEach(async () => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  await act(async () => {
    while (roots.length > 0) roots.pop()?.unmount();
  });
  document.body.innerHTML = "";
});

describe("ComboHeaderActions import flow", () => {
  it.each([
    ["HTTP failure", () => Promise.resolve(new Response(null, { status: 503 }))],
    ["invalid response", () => Promise.resolve(Response.json({ error: "invalid listing" }))],
    ["network failure", () => Promise.reject(new Error("temporary network error"))],
  ])("does not offer replacement after combo listing returns %s", async (_name, fetchList) => {
    const fetchMock = vi.fn(fetchList);
    vi.stubGlobal("fetch", fetchMock);
    mount(<ComboHeaderActions onCreate={() => {}} onImported={() => {}} />);

    await selectImportFile();

    expect(fetchMock.mock.calls).toEqual([["/api/combos"]]);
    expect(document.body.textContent).not.toContain("importCombosReplace");
    expect(notices.error).toHaveBeenCalledWith("importCombosFailed");
  });

  it("does not show an earlier file after the latest combo preview fails", async () => {
    const first = Promise.withResolvers<Response>();
    const fetchMock = vi
      .fn<() => Promise<Response>>()
      .mockReturnValueOnce(first.promise)
      .mockResolvedValueOnce(new Response(null, { status: 503 }));
    vi.stubGlobal("fetch", fetchMock);
    mount(<ComboHeaderActions onCreate={() => {}} onImported={() => {}} />);

    await selectImportFile("first.json");
    await selectImportFile("second.json");
    expect(notices.error).toHaveBeenCalledWith("importCombosFailed");

    first.resolve(Response.json({ combos: [] }));
    await flush();

    expect(fetchMock.mock.calls).toEqual([["/api/combos"], ["/api/combos"]]);
    expect(document.body.textContent).not.toContain("importCombosReplace");
  });

  it("counts restored visibility values the same way Replace all does", async () => {
    installFetch([
      { name: "existing", isHidden: 0 },
      { name: "legacy-one", isHidden: 1 },
      { name: "legacy-string", isHidden: "true" },
      { name: "legacy-null", isHidden: null },
      { name: "visible", isHidden: false },
      { name: "omitted-flag" },
      { name: "quota", isHidden: true },
    ]);
    mount(<ComboHeaderActions onCreate={() => {}} onImported={() => {}} />);

    await selectImportFile();

    expect(document.body.textContent).toContain("importCombosSummary 2 1 1");
    expect(document.body.textContent).toContain("importCombosReplaceHint 6");
    expect(buttonByText("importCombosMerge").disabled).toBe(false);
    expect(buttonByText("importCombosReplace").disabled).toBe(false);
    expect(notices.error).not.toHaveBeenCalled();
  });

  it("shows new/conflicting counts against visible combos and merges by default", async () => {
    const fetchMock = installFetch();
    const onImported = vi.fn();
    mount(<ComboHeaderActions onCreate={() => {}} onImported={onImported} />);

    await selectImportFile();
    // total 2, fresh 1, conflicting 1 — the hidden quota combo is not counted
    expect(document.body.textContent).toContain("importCombosSummary 2 1 1");
    expect(document.body.textContent).toContain("importCombosReplaceHint 1");

    await act(async () => {
      fireEvent.click(buttonByText("importCombosMerge"));
    });
    await flush();

    const importCall = fetchMock.mock.calls.find(([url]) => url === "/api/combos/import");
    expect(importCall).toBeDefined();
    const sent = JSON.parse(String(importCall?.[1]?.body));
    expect(sent.mode).toBe("merge");
    expect(sent.combos).toHaveLength(2);
    expect(onImported).toHaveBeenCalledTimes(1);
  });

  it("sends mode=replace only when Replace all is chosen explicitly", async () => {
    const fetchMock = installFetch();
    mount(<ComboHeaderActions onCreate={() => {}} onImported={() => {}} />);

    await selectImportFile();
    await act(async () => {
      fireEvent.click(buttonByText("importCombosReplace"));
    });
    await flush();

    const importCall = fetchMock.mock.calls.find(([url]) => url === "/api/combos/import");
    expect(JSON.parse(String(importCall?.[1]?.body)).mode).toBe("replace");
  });
});
