// @vitest-environment jsdom
import React, { act, type ComponentType } from "react";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import messages from "@/i18n/messages/en.json";
import * as entitySearch from "@/shared/utils/entitySearch";
import useEmailPrivacyStore from "@/store/emailPrivacyStore";
import { COMBO_BUILDER_AUTO_CONNECTION } from "@/lib/combos/builderDraft";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("next/dynamic", () => ({ default: () => () => null }));

type SavedCombo = Record<string, unknown> & { id: string; isActive: boolean };
type ComboFormProps = {
  isOpen: boolean;
  combo: SavedCombo | null;
  onClose: () => void;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
  activeProviders: unknown[];
  comboConfigMode: string;
  routingSettings: { comboConfigMode: string };
};

let ComboFormModal: ComponentType<ComboFormProps>;

// The page owns this private component. Capture its type from a closed page render
// so the cases can mount the real form directly without a production export.
vi.mock("react/jsx-dev-runtime", async (importOriginal) => {
  const runtime = await importOriginal<typeof import("react/jsx-dev-runtime")>();
  return {
    ...runtime,
    jsxDEV(...args: Parameters<typeof runtime.jsxDEV>) {
      const [type] = args;
      if (typeof type === "function" && type.name === "ComboFormModal" && !ComboFormModal) {
        ComboFormModal = type as ComponentType<ComboFormProps>;
      }
      return runtime.jsxDEV(...args);
    },
  };
});

const { default: CombosPage } = await import("@/app/(dashboard)/dashboard/combos/page");

// jsdom does not implement the picker's option scrolling.
HTMLElement.prototype.scrollIntoView ??= () => {};

const providers = [
  {
    providerId: "openai",
    displayName: "OpenAI",
    alias: "oa",
    connectionCount: 3,
    models: [
      {
        id: "model-4.1-mini",
        name: "Mini Display",
        qualifiedModel: "oa/model-4.1-mini",
        source: "custom",
      },
    ],
    connections: [
      { id: "account-one", label: "secret.person@example.test", status: "active", isActive: true },
      { id: "account-two", label: "Second account", status: "active", isActive: true },
      { id: "account-three", label: "Second account", status: "active", isActive: true },
    ],
  },
  {
    providerId: "other",
    displayName: "Other provider",
    alias: "else",
    connectionCount: 0,
    models: [
      { id: "other-model", name: "Other model", source: "custom", supportedEndpoints: ["chat"] },
    ],
    connections: [],
  },
];

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  localStorage.clear();
  useEmailPrivacyStore.setState({ emailsVisible: false });
});

function renderCombosPage() {
  render(
    <NextIntlClientProvider locale="en" messages={messages}>
      <CombosPage />
    </NextIntlClientProvider>
  );
}

function mockComboFetch(mode: string, providerOptions: typeof providers) {
  const saved: SavedCombo[] = [];
  const writes: { method: string; payload: Record<string, unknown> }[] = [];
  const fetchMock = vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    if (init?.method === "POST" || init?.method === "PUT") {
      const payload = JSON.parse(String(init.body)) as Record<string, unknown>;
      writes.push({ method: init.method, payload });
      saved[0] = { id: "saved-combo", isActive: true, ...payload };
      return new Response(JSON.stringify(saved[0]), { status: 200 });
    }
    const data = url.includes("/builder/options")
      ? {
          providers: providerOptions,
          comboRefs: [
            {
              id: "internal-id-never-saved",
              name: "fallback-chain",
              strategy: "priority",
              stepCount: 2,
            },
            { id: "self", name: "search-test", strategy: "priority", stepCount: 1 },
          ],
        }
      : url === "/api/combos"
        ? { combos: saved }
        : url === "/api/providers"
          ? { connections: [] }
          : url === "/api/settings"
            ? { comboConfigMode: mode }
            : url.includes("combo-defaults")
              ? { comboDefaults: {} }
              : url.includes("metrics")
                ? { metrics: {} }
                : url.includes("provider-nodes")
                  ? { nodes: [] }
                  : url.includes("/alias")
                    ? { aliases: {} }
                    : {};
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  });
  vi.stubGlobal("fetch", fetchMock);
  return { fetchMock, writes, saved };
}

beforeAll(async () => {
  mockComboFetch("expert", providers);
  try {
    await act(async () => {
      renderCombosPage();
    });
  } finally {
    cleanup();
    vi.unstubAllGlobals();
  }
  if (!ComboFormModal) throw new Error("CombosPage did not render ComboFormModal");
});

async function openCreate(mode = "expert", providerOptions = providers) {
  const mocked = mockComboFetch(mode, providerOptions);
  const activeProviders: unknown[] = [];
  const routingSettings = { comboConfigMode: mode };

  function editor(isOpen: boolean, combo: SavedCombo | null) {
    const close = () => rerender(editor(false, combo));
    return (
      <NextIntlClientProvider locale="en" messages={messages}>
        <ComboFormModal
          key={combo?.id ?? "create"}
          isOpen={isOpen}
          combo={combo}
          activeProviders={activeProviders}
          comboConfigMode={mode}
          routingSettings={routingSettings}
          onClose={close}
          onSave={async (payload) => {
            const response = await fetch(combo ? `/api/combos/${combo.id}` : "/api/combos", {
              method: combo ? "PUT" : "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            });
            if (response.ok) close();
          }}
        />
      </NextIntlClientProvider>
    );
  }

  const { rerender } = render(editor(false, null));
  async function openEditor(combo: SavedCombo | null = null) {
    await act(async () => rerender(editor(true, combo)));
    return screen.findByRole("dialog");
  }

  const dialog = await openEditor();
  fireEvent.change(within(dialog).getByTestId("combo-name-input"), {
    target: { value: "search-test" },
  });
  if (mode === "guided") fireEvent.click(within(dialog).getByTestId("combo-builder-next"));
  await waitFor(() => expect(within(dialog).getByTestId("combo-builder-provider")).toBeTruthy());
  return { dialog, openEditor, ...mocked };
}

async function searchPicker(dialog: HTMLElement, field: string, query: string) {
  const trigger = within(dialog).getByTestId(`combo-builder-${field}`);
  act(() => trigger.focus());
  fireEvent.click(trigger);
  const input = await screen.findByRole("combobox", { name: "Search", exact: true });
  fireEvent.change(input, { target: { value: query } });
  return input;
}

async function choose(dialog: HTMLElement, field: string, value: string) {
  await searchPicker(dialog, field, value);
  const option = screen
    .getAllByRole("option")
    .find((row) => row.getAttribute("data-value") === value);
  expect(option, `Exact option ${value}`).toBeDefined();
  fireEvent.click(option!);
  await waitFor(() =>
    expect(screen.queryByRole("combobox", { name: "Search", exact: true })).toBeNull()
  );
}

async function selectModel(dialog: HTMLElement) {
  await choose(dialog, "provider", "openai");
  await choose(dialog, "model", "model-4.1-mini");
}

function pressEscape(input: HTMLElement) {
  fireEvent.keyDown(input, { key: "Escape" });
}

function saveButton(dialog: HTMLElement) {
  return within(dialog).getByRole("button", { name: "Create Combo", exact: true });
}

// Selector interactions in the standalone builder still exceed the timing target on a loaded
// host. Keep the per-case deadline above the 20 s default to allow for runner contention.
describe("Combo form searchable selectors", { timeout: 60_000 }, () => {
  it("keeps combo references unavailable for the flat Jev strategy", async () => {
    const { dialog } = await openCreate();
    expect(within(dialog).getByTestId("combo-builder-reference")).toBeTruthy();
    fireEvent.click(within(dialog).getByRole("radio", { name: /Jev/i }));
    expect(within(dialog).queryByTestId("combo-builder-reference")).toBeNull();
    expect(within(dialog).getByTestId("combo-builder-provider")).toBeTruthy();
  });

  it("opens a visible provider query and filters real selectable results", async () => {
    const { dialog } = await openCreate();
    fireEvent.click(within(dialog).getByTestId("combo-builder-provider"));
    const search = await screen.findByRole("combobox", { name: "Search" });
    fireEvent.change(search, { target: { value: "oa" } });
    expect(screen.getByRole("option", { name: /OpenAI/ })).toBeTruthy();
    expect(screen.queryByRole("option", { name: /Other provider/ })).toBeNull();
  });

  it.each(["expert", "guided"])("query is not a committed transition in %s mode", async (mode) => {
    const { dialog, fetchMock, writes } = await openCreate(mode);
    await selectModel(dialog);
    await choose(dialog, "account", "account-two");
    const before = fetchMock.mock.calls.length;
    const query = await searchPicker(dialog, "provider", "other");
    expect(within(dialog).getByTestId("combo-builder-model").getAttribute("data-value")).toBe(
      "model-4.1-mini"
    );
    expect(within(dialog).getByTestId("combo-builder-account").getAttribute("data-value")).toBe(
      "account-two"
    );
    pressEscape(query);
    expect(screen.getByRole("dialog")).toBe(dialog);
    expect(fetchMock).toHaveBeenCalledTimes(before);
    expect(writes).toEqual([]);
    await choose(dialog, "provider", "other");
    expect(within(dialog).getByTestId("combo-builder-model").getAttribute("data-value")).toBe("");
    expect(within(dialog).getByTestId("combo-builder-account").getAttribute("data-value")).toBe(
      COMBO_BUILDER_AUTO_CONNECTION
    );
  });

  it("reuses the model search index when unrelated combo fields change", async () => {
    const index = vi.spyOn(entitySearch, "indexEntityOptions");
    try {
      const { dialog } = await openCreate();
      await selectModel(dialog);
      const query = await searchPicker(dialog, "model", "mini");
      index.mockClear();
      fireEvent.change(within(dialog).getByTestId("combo-name-input"), {
        target: { value: "renamed-combo" },
      });
      expect(index).not.toHaveBeenCalled();
      expect((query as HTMLInputElement).value).toBe("mini");
      fireEvent.change(query, { target: { value: "Mini Display" } });
      expect(index).not.toHaveBeenCalled();
      expect(screen.getByRole("option", { name: /Mini Display/ })).toBeTruthy();
    } finally {
      index.mockRestore();
    }
  });

  it("reselects current provider and model without resetting pins or restrictions", async () => {
    const { dialog, fetchMock, writes } = await openCreate();
    await selectModel(dialog);
    await choose(dialog, "account", "account-two");
    const before = fetchMock.mock.calls.length;
    const providerSearch = await searchPicker(dialog, "provider", "");
    fireEvent.keyDown(providerSearch, { key: "Enter" });
    await waitFor(() => expect(screen.queryByRole("combobox", { name: "Search" })).toBeNull());
    await choose(dialog, "model", "model-4.1-mini");
    expect(within(dialog).getByTestId("combo-builder-model").getAttribute("data-value")).toBe(
      "model-4.1-mini"
    );
    expect(within(dialog).getByTestId("combo-builder-account").getAttribute("data-value")).toBe(
      "account-two"
    );

    await choose(dialog, "account", COMBO_BUILDER_AUTO_CONNECTION);
    const query = within(dialog).getByLabelText(/Search.*Restrict/i);
    fireEvent.change(query, { target: { value: "account-two" } });
    fireEvent.click(
      within(within(dialog).getByTestId("combo-builder-allowlist")).getByRole("button")
    );
    await choose(dialog, "provider", "openai");
    await choose(dialog, "model", "model-4.1-mini");
    expect(within(dialog).getByTestId("combo-builder-account").getAttribute("data-value")).toBe(
      COMBO_BUILDER_AUTO_CONNECTION
    );
    expect(within(dialog).getByText("1 selected")).toBeTruthy();
    expect(
      within(within(dialog).getByTestId("combo-builder-allowlist"))
        .getByRole("button")
        .getAttribute("aria-pressed")
    ).toBe("true");
    expect(fetchMock).toHaveBeenCalledTimes(before);
    expect(writes).toEqual([]);
  });

  it("saves two same-label pinned accounts and a name-based reference, then reopens unchanged", async () => {
    const { dialog, openEditor, writes, saved } = await openCreate();
    await selectModel(dialog);
    for (const id of ["account-two", "account-three"]) {
      await choose(dialog, "account", id);
      fireEvent.click(within(dialog).getByTestId("combo-builder-add-step"));
    }
    await choose(dialog, "account", "account-two");
    expect(
      (within(dialog).getByTestId("combo-builder-add-step") as HTMLButtonElement).disabled
    ).toBe(false);
    const query = await searchPicker(dialog, "reference", "search-test");
    expect(screen.queryByRole("option", { name: /search-test/ })).toBeNull();
    pressEscape(query);
    await choose(dialog, "reference", "fallback-chain");
    fireEvent.click(within(dialog).getByRole("button", { name: /add combo ref/i }));
    fireEvent.click(saveButton(dialog));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(writes).toHaveLength(1);
    expect(writes[0].payload).toMatchObject({
      name: "search-test",
      strategy: "priority",
      models: [
        {
          kind: "model",
          providerId: "openai",
          model: "oa/model-4.1-mini",
          connectionId: "account-two",
          weight: 0,
        },
        {
          kind: "model",
          providerId: "openai",
          model: "oa/model-4.1-mini",
          connectionId: "account-three",
          weight: 0,
        },
        { kind: "combo-ref", comboName: "fallback-chain", weight: 0 },
      ],
    });
    expect(JSON.stringify(writes[0])).not.toContain("internal-id-never-saved");
    const edit = await openEditor(saved[0]);
    await waitFor(() => expect(within(edit).getByTestId("combo-builder-provider")).toBeTruthy());
    const search = await searchPicker(edit, "provider", "other");
    pressEscape(search);
    fireEvent.click(within(edit).getByRole("button", { name: "Save", exact: true }));
    await waitFor(() => expect(writes).toHaveLength(2));
    // Existing normalizeModelEntry adds the reference display alias on edit.
    const original = writes[0].payload.models as Record<string, unknown>[];
    const reopened = [original[0], original[1], { ...original[2], model: "fallback-chain" }];
    expect(writes[1].payload.models).toEqual(reopened);
    expect(saved[0].models).toEqual(reopened);
  });

  it("filters restrictions without dropping hidden selections or serializing Auto", async () => {
    const { dialog, writes } = await openCreate();
    await selectModel(dialog);
    await choose(dialog, "account", COMBO_BUILDER_AUTO_CONNECTION);
    const query = within(dialog).getByLabelText(/Search.*Restrict/i);
    fireEvent.change(query, { target: { value: "account-two" } });
    fireEvent.click(
      within(within(dialog).getByTestId("combo-builder-allowlist")).getByRole("button")
    );
    fireEvent.change(query, { target: { value: "account-three" } });
    expect(within(dialog).getByText("1 selected")).toBeTruthy();
    fireEvent.click(
      within(within(dialog).getByTestId("combo-builder-allowlist")).getByRole("button")
    );
    expect(within(dialog).getByText("2 selected")).toBeTruthy();
    fireEvent.click(within(dialog).getByTestId("combo-builder-add-step"));
    fireEvent.click(saveButton(dialog));
    await waitFor(() => expect(writes).toHaveLength(1));
    const models = writes[0].payload.models as Record<string, unknown>[];
    expect(models[0]).toMatchObject({
      allowedConnectionIds: ["account-two", "account-three"],
      model: "oa/model-4.1-mini",
    });
    expect(models[0]).not.toHaveProperty("connectionId");
    expect(JSON.stringify(writes[0])).not.toContain(COMBO_BUILDER_AUTO_CONNECTION);
  });

  it("never indexes hidden email and clears sensitive query when visibility changes", async () => {
    const { dialog, writes } = await openCreate();
    await selectModel(dialog);
    let query = await searchPicker(dialog, "account", "secret.person");
    expect(screen.queryByRole("option", { name: /account-one/ })).toBeNull();
    expect(dialog.innerHTML).not.toContain("secret.person@example.test");
    act(() => useEmailPrivacyStore.setState({ emailsVisible: true }));
    expect((query as HTMLInputElement).value).toBe("");
    fireEvent.change(query, { target: { value: "secret.person" } });
    expect(screen.getByRole("option", { name: /secret.person@example.test/ })).toBeTruthy();
    act(() => useEmailPrivacyStore.setState({ emailsVisible: false }));
    query = screen.getByRole("combobox", { name: "Search", exact: true });
    expect((query as HTMLInputElement).value).toBe("");
    expect(dialog.innerHTML).not.toContain("secret.person");
    expect(writes).toEqual([]);
  });

  it("uses the account ID for a hidden short email in the picker and restrictions", async () => {
    const shortAccount = {
      id: "account-short",
      label: "abc@x.com",
      status: "active",
      isActive: true,
    };
    const [openai, other] = providers;
    useEmailPrivacyStore.setState({ emailsVisible: false });
    const { dialog } = await openCreate("expert", [
      {
        ...openai,
        connectionCount: openai.connectionCount + 1,
        connections: [...openai.connections, shortAccount],
      },
      other,
    ]);
    await selectModel(dialog);
    await choose(dialog, "account", COMBO_BUILDER_AUTO_CONNECTION);
    const allowlist = within(dialog).getByTestId("combo-builder-allowlist");
    await searchPicker(dialog, "account", "");
    const accountList = screen.getByRole("listbox");

    expect.soft(accountList.textContent, "account picker").not.toContain(shortAccount.label);
    expect.soft(allowlist.textContent, "account restrictions").not.toContain(shortAccount.label);
    expect(within(accountList).queryByRole("option", { name: /^account-short\b/ })).toBeTruthy();
    expect(within(allowlist).queryByRole("button", { name: shortAccount.id })).toBeTruthy();
  });

  it("cancel and reopen discard queries without creating a combo", async () => {
    const { dialog, openEditor, writes } = await openCreate();
    pressEscape(await searchPicker(dialog, "provider", "other"));
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel", exact: true }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    const reopened = await openEditor();
    fireEvent.click(within(reopened).getByTestId("combo-builder-provider"));
    expect(
      ((await screen.findByRole("combobox", { name: "Search", exact: true })) as HTMLInputElement)
        .value
    ).toBe("");
    expect(writes).toEqual([]);
  });
});

describe("Combo account labels with hidden emails", () => {
  const label = "abc@x.com";
  const connectionId = "1234abcd-account";
  const model = "openai/model-4.1-mini";

  function renderCombo(resultConnectionId: string | null = connectionId) {
    const target = { model, label, connectionId: resultConnectionId };
    const responses = new Map<string, unknown>([
      [
        "/api/combos",
        {
          combos: [
            {
              id: "short-email-combo",
              name: "short-email-combo",
              models: [{ model, providerId: "openai", label, connectionId }],
            },
          ],
        },
      ],
      [
        "/api/combos/test",
        {
          resolvedBy: model,
          resolvedByTarget: target,
          results: [{ ...target, status: "ok" }],
        },
      ],
    ]);
    useEmailPrivacyStore.setState({ emailsVisible: false });
    vi.stubGlobal("fetch", async (url: string) => Response.json(responses.get(url) ?? {}));
    renderCombosPage();
  }

  async function openTestResults() {
    fireEvent.click(await screen.findByRole("button", { name: "Test combo", exact: true }));
    return within(await screen.findByRole("dialog", { name: /Test Results/ }));
  }

  it("shows the abbreviated account ID on the combo card", async () => {
    renderCombo();
    const step = await screen.findByText(/^openai\/model-4\.1-mini · /);
    expect(step.textContent).toBe(`${model} · acct 1234abcd`);
  });

  it("shows only the abbreviated account ID in the test result row", async () => {
    renderCombo();
    const results = await openTestResults();
    expect(results.getByText(/acct 1234abcd$/).textContent).toBe("acct 1234abcd");
  });

  it("shows the healthy target's abbreviated account ID exactly once", async () => {
    renderCombo();
    const results = await openTestResults();
    const summary = results.getByText(/First healthy target in combo order:/).parentElement!;
    expect(within(summary).getByText(/1234abcd/).textContent).toBe("account 1234abcd");
  });

  it("shows dynamic account in both test labels when there is no account ID", async () => {
    renderCombo(null);
    const results = await openTestResults();
    expect(results.queryAllByText(label, { exact: false })).toHaveLength(0);
    expect(results.getAllByText("dynamic account")).toHaveLength(2);
  });
});

describe("Combo step account count", { timeout: 60_000 }, () => {
  const model = "openai/model-4.1-mini";
  const restricted = {
    id: "restricted-combo",
    name: "restricted-combo",
    strategy: "priority",
    isActive: true,
    models: [
      {
        kind: "model",
        model,
        providerId: "openai",
        allowedConnectionIds: ["account-two", "account-three"],
      },
      { kind: "model", model, providerId: "openai" },
      {
        kind: "provider-wildcard",
        providerId: "openai",
        modelPattern: "*",
        allowedConnectionIds: ["account-two"],
      },
    ],
  };

  it("shows on the combo card how many accounts each restricted step accepts", async () => {
    vi.stubGlobal("fetch", async (url: string) =>
      Response.json(url === "/api/combos" ? { combos: [restricted] } : {})
    );
    renderCombosPage();
    expect(await screen.findByText(`${model} · dynamic (2 accts)`)).toBeTruthy();
    expect(screen.getByText(`${model} · dynamic account`)).toBeTruthy();
    expect(screen.getByText("openai/* · dynamic (1 acct)")).toBeTruthy();
  });

  it("leaves removed accounts out of the count in the editor", async () => {
    const { openEditor } = await openCreate();
    const dialog = await openEditor({
      ...restricted,
      models: [
        { ...restricted.models[0], allowedConnectionIds: ["account-two", "removed-account"] },
        { ...restricted.models[0], allowedConnectionIds: ["removed-account"] },
      ],
    });
    const label = "OpenAI/Mini Display";
    expect(
      (await within(dialog).findAllByText(`${label} · dynamic (1 acct)`)).length
    ).toBeGreaterThan(0);
    expect(within(dialog).getAllByText(`${label} · no available account`).length).toBeGreaterThan(
      0
    );
    expect(within(dialog).queryByText(/dynamic account/)).toBeNull();
  });
});
