// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ProviderDetailPageClient from "../../src/app/(dashboard)/dashboard/providers/[id]/ProviderDetailPageClient";
import RadarSetupPage from "../../src/app/(dashboard)/dashboard/radar/setup/page";

let providerId = "openai";
let searchParams = new URLSearchParams("action=add-api-key");

vi.mock("next/navigation", () => ({
  useParams: () => ({ id: providerId }),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), back: vi.fn(), refresh: vi.fn() }),
  usePathname: () => `/dashboard/providers/${providerId}`,
  useSearchParams: () => searchParams,
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={String(href)} {...props}>
      {children}
    </a>
  ),
}));

function response(body: unknown = {}) {
  return {
    ok: true,
    status: 200,
    json: async () => body,
    text: async () => JSON.stringify(body),
    headers: { get: () => null },
  } as unknown as Response;
}

async function renderComponent(element: React.ReactNode): Promise<{
  container: HTMLDivElement;
  root: Root;
}> {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(element);
    await Promise.resolve();
    await Promise.resolve();
  });
  return { container, root };
}

async function renderProviderPage(): Promise<{ container: HTMLElement; root: Root }> {
  const { root } = await renderComponent(<ProviderDetailPageClient />);
  // The page's modals are kit Dialogs (Radix) since KEA-7886, portaled to document.body:
  // queries start there (the page container is a child of body).
  return { container: document.body, root };
}

async function settle(): Promise<void> {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
    await Promise.resolve();
  });
}

function setInputValue(input: HTMLInputElement, value: string): void {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  setter?.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

describe("Radar guided setup provider action", () => {
  const fetchMock = vi.fn<typeof fetch>(async () => response());

  beforeEach(() => {
    providerId = "openai";
    searchParams = new URLSearchParams("action=add-api-key");
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
    vi.stubGlobal("localStorage", {
      getItem: () => null,
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
    });
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
      }))
    );
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    document.body.innerHTML = "";
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("opens the existing API key modal for a normal provider", async () => {
    const { container, root } = await renderProviderPage();
    expect(container.querySelector('input[type="password"]')).not.toBeNull();
    act(() => root.unmount());
  });

  it("drops the previous provider's rows and draft before a new list arrives", async () => {
    providerId = "groq";
    const second = Promise.withResolvers<Response>();
    const connection = {
      provider: providerId,
      id: "old",
      name: "Prior account",
      authType: "apikey",
    };
    fetchMock.mockImplementation(async (url) => {
      if (String(url).startsWith("/api/providers?")) {
        return providerId === "groq" ? response({ connections: [connection] }) : second.promise;
      }
      return response();
    });
    const { root } = await renderProviderPage();
    try {
      expect(screen.getByText(connection.name)).toBeDefined();
      expect(screen.getByRole("dialog")).toBeDefined();
      providerId = "openai";
      searchParams = new URLSearchParams();
      await act(async () => root.render(<ProviderDetailPageClient />));
      expect(screen.queryByText(connection.name)).toBeNull();
      expect(screen.queryByRole("dialog")).toBeNull();
      await act(async () => second.resolve(Response.json({}, { status: 503 })));
      expect(screen.queryByText(connection.name)).toBeNull();
    } finally {
      second.resolve(response());
      act(() => root.unmount());
    }
  });

  it("keeps a subscription-risk provider behind the existing acknowledgement gate", async () => {
    providerId = "grok-web";
    const { container, root } = await renderProviderPage();

    expect(container.querySelector('input[type="password"]')).toBeNull();
    expect(container.textContent).toContain("I understand, continue");

    const confirm = [...container.querySelectorAll("button")].find((button) =>
      button.textContent?.includes("I understand, continue")
    );
    expect(confirm).toBeDefined();
    await act(async () => confirm?.click());
    expect(container.querySelector('input[type="password"]')).not.toBeNull();
    act(() => root.unmount());
  });

  it.each(["stale", "failed", "fresh", "compatible"])(
    "closes on save and shows the new connection before a %s list response",
    async (outcome) => {
      providerId = outcome === "compatible" ? "openai-compatible-new" : "groq";
      if (outcome === "compatible") searchParams = new URLSearchParams();
      const node = {
        id: providerId,
        name: "Custom endpoint",
        type: "openai-compatible",
        prefix: "custom",
        baseUrl: "https://example.com/v1",
      };
      const connection = {
        id: "new-id",
        provider: providerId,
        name: "New account",
        authType: "apikey",
        isActive: false,
        testStatus: "unknown",
      };
      const refresh = Promise.withResolvers<Response>();
      let saved: unknown;
      let refreshing = false;
      fetchMock.mockImplementation(async (input, init) => {
        const url = String(input);
        if (url === "/api/providers/validate") return response({ valid: true });
        if (url === "/api/providers" && init?.method === "POST") {
          saved = JSON.parse(String(init.body));
          return Response.json({ connection }, { status: 201 });
        }
        if (url === "/api/provider-nodes" && outcome === "compatible")
          return response({ nodes: [node] });
        if (saved && url.startsWith("/api/providers?")) {
          refreshing = true;
          return refresh.promise;
        }
        return response();
      });
      const { container, root } = await renderProviderPage();
      try {
        if (outcome === "compatible") {
          fireEvent.click(screen.getAllByRole("button", { name: "Add" })[0]);
          fireEvent.change(screen.getByPlaceholderText("gpt-4o-mini"), {
            target: { value: "test-model" },
          });
        }
        const field = container.querySelector<HTMLInputElement>('input[type="password"]');
        if (!field) throw new Error("Missing credential input");
        fireEvent.change(field, { target: { value: "fixture-only" } });
        await act(async () => {
          fireEvent.click(screen.getByRole("button", { name: "Save" }));
        });
        expect(saved).toMatchObject({ provider: providerId, apiKey: "fixture-only" });
        if (outcome === "compatible") expect(saved).toMatchObject({ defaultModel: "test-model" });
        expect(refreshing).toBe(true);
        expect(field.isConnected).toBe(false);
        expect(screen.getAllByText("New account")).toHaveLength(1);
        const fresh = { ...connection, name: "Refreshed account" };
        await act(async () => {
          refresh.resolve(
            outcome === "failed"
              ? Response.json({}, { status: 503 })
              : response({ connections: outcome === "fresh" ? [fresh] : [] })
          );
        });
        expect(
          screen.getAllByText(outcome === "fresh" ? fresh.name : connection.name)
        ).toHaveLength(1);
        if (outcome === "fresh") expect(screen.queryByText(connection.name)).toBeNull();
        expect(container.textContent).not.toContain("fixture-only");
      } finally {
        refresh.resolve(response());
        act(() => root.unmount());
      }
    }
  );

  it.each(["single", "bulk"])(
    "locks the mode during a %s save and shows the late result without closing the reopened form",
    async (mode) => {
      providerId = "groq";
      searchParams = new URLSearchParams();
      const connection = { id: "previous", provider: providerId, name: "main" };
      const save = Promise.withResolvers<Response>();
      const endpoint = mode === "bulk" ? "/api/providers/bulk" : "/api/providers";
      let submitted: unknown;
      fetchMock.mockImplementation(async (input, init) => {
        if (String(input) === "/api/providers/validate") return response({ valid: true });
        if (String(input) === endpoint && init?.method === "POST") {
          submitted = JSON.parse(String(init.body));
          return save.promise;
        }
        return response();
      });
      const { container, root } = await renderProviderPage();
      const open = () => fireEvent.click(screen.getAllByRole("button", { name: "Add" })[0]);
      const radio = (name: string) => screen.getByRole<HTMLButtonElement>("radio", { name });
      const keyInput = () => {
        const field = container.querySelector<HTMLInputElement>('input[type="password"]');
        if (!field) throw new Error("Missing credential input");
        return field;
      };
      try {
        open();
        if (mode === "bulk") {
          fireEvent.click(radio("Bulk Add"));
          fireEvent.change(screen.getByPlaceholderText(/name1\|sk-key1/), {
            target: { value: "main|fixture-previous" },
          });
        } else {
          fireEvent.change(keyInput(), { target: { value: "fixture-previous" } });
        }
        await act(async () => {
          const name = mode === "bulk" ? "Add All Keys" : "Save";
          fireEvent.click(screen.getByRole("button", { name }));
        });
        expect(submitted).toMatchObject(
          mode === "bulk"
            ? { entries: [{ name: "main" }] }
            : { name: "main", allowOverwrite: false }
        );
        const active = mode === "bulk" ? "Bulk Add" : "Single";
        const other = mode === "bulk" ? "Single" : "Bulk Add";
        expect(radio(active).disabled).toBe(true);
        expect(radio(other).disabled).toBe(true);
        fireEvent.click(radio(other));
        expect(radio(active).getAttribute("aria-checked")).toBe("true");
        fireEvent.keyDown(radio(active), { key: mode === "bulk" ? "ArrowLeft" : "ArrowRight" });
        expect(radio(active).getAttribute("aria-checked")).toBe("true");

        fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
        open();
        expect(radio("Single").disabled).toBe(false);
        expect(radio("Bulk Add").disabled).toBe(false);
        const draft = keyInput();
        const nameField = screen.getByDisplayValue("main");
        if (mode === "bulk") fireEvent.change(nameField, { target: { value: "My draft" } });
        fireEvent.change(draft, { target: { value: "fixture-draft" } });
        await act(async () => {
          save.resolve(
            mode === "bulk"
              ? response({ created: [connection], success: 1, failed: 0, total: 1, errors: [] })
              : Response.json({ connection }, { status: 201 })
          );
        });
        expect(screen.getAllByText(connection.name)).toHaveLength(1);
        expect(screen.getByDisplayValue("fixture-draft")).toBe(draft);
        expect(screen.getByDisplayValue(mode === "bulk" ? "My draft" : "main-2")).toBe(nameField);
      } finally {
        save.resolve(response());
        act(() => root.unmount());
      }
    }
  );

  it.each(["single", "bulk"])(
    "keeps both acknowledged toggles after Cancel and a late %s save",
    async (mode) => {
      providerId = "groq";
      searchParams = new URLSearchParams();
      const bulk = mode === "bulk";
      const existing = {
        id: "existing",
        provider: providerId,
        name: "Team key",
        authType: "apikey",
        isActive: !bulk,
        priority: 7,
      };
      // Bulk resolves name collisions before deduplicating the same key by value.
      const confirmed = {
        ...existing,
        name: bulk ? "Team key 1" : existing.name,
        isActive: bulk,
        priority: 1,
      };
      const save = Promise.withResolvers<Response>();
      const refresh = Promise.withResolvers<Response>();
      const endpoint = mode === "bulk" ? "/api/providers/bulk" : "/api/providers";
      const updates: unknown[] = [];
      let submitted: unknown;
      let refreshing = false;
      fetchMock.mockImplementation(async (input, init) => {
        const url = String(input);
        if (url === "/api/providers/validate") return response({ valid: true });
        if (url === endpoint && init?.method === "POST") {
          submitted = JSON.parse(String(init.body));
          return save.promise;
        }
        if (url === `/api/providers/${existing.id}` && init?.method === "PUT") {
          const update = JSON.parse(String(init.body));
          updates.push(update);
          return response({ connection: { ...existing, ...update } });
        }
        if (url.startsWith("/api/providers?")) {
          if (!submitted) return response({ connections: [existing] });
          refreshing = true;
          return refresh.promise;
        }
        return response();
      });
      const { container, root } = await renderProviderPage();
      const toggle = () => screen.getByRole("switch", { name: /^(Enable|Disable) connection$/ });
      const expectRow = (name: string, priority: number) => {
        expect(screen.getAllByText(name)).toHaveLength(1);
        expect(screen.getByText(`#${priority}`)).toBeDefined();
        expect(toggle().getAttribute("aria-checked")).toBe(String(existing.isActive));
      };
      try {
        expectRow(existing.name, existing.priority);
        fireEvent.click(screen.getAllByRole("button", { name: "Add" })[0]);
        if (mode === "bulk") {
          fireEvent.click(screen.getByRole("radio", { name: "Bulk Add" }));
          fireEvent.change(screen.getByPlaceholderText(/name1\|sk-key1/), {
            target: { value: `${existing.name}|fixture-only` },
          });
        } else {
          fireEvent.change(screen.getByDisplayValue("main"), { target: { value: existing.name } });
          const field = container.querySelector<HTMLInputElement>('input[type="password"]');
          if (!field) throw new Error("Missing credential input");
          fireEvent.change(field, { target: { value: "fixture-only" } });
        }
        await act(async () => {
          const name = mode === "bulk" ? "Add All Keys" : "Save";
          fireEvent.click(screen.getByRole("button", { name }));
        });
        expect(submitted).toMatchObject(
          mode === "bulk" ? { entries: [{ name: existing.name }] } : { name: existing.name }
        );
        if (mode === "single") expect(submitted).not.toMatchObject({ allowOverwrite: false });
        fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
        for (const isActive of [!existing.isActive, existing.isActive]) {
          await act(async () => {
            fireEvent.click(toggle());
          });
          expect(toggle().getAttribute("aria-checked")).toBe(String(isActive));
        }
        expect(updates).toEqual([
          { isActive: !existing.isActive },
          { isActive: existing.isActive },
        ]);
        expect(refreshing).toBe(false);

        await act(async () => {
          save.resolve(
            mode === "bulk"
              ? response({ created: [confirmed], success: 1, failed: 0, total: 1, errors: [] })
              : Response.json({ connection: confirmed }, { status: 201 })
          );
        });
        expect(refreshing).toBe(true);
        expectRow(confirmed.name, confirmed.priority);
        await act(async () => {
          refresh.resolve(response({ connections: [{ ...confirmed, priority: 9 }] }));
        });
        expectRow(confirmed.name, 9);
      } finally {
        save.resolve(response());
        refresh.resolve(response());
        act(() => root.unmount());
      }
    }
  );

  it("prevents a second validation while Check is pending", async () => {
    providerId = "groq";
    const validation = Promise.withResolvers<Response>();
    fetchMock.mockImplementation(async (input) =>
      String(input) === "/api/providers/validate" ? validation.promise : response()
    );
    const { container, root } = await renderProviderPage();
    try {
      const field = container.querySelector<HTMLInputElement>('input[type="password"]');
      if (!field) throw new Error("Missing credential input");
      fireEvent.change(field, { target: { value: "fixture-check" } });
      fireEvent.click(screen.getByRole("button", { name: "Check" }));
      const save = screen.getByRole<HTMLButtonElement>("button", { name: "Save" });
      expect(save.disabled).toBe(true);
      fireEvent.click(save);
      expect(
        fetchMock.mock.calls.filter(([url]) => url === "/api/providers/validate")
      ).toHaveLength(1);
      await act(async () => {
        validation.resolve(response({ valid: true }));
      });
      expect(save.disabled).toBe(false);
      expect(screen.getByRole<HTMLButtonElement>("radio", { name: "Bulk Add" }).disabled).toBe(
        false
      );
    } finally {
      validation.resolve(response());
      act(() => root.unmount());
    }
  });

  it("does not start a save after the user cancels during validation", async () => {
    providerId = "groq";
    const validation = Promise.withResolvers<Response>();
    fetchMock.mockImplementation(async (input) =>
      String(input) === "/api/providers/validate" ? validation.promise : response()
    );
    const { container, root } = await renderProviderPage();
    try {
      const field = container.querySelector<HTMLInputElement>('input[type="password"]');
      if (!field) throw new Error("Missing credential input");
      fireEvent.change(field, { target: { value: "fixture-previous" } });
      fireEvent.click(screen.getByRole("button", { name: "Save" }));
      expect(fetchMock.mock.calls.some(([url]) => url === "/api/providers/validate")).toBe(true);
      expect(screen.getByRole<HTMLButtonElement>("radio", { name: "Bulk Add" }).disabled).toBe(
        true
      );
      fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
      await act(async () => {
        validation.resolve(response({ valid: true }));
      });
      expect(field.isConnected).toBe(false);
      expect(
        fetchMock.mock.calls.some(
          ([url, init]) => url === "/api/providers" && init?.method === "POST"
        )
      ).toBe(false);
    } finally {
      validation.resolve(response());
      act(() => root.unmount());
    }
  });

  it("keeps the rejected key editable and an earlier unlisted save visible", async () => {
    providerId = "groq";
    let posts = 0;
    const previous = { id: "previous", provider: providerId, name: "main" };
    fetchMock.mockImplementation(async (input, init) => {
      if (String(input) === "/api/providers/validate") return response({ valid: true });
      if (String(input) === "/api/providers" && init?.method === "POST") {
        if (++posts === 1) return Response.json({ connection: previous }, { status: 201 });
        return Response.json(
          {
            error: {
              code: "PROVIDER_NAME_CONFLICT",
              message: "Duplicate name",
              existingId: "previous",
            },
          },
          { status: 409 }
        );
      }
      return response();
    });
    const { container, root } = await renderProviderPage();
    try {
      const submit = async (value: string) => {
        const field = container.querySelector<HTMLInputElement>('input[type="password"]');
        if (!field) throw new Error("Missing credential input");
        fireEvent.change(field, { target: { value } });
        await act(async () => {
          fireEvent.click(screen.getByRole("button", { name: "Save" }));
        });
        return field;
      };
      await submit("fixture-previous");
      expect(screen.getAllByText(previous.name)).toHaveLength(1);
      fireEvent.click(screen.getAllByRole("button", { name: "Add" })[0]);
      const field = await submit("fixture-only");
      expect(screen.getByText("Duplicate name")).toBeDefined();
      expect(screen.getAllByText(previous.name)).toHaveLength(1);
      expect(field.isConnected).toBe(true);
      expect(field.value).toBe("fixture-only");
    } finally {
      act(() => root.unmount());
    }
  });

  it.each(["complete", "partial", "skipped", "rejected"])(
    "publishes accepted bulk connections and preserves feedback for a %s submission",
    async (outcome) => {
      providerId = "groq";
      const accepted = { id: "bulk-1", provider: providerId, name: "Bulk account" };
      const created = outcome === "rejected" ? [] : [accepted];
      if (outcome === "complete")
        created.push({ ...accepted, id: "bulk-2", name: "Other account" });
      const errors =
        outcome === "partial" || outcome === "rejected"
          ? [{ index: created.length, name: "Bad", message: "Cannot add this entry" }]
          : [];
      const lines = [
        ...created.map((row, index) => `${row.name}|fixture-${index + 1}`),
        ...(errors.length ? ["Bad|fixture-two"] : []),
        ...(outcome === "skipped" ? ["Skipped|"] : []),
      ];
      fetchMock.mockImplementation(async (input) =>
        String(input) === "/api/providers/bulk"
          ? response({
              created,
              errors,
              total: created.length + errors.length,
              success: created.length,
              failed: errors.length,
            })
          : response()
      );
      const { root } = await renderProviderPage();
      try {
        fireEvent.click(screen.getByRole("radio", { name: "Bulk Add" }));
        const text = screen.getByPlaceholderText(/name1\|sk-key1/);
        fireEvent.change(text, { target: { value: lines.join("\n") } });
        await act(async () => {
          fireEvent.click(screen.getByRole("button", { name: "Add All Keys" }));
        });
        expect(text.isConnected).toBe(outcome !== "complete");
        expect(screen.queryAllByText(accepted.name)).toHaveLength(outcome === "rejected" ? 0 : 1);
        if (outcome === "complete") expect(screen.getAllByText("Other account")).toHaveLength(1);
        if (errors.length) {
          expect(screen.getByText(/Cannot add this entry/)).toBeDefined();
          expect(screen.getByDisplayValue("Bad|fixture-two")).toBe(text);
        }
        if (outcome === "skipped") {
          expect(screen.getByText(/empty apiKey, skipped/)).toBeDefined();
          expect(screen.getByDisplayValue("Skipped|")).toBe(text);
        }
      } finally {
        act(() => root.unmount());
      }
    }
  );

  it("retries only unsaved lines when the parser skipped a line before the failed entry", async () => {
    providerId = "groq";
    const first = { id: "1", provider: providerId, name: "First" };
    const second = { id: "2", provider: providerId, name: "Second" };
    const batches: unknown[] = [];
    fetchMock.mockImplementation(async (input, init) => {
      if (String(input) === "/api/providers/bulk") {
        batches.push(JSON.parse(String(init?.body)).entries);
        return batches.length === 1
          ? response({
              success: 1,
              failed: 1,
              total: 2,
              created: [first],
              errors: [{ index: 1, name: "Second", message: "Try again" }],
            })
          : response({ success: 1, failed: 0, total: 1, created: [second], errors: [] });
      }
      if (batches.length && String(input).startsWith("/api/providers?"))
        return response({ connections: [first] });
      return response();
    });
    const { root } = await renderProviderPage();
    try {
      fireEvent.click(screen.getByRole("radio", { name: "Bulk Add" }));
      const field = screen.getByPlaceholderText<HTMLTextAreaElement>(/name1\|sk-key1/);
      fireEvent.change(field, {
        target: { value: "Invalid|\nFirst|fixture-one\nSecond|fixture-two" },
      });
      const submit = screen.getByRole("button", { name: "Add All Keys" });
      await act(async () => {
        fireEvent.click(submit);
      });
      expect(field.value).toBe("Invalid|\nSecond|fixture-two");
      await act(async () => {
        fireEvent.click(submit);
      });
      expect(batches).toHaveLength(2);
      expect(batches[1]).toEqual([{ name: "Second", apiKey: "fixture-two" }]);
      expect(field.value).toBe("Invalid|");
    } finally {
      act(() => root.unmount());
    }
  });

  it("completes get key, paste, persist, reload, and connection test with a concrete id", async () => {
    providerId = "groq";
    searchParams = new URLSearchParams("provider=groq");
    let connectionExists = false;
    let savedBody: Record<string, unknown> | null = null;
    let testedConnectionId: string | null = null;

    fetchMock.mockImplementation(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input.toString();
      if (url === "/api/radar/catalog") {
        return response({
          entries: [
            {
              provider: "groq",
              setup: {
                keyUrl: "https://console.groq.com/keys",
                steps: [{ en: "Create a project-specific Groq key.", pt: "Crie a chave Groq." }],
              },
            },
          ],
        });
      }
      if (url.startsWith("/api/providers?") || url === "/api/providers") {
        if (init?.method === "POST") {
          savedBody = JSON.parse(String(init.body)) as Record<string, unknown>;
          connectionExists = true;
          return response({ connection: { id: "conn-groq", provider: "groq", isActive: true } });
        }
        return response({
          connections: connectionExists
            ? [{ id: "conn-groq", provider: "groq", isActive: true }]
            : [],
        });
      }
      if (url === "/api/providers/validate") return response({ valid: true });
      if (url === "/api/providers/conn-groq/sync-models") {
        return response({ syncedModels: 0, models: [] });
      }
      if (url === "/api/providers/conn-groq/test") {
        testedConnectionId = "conn-groq";
        return response({ valid: true });
      }
      return response();
    });

    const firstTour = await renderComponent(<RadarSetupPage />);
    await settle();
    expect(firstTour.container.textContent).toContain("https://console.groq.com/keys");
    expect(
      firstTour.container.querySelector('a[href="/dashboard/providers/groq?action=add-api-key"]')
    ).not.toBeNull();
    act(() => firstTour.root.unmount());

    searchParams = new URLSearchParams("action=add-api-key");
    const providerPage = await renderProviderPage();
    const credential = providerPage.container.querySelector(
      'input[type="password"]'
    ) as HTMLInputElement | null;
    expect(credential).not.toBeNull();
    await act(async () => setInputValue(credential as HTMLInputElement, "test-key-not-real"));
    const save = [...providerPage.container.querySelectorAll("button")].find(
      (button) => button.textContent?.trim() === "Save"
    );
    expect(save).toBeDefined();
    await act(async () => save?.click());
    await settle();
    expect(savedBody).toMatchObject({ provider: "groq", apiKey: "test-key-not-real" });
    expect(connectionExists).toBe(true);
    act(() => providerPage.root.unmount());

    searchParams = new URLSearchParams("provider=groq");
    const reloadedTour = await renderComponent(<RadarSetupPage />);
    await settle();
    const testButton = [...reloadedTour.container.querySelectorAll("button")].find((button) =>
      button.textContent?.toLowerCase().includes("test")
    );
    expect(testButton).toBeDefined();
    expect(testButton?.disabled).toBe(false);
    await act(async () => testButton?.click());
    await settle();
    expect(testedConnectionId).toBe("conn-groq");
    expect(reloadedTour.container.textContent).toContain("Connection successful!");
    act(() => reloadedTour.root.unmount());
  });

  it("reports a 200 connection-test response with valid false as a failure", async () => {
    providerId = "groq";
    searchParams = new URLSearchParams("provider=groq");

    fetchMock.mockImplementation(async (input: RequestInfo | URL) => {
      const url = typeof input === "string" ? input : input.toString();
      if (url === "/api/radar/catalog") {
        return response({
          entries: [{ provider: "groq", setup: { keyUrl: null, steps: [] } }],
        });
      }
      if (url.startsWith("/api/providers?")) {
        return response({
          connections: [{ id: "conn-groq", provider: "groq", isActive: true }],
        });
      }
      if (url === "/api/providers/conn-groq/test") {
        return response({ valid: false, error: "Invalid API key" });
      }
      return response();
    });

    const tour = await renderComponent(<RadarSetupPage />);
    await settle();
    const testButton = [...tour.container.querySelectorAll("button")].find((button) =>
      button.textContent?.toLowerCase().includes("test")
    );
    expect(testButton).toBeDefined();
    await act(async () => testButton?.click());
    await settle();

    expect(tour.container.textContent).toContain("Connection test failed");
    expect(tour.container.textContent).not.toContain("Connection successful!");
    act(() => tour.root.unmount());
  });
});
