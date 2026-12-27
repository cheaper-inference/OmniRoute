// @vitest-environment jsdom
import React, { useState } from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string, values?: { name?: string }) =>
    values?.name ? `${key}:${values.name}` : key,
}));

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string }) =>
    React.createElement("a", { href, ...props }, children),
}));

vi.mock("next/dynamic", () => {
  return {
    default: (loader: () => Promise<{ default: React.ComponentType<Record<string, unknown>> }>) => {
      const LazyComp = React.lazy(loader);
      return function DynamicComponent(props: Record<string, unknown>) {
        return React.createElement(
          React.Suspense,
          { fallback: React.createElement("div", { "data-testid": "dyn-fallback" }) },
          React.createElement(LazyComp, props)
        );
      };
    },
  };
});

vi.mock("@/shared/components", () => ({
  Badge: ({ children, ...props }: { children: React.ReactNode }) =>
    React.createElement("span", props, children),
  Select: ({
    label,
    value,
    onChange,
    options,
  }: {
    label?: React.ReactNode;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options: { value: string; label: string }[];
  }) =>
    React.createElement(
      "select",
      { "aria-label": typeof label === "string" ? label : undefined, value, onChange },
      options.map((o) => React.createElement("option", { key: o.value, value: o.value }, o.label))
    ),
  Button: ({
    children,
    onClick,
    disabled,
    ...props
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
  }) => React.createElement("button", { onClick, disabled, ...props }, children),
  Checkbox: ({
    label,
    checked,
    onChange,
  }: {
    label?: string;
    checked?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  }) => React.createElement("input", { type: "checkbox", "aria-label": label, checked, onChange }),
}));

vi.mock("../../../src/app/(dashboard)/dashboard/search-tools/components/SearchHistory", () => ({
  default: () => null,
}));
vi.mock("../../../src/app/(dashboard)/dashboard/search-tools/components/RerankPanel", () => ({
  default: () => null,
}));
vi.mock("@/shared/components/MonacoEditor", () => ({ default: () => null }));

const ST = "../../../src/app/(dashboard)/dashboard/search-tools";
const { default: SearchTab } = await import(`${ST}/components/tabs/SearchTab`);
const { default: SearchForm } = await import(`${ST}/components/SearchForm`);
const { default: ScrapeTab } = await import(`${ST}/components/tabs/ScrapeTab`);
const { default: SearchToolsConfigPane } = await import(`${ST}/components/SearchToolsConfigPane`);
const { combosForCapabilityRoute, resolveRoutingSelection } = await import(
  `${ST}/comboRoutingOptions`
);

const SEARCH_COMBO = {
  name: "hermes-search",
  routes: {
    search: {
      models: [{ provider: "exa-search" }, { provider: "serper-search" }],
      strategy: "priority",
    },
  },
};
const FETCH_COMBO = {
  name: "fetch-fallback",
  routes: {
    "web-fetch": { models: [{ provider: "firecrawl" }], strategy: "priority" },
  },
};
const WEB_ONLY_COMBO = {
  name: "web-only",
  routes: { "web-fetch": { models: [{ provider: "jina" }] } },
};
const LEGACY_NO_ROUTES_COMBO = { name: "legacy-search-combo", models: [{ model: "serper" }] };
const EMPTY_SEARCH_COMBO = {
  name: "empty-search",
  routes: { search: { models: [] } },
};
const INACTIVE_SEARCH_COMBO = {
  name: "inactive-search",
  isActive: false,
  routes: { search: { models: [{ provider: "serper-search" }] } },
};
const HIDDEN_SEARCH_COMBO = {
  name: "hidden-search",
  isHidden: true,
  routes: { search: { models: [{ provider: "serper-search" }] } },
};
const ALL_COMBOS = [
  SEARCH_COMBO,
  FETCH_COMBO,
  WEB_ONLY_COMBO,
  LEGACY_NO_ROUTES_COMBO,
  EMPTY_SEARCH_COMBO,
  INACTIVE_SEARCH_COMBO,
  HIDDEN_SEARCH_COMBO,
];

const ACTIVE_SEARCH_PROVIDERS = [
  { id: "serper-search", name: "Serper", status: "active" as const, cost_per_query: 0.001 },
];

const CATALOG_PROVIDERS = [
  {
    id: "firecrawl",
    name: "Firecrawl",
    kind: "fetch",
    status: "configured",
    costPerQuery: 0.001,
    freeMonthlyQuota: 0,
    configureHref: "/dashboard/providers",
  },
];

const DEFAULT_CONFIG = {
  provider: "auto",
  searchType: "web" as const,
  fetchFormat: "markdown" as const,
  fullPage: false,
  rerankModel: "",
};

const SEARCH_RESPONSE = {
  id: "s1",
  provider: "exa-search",
  query: "q",
  results: [{ title: "R", url: "https://example.com", snippet: "s" }],
  cached: false,
  usage: { queries_used: 1, search_cost_usd: 0.002 },
  metrics: { response_time_ms: 42, upstream_latency_ms: 40, total_results_available: 1 },
};

const containers: Array<{ root: Root; el: HTMLDivElement }> = [];

async function flush() {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 10));
  });
}

function mount(node: React.ReactNode) {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  containers.push({ root, el });
  act(() => {
    root.render(node);
  });
  return { root, el };
}

function setValue(el: Element | null, value: string) {
  if (!el) throw new Error("element not found");
  const proto = Object.getPrototypeOf(el);
  Object.getOwnPropertyDescriptor(proto, "value")?.set?.call(el, value);
  const evt = el.tagName === "SELECT" ? "change" : "input";
  act(() => {
    el.dispatchEvent(new Event(evt, { bubbles: true }));
  });
}

function click(el: Element | null) {
  if (!el) throw new Error("button not found");
  act(() => {
    (el as HTMLButtonElement).click();
  });
}

describe("Search Tools combo routing (#23980)", () => {
  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    for (const { root, el } of containers.splice(0)) {
      act(() => root.unmount());
      el.remove();
    }
    document.body.innerHTML = "";
    vi.restoreAllMocks();
  });

  it("filters combos by capability route models and resolves exclusive model/provider", () => {
    expect(
      combosForCapabilityRoute(ALL_COMBOS, "search").map((c: { name: string }) => c.name)
    ).toEqual(["hermes-search"]);
    expect(
      combosForCapabilityRoute(ALL_COMBOS, "web-fetch").map((c: { name: string }) => c.name)
    ).toEqual(["fetch-fallback", "web-only"]);
    expect(resolveRoutingSelection("combo:hermes-search")).toEqual({ model: "hermes-search" });
    expect(resolveRoutingSelection("serper-search")).toEqual({ provider: "serper-search" });
    expect(resolveRoutingSelection("auto")).toEqual({});
  });

  it("SearchForm offers search combos and submits model without provider", () => {
    const onSearch = vi.fn();
    const { el } = mount(
      React.createElement(SearchForm, {
        onSearch,
        loading: false,
        onCancel: vi.fn(),
        providers: ACTIVE_SEARCH_PROVIDERS,
        combos: ALL_COMBOS,
      })
    );
    const select = el.querySelector("select")!;
    const values = Array.from(select.querySelectorAll("option")).map((o) => o.value);
    expect(values).toContain("combo:hermes-search");
    expect(values).not.toContain("combo:fetch-fallback");
    expect(values).not.toContain("combo:legacy-search-combo");
    expect(values).not.toContain("combo:inactive-search");
    expect(values).not.toContain("combo:hidden-search");

    setValue(select, "combo:hermes-search");
    setValue(el.querySelector("textarea"), "hello world");
    const searchBtn = Array.from(el.querySelectorAll("button")).find(
      (b) => b.textContent === "search"
    );
    click(searchBtn);
    expect(onSearch).toHaveBeenCalledWith(
      expect.objectContaining({ model: "hermes-search", query: "hello world" })
    );
    expect(onSearch.mock.calls[0][0].provider || "").toBe("");
  });

  it("SearchTab sends model-only body for a combo and provider-only body for direct provider, showing serving provider", async () => {
    const bodies: Record<string, unknown>[] = [];
    globalThis.fetch = vi.fn(async (_url, init) => {
      bodies.push(JSON.parse(String(init?.body)));
      return {
        ok: true,
        status: 200,
        json: async () => ({ ...SEARCH_RESPONSE, provider: "exa-search" }),
      } as Response;
    });

    const { el } = mount(
      React.createElement(SearchTab, {
        configState: DEFAULT_CONFIG,
        providers: ACTIVE_SEARCH_PROVIDERS,
        combos: ALL_COMBOS,
      })
    );
    await flush();

    const select = el.querySelector("select")!;
    setValue(el.querySelector("textarea"), "combo query");
    setValue(select, "combo:hermes-search");
    click(Array.from(el.querySelectorAll("button")).find((b) => b.textContent === "search"));
    await flush();

    expect(bodies).toHaveLength(1);
    expect(bodies[0].model).toBe("hermes-search");
    expect("provider" in bodies[0]).toBe(false);
    expect(el.textContent).toContain("exa-search");

    // Switch back to a direct provider
    setValue(el.querySelector("select")!, "serper-search");
    click(Array.from(el.querySelectorAll("button")).find((b) => b.textContent === "search"));
    await flush();

    expect(bodies).toHaveLength(2);
    expect(bodies[1].provider).toBe("serper-search");
    expect("model" in bodies[1]).toBe(false);
  });

  it("Scrape tab side panel offers fetch combos and sends model-only body, showing serving provider", async () => {
    const bodies: Record<string, unknown>[] = [];
    globalThis.fetch = vi.fn(async (_url, init) => {
      bodies.push(JSON.parse(String(init?.body)));
      return {
        ok: true,
        status: 200,
        json: async () => ({
          provider: "jina-reader",
          url: "https://example.com/page",
          content: "page body",
          links: [],
        }),
      } as Response;
    });

    function Harness() {
      const [config, setConfig] = useState(DEFAULT_CONFIG);
      return React.createElement(
        React.Fragment,
        null,
        React.createElement(SearchToolsConfigPane, {
          activeTab: "scrape",
          config,
          onConfigChange: (patch: Partial<typeof DEFAULT_CONFIG>) =>
            setConfig((prev) => ({ ...prev, ...patch })),
          providers: CATALOG_PROVIDERS,
          combos: ALL_COMBOS,
        }),
        React.createElement(ScrapeTab, {
          configState: config,
          catalogProviders: CATALOG_PROVIDERS,
        })
      );
    }

    const { el } = mount(React.createElement(Harness));
    const pane = el.querySelector("[data-testid='search-tools-config-pane']")!;
    const select = pane.querySelector("select")!;
    const optionValues = Array.from(select.querySelectorAll("option")).map((o) => o.value);
    expect(optionValues).toContain("combo:fetch-fallback");
    expect(optionValues).not.toContain("combo:hermes-search");

    setValue(select, "combo:fetch-fallback");
    setValue(el.querySelector("#scrape-url"), "https://example.com/page");
    click(el.querySelector("[data-testid='scrape-button']"));
    await flush();

    expect(bodies).toHaveLength(1);
    expect(bodies[0].model).toBe("fetch-fallback");
    expect("provider" in bodies[0]).toBe(false);
    expect(el.querySelector("[data-testid='scrape-result']")?.textContent).toContain("jina-reader");

    // Direct fetch provider still sends provider-only body
    setValue(pane.querySelector("select"), "firecrawl");
    click(el.querySelector("[data-testid='scrape-button']"));
    await flush();

    expect(bodies).toHaveLength(2);
    expect(bodies[1].provider).toBe("firecrawl");
    expect("model" in bodies[1]).toBe(false);
  });

  it("Scrape tab allows a fetch combo when catalog fetch providers are all missing, but gates auto", async () => {
    const missingCatalog = CATALOG_PROVIDERS.map((p) => ({ ...p, status: "missing" }));
    globalThis.fetch = vi.fn(
      async () =>
        ({
          ok: true,
          status: 200,
          json: async () => ({
            provider: "keenable-search",
            url: "https://example.com",
            content: "ok",
            links: [],
          }),
        }) as Response
    );

    function MissingCatalogHarness() {
      const [config, setConfig] = useState(DEFAULT_CONFIG);
      return React.createElement(
        React.Fragment,
        null,
        React.createElement(SearchToolsConfigPane, {
          activeTab: "scrape",
          config,
          onConfigChange: (patch: Partial<typeof DEFAULT_CONFIG>) =>
            setConfig((prev) => ({ ...prev, ...patch })),
          providers: missingCatalog,
          combos: ALL_COMBOS,
        }),
        React.createElement(ScrapeTab, {
          configState: config,
          catalogProviders: missingCatalog,
        })
      );
    }

    const { el } = mount(React.createElement(MissingCatalogHarness));
    expect(el.querySelector("[data-testid='scrape-no-fetch-provider']")).toBeTruthy();

    const select = el.querySelector("[data-testid='search-tools-config-pane'] select");
    setValue(select, "combo:fetch-fallback");
    expect(el.querySelector("[data-testid='scrape-no-fetch-provider']")).toBeNull();

    setValue(el.querySelector("#scrape-url"), "https://example.com");
    click(el.querySelector("[data-testid='scrape-button']"));
    await flush();
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(el.querySelector("[data-testid='scrape-result']")?.textContent).toContain(
      "keenable-search"
    );
  });

  it("SearchForm enables combo submit with zero active direct providers and keeps auto disabled", () => {
    const onSearch = vi.fn();
    const { el } = mount(
      React.createElement(SearchForm, {
        onSearch,
        loading: false,
        onCancel: vi.fn(),
        providers: [],
        combos: ALL_COMBOS,
      })
    );
    setValue(el.querySelector("textarea"), "query with only combos");
    const searchBtn = Array.from(el.querySelectorAll("button")).find(
      (b) => b.textContent === "search"
    ) as HTMLButtonElement;
    expect(searchBtn.disabled).toBe(true);

    setValue(el.querySelector("select"), "combo:hermes-search");
    expect(searchBtn.disabled).toBe(false);
    click(searchBtn);
    expect(onSearch).toHaveBeenCalledWith(expect.objectContaining({ model: "hermes-search" }));
  });
});
