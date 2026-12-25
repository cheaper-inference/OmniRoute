// @vitest-environment jsdom
//
// The combo builder's section for the `emissary` router strategy: pick the saved key, load the
// router models, map each label to the combo's own models and set the options. It writes a
// `config.emissary` block that comboRuntimeConfigSchema accepts, with no key and no URL in it.
import { readFileSync } from "node:fs";
import React, { useState } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createTranslator } from "use-intl/core";

import BuilderIntelligentStep from "../../src/app/(dashboard)/dashboard/combos/BuilderIntelligentStep";
import { emissaryProblemText } from "../../src/app/(dashboard)/dashboard/combos/comboPageHelpers";
import enMessages from "../../src/i18n/messages/en.json";
import { comboRuntimeConfigSchema } from "../../src/shared/validation/schemas/combo";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/dashboard/combos",
}));

type Config = Record<string, unknown>;

const ROUTE = "/api/combos/emissary/router-models";
const NO_USAGE = "usage is turned off on this connection; set disableStreamOptions to false.";
const t = createTranslator({
  locale: "en",
  messages: enMessages as unknown as Record<string, unknown>,
  namespace: "combos",
});

const label = (name: string, efforts: string[], inputPerMtok: number | null = 1) => ({
  label: name,
  providers: {},
  efforts,
  inputPerMtok,
});
const payload = {
  default: "router-a",
  routerModels: [
    {
      id: "router-a",
      displayName: "Router A",
      status: "active",
      stage: "stable",
      recommendedConfidence: 0.7,
      presets: [
        {
          id: "balanced",
          name: "Balanced",
          description: "",
          default: "large",
          models: ["large", "small"],
          effortRouting: ["large"],
          confidence: null,
        },
        {
          id: "cheap",
          name: "Cheap",
          description: "",
          default: "small",
          models: ["small"],
          effortRouting: [],
          confidence: 0.4,
        },
      ],
      models: [label("large", ["low", "high"]), label("small", []), label("extra", [], null)],
    },
    {
      id: "router-b",
      displayName: "Router B",
      status: "deprecated",
      stage: "beta",
      recommendedConfidence: 0.5,
      presets: [],
      models: [label("small", [])],
    },
  ],
  suggestedMapping: {
    "router-a": { large: ["acme/large"], small: ["acme/small"] },
    "router-b": { small: ["acme/small"] },
  },
  unpricedLabels: { "router-a": ["extra"], "router-b": [] },
  usageProblems: { "acme/silent": NO_USAGE },
};

const steps = [
  { model: "acme/large", providerId: "acme" },
  { model: "acme/small", providerId: "acme", allowedConnectionIds: ["a1"] },
  { model: "acme/silent", providerId: "acme", connectionId: "a2" },
  { model: "acme/spare", providerId: "acme" },
];
const connections = [
  { id: "em-1", name: "prod key" },
  { id: "em-2", name: "test key" },
];
const saved = {
  connectionId: "em-1",
  routerModel: "router-a",
  models: [
    { label: "large", targets: ["acme/large"], effortRouting: true },
    { label: "small", targets: ["acme/small", "acme/gone"], effortRouting: true },
  ],
  default: "large",
  confidence: 0.3,
  isZdr: true,
  timeoutMs: 3000,
  circuitBreakerEnabled: true,
  circuitBreakerCooldownSeconds: 30,
};

const fetchMock = vi.fn<typeof fetch>();
let answer: () => Response | Promise<Response>;
let current: Config;

function Harness({ initial, ...props }: { initial: Config } & Partial<HarnessProps>) {
  const [config, setConfig] = useState(initial);
  return (
    <BuilderIntelligentStep
      t={t}
      config={config}
      activeProviders={[]}
      emissaryConnections={props.connections ?? connections}
      emissarySteps={props.steps ?? steps}
      onChange={(next) => {
        current = next;
        setConfig(next);
      }}
    />
  );
}
type HarnessProps = { connections: typeof connections; steps: typeof steps };

function renderForm(emissary?: Config, props: Partial<HarnessProps> = {}) {
  const initial = { routerStrategy: "emissary", ...(emissary ? { emissary } : {}) };
  current = initial;
  return render(<Harness initial={initial} {...props} />);
}

const block = () => current.emissary as Config & { models: (typeof saved)["models"] };
const row = (name: string) => within(screen.getByRole("group", { name }));
const select = (name: string | RegExp) => screen.getByLabelText(name) as HTMLSelectElement;
const optionValues = (element: HTMLSelectElement) =>
  [...element.options].map((option) => option.value).filter(Boolean);
const routeCalls = () => fetchMock.mock.calls.filter(([url]) => String(url) === ROUTE);

/** Chooses a model in a label's menu, then adds it. */
function add(name: string, value: string) {
  fireEvent.change(row(name).getByRole("combobox"), { target: { value } });
  fireEvent.click(row(name).getByRole("button", { name: "Add" }));
}

async function load() {
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: "Load router models" }));
  });
}

describe("emissary copy", () => {
  it("is in the English catalog, so it can be translated", () => {
    const sources = ["EmissarySettingsSection.tsx", "comboPageHelpers.tsx"].map((file) =>
      readFileSync(`src/app/(dashboard)/dashboard/combos/${file}`, "utf8")
    );
    const keys = sources.flatMap((source) => source.match(/(?<=")emissary[A-Z]\w+(?=")/g) ?? []);
    expect(keys.length).toBeGreaterThan(40);
    expect(keys.filter((key) => !t.has(key as never))).toEqual([]);
  });

  it("says which mapped model left the combo", () => {
    expect(emissaryProblemText(t, { field: "targets", message: "acme/gone" })).toBe(
      "acme/gone is mapped to Emissary but isn't in this combo. Unmap it or add it back."
    );
  });
});

describe("BuilderIntelligentStep emissary settings", () => {
  beforeEach(() => {
    answer = () => Response.json(payload);
    fetchMock.mockReset();
    fetchMock.mockImplementation(async (url) =>
      String(url) === ROUTE ? answer() : Response.json({ connections: [] })
    );
    vi.stubGlobal("fetch", fetchMock);
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("is shown only for the emissary strategy and calls nothing on its own", () => {
    render(<Harness initial={{ routerStrategy: "rules", emissary: saved }} />);
    expect(screen.queryByText("Emissary routing")).toBeNull();
    cleanup();
    renderForm();
    expect(screen.getByText("Emissary routing")).toBeTruthy();
    expect(routeCalls()).toHaveLength(0);
  });

  it("links to Providers without a saved key and still loads with the server's key", async () => {
    renderForm(undefined, { connections: [] });
    const link = screen.getByRole("link", { name: "Add an Emissary key" });
    expect(link.getAttribute("href")).toBe("/dashboard/providers");
    await load();
    expect(JSON.parse(String(routeCalls()[0][1]?.body))).toEqual({ steps });
    expect(screen.getByRole("group", { name: "large" })).toBeTruthy();
    expect(block()).not.toHaveProperty("connectionId");
  });

  it("offers the saved keys and no key or URL field", () => {
    renderForm({ connectionId: "em-2" });
    expect(select("Emissary key").value).toBe("em-2");
    expect(optionValues(select("Emissary key"))).toEqual(["em-1", "em-2"]);
    expect(screen.queryByRole("link", { name: "Add an Emissary key" })).toBeNull();
    expect(document.querySelector('input[type="password"], input[type="url"]')).toBeNull();
  });

  it("keeps a saved connection that is no longer available", () => {
    renderForm({ ...saved, connectionId: "em-gone" });
    expect(select("Emissary key").value).toBe("em-gone");
  });

  it("loads the router models and renders one row per label with the suggestion picked", async () => {
    renderForm({ connectionId: "em-1" });
    await load();
    const [, init] = routeCalls()[0];
    expect(init?.method).toBe("POST");
    expect(JSON.parse(String(init?.body))).toEqual({ connectionId: "em-1", steps });

    for (const name of ["large", "small", "extra"]) {
      expect(screen.getByRole("group", { name })).toBeTruthy();
    }
    expect(row("large").getByText("acme/large")).toBeTruthy();
    expect(row("large").getByLabelText("Suggested")).toBeTruthy();
    expect(row("small").getByText("acme/small")).toBeTruthy();
    expect(select("Router model").value).toBe("router-a");
    expect(select("Preset").value).toBe("balanced");
    expect(block()).toEqual({
      connectionId: "em-1",
      routerModel: "router-a",
      models: [
        { label: "large", targets: ["acme/large"], effortRouting: true },
        { label: "small", targets: ["acme/small"], effortRouting: false },
      ],
      default: "large",
      confidence: 0.7,
    });
  });

  it("does not offer a model that can't report usage, and says why", async () => {
    renderForm({ connectionId: "em-1" });
    await load();
    const options = [...(row("extra").getByRole("combobox") as HTMLSelectElement).options];
    expect(options.find((option) => option.value === "acme/silent")?.disabled).toBe(true);
    expect(options.find((option) => option.value === "acme/spare")?.disabled).toBe(false);
    expect(screen.getByText(NO_USAGE, { exact: false }).textContent).toContain("acme/silent");
  });

  it("marks an unpriced label, and a deprecated or beta router model", async () => {
    renderForm({ connectionId: "em-1" });
    await load();
    expect(row("extra").getByText("No catalog price")).toBeTruthy();
    expect(row("large").queryByText("No catalog price")).toBeNull();
    expect(screen.queryByText("Deprecated")).toBeNull();
    expect(screen.queryByText("Beta")).toBeNull();

    fireEvent.change(select("Router model"), { target: { value: "router-b" } });
    expect(screen.getByText("Deprecated")).toBeTruthy();
    expect(screen.getByText("Beta")).toBeTruthy();
    expect(screen.queryByRole("group", { name: "large" })).toBeNull();
    expect(block()).toMatchObject({
      routerModel: "router-b",
      models: [{ label: "small", targets: ["acme/small"], effortRouting: false }],
      default: "small",
      confidence: 0.5,
    });
  });

  it("disables effort routing where the release lists no efforts and sends false", async () => {
    renderForm(saved);
    await load();
    const effort = (name: string) => row(name).getByLabelText("Effort routing") as HTMLInputElement;
    expect(effort("large").disabled).toBe(false);
    expect(effort("large").checked).toBe(true);
    expect(effort("small").disabled).toBe(true);
    expect(effort("small").checked).toBe(false);
    expect(block().models.map((entry) => entry.effortRouting)).toEqual([true, false]);

    fireEvent.click(effort("large"));
    expect(block().models[0].effortRouting).toBe(false);
  });

  it("adds, moves and removes the models of a label", async () => {
    renderForm({ connectionId: "em-1" });
    await load();
    add("extra", "acme/spare");
    add("large", "acme/small");
    expect(block().models).toEqual([
      { label: "large", targets: ["acme/large", "acme/small"], effortRouting: true },
      { label: "extra", targets: ["acme/spare"], effortRouting: false },
    ]);
    expect(row("small").queryByRole("button", { name: "Remove acme/small" })).toBeNull();

    fireEvent.click(row("extra").getByRole("button", { name: "Remove acme/spare" }));
    expect(block().models.map((entry) => entry.label)).toEqual(["large"]);
  });

  it("maps nothing until Add is pressed: arrow keys change a menu's value one by one", async () => {
    renderForm({ connectionId: "em-1" });
    await load();
    const before = block();
    const menu = row("large").getByRole("combobox") as HTMLSelectElement;
    const button = row("large").getByRole("button", { name: "Add" }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    for (const value of ["acme/small", "acme/spare"]) {
      fireEvent.change(menu, { target: { value } });
      expect(menu.value).toBe(value);
      expect(block()).toEqual(before);
    }
    fireEvent.click(button);
    expect(block().models[0].targets).toEqual(["acme/large", "acme/spare"]);
    expect(menu.value).toBe("");
    expect(button.disabled).toBe(true);
  });

  it("keeps a label's effort flag when it is unrouted and routed again", async () => {
    renderForm({ connectionId: "em-1" });
    await load();
    const effort = () => row("large").getByLabelText("Effort routing") as HTMLInputElement;
    const unroute = () =>
      fireEvent.click(row("large").getByRole("button", { name: "Remove acme/large" }));
    expect(effort().checked).toBe(true);
    unroute();
    expect(effort().checked).toBe(false);
    add("large", "acme/large");
    expect(effort().checked).toBe(true);
    expect(block().models.find((entry) => entry.label === "large")?.effortRouting).toBe(true);

    // Losing its only model to another label unroutes it too.
    add("extra", "acme/large");
    add("large", "acme/large");
    expect(effort().checked).toBe(true);

    fireEvent.click(effort());
    unroute();
    add("large", "acme/large");
    expect(effort().checked).toBe(false);
  });

  it("clears what was loaded when the combo's models change, and only then", async () => {
    const initial = { routerStrategy: "emissary", emissary: { connectionId: "em-1" } };
    current = initial;
    const view = render(<Harness initial={initial} />);
    await load();
    expect(screen.getByText(NO_USAGE, { exact: false })).toBeTruthy();
    fireEvent.change(select("Confidence"), { target: { value: "0.9" } });
    fireEvent.change(select("Budget Cap (USD / request)"), { target: { value: "2" } });
    view.rerender(<Harness initial={initial} steps={steps.map((step) => ({ ...step }))} />);
    expect(screen.getByText(NO_USAGE, { exact: false })).toBeTruthy();
    expect(row("large").getByLabelText("Suggested")).toBeTruthy();

    const before = block();
    view.rerender(<Harness initial={initial} steps={steps.slice(0, 2)} />);
    expect(screen.queryByText(NO_USAGE, { exact: false })).toBeNull();
    expect(row("large").queryByLabelText("Suggested")).toBeNull();
    expect(screen.queryByLabelText("Preset")).toBeNull();
    expect(block()).toEqual(before);
  });

  it("ignores a load that finishes after the combo's models changed", async () => {
    let finish: (response: Response) => void = () => {};
    answer = () => new Promise((resolve) => (finish = resolve));
    const initial = { routerStrategy: "emissary", emissary: { connectionId: "em-1" } };
    current = initial;
    const view = render(<Harness initial={initial} />);
    await load();
    view.rerender(<Harness initial={initial} steps={steps.slice(0, 2)} />);
    await act(async () => finish(Response.json(payload)));
    expect(block()).toEqual({ connectionId: "em-1" });
    expect(screen.queryByRole("group", { name: "large" })).toBeNull();
  });

  it("applies another preset and shows Custom after an edit", async () => {
    renderForm({ connectionId: "em-1" });
    await load();
    fireEvent.change(select("Preset"), { target: { value: "cheap" } });
    expect(block()).toMatchObject({
      models: [{ label: "small", targets: ["acme/small"] }],
      default: "small",
      confidence: 0.4,
    });
    fireEvent.change(select("Confidence"), { target: { value: "0.9" } });
    expect(select("Preset").value).toBe("");
    expect(select("Preset").selectedOptions[0].textContent).toBe("Custom");
  });

  it("points at a default that is no longer mapped", async () => {
    renderForm({ connectionId: "em-1" });
    await load();
    expect(screen.queryByText("Pick a default that is mapped.")).toBeNull();
    fireEvent.click(row("large").getByRole("button", { name: "Remove acme/large" }));
    expect(select("Default").value).toBe("large");
    expect(screen.getByText("Pick a default that is mapped.")).toBeTruthy();
    fireEvent.change(select("Default"), { target: { value: "small" } });
    expect(screen.queryByText("Pick a default that is mapped.")).toBeNull();
  });

  it("shows the route's error and keeps the draft", async () => {
    answer = () =>
      Response.json({ error: { message: "Emissary refused this key" } }, { status: 502 });
    renderForm(saved);
    await load();
    expect(screen.getByRole("alert").textContent).toBe("Emissary refused this key");
    expect(block()).toEqual(saved);
    expect(row("large").getByText("acme/large")).toBeTruthy();

    answer = () => Promise.reject(new TypeError("offline"));
    await load();
    expect(screen.getByRole("alert").textContent).toBe("Couldn't load the router models.");
    expect(block()).toEqual(saved);
  });

  it("shows a saved mapping before loading, without badges", () => {
    renderForm(saved);
    expect(routeCalls()).toHaveLength(0);
    expect(select("Router model").selectedOptions[0].textContent).toBe("router-a");
    expect(row("large").getByText("acme/large")).toBeTruthy();
    expect(row("large").queryByLabelText("Suggested")).toBeNull();
    expect((row("large").getByLabelText("Effort routing") as HTMLInputElement).checked).toBe(true);
    expect(select("Default").value).toBe("large");
    expect(select("Confidence").value).toBe("0.3");
  });

  it("flags a mapped model that left the combo and lets the user remove it", () => {
    renderForm(saved);
    expect(row("small").getByText("Not in this combo")).toBeTruthy();
    expect(row("large").queryByText("Not in this combo")).toBeNull();
    fireEvent.click(row("small").getByRole("button", { name: "Remove acme/gone" }));
    expect(block().models[1].targets).toEqual(["acme/small"]);
    expect(screen.queryByText("Not in this combo")).toBeNull();
  });

  it("names the combo models that aren't mapped, except those that can't be", async () => {
    renderForm({ connectionId: "em-1" });
    await load();
    const note = "Not mapped yet, so Emissary never picks:";
    expect(screen.getByText(note, { exact: false }).textContent).toBe(`${note} acme/spare`);
    add("extra", "acme/spare");
    expect(screen.queryByText(note, { exact: false })).toBeNull();
  });

  it("flags a saved label the router model no longer lists", async () => {
    renderForm({
      ...saved,
      models: [...saved.models, { label: "old", targets: ["acme/spare"], effortRouting: false }],
    });
    await load();
    expect(row("old").getByText("Not in this router model")).toBeTruthy();
    expect(row("large").queryByText("Not in this router model")).toBeNull();
  });

  it("leaves a cleared number out of the config", () => {
    renderForm(saved);
    for (const name of ["Confidence", "Timeout (ms)", "Cooldown (seconds)"]) {
      fireEvent.change(select(name), { target: { value: "" } });
    }
    expect(block()).not.toHaveProperty("confidence");
    expect(block()).not.toHaveProperty("timeoutMs");
    expect(block()).not.toHaveProperty("circuitBreakerCooldownSeconds");
    const parsed = comboRuntimeConfigSchema.parse(current).emissary;
    expect(parsed?.confidence).toBeUndefined();
    expect(parsed?.timeoutMs).toBe(3000);
  });

  it("writes a config the combo schema accepts, without a key or a URL", async () => {
    renderForm({ connectionId: "em-1" });
    expect(comboRuntimeConfigSchema.safeParse(current).success).toBe(false);
    expect(screen.getByText("Load the router models, then pick one.")).toBeTruthy();
    await load();
    fireEvent.change(select("Confidence"), { target: { value: "0.55" } });
    fireEvent.click(screen.getByRole("switch", { name: "Zero data retention at Emissary" }));
    fireEvent.click(screen.getByRole("button", { name: "Advanced" }));
    fireEvent.change(select("Timeout (ms)"), { target: { value: "1500" } });
    fireEvent.click(screen.getByRole("switch", { name: "Circuit breaker" }));
    fireEvent.change(select("Cooldown (seconds)"), { target: { value: "60" } });

    const parsed = comboRuntimeConfigSchema.safeParse(current);
    expect(parsed.success).toBe(true);
    expect(block()).toMatchObject({
      connectionId: "em-1",
      confidence: 0.55,
      isZdr: false,
      timeoutMs: 1500,
      circuitBreakerEnabled: false,
      circuitBreakerCooldownSeconds: 60,
    });
    expect(JSON.stringify(current)).not.toMatch(/apiKey|baseUrl/);
  });

  it("keeps edits made while the router models load", async () => {
    let finish: (response: Response) => void = () => {};
    answer = () => new Promise((resolve) => (finish = resolve));
    renderForm(saved);
    await load();
    fireEvent.click(screen.getByRole("switch", { name: "Zero data retention at Emissary" }));
    fireEvent.change(select("Budget Cap (USD / request)"), { target: { value: "2" } });
    await act(async () => finish(Response.json(payload)));
    // The loaded release lists no efforts for "small": the load has been applied.
    await waitFor(() => expect(block().models[1].effortRouting).toBe(false));
    expect(block().isZdr).toBe(false);
    expect(current.budgetCap).toBe(2);
  });

  it("ignores a load that finishes after another key was picked", async () => {
    let finish: (response: Response) => void = () => {};
    answer = () => new Promise((resolve) => (finish = resolve));
    renderForm({ connectionId: "em-1" });
    await load();
    fireEvent.change(select("Emissary key"), { target: { value: "em-2" } });
    await act(async () => finish(Response.json(payload)));
    expect(block()).toEqual({ connectionId: "em-2" });
    expect(screen.queryByRole("group", { name: "large" })).toBeNull();
  });

  it("shows the two notes about what is sent and how the fee works", () => {
    renderForm();
    expect(
      screen.getByText(
        "Each request's messages and tool definitions are sent to Emissary to pick a model. Tool URLs, headers and tokens, and image data, stay here. Emissary doesn't store your messages by default (zero data retention)."
      )
    ).toBeTruthy();
    expect(
      screen.getByText(
        "Token usage is reported to Emissary after each response, and its fee is based on that. Models that can't report usage can't be used here. If Emissary is unavailable, the default model answers."
      )
    ).toBeTruthy();
  });
});

describe("saving a combo with unfinished emissary settings", { timeout: 90_000 }, () => {
  const codex = {
    providerId: "codex",
    alias: "cx",
    displayName: "Codex",
    connectionCount: 1,
    models: [],
    connections: [{ id: "a1", label: "main", status: "active", priority: 1 }],
  };
  const answers: [string, unknown][] = [
    ["/api/combos/metrics", { metrics: {} }],
    ["/api/combos/builder/options", { providers: [codex], comboRefs: [] }],
    ["/api/combos", { combos: [] }],
    ["/api/settings/proxy", { combos: {} }],
    ["/api/settings/combo-defaults", { comboDefaults: {} }],
    ["/api/settings", { comboConfigMode: "expert" }],
    ["/api/providers", { connections: [{ id: "a1", provider: "codex", testStatus: "active" }] }],
    ["/api/provider-nodes", { nodes: [] }],
    ["/api/models/alias", { aliases: {} }],
  ];

  beforeEach(() => {
    globalThis.ResizeObserver ??= class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver;
    fetchMock.mockReset();
    fetchMock.mockImplementation(async (url) =>
      Response.json(answers.find(([prefix]) => String(url).startsWith(prefix))?.[1] ?? {})
    );
    vi.stubGlobal("fetch", fetchMock);
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("is blocked with the form's reason, from another endpoint's tab too", async () => {
    const { default: CombosPage } = await import("../../src/app/(dashboard)/dashboard/combos/page");
    render(<CombosPage />);
    const acting = (run: () => void) => act(async () => run());
    const [create] = await screen.findAllByRole("button", { name: /create combo/i });
    await acting(() => fireEvent.click(create));
    const dialog = within(await screen.findByRole("dialog"));
    const addStep = async (value: string) => {
      const input = await dialog.findByTestId("combo-manual-model-input");
      await acting(() => fireEvent.change(input, { target: { value } }));
      await acting(() => fireEvent.click(dialog.getByTestId("combo-manual-model-add")));
    };
    // The kit's menu picks by first letter while it is closed.
    const pickRouter = (firstLetter: string) =>
      acting(() =>
        fireEvent.keyDown(dialog.getByLabelText("Router Strategy"), { key: firstLetter })
      );
    const save = () => dialog.getByRole("button", { name: /^create combo$/i }) as HTMLButtonElement;

    await addStep("cx/gpt-5");
    await acting(() =>
      fireEvent.change(dialog.getByTestId("combo-name-input"), { target: { value: "routed" } })
    );
    await acting(() => fireEvent.click(dialog.getByRole("radio", { name: "Intelligent Auto" })));
    await waitFor(() => expect(save().disabled).toBe(false));

    await pickRouter("e");
    expect(save().disabled).toBe(true);
    const reason = "Load the router models, then pick one.";
    expect(dialog.getByTestId("combo-save-blockers").textContent).toContain(reason);

    await acting(() => fireEvent.click(dialog.getByRole("tab", { name: /embeddings/i })));
    await addStep("cx/qwen-embedding");
    await acting(() => fireEvent.click(save()));
    expect(dialog.getByTestId("combo-builder-error").textContent).toContain(reason);

    await acting(() => fireEvent.click(dialog.getByRole("tab", { name: /chat/i })));
    await pickRouter("r");
    expect(save().disabled).toBe(false);
    expect(fetchMock.mock.calls.filter(([, init]) => init?.method === "POST")).toHaveLength(0);
  });
});
