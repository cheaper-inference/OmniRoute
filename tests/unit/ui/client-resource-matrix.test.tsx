import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import ClientResourceMatrix from "@/app/(dashboard)/dashboard/cli-code/manage/ClientResourceMatrix";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: { name?: string; client?: string }) =>
    [key, values?.name, values?.client].filter(Boolean).join(" "),
}));

it("imports a local skill and then sends an assignment to the selected application", async () => {
  const previous = globalThis.IS_REACT_ACT_ENVIRONMENT;
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const calls: Record<string, unknown>[] = [];
  let managed = false;
  let enabled = false;
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_path: string, options?: RequestInit) => {
      if (options?.body) {
        const payload = JSON.parse(String(options.body));
        calls.push(payload);
        if (payload.action === "import") managed = true;
        if (payload.action === "enable") enabled = true;
      }
      return {
        ok: true,
        json: async () => ({
          items: [
            {
              id: "local-skill",
              name: "fixture",
              managed,
              clients: { codex: { enabled, canEnable: managed && !enabled, canDisable: enabled } },
            },
          ],
          ...(options?.body ? { results: [{ id: "local-skill", ok: true }] } : {}),
        }),
      };
    })
  );

  const button = (label: string) =>
    [...container.querySelectorAll("button")].find((element) => element.textContent === label)!;
  const checkbox = (label: string) =>
    container.querySelector<HTMLInputElement>(`input[aria-label="${label}"]`)!;
  try {
    await act(async () =>
      root.render(<ClientResourceMatrix resource="skills" clients={{ codex: "Codex" }} />)
    );
    expect(checkbox("assignmentLabel fixture Codex").disabled).toBe(false);
    await act(async () => button("reviewImport").click());
    const dialog = document.querySelector<HTMLElement>('[role="dialog"]')!;
    expect(dialog.textContent).toContain("importLocalTitle");
    const choice = dialog.querySelector<HTMLInputElement>(
      'input[aria-label="selectNamedEntry fixture"]'
    )!;
    expect(choice.checked).toBe(false);
    expect(calls).toEqual([]);
    await act(async () => choice.click());
    await act(async () =>
      [...dialog.querySelectorAll("button")]
        .find((item) => item.textContent === "importCount")!
        .click()
    );
    expect(document.querySelector('[role="dialog"]')).toBeNull();
    expect(checkbox("assignmentLabel fixture Codex").disabled).toBe(false);
    await act(async () => checkbox("assignmentLabel fixture Codex").click());
    expect(checkbox("assignmentLabel fixture Codex").checked).toBe(true);
    expect(calls).toEqual([
      { action: "import", ids: ["local-skill"] },
      { action: "enable", ids: ["local-skill"], client: "codex" },
    ]);
  } finally {
    act(() => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
    globalThis.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});

it("shows other plugins while Hermes loads and keeps ambiguous Hermes rows read-only", async () => {
  const previous = globalThis.IS_REACT_ACT_ENVIRONMENT;
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const assignment = { enabled: true, canEnable: false, canDisable: true };
  const response = (items: unknown[]) => ({ ok: true, json: async () => ({ items }) });
  const quickPlugin = {
    id: "codex-plugin",
    name: "Quick plugin",
    managed: true,
    sourceClient: "codex",
    clients: { codex: assignment },
  };
  let finishHermes!: (value: ReturnType<typeof response>) => void;
  const hermes = new Promise<ReturnType<typeof response>>((resolve) => {
    finishHermes = resolve;
  });
  const fetchPlugin = vi.fn((url: string, init?: RequestInit) => {
    if (url.endsWith("?client=hermes")) return hermes;
    if (init?.method === "POST") {
      return Promise.resolve({
        ok: true,
        json: async () => ({
          items: [
            {
              ...quickPlugin,
              clients: { codex: { enabled: false, canEnable: true, canDisable: false } },
            },
          ],
          results: [{ id: quickPlugin.id, ok: true }],
        }),
      });
    }
    return Promise.resolve(response([quickPlugin]));
  });
  vi.stubGlobal("fetch", fetchPlugin);
  const checkbox = (label: string) =>
    container.querySelector<HTMLInputElement>(`input[aria-label="${label}"]`)!;
  try {
    await act(async () =>
      root.render(
        <ClientResourceMatrix resource="plugins" clients={{ codex: "Codex", hermes: "Hermes" }} />
      )
    );
    expect(container.textContent).toContain("loadingHermesPlugins");
    expect(checkbox("assignmentLabel Quick plugin Codex").disabled).toBe(false);
    await act(async () => checkbox("assignmentLabel Quick plugin Codex").click());
    expect(fetchPlugin.mock.calls.at(-1)?.[0]).toBe(
      "/api/local/client-plugin-library?client=codex"
    );
    expect(checkbox("assignmentLabel Quick plugin Codex").checked).toBe(false);
    expect(container.textContent).toContain("loadingHermesPlugins");
    await act(async () =>
      finishHermes(
        response([
          {
            id: "hermes-duplicate",
            name: "Duplicate plugin",
            managed: false,
            ambiguous: true,
            sourceClient: "hermes",
            source: "bundled",
            clients: { hermes: { ...assignment, canDisable: false } },
          },
        ])
      )
    );
    expect(container.textContent).toContain("ambiguousPlugin");
    expect(container.textContent).toContain("bundled");
    expect(checkbox("assignmentLabel Duplicate plugin Hermes").checked).toBe(true);
    expect(checkbox("selectNamedEntry Duplicate plugin").disabled).toBe(true);
    expect(checkbox("assignmentLabel Quick plugin Codex").disabled).toBe(false);
    expect(checkbox("assignmentLabel Quick plugin Codex").checked).toBe(false);
  } finally {
    act(() => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
    globalThis.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});

it("selects visible rows and adopts a local skill only when an assignment is requested", async () => {
  const previous = globalThis.IS_REACT_ACT_ENVIRONMENT;
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  let managed = false;
  let enabled = false;
  let codexEnabled = true;
  const operations: string[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_url: string, init?: RequestInit) => {
      if (init?.body) {
        const { action, client } = JSON.parse(String(init.body));
        operations.push(action);
        if (action === "import") managed = true;
        if (client === "codex") codexEnabled = action === "enable";
        if (client === "hermes") enabled = action === "enable";
      }
      return {
        ok: true,
        json: async () => ({
          items: [
            {
              id: "skill",
              name: "fixture",
              managed,
              sourceClient: "codex",
              clients: {
                codex: {
                  enabled: codexEnabled,
                  canEnable: !codexEnabled,
                  canDisable: codexEnabled,
                  nativeToggle: true,
                },
                hermes: { enabled, canEnable: managed && !enabled, canDisable: enabled },
              },
            },
            {
              id: "read-only-skill",
              name: "read-only fixture",
              managed: false,
              sourceClient: "codex",
              clients: {
                codex: { enabled: true, canEnable: false, canDisable: false, nativeToggle: true },
              },
            },
          ],
          ...(init?.body ? { results: [{ id: "skill", ok: true }] } : {}),
        }),
      };
    })
  );
  const checkbox = (label: string) =>
    container.querySelector<HTMLInputElement>(`input[aria-label="${label}"]`)!;
  try {
    await act(async () =>
      root.render(
        <ClientResourceMatrix resource="skills" clients={{ codex: "Codex", hermes: "Hermes" }} />
      )
    );
    await act(async () => checkbox("selectAll").click());
    expect(checkbox("selectNamedEntry fixture").checked).toBe(true);
    expect(checkbox("assignmentLabel read-only fixture Codex").disabled).toBe(true);
    const codex = () => checkbox("assignmentLabel fixture Codex");
    await act(async () => codex().click());
    expect(codex().checked).toBe(false);
    expect(operations).toEqual(["disable"]);
    expect(managed).toBe(false);
    const target = () => checkbox("assignmentLabel fixture Hermes");
    await act(async () => target().click());
    expect(target().checked).toBe(true);
    await act(async () => target().click());
    expect(target().checked).toBe(false);
    expect(operations).toEqual(["disable", "import", "enable", "disable"]);
  } finally {
    await act(async () => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
    globalThis.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});
