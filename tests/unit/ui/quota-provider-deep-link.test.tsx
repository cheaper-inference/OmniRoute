import { startTransition, Suspense, use, useState } from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import QuotaPage from "@/app/(dashboard)/dashboard/quota/page";
import ProviderLimits from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits";

const PROVIDER_PREFERENCE = "omniroute:limits:providerFilter";
const QUOTA_PATH = "/dashboard/quota";
const connections = [
  { id: "codex-account", provider: "codex", authType: "oauth", isActive: true },
  { id: "claude-account", provider: "claude", authType: "oauth", isActive: true },
];

function navigate(url: string) {
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

const replace = vi.fn(navigate);

vi.mock("next/navigation", async (importOriginal) => {
  const actual = await importOriginal<typeof import("next/navigation")>();
  const { useSyncExternalStore } = await import("react");
  const subscribe = (listener: () => void) => {
    window.addEventListener("popstate", listener);
    return () => window.removeEventListener("popstate", listener);
  };

  return {
    ...actual,
    useRouter: () => ({ replace }),
    useSearchParams: () =>
      new URLSearchParams(useSyncExternalStore(subscribe, () => window.location.search)),
  };
});

vi.mock("@/app/(dashboard)/dashboard/usage/components/ProviderLimits/HealthStats", () => ({
  default: () => null,
}));

vi.mock("@/app/(dashboard)/dashboard/usage/components/ProviderLimits/QuotaCardGrid", () => ({
  default: ({ connections }: { connections: { id: string }[] }) => (
    <ul>
      {connections.map(({ id }) => (
        <li key={id}>{id}</li>
      ))}
    </ul>
  ),
}));

beforeEach(() => {
  localStorage.setItem(PROVIDER_PREFERENCE, "claude");
  vi.stubGlobal("fetch", async (input: RequestInfo | URL) =>
    Response.json(String(input) === "/api/providers/client" ? { connections } : {})
  );
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  window.history.replaceState(null, "", "/");
  replace.mockClear();
  vi.unstubAllGlobals();
});

async function openProviderFilter() {
  fireEvent.click(await screen.findByRole("button", { name: "Filter quota providers" }));
  return screen.getByRole("group", { name: "Filter quota providers" });
}

function toggle(name: string) {
  fireEvent.click(screen.getByRole("checkbox", { name }));
}

function selectedProviders(filter: HTMLElement) {
  return within(filter)
    .getAllByRole<HTMLInputElement>("checkbox")
    .filter((box) => box.checked)
    .map((box) => box.labels?.[0]?.textContent);
}

it("filters by the URL first and restores the saved provider when navigation removes the filter", async () => {
  navigate(`${QUOTA_PATH}?provider=codex`);
  render(<QuotaPage />);

  const filter = await openProviderFilter();
  expect(selectedProviders(filter)).toEqual(["OpenAI Codex"]);
  expect(screen.getByText("codex-account")).toBeTruthy();
  expect(screen.queryByText("claude-account")).toBeNull();
  expect(localStorage.getItem(PROVIDER_PREFERENCE)).toBe("claude");
  expect(replace).not.toHaveBeenCalled();

  act(() => navigate(`${QUOTA_PATH}?tab=limits`));
  expect(selectedProviders(filter)).toEqual(["Claude Code"]);
  expect(screen.getByText("claude-account")).toBeTruthy();
  expect(screen.queryByText("codex-account")).toBeNull();
  expect(replace).not.toHaveBeenCalled();
});

it("replaces the providers in the URL and preserves the other parameters when selecting or clearing them", async () => {
  navigate(`${QUOTA_PATH}?tab=limits&tag=one&tag=two&provider=claude#quota`);
  render(<QuotaPage />);

  const filter = await openProviderFilter();
  toggle("OpenAI Codex");
  expect(replace).toHaveBeenLastCalledWith(
    `${QUOTA_PATH}?tab=limits&tag=one&tag=two&provider=claude%2Ccodex#quota`,
    { scroll: false }
  );
  expect(selectedProviders(filter)).toEqual(["Claude Code", "OpenAI Codex"]);
  expect(localStorage.getItem(PROVIDER_PREFERENCE)).toBe('["claude","codex"]');
  expect(screen.getAllByRole("listitem")).toHaveLength(2);

  toggle("Claude Code");
  expect(replace).toHaveBeenLastCalledWith(
    `${QUOTA_PATH}?tab=limits&tag=one&tag=two&provider=codex#quota`,
    { scroll: false }
  );
  expect(selectedProviders(filter)).toEqual(["OpenAI Codex"]);
  expect(localStorage.getItem(PROVIDER_PREFERENCE)).toBe('["codex"]');

  fireEvent.click(within(filter).getByRole("button", { name: "All providers" }));
  expect(replace).toHaveBeenLastCalledWith(`${QUOTA_PATH}?tab=limits&tag=one&tag=two#quota`, {
    scroll: false,
  });
  expect(selectedProviders(filter)).toEqual([]);
  expect(localStorage.getItem(PROVIDER_PREFERENCE)).toBe("all");
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});

it("uses the saved provider when opening a URL without a provider parameter", async () => {
  navigate(QUOTA_PATH);
  render(<QuotaPage />);

  const filter = await openProviderFilter();
  expect(selectedProviders(filter)).toEqual(["Claude Code"]);
  expect(screen.queryByText("codex-account")).toBeNull();
  expect(replace).not.toHaveBeenCalled();
});

it("keeps the available providers of a URL that lists several", async () => {
  navigate(`${QUOTA_PATH}?provider=codex,unknown-provider,claude`);
  render(<QuotaPage />);

  expect(selectedProviders(await openProviderFilter())).toEqual(["Claude Code", "OpenAI Codex"]);
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});

it("keeps every choice made while the address is still changing", async () => {
  localStorage.setItem(PROVIDER_PREFERENCE, "all");
  let finishNavigation = () => {};
  // Like the Next.js router: the new address arrives through a suspended transition.
  function SlowPage() {
    const [address, setAddress] = useState<string | Promise<string>>("unknown-provider");
    const provider = typeof address === "string" ? address : use(address);
    return (
      <ProviderLimits
        providerFilterFromUrl={provider}
        onProviderFilterChange={(value) =>
          startTransition(() =>
            setAddress(new Promise((resolve) => (finishNavigation = () => resolve(value))))
          )
        }
      />
    );
  }
  render(
    <Suspense>
      <SlowPage />
    </Suspense>
  );

  const filter = await openProviderFilter();
  toggle("OpenAI Codex");
  toggle("Claude Code");
  expect(selectedProviders(filter)).toEqual(["Claude Code", "OpenAI Codex"]);

  await act(async () => finishNavigation());
  expect(selectedProviders(filter)).toEqual(["Claude Code", "OpenAI Codex"]);
  expect(localStorage.getItem(PROVIDER_PREFERENCE)).toBe('["codex","claude"]');
});

it("ticks the group of a saved provider alias", async () => {
  localStorage.setItem(PROVIDER_PREFERENCE, "kimi-coding-apikey");
  connections.push({
    id: "kimi-key-account",
    provider: "kimi-coding-apikey",
    authType: "apikey",
    isActive: true,
  });
  try {
    navigate(QUOTA_PATH);
    render(<QuotaPage />);

    expect(selectedProviders(await openProviderFilter())).toEqual(["Kimi Coding"]);
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "kimi-key-account",
    ]);
  } finally {
    connections.pop();
  }
});

it("shows all providers when the requested provider has no available connection", async () => {
  navigate(`${QUOTA_PATH}?provider=unknown-provider`);
  render(<QuotaPage />);

  const filter = await openProviderFilter();
  expect(selectedProviders(filter)).toEqual([]);
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
  expect(localStorage.getItem(PROVIDER_PREFERENCE)).toBe("claude");
  expect(replace).not.toHaveBeenCalled();
});
