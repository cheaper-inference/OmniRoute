import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import ProxyRegistryManager from "@/app/(dashboard)/dashboard/settings/components/ProxyRegistryManager";

vi.setConfig({ testTimeout: 120_000 });

const proxy = (id: string, status?: string) => ({
  id,
  name: id,
  status,
  type: "http",
  host: "proxy.example.test",
  port: 8080,
});

const fixtures = [
  proxy("first", "inactive"),
  proxy("enabled", "active"),
  proxy("second", "dead"),
  proxy("third", "ERROR"),
  proxy("fourth", "disabled"),
  proxy("legacy"),
];

let root: Root;
let container: HTMLDivElement;
let items: ReturnType<typeof proxy>[];
let requests: Array<{ endpoint: string; body: unknown }>;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  items = fixtures;
  requests = [];

  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url === "/api/settings/proxies") return Response.json({ items });
      if (url === "/api/settings/proxy/test") {
        return Response.json({
          success: true,
          publicIp: "203.0.113.5",
          country: "DE",
          observedAt: "2026-12-12T10:00:00.000Z",
          latencyMs: 0,
        });
      }
      if (url === "/api/settings/proxies/auto-test") {
        return Response.json({
          results: [
            {
              proxyId: "enabled",
              alive: true,
              host: "gateway.example",
              publicIp: "2001:db8::12",
              country: "JP",
              observedAt: "2026-12-12T10:01:00.000Z",
              latencyMs: 5,
            },
            { proxyId: "legacy", alive: true, host: "unknown.example", latencyMs: 10 },
            { proxyId: "first", alive: true, publicIp: "203.0.113.80", latencyMs: 6 },
            {
              proxyId: "second",
              alive: true,
              publicIp: "203.0.113.81",
              country: "PS",
              latencyMs: 4,
            },
            {
              proxyId: "third",
              alive: true,
              publicIp: "203.0.113.82",
              country: "KP",
              latencyMs: 4,
            },
            {
              proxyId: "fourth",
              alive: true,
              publicIp: "203.0.113.83",
              country: "ZZ",
              latencyMs: 4,
            },
          ],
        });
      }
      if (url.startsWith("/api/settings/proxies/batch-")) {
        const body: { ids: string[]; status?: string; force?: boolean } = JSON.parse(
          String(init?.body)
        );
        requests.push({ endpoint: url.split("/").at(-1)!, body });
        return Response.json({ results: body.ids.map((id) => ({ id, success: true })) });
      }
      return Response.json({ items: [], results: [] });
    })
  );
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

async function mount() {
  await act(async () => root.render(<ProxyRegistryManager />));
}

function control<T extends HTMLElement>(selector: string): T {
  const element = container.querySelector<T>(selector);
  if (!element) throw new Error(`Controle ausente: ${selector}`);
  return element;
}

const checkbox = (name: string) => control<HTMLInputElement>(`input[aria-label="Select ${name}"]`);
const selectAll = () => checkbox("all proxies");
const visibleNames = () =>
  Array.from(container.querySelectorAll("tbody input[type=checkbox]"), (input) =>
    input.getAttribute("aria-label")
  );

async function click(element: HTMLElement, shiftKey = false) {
  await act(async () => {
    element.dispatchEvent(new MouseEvent("click", { bubbles: true, shiftKey }));
  });
}

async function filter(value: string) {
  const select = control<HTMLSelectElement>('select[aria-label="Filter by status"]');
  await act(async () => {
    select.value = value;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

const batchButton = (action: string) =>
  control<HTMLButtonElement>(`[data-testid="proxy-registry-batch-${action}"]`);

it("selects a range in reverse order and uses the clicked checkbox state to deselect", async () => {
  await mount();

  await click(checkbox("third"));
  await click(checkbox("second"), true);
  expect(checkbox("third").checked).toBe(true);
  expect(checkbox("second").checked).toBe(true);
  expect(checkbox("enabled").checked).toBe(false);

  await click(checkbox("third"), true);
  expect(checkbox("second").checked).toBe(false);
  expect(checkbox("third").checked).toBe(false);
});

it("filters by the registry's displayed status and scopes select-all to visible rows", async () => {
  await mount();
  expect(visibleNames()).toEqual(fixtures.map(({ name }) => `Select ${name}`));

  await filter("active");
  expect(visibleNames()).toEqual(["Select enabled", "Select legacy"]);
  await click(checkbox("enabled"));

  await filter("inactive");
  expect(visibleNames()).toEqual([
    "Select first",
    "Select second",
    "Select third",
    "Select fourth",
  ]);
  await click(checkbox("first"));
  expect(selectAll().indeterminate).toBe(true);
  await click(selectAll());
  expect(selectAll().checked).toBe(true);
  await click(selectAll());
  expect(container.querySelector("tbody input:checked")).toBeNull();

  await filter("all");
  expect(checkbox("enabled").checked).toBe(false);
});

it.each([
  ["activate", "batch-activate", { status: "active" }],
  ["deactivate", "batch-activate", { status: "inactive" }],
  ["delete", "batch-delete", { force: true }],
] as const)("limits %s to the visible Shift-click selection", async (action, endpoint, extra) => {
  await mount();
  await click(checkbox("enabled"));
  await filter("inactive");
  await click(checkbox("first"));
  await click(checkbox("third"), true);
  expect(checkbox("second").checked).toBe(true);
  expect(checkbox("fourth").checked).toBe(false);

  await click(batchButton(action));
  expect(requests).toEqual([{ endpoint, body: { ids: ["first", "second", "third"], ...extra } }]);
});

it("discards selected proxies that stop matching during a reload", async () => {
  await mount();
  await filter("inactive");
  await click(checkbox("first"));
  await click(checkbox("third"), true);

  items = fixtures.map((item) => (item.id === "first" ? { ...item, status: "active" } : item));
  await click(control('[data-testid="proxy-registry-test-all"]'));
  expect(visibleNames()).toEqual(["Select second", "Select third", "Select fourth"]);

  await click(batchButton("delete"));
  expect(requests).toEqual([
    { endpoint: "batch-delete", body: { ids: ["second", "third"], force: true } },
  ]);
});

it("deletes all filtered rows using requests within the API batch limit", async () => {
  const inactive = Array.from({ length: 101 }, (_, index) =>
    proxy(`inactive-${index}`, "inactive")
  );
  items = [proxy("enabled", "active"), ...inactive];
  await mount();

  await filter("inactive");
  await click(selectAll());
  await click(batchButton("delete"));

  const ids = inactive.map((item) => item.id);
  expect(requests).toEqual([
    { endpoint: "batch-delete", body: { ids: ids.slice(0, 100), force: true } },
    { endpoint: "batch-delete", body: { ids: ids.slice(100), force: true } },
  ]);
});

// Next.js can resolve src to an absolute URL when it installs the image error handler.
const exitFlag = (id: string) =>
  checkbox(id).closest("tr")?.querySelector<HTMLImageElement>('img[src*="/flags/3x2/"]');

const flagUrl = (code: string) => new URL(`/flags/3x2/${code}.svg`, document.baseURI).href;

it("shows local flags for Palestine and North Korea and omits flags without a known country", async () => {
  await mount();
  await click(control('[data-testid="proxy-registry-test-all"]'));
  expect(exitFlag("second")?.src).toBe(flagUrl("PS"));
  expect(exitFlag("third")?.src).toBe(flagUrl("KP"));
  for (const id of ["first", "fourth", "legacy"]) expect(exitFlag(id)).toBeNull();
});

it("shows the observed address and country and replaces them on Test All", async () => {
  await mount();
  const row = checkbox("enabled").closest("tr")!;
  const test = Array.from(row.querySelectorAll("button")).find((button) =>
    button.textContent?.trim().endsWith("Test")
  );
  expect(test).toBeTruthy();
  await click(test!);
  expect(row.textContent).toContain("203.0.113.5");
  expect(row.textContent).toContain("Germany");
  const flag = exitFlag("enabled");
  if (!flag) throw new Error("Missing exit flag for the selected proxy");
  expect(flag.src).toBe(flagUrl("DE"));
  expect(flag.getAttribute("alt")).toBe("");
  expect(flag.parentElement?.textContent).toBe("Germany");
  await act(async () => {
    flag.dispatchEvent(new Event("error"));
  });
  expect(flag.hidden).toBe(true);
  expect(row.textContent).toContain("Germany");
  expect(row.querySelector("time")?.dateTime).toBe("2026-12-12T10:00:00.000Z");
  expect(row.textContent).toContain("0ms");
  await click(control('[data-testid="proxy-registry-test-all"]'));
  expect(row.textContent).toContain("2001:db8::12");
  expect(row.textContent).toContain("Japan");
  expect(exitFlag("enabled")?.src).toBe(flagUrl("JP"));
  expect(exitFlag("enabled")?.hidden).toBe(false);
  expect(row.textContent).not.toContain("Germany");
  expect(row.querySelector("time")?.dateTime).toBe("2026-12-12T10:01:00.000Z");
  expect(checkbox("legacy").closest("tr")?.textContent).toContain("IP unavailable");
  const withoutCountry = checkbox("first").closest("tr");
  expect(withoutCountry?.textContent).toContain("203.0.113.80");
  expect(withoutCountry?.querySelector('[title*="IP test service"]')).toBeNull();
  expect(row.textContent).not.toContain("203.0.113.5");
  expect(row.querySelector("bdi")?.dir).toBe("ltr");
  expect(container.textContent).not.toContain("gateway.example");
  expect(container.textContent).not.toContain("unknown.example");
});
