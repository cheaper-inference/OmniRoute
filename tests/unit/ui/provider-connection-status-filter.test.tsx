import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import ProvidersPage from "@/app/(dashboard)/dashboard/providers/page";
import messages from "@/i18n/messages/en.json";
import { SYSTEM_ONE_NODE_TYPE } from "@/shared/constants/systemOneProvider";

const navigation = vi.hoisted(() => ({ params: new URLSearchParams() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => navigation.params,
}));

vi.mock("@/lib/providers/catalog", async (importOriginal) => {
  const catalog = await importOriginal<typeof import("@/lib/providers/catalog")>();
  return {
    ...catalog,
    getStaticProviderCatalogGroup(
      category: Parameters<typeof catalog.getStaticProviderCatalogGroup>[0]
    ) {
      const group = catalog.getStaticProviderCatalogGroup(category);
      // Keep a matching provider outside the compatible category to exercise category filtering.
      return {
        ...group,
        providers: category === "apikey" ? { openai: group.providers.openai } : {},
      };
    },
  };
});

vi.mock("@/app/(dashboard)/dashboard/providers/components/ProviderCard", () => ({
  default: ({ provider }: { provider: { name: string } }) => (
    <div data-testid="catalog-provider">{provider.name}</div>
  ),
}));

const nodes = [
  { id: "openai-compatible-enabled", name: "Catalog Enabled" },
  { id: "openai-compatible-disabled", name: "Catalog Disabled" },
  { id: "openai-compatible-new", name: "Catalog New" },
  { id: "openai-compatible-other", name: "Other Enabled" },
].map((node) => ({ ...node, type: "openai-compatible" }));

const systemOneNode = {
  id: `${SYSTEM_ONE_NODE_TYPE}-test`,
  name: "System One Test",
  type: SYSTEM_ONE_NODE_TYPE,
};

const connections = [
  { id: "enabled", provider: nodes[0].id, isActive: true, testStatus: "error" },
  { id: "mixed-disabled", provider: nodes[0].id, isActive: false },
  { id: "disabled", provider: nodes[1].id, isActive: false, testStatus: "active" },
  { id: "other", provider: nodes[3].id, isActive: true },
  { id: "openai", provider: "openai", name: "Catalog OpenAI", isActive: true },
].map((connection) => ({ ...connection, authType: "apikey" }));

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL) => {
      const path = String(input);
      if (path === "/api/providers") return Response.json({ connections });
      if (path === "/api/provider-nodes") return Response.json({ nodes: [...nodes, systemOneNode] });
      return Response.json({});
    })
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.history.replaceState(null, "", "/");
  window.localStorage.clear();
});

function renderCatalog(query = "") {
  window.history.replaceState(null, "", `/dashboard/providers${query}`);
  navigation.params = new URLSearchParams(query);
  render(
    <NextIntlClientProvider locale="en" messages={messages} timeZone="UTC">
      <ProvidersPage />
    </NextIntlClientProvider>
  );
}

function visibleProviders() {
  return screen.queryAllByTestId("catalog-provider").map((card) => card.textContent);
}

it("combines connection status with provider search and category", async () => {
  renderCatalog("?cat=compatible");
  const search = await screen.findByRole("textbox", { name: "Search Providers" });
  expect(visibleProviders()).toContain("Other Enabled");
  fireEvent.change(search, {
    target: { value: "Catalog" },
  });
  expect(visibleProviders()).toEqual(["Catalog Disabled", "Catalog Enabled", "Catalog New"]);

  const filter = screen.queryByRole("combobox", { name: "Connection status" });
  expect(filter).not.toBeNull();
  for (const [status, name] of [
    ["active", "Catalog Enabled"],
    ["inactive", "Catalog Disabled"],
    ["no-connection", "Catalog New"],
  ]) {
    fireEvent.change(filter, { target: { value: status } });
    expect(visibleProviders()).toEqual([name]);
    const params = new URLSearchParams(window.location.search);
    expect(params.get("status")).toBe(status);
    expect(params.get("cat")).toBe("compatible");
    expect(params.get("search")).toBe("Catalog");
  }

  fireEvent.change(filter, { target: { value: "all" } });
  expect(visibleProviders()).toEqual(["Catalog Disabled", "Catalog Enabled", "Catalog New"]);
  expect(new URLSearchParams(window.location.search).has("status")).toBe(false);
});

it("restores a shared status filter in the compact catalog", async () => {
  renderCatalog("?status=no-connection&mode=compact&cat=compatible&search=Catalog");
  await screen.findByRole("textbox", { name: "Search Providers" });
  expect(screen.queryByRole("combobox", { name: "Connection status" })).toHaveProperty(
    "value",
    "no-connection"
  );
  expect(visibleProviders()).toEqual(["Catalog New"]);
});

it("includes System One in the compatible catalog's status filter", async () => {
  renderCatalog("?cat=compatible&search=System%20One%20Test&status=no-connection");
  expect(await screen.findByText(systemOneNode.name)).toBeInTheDocument();
  const filter = screen.getByRole("combobox", { name: "Connection status" });

  fireEvent.change(filter, { target: { value: "active" } });
  expect(screen.queryByText(systemOneNode.name)).toBeNull();
  expect(screen.getByText("No providers match these filters.")).toBeInTheDocument();
});

it("shows the status-specific empty state in the compact catalog", async () => {
  renderCatalog("?mode=compact&cat=compatible&search=Catalog&status=inactive");
  expect(await screen.findByText("Catalog Disabled")).toBeInTheDocument();
  const search = screen.getByRole("textbox", { name: "Search Providers" });
  const filter = screen.getByRole("combobox", { name: "Connection status" });

  fireEvent.change(search, { target: { value: "NothingMatchesThisCatalog" } });
  expect(screen.getByTestId("provider-compact-empty")).toHaveTextContent(
    "No providers match these filters."
  );
  fireEvent.change(filter, { target: { value: "all" } });
  expect(screen.getByTestId("provider-compact-empty")).toHaveTextContent(
    "No providers match your search."
  );
});
