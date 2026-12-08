import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import QuotaPage from "@/app/(dashboard)/dashboard/quota/page";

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

function findProviderSelect() {
  return screen.findByRole<HTMLSelectElement>("combobox", { name: "Filter quota providers" });
}

it("filters by the URL first and restores the saved provider when navigation removes the filter", async () => {
  navigate(`${QUOTA_PATH}?provider=codex`);
  render(<QuotaPage />);

  const select = await findProviderSelect();
  expect(select.value).toBe("codex");
  expect(screen.getByText("codex-account")).toBeTruthy();
  expect(screen.queryByText("claude-account")).toBeNull();
  expect(localStorage.getItem(PROVIDER_PREFERENCE)).toBe("claude");
  expect(replace).not.toHaveBeenCalled();

  act(() => navigate(`${QUOTA_PATH}?tab=limits`));
  expect(select.value).toBe("claude");
  expect(screen.getByText("claude-account")).toBeTruthy();
  expect(screen.queryByText("codex-account")).toBeNull();
  expect(replace).not.toHaveBeenCalled();
});

it("replaces the provider in the URL and preserves the other parameters when selecting or clearing it", async () => {
  navigate(`${QUOTA_PATH}?tab=limits&tag=one&tag=two&provider=claude#quota`);
  render(<QuotaPage />);

  const select = await findProviderSelect();
  fireEvent.change(select, { target: { value: "codex" } });

  expect(replace).toHaveBeenLastCalledWith(
    `${QUOTA_PATH}?tab=limits&tag=one&tag=two&provider=codex#quota`,
    { scroll: false }
  );
  expect(select.value).toBe("codex");
  expect(localStorage.getItem(PROVIDER_PREFERENCE)).toBe("codex");

  fireEvent.change(select, { target: { value: "all" } });
  expect(replace).toHaveBeenLastCalledWith(`${QUOTA_PATH}?tab=limits&tag=one&tag=two#quota`, {
    scroll: false,
  });
  expect(select.value).toBe("all");
  expect(localStorage.getItem(PROVIDER_PREFERENCE)).toBe("all");
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});

it("uses the saved provider when opening a URL without a provider parameter", async () => {
  navigate(QUOTA_PATH);
  render(<QuotaPage />);

  const select = await findProviderSelect();
  expect(select.value).toBe("claude");
  expect(screen.queryByText("codex-account")).toBeNull();
  expect(replace).not.toHaveBeenCalled();
});

it("shows all providers when the requested provider has no available connection", async () => {
  navigate(`${QUOTA_PATH}?provider=unknown-provider`);
  render(<QuotaPage />);

  const select = await findProviderSelect();
  expect(select.value).toBe("all");
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
  expect(localStorage.getItem(PROVIDER_PREFERENCE)).toBe("claude");
  expect(replace).not.toHaveBeenCalled();
});
