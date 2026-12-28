// @vitest-environment jsdom
import React, { useState } from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import SearchTab from "../../../src/app/(dashboard)/dashboard/search-tools/components/tabs/SearchTab";
import SearchForm from "../../../src/app/(dashboard)/dashboard/search-tools/components/SearchForm";
import ScrapeTab from "../../../src/app/(dashboard)/dashboard/search-tools/components/tabs/ScrapeTab";
import SearchToolsConfigPane from "../../../src/app/(dashboard)/dashboard/search-tools/components/SearchToolsConfigPane";
import {
  combosForCapabilityRoute,
  resolveRoutingSelection,
} from "../../../src/app/(dashboard)/dashboard/search-tools/comboRoutingOptions";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string, values?: { name?: string }) =>
    values?.name ? `${key}:${values.name}` : key,
}));
vi.mock("next/link", () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));
vi.mock("next/dynamic", () => ({
  default: (loader: () => Promise<{ default: React.ComponentType<Record<string, unknown>> }>) => {
    const Loaded = React.lazy(loader);
    return (props: Record<string, unknown>) => (
      <React.Suspense fallback={<div data-testid="dyn-fallback" />}>
        <Loaded {...props} />
      </React.Suspense>
    );
  },
}));
vi.mock("@/shared/components", () => ({
  Badge: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
  Select: ({
    label,
    value,
    onChange,
    options,
  }: {
    label?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options: { value: string; label: string }[];
  }) => (
    <select aria-label={label} value={value} onChange={onChange}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  ),
  Button: ({
    children,
    onClick,
    disabled,
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
  }) => (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  ),
  Checkbox: ({
    label,
    checked,
    onChange,
  }: {
    label?: string;
    checked?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  }) => <input type="checkbox" aria-label={label} checked={checked} onChange={onChange} />,
}));
vi.mock("../../../src/app/(dashboard)/dashboard/search-tools/components/SearchHistory", () => ({
  default: () => null,
}));
vi.mock("../../../src/app/(dashboard)/dashboard/search-tools/components/RerankPanel", () => ({
  default: () => null,
}));

const comboWith = (name: string, route: string, models?: unknown[], extra = {}) => ({
  name,
  routes: { [route]: { models: models ?? [{ provider: "p1" }] } },
  ...extra,
});

const ALL_COMBOS = [
  comboWith("hermes-search", "search", [{ provider: "exa-search" }]),
  comboWith("fetch-fallback", "web-fetch"),
  comboWith("web-only", "web-fetch"),
  { name: "legacy-search-combo", models: [{ model: "serper" }] },
  { name: "empty-search", routes: { search: { models: [] } } },
  comboWith("inactive-search", "search", undefined, { isActive: false }),
  comboWith("hidden-search", "search", undefined, { isHidden: true }),
];

const ACTIVE_PROVIDERS = [
  { id: "serper-search", name: "Serper", status: "active" as const, cost_per_query: 0.001 },
];
const FETCH_CATALOG = [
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

const mounted: Array<{ root: Root; el: HTMLDivElement }> = [];
const flush = () => act(() => new Promise((r) => setTimeout(r, 10)));

async function flushUntil(predicate: () => boolean, attempts = 50) {
  for (let i = 0; i < attempts; i += 1) {
    await flush();
    if (predicate()) return;
  }
}

function mount(node: React.ReactNode): HTMLDivElement {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  mounted.push({ root, el });
  act(() => root.render(node));
  return el;
}

function setValue(el: Element | null, value: string) {
  if (!el) throw new Error("element not found");
  Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value")?.set?.call(el, value);
  act(() => {
    el.dispatchEvent(new Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
  });
}

function clickButton(el: ParentNode, text?: string) {
  const btn = Array.from(el.querySelectorAll("button")).find((b) =>
    text ? b.textContent === text : b.dataset.testid === "scrape-button"
  );
  if (!btn) throw new Error("button not found");
  act(() => btn.click());
}

function mockFetch(payload: unknown) {
  const bodies: Array<Record<string, unknown>> = [];
  globalThis.fetch = vi.fn(async (_url, init) => {
    bodies.push(JSON.parse(String(init?.body)));
    return { ok: true, status: 200, json: async () => payload } as Response;
  });
  return bodies;
}

function ScrapeHarness({ catalog }: { catalog: typeof FETCH_CATALOG }) {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  return (
    <>
      <SearchToolsConfigPane
        activeTab="scrape"
        config={config}
        onConfigChange={(patch) => setConfig((prev) => ({ ...prev, ...patch }))}
        providers={catalog}
        combos={ALL_COMBOS}
      />
      <ScrapeTab configState={config} catalogProviders={catalog} />
    </>
  );
}

describe("Search Tools combo routing (#23980)", () => {
  beforeEach(() => {
    (globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
      true;
  });

  afterEach(() => {
    for (const { root, el } of mounted.splice(0)) {
      act(() => root.unmount());
      el.remove();
    }
    vi.restoreAllMocks();
  });

  it("filters eligible combos per capability route and resolves model XOR provider", () => {
    const names = (r: "search" | "web-fetch") =>
      combosForCapabilityRoute(ALL_COMBOS, r).map((c) => c.name);
    expect(names("search")).toEqual(["hermes-search"]);
    expect(names("web-fetch")).toEqual(["fetch-fallback", "web-only"]);
    expect(resolveRoutingSelection("combo:hermes-search")).toEqual({ model: "hermes-search" });
    expect(resolveRoutingSelection("serper-search")).toEqual({ provider: "serper-search" });
    expect(resolveRoutingSelection("auto")).toEqual({});
  });

  it("SearchForm lists only search combos and submits model without provider", () => {
    const onSearch = vi.fn();
    const el = mount(
      <SearchForm
        onSearch={onSearch}
        loading={false}
        onCancel={vi.fn()}
        providers={ACTIVE_PROVIDERS}
        combos={ALL_COMBOS}
      />
    );
    const select = el.querySelector("select");
    const values = Array.from(select?.querySelectorAll("option") ?? []).map((o) => o.value);
    expect(values).toEqual(["auto", "serper-search", "combo:hermes-search"]);

    setValue(select, "combo:hermes-search");
    setValue(el.querySelector("textarea"), "hello world");
    clickButton(el, "search");
    expect(onSearch).toHaveBeenCalledWith(
      expect.objectContaining({
        model: "hermes-search",
        provider: "",
        query: "hello world",
      })
    );
  });

  it("SearchTab posts model-only for a combo and provider-only for direct, showing serving provider", async () => {
    const bodies = mockFetch(SEARCH_RESPONSE);
    const el = mount(
      <SearchTab configState={DEFAULT_CONFIG} providers={ACTIVE_PROVIDERS} combos={ALL_COMBOS} />
    );
    await flush();

    setValue(el.querySelector("textarea"), "combo query");
    setValue(el.querySelector("select"), "combo:hermes-search");
    clickButton(el, "search");
    await flushUntil(() => el.textContent?.includes("exa-search") ?? false);

    expect(bodies).toHaveLength(1);
    expect(bodies[0]).toMatchObject({ model: "hermes-search" });
    expect(bodies[0]).not.toHaveProperty("provider");
    expect(el.textContent).toContain("exa-search");

    setValue(el.querySelector("select"), "serper-search");
    clickButton(el, "search");
    await flush();

    expect(bodies).toHaveLength(2);
    expect(bodies[1]).toMatchObject({ provider: "serper-search" });
    expect(bodies[1]).not.toHaveProperty("model");
  });

  it("Scrape side panel offers fetch combos, posts model-only for combo and provider-only for direct", async () => {
    const bodies = mockFetch({
      provider: "jina-reader",
      url: "https://example.com/page",
      content: "ok",
      links: [],
    });
    const el = mount(<ScrapeHarness catalog={FETCH_CATALOG} />);
    const select = el.querySelector("[data-testid='search-tools-config-pane'] select");
    const values = Array.from(select?.querySelectorAll("option") ?? []).map((o) => o.value);
    expect(values).toEqual(["auto", "firecrawl", "combo:fetch-fallback", "combo:web-only"]);

    setValue(select, "combo:fetch-fallback");
    setValue(el.querySelector("#scrape-url"), "https://example.com/page");
    clickButton(el);
    await flush();

    expect(bodies).toHaveLength(1);
    expect(bodies[0]).toMatchObject({ model: "fetch-fallback" });
    expect(bodies[0]).not.toHaveProperty("provider");
    expect(el.querySelector("[data-testid='scrape-result']")?.textContent).toContain("jina-reader");

    setValue(el.querySelector("[data-testid='search-tools-config-pane'] select"), "firecrawl");
    clickButton(el);
    await flush();
    expect(bodies).toHaveLength(2);
    expect(bodies[1]).toMatchObject({ provider: "firecrawl" });
    expect(bodies[1]).not.toHaveProperty("model");
  });

  it("Scrape allows a fetch combo when catalog fetch providers are missing, but still gates auto", async () => {
    const missing = FETCH_CATALOG.map((p) => ({ ...p, status: "missing" }));
    const bodies = mockFetch({
      provider: "keenable-search",
      url: "https://example.com",
      content: "ok",
      links: [],
    });
    const el = mount(<ScrapeHarness catalog={missing} />);

    setValue(
      el.querySelector("[data-testid='search-tools-config-pane'] select"),
      "combo:fetch-fallback"
    );
    expect(el.querySelector("[data-testid='scrape-no-fetch-provider']")).toBeNull();

    setValue(el.querySelector("#scrape-url"), "https://example.com");
    clickButton(el);
    await flush();
    expect(bodies).toHaveLength(1);
    expect(el.querySelector("[data-testid='scrape-result']")?.textContent).toContain(
      "keenable-search"
    );

    setValue(el.querySelector("[data-testid='search-tools-config-pane'] select"), "auto");
    expect(el.querySelector("[data-testid='scrape-no-fetch-provider']")).toBeTruthy();
  });

  it("SearchForm allows combo submit with no active direct providers and keeps auto disabled", () => {
    const onSearch = vi.fn();
    const el = mount(
      <SearchForm
        onSearch={onSearch}
        loading={false}
        onCancel={vi.fn()}
        providers={[]}
        combos={ALL_COMBOS}
      />
    );
    setValue(el.querySelector("textarea"), "only combos available");
    const btn = Array.from(el.querySelectorAll("button")).find((b) => b.textContent === "search");
    expect(btn?.disabled).toBe(true);

    setValue(el.querySelector("select"), "combo:hermes-search");
    expect(btn?.disabled).toBe(false);
    clickButton(el, "search");
    expect(onSearch).toHaveBeenCalledWith(expect.objectContaining({ model: "hermes-search" }));
  });
});
