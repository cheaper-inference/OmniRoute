import React from "react";
import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ProviderDetailPageClient from "@/app/(dashboard)/dashboard/providers/[id]/ProviderDetailPageClient";
import useEmailPrivacyStore from "@/store/emailPrivacyStore";

vi.mock("next/navigation", () => ({
  useParams: () => ({ id: "openai" }),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), back: vi.fn(), refresh: vi.fn() }),
  usePathname: () => "/dashboard/providers/openai",
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={String(href)} {...props}>
      {children}
    </a>
  ),
}));

// Only the authoritative response supplies a model, so startup never renders the static catalog.
vi.mock("@/shared/constants/models", async (importOriginal) => {
  const emptyCatalog: [] = [];
  return {
    ...(await importOriginal<typeof import("@/shared/constants/models")>()),
    getModelsByProviderId: () => emptyCatalog,
  };
});

const modelId = "fixture-chat";
const model = `openai/${modelId}`;
const testAccountLabel = "Account for model tests";
const privateEmail = "a@b.test";

interface ModelProbe {
  endpoint: string;
  body: {
    providerId: string;
    connectionId?: string;
    modelId?: string;
    modelIds?: string[];
  };
}

function jsonResponse(body: unknown): Response {
  return Object.assign(Response.json(body), { json: async () => body });
}

async function mountProviderPage(pendingPrimary?: Promise<Response>) {
  const account = (id: string, name: string, priority: number, isActive = true) => ({
    id,
    name,
    provider: "openai",
    authType: "apikey",
    priority,
    isActive,
    testStatus: "active",
  });
  const primary = account("primary", "Primary key", 1);
  const secondary = account("secondary", "Secondary key", 2);
  const inactive = account("inactive", "Inactive key", 3, false);
  const privateAccount = account("masked01-account", ` ${privateEmail} `, 4);
  const probes: ModelProbe[] = [];
  const connections = Promise.withResolvers<Response>();
  const catalog = Promise.withResolvers<Response>();

  const mockFetch = vi.fn<typeof fetch>(async (input, init) => {
    const url = new URL(String(input), "http://localhost");
    if (url.pathname === "/api/providers") {
      return connections.promise;
    }
    if (url.pathname === "/api/providers/primary" && init?.method === "PUT") {
      primary.isActive = false;
      return jsonResponse({ connection: primary });
    }
    if (url.pathname === "/api/synced-available-models") {
      return catalog.promise;
    }
    if (url.pathname === "/api/models/test" || url.pathname === "/api/models/test-all") {
      expect(init?.method).toBe("POST");
      const body = JSON.parse(String(init?.body)) as ModelProbe["body"];
      probes.push({ endpoint: url.pathname, body });
      if (url.pathname === "/api/models/test") {
        if (body.connectionId === primary.id && pendingPrimary) return pendingPrimary;
        return jsonResponse({ status: "ok", latencyMs: 8 });
      }
      return jsonResponse({ results: { [model]: { status: "ok" } } });
    }
    return jsonResponse({});
  });

  vi.stubGlobal("fetch", mockFetch);
  render(<ProviderDetailPageClient />);
  await act(async () => {
    connections.resolve(
      jsonResponse({ connections: [primary, secondary, inactive, privateAccount] })
    );
  });
  await act(async () => {
    catalog.resolve(
      jsonResponse({
        authoritative: true,
        models: [{ id: modelId, name: "Fixture chat model" }],
      })
    );
  });
  expect(screen.getByText(model, { selector: "code" })).toBeInTheDocument();
  return probes;
}

function accountPicker() {
  return screen.getByRole("button", { name: testAccountLabel, exact: true });
}

function modelProbeButton() {
  return screen.getByRole("button", { name: "Test Model", exact: true });
}

function bulkProbeButton() {
  return screen.getByRole("button", { name: "Test all models", exact: true });
}

function accountRow(name: string) {
  const row = screen.getByText(name, { selector: "span", exact: true }).closest(".group");
  expect(row).toBeInstanceOf(HTMLElement);
  return within(row as HTMLElement);
}

async function pickAccount(name: RegExp) {
  fireEvent.click(accountPicker());
  const list = await screen.findByRole("listbox", { name: testAccountLabel });
  const options = within(list);
  expect(options.queryByRole("option", { name: /^Inactive key/ })).toBeNull();
  fireEvent.click(options.getByRole("option", { name }));
  await waitFor(() => expect(screen.queryByRole("listbox", { name: testAccountLabel })).toBeNull());
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("provider page model test account", () => {
  it("uses Automatic by default and sends the selected account for both probes after editing a different account", async () => {
    const probes = await mountProviderPage();

    expect(accountPicker()).toHaveTextContent("Automatic");
    fireEvent.click(modelProbeButton());
    await screen.findByRole("button", { name: "OK", exact: true });
    expect(probes).toEqual([
      { endpoint: "/api/models/test", body: { providerId: "openai", modelId: model } },
    ]);

    await pickAccount(/^Secondary key/);
    fireEvent.click(accountRow("Primary key").getByRole("button", { name: "Edit", exact: true }));
    const editor = await screen.findByRole("dialog", { name: "Edit Connection" });
    fireEvent.click(within(editor).getByRole("button", { name: "Cancel", exact: true }));
    await waitFor(() => expect(editor).not.toBeInTheDocument());
    expect(accountPicker()).toHaveTextContent("Secondary key");

    fireEvent.click(modelProbeButton());
    await screen.findByRole("button", { name: "OK", exact: true });
    fireEvent.click(bulkProbeButton());
    await waitFor(() => expect(bulkProbeButton()).toBeEnabled());
    expect(probes.slice(1)).toEqual([
      {
        endpoint: "/api/models/test",
        body: { providerId: "openai", modelId: model, connectionId: "secondary" },
      },
      {
        endpoint: "/api/models/test-all",
        body: { providerId: "openai", modelIds: [model], connectionId: "secondary" },
      },
    ]);
  });

  it("uses a safe ID for a padded short email when email visibility is off", async () => {
    useEmailPrivacyStore.getState().setEmailsVisible(false);
    await mountProviderPage();

    fireEvent.click(accountPicker());
    const list = await screen.findByRole("listbox", { name: testAccountLabel });
    expect(within(list).queryByRole("option", { name: /a@b\.test/ })).not.toBeInTheDocument();
    expect(within(list).getByRole("option", { name: "masked01", exact: true })).toBeVisible();

    const search = screen.getByRole("combobox", { name: "Search", exact: true });
    fireEvent.change(search, { target: { value: privateEmail } });
    expect(screen.queryByRole("option", { name: "masked01", exact: true })).not.toBeInTheDocument();

    fireEvent.change(search, { target: { value: "masked01" } });
    fireEvent.click(screen.getByRole("option", { name: "masked01", exact: true }));
    expect(accountPicker()).toHaveTextContent("masked01");
  });

  it("keeps a late result on the original account and blocks tests when that selection is disabled", async () => {
    const inFlight = Promise.withResolvers<Response>();
    const probes = await mountProviderPage(inFlight.promise);

    fireEvent.click(modelProbeButton());
    await screen.findByRole("button", { name: "OK", exact: true });

    await pickAccount(/^Primary key/);
    fireEvent.click(modelProbeButton());
    expect(probes.map(({ body }) => body.connectionId)).toEqual([undefined, "primary"]);

    await pickAccount(/^Secondary key/);
    await act(async () => {
      inFlight.resolve(jsonResponse({ status: "ok", latencyMs: 8 }));
    });
    expect(modelProbeButton()).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "OK", exact: true })).toBeNull();

    await pickAccount(/^Primary key/);
    expect(screen.getByRole("button", { name: "OK", exact: true })).toBeInTheDocument();
    fireEvent.click(accountRow("Primary key").getByRole("switch", { name: "Disable connection" }));
    await waitFor(() => expect(accountPicker()).toHaveAccessibleDescription(/unavailable/i));
    expect(screen.queryByRole("button", { name: "OK", exact: true })).not.toBeInTheDocument();

    fireEvent.click(modelProbeButton());
    fireEvent.click(bulkProbeButton());
    expect(probes).toHaveLength(2);

    await pickAccount(/^Automatic/);
    expect(screen.getByRole("button", { name: "OK", exact: true })).toBeVisible();
  });
});
