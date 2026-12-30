// @vitest-environment jsdom
// #23114: memories are injected per API key, so the Memory page must say which key owns one.
import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import MemoriesTab from "../../../src/app/(dashboard)/dashboard/memory/components/tabs/MemoriesTab";

// The kit Table measures itself with ResizeObserver (persistent scrollbar); jsdom lacks it.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
} as unknown as typeof ResizeObserver;

vi.mock("next-intl", () => {
  const translate = (key: string, values?: Record<string, unknown>) => {
    if (values) return `${key}:${JSON.stringify(values)}`;
    return key;
  };
  return { useTranslations: () => translate };
});

// Mock shared components
vi.mock("@/shared/components", () => ({
  Card: ({ children }: { children: React.ReactNode }) =>
    React.createElement("div", { className: "card" }, children),
  Badge: ({
    children,
    variant,
    title,
  }: {
    children: React.ReactNode;
    variant?: string;
    title?: string;
  }) => React.createElement("span", { "data-variant": variant, title }, children),
  Button: ({
    children,
    onClick,
    disabled,
    loading,
    variant,
    "data-testid": testId,
  }: {
    children?: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    loading?: boolean;
    variant?: string;
    size?: string;
    "data-testid"?: string;
  }) =>
    React.createElement(
      "button",
      {
        onClick,
        disabled: disabled || loading,
        "data-variant": variant,
        "data-testid": testId,
      },
      children
    ),
  Input: ({
    value,
    onChange,
    placeholder,
    "data-testid": testId,
    className,
    onKeyDown,
  }: {
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    "data-testid"?: string;
    className?: string;
    onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  }) =>
    React.createElement("input", {
      value,
      onChange,
      placeholder,
      "data-testid": testId,
      className,
      onKeyDown,
    }),
  Select: ({
    children,
    value,
    onChange,
    "data-testid": testId,
    disabled,
    hint,
  }: {
    children: React.ReactNode;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    "data-testid"?: string;
    disabled?: boolean;
    hint?: React.ReactNode;
  }) =>
    React.createElement(
      React.Fragment,
      null,
      React.createElement("select", { value, onChange, "data-testid": testId, disabled }, children),
      hint
    ),
  Modal: ({
    isOpen,
    title,
    children,
    footer,
    onClose,
  }: {
    isOpen?: boolean;
    title?: string;
    children?: React.ReactNode;
    footer?: React.ReactNode;
    onClose?: () => void;
  }) =>
    isOpen
      ? React.createElement(
          "div",
          { "data-testid": "modal", "data-title": title },
          React.createElement("button", { onClick: onClose, "data-testid": "modal-close" }, "X"),
          children,
          footer
        )
      : null,
}));

// The kit FileTrigger opens a native picker; here its child button hands over a fixed file.
let nextImportFile: File | null = null;
vi.mock("@/shared/components/FileInput", () => ({
  FileTrigger: ({
    children,
    onFilesChange,
  }: {
    children: React.ReactElement<{ onClick?: () => void; disabled?: boolean }>;
    onFilesChange: (files: File[]) => void;
  }) =>
    React.cloneElement(children, {
      onClick: () => {
        if (!children.props.disabled && nextImportFile) onFilesChange([nextImportFile]);
      },
    }),
}));

vi.mock("../../../src/app/(dashboard)/dashboard/memory/components/EditMemoryModal", () => ({
  default: ({
    isOpen,
    onClose,
  }: {
    isOpen: boolean;
    memory: unknown;
    onClose: () => void;
    onSaved: () => void;
  }) =>
    isOpen
      ? React.createElement("div", { "data-testid": "edit-memory-modal" }, [
          React.createElement("button", { key: "close", onClick: onClose }, "close"),
        ])
      : null,
}));

const KEYS = [
  { id: "key-1", name: "Team A" },
  { id: "key-2", name: "Team B" },
];

const MEMORIES = [
  {
    id: "mem-owned",
    apiKeyId: "key-1",
    sessionId: null,
    type: "factual",
    key: "user.name",
    content: "Alice",
    metadata: {},
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-01-01T00:00:00Z",
    expiresAt: null,
  },
  {
    id: "mem-orphan",
    apiKeyId: "",
    sessionId: null,
    type: "factual",
    key: "user.city",
    content: "Lisbon",
    metadata: {},
    createdAt: "2026-01-02T00:00:00Z",
    updatedAt: "2026-01-02T00:00:00Z",
    expiresAt: null,
  },
  {
    id: "mem-stale",
    apiKeyId: "key-gone",
    sessionId: null,
    type: "factual",
    key: "user.lang",
    content: "pt",
    metadata: {},
    createdAt: "2026-01-03T00:00:00Z",
    updatedAt: "2026-01-03T00:00:00Z",
    expiresAt: null,
  },
  {
    id: "mem-env",
    apiKeyId: "env-key",
    sessionId: null,
    type: "factual",
    key: "user.role",
    content: "admin",
    metadata: {},
    createdAt: "2026-01-04T00:00:00Z",
    updatedAt: "2026-01-04T00:00:00Z",
    expiresAt: null,
  },
];

type FetchCall = [string, { method?: string; body?: string }?];
let fetchMock: ReturnType<typeof vi.fn>;
let keys: typeof KEYS;
let keysRequest: "ok" | "http-error" | "network-error";
const roots: Array<ReturnType<typeof createRoot>> = [];

function postBodies(): Array<Record<string, unknown>> {
  return (fetchMock.mock.calls as FetchCall[])
    .filter(([url, init]) => url === "/api/memory" && init?.method === "POST")
    .map(([, init]) => JSON.parse(init?.body ?? "{}"));
}

async function renderTab(): Promise<HTMLElement> {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  roots.push(root);
  await act(async () => {
    root.render(<MemoriesTab />);
  });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 350));
  });
  return container;
}

async function choose(select: HTMLSelectElement, value: string) {
  await act(async () => {
    const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")?.set;
    setter?.call(select, value);
    select.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

async function type(input: HTMLInputElement, value: string) {
  await act(async () => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function button(container: HTMLElement, text: string): HTMLButtonElement {
  const found = Array.from(container.querySelectorAll("button")).find(
    (b) => b.textContent === text
  );
  if (!found) throw new Error(`no button ${text}`);
  return found as HTMLButtonElement;
}

describe("MemoriesTab API key ownership (#23114)", () => {
  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    nextImportFile = null;
    keys = KEYS;
    keysRequest = "ok";
    fetchMock = vi.fn((url: string) => {
      if (url === "/api/keys") {
        if (keysRequest === "network-error") return Promise.reject(new TypeError("fetch failed"));
        if (keysRequest === "http-error") {
          return Promise.resolve({ ok: false, status: 500, json: async () => ({}) });
        }
        return Promise.resolve({ ok: true, json: async () => ({ keys, total: keys.length }) });
      }
      if (url.startsWith("/api/memory?")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            data: MEMORIES,
            total: MEMORIES.length,
            totalPages: 1,
            stats: {
              total: MEMORIES.length,
              tokensUsed: 0,
              hitRate: 0,
              cacheStats: { hits: 0, misses: 0 },
            },
          }),
        });
      }
      return Promise.resolve({ ok: true, json: async () => ({}) });
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;
  });

  afterEach(async () => {
    await act(async () => {
      while (roots.length > 0) roots.pop()?.unmount();
    });
    document.body.innerHTML = "";
    vi.clearAllMocks();
  });

  it("shows the owning key and flags memories no existing key owns", async () => {
    const container = await renderTab();
    expect(container.querySelector("[data-testid='memory-api-key-mem-owned']")?.textContent).toBe(
      "Team A"
    );
    expect(container.querySelector("[data-testid='memory-api-key-mem-orphan']")?.textContent).toBe(
      "notInjected"
    );
    // A key that was deleted can never send a request, so its memories are not injected either.
    expect(container.querySelector("[data-testid='memory-api-key-mem-stale']")?.textContent).toBe(
      "notInjected"
    );
  });

  it("does not flag memories of the environment key, which GET /api/keys never lists", async () => {
    const container = await renderTab();
    expect(container.querySelector("[data-testid='memory-api-key-mem-env']")?.textContent).toBe(
      "env-key"
    );
  });

  it("cannot add a memory without a key, and posts the chosen key", async () => {
    const container = await renderTab();
    await act(async () => {
      button(container, "addMemory").click();
    });
    const modal = container.querySelector("[data-testid='modal']") as HTMLElement;
    const [keyInput, contentInput] = Array.from(modal.querySelectorAll("input"));
    await type(keyInput as HTMLInputElement, "user.team");
    await type(contentInput as HTMLInputElement, "platform");
    expect(button(modal, "save").disabled).toBe(true);

    await choose(
      modal.querySelector("[data-testid='memory-add-key']") as HTMLSelectElement,
      "key-2"
    );
    expect(button(modal, "save").disabled).toBe(false);
    await act(async () => {
      button(modal, "save").click();
    });

    expect(postBodies()).toEqual([
      expect.objectContaining({ key: "user.team", content: "platform", apiKeyId: "key-2" }),
    ]);
  });

  it("says to create an API key when there is none, where Import and Save are blocked", async () => {
    keys = [];
    const container = await renderTab();
    expect(container.querySelector("[data-testid='memory-no-api-keys']")?.textContent).toContain(
      "noApiKeysHint"
    );

    await act(async () => {
      button(container, "addMemory").click();
    });
    expect(container.querySelector("[data-testid='modal']")?.textContent).toContain(
      "noApiKeysHint"
    );
  });

  it("shows no such hint once a key exists", async () => {
    const container = await renderTab();
    await act(async () => {
      button(container, "addMemory").click();
    });
    expect(container.textContent).not.toContain("noApiKeysHint");
  });

  it.each(["http-error", "network-error"] as const)(
    "says the API keys did not load after a %s, and recovers on retry",
    async (failure) => {
      keysRequest = failure;
      const container = await renderTab();
      await act(async () => {
        button(container, "addMemory").click();
      });
      const modal = container.querySelector("[data-testid='modal']") as HTMLElement;
      expect(modal.textContent).toContain("apiKeysLoadError");
      expect(container.querySelectorAll("[data-testid='memory-api-keys-error']")).toHaveLength(2);
      // Not the same as having none: telling the user to create one would be wrong.
      expect(container.textContent).not.toContain("noApiKeysHint");

      keysRequest = "ok";
      await act(async () => {
        button(modal, "retry").click();
      });
      expect(container.textContent).not.toContain("apiKeysLoadError");
      const select = modal.querySelector("[data-testid='memory-add-key']") as HTMLSelectElement;
      expect(Array.from(select.options).map((o) => o.value)).toEqual(["", "key-1", "key-2"]);
    }
  );

  it("imports every entry under the chosen key unless it names an existing one", async () => {
    const container = await renderTab();
    expect(
      (container.querySelector("[data-testid='memory-import']") as HTMLButtonElement).disabled
    ).toBe(true);

    nextImportFile = new File(
      [
        JSON.stringify([
          { key: "a", content: "no key" },
          { key: "b", content: "own key", apiKeyId: "key-1" },
          { key: "c", content: "deleted key", apiKeyId: "key-gone" },
          { key: "d", content: "environment key", apiKeyId: "env-key" },
          { key: "e", content: "internal key", apiKeyId: "self-loop" },
          { key: "f", content: "padded id", apiKeyId: " env-key " },
        ]),
      ],
      "memories.json",
      { type: "application/json" }
    );
    await choose(
      container.querySelector("[data-testid='memory-import-key']") as HTMLSelectElement,
      "key-2"
    );
    await act(async () => {
      (container.querySelector("[data-testid='memory-import']") as HTMLButtonElement).click();
      await new Promise((r) => setTimeout(r, 50));
    });

    expect(postBodies().map((b) => [b.key, b.apiKeyId])).toEqual([
      ["a", "key-2"],
      ["b", "key-1"],
      ["c", "key-2"],
      ["d", "env-key"],
      ["e", "key-2"],
      ["f", "key-2"],
    ]);
  });

  // The API updates a memory that has the same API key and key, so a field left out is erased.
  it("keeps the session and the expiry of an imported memory", async () => {
    const container = await renderTab();
    const expiresAt = "2027-01-01T00:00:00.000Z";
    nextImportFile = new File(
      [
        JSON.stringify([
          { key: "a", content: "expires", sessionId: "session-1", expiresAt },
          { key: "b", content: "exported without them", sessionId: null, expiresAt: null },
          { key: "c", content: "written by hand" },
        ]),
      ],
      "memories.json",
      { type: "application/json" }
    );
    await choose(
      container.querySelector("[data-testid='memory-import-key']") as HTMLSelectElement,
      "key-2"
    );
    await act(async () => {
      (container.querySelector("[data-testid='memory-import']") as HTMLButtonElement).click();
      await new Promise((r) => setTimeout(r, 50));
    });

    expect(postBodies().map((b) => [b.key, b.sessionId, b.expiresAt])).toEqual([
      ["a", "session-1", expiresAt],
      ["b", "", null],
      ["c", "", null],
    ]);
  });

  it("shows an assign action only for memories not owned by an existing key, and PUTs apiKeyId", async () => {
    const container = await renderTab();
    expect(container.querySelector("[data-testid='assign-memory-key-mem-owned']")).toBeNull();
    expect(container.querySelector("[data-testid='assign-memory-key-mem-env']")).toBeNull();

    const assignOrphanBtn = container.querySelector(
      "[data-testid='assign-memory-key-mem-orphan']"
    ) as HTMLButtonElement | null;
    const assignStaleBtn = container.querySelector(
      "[data-testid='assign-memory-key-mem-stale']"
    ) as HTMLButtonElement | null;
    expect(assignOrphanBtn).toBeTruthy();
    expect(assignStaleBtn).toBeTruthy();
    expect(assignOrphanBtn?.disabled).toBe(false);

    await act(async () => {
      assignOrphanBtn?.click();
    });
    const modal = container.querySelector("[data-testid='modal']") as HTMLElement;
    expect(modal).toBeTruthy();

    const submitBtn = modal.querySelector(
      "[data-testid='memory-assign-submit']"
    ) as HTMLButtonElement;
    expect(submitBtn.disabled).toBe(true);

    await choose(
      modal.querySelector("[data-testid='memory-assign-key']") as HTMLSelectElement,
      "key-2"
    );
    expect(submitBtn.disabled).toBe(false);

    await act(async () => {
      submitBtn.click();
    });

    const putCalls = (fetchMock.mock.calls as FetchCall[]).filter(
      ([url, init]) => url === "/api/memory/mem-orphan" && init?.method === "PUT"
    );
    expect(putCalls).toHaveLength(1);
    expect(JSON.parse(putCalls[0][1]?.body ?? "{}")).toEqual({ apiKeyId: "key-2" });
    expect(container.querySelector("[data-testid='modal']")).toBeNull();
  });

  it("surfaces a 409 key-conflict error inside the assign modal without closing it", async () => {
    const container = await renderTab();
    const baseFetch = fetchMock;
    fetchMock = vi.fn((url: string, init?: { method?: string; body?: string }) => {
      if (url === "/api/memory/mem-orphan" && init?.method === "PUT") {
        return Promise.resolve({
          ok: false,
          status: 409,
          json: async () => ({
            error: {
              code: "MEMORY_KEY_CONFLICT",
              message: 'A memory with key "user.city" already exists for the selected API key.',
            },
          }),
        });
      }
      return baseFetch(url, init);
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    await act(async () => {
      (
        container.querySelector("[data-testid='assign-memory-key-mem-orphan']") as HTMLButtonElement
      ).click();
    });
    const modal = container.querySelector("[data-testid='modal']") as HTMLElement;
    await choose(
      modal.querySelector("[data-testid='memory-assign-key']") as HTMLSelectElement,
      "key-1"
    );
    await act(async () => {
      (modal.querySelector("[data-testid='memory-assign-submit']") as HTMLButtonElement).click();
    });

    expect(container.querySelector("[data-testid='modal']")).toBeTruthy();
    expect(container.querySelector("[data-testid='memory-assign-error']")?.textContent).toContain(
      "assignModal.conflictError"
    );
  });

  it("explains why the assign action is blocked when there are no API keys or they fail to load", async () => {
    const assignButton = (tab: HTMLElement) =>
      tab.querySelector("[data-testid='assign-memory-key-mem-orphan']") as HTMLButtonElement;
    const expectBlocked = async (tab: HTMLElement, reason: string) => {
      const action = assignButton(tab);
      expect(action.getAttribute("aria-disabled")).toBe("true");
      // Still focusable, so the reason can be read: a `title` on a disabled button never shows.
      expect(action.disabled).toBe(false);
      const description = action.getAttribute("aria-describedby") ?? "";
      expect(tab.ownerDocument.getElementById(description)?.textContent).toBe(reason);
      await act(async () => {
        action.click();
      });
      expect(tab.querySelector("[data-testid='modal']")).toBeNull();
    };

    keys = [];
    await expectBlocked(await renderTab(), "noApiKeysHint");

    keys = KEYS;
    keysRequest = "http-error";
    const failedTab = await renderTab();
    await expectBlocked(failedTab, "apiKeysLoadError");

    // Once retrying /api/keys succeeds, the assign action becomes available again
    keysRequest = "ok";
    await act(async () => {
      button(failedTab, "retry").click();
    });
    expect(assignButton(failedTab).getAttribute("aria-disabled")).toBeNull();
    expect(assignButton(failedTab).getAttribute("aria-describedby")).toBeNull();
  });

  it("can reassign a memory whose previous API key was deleted, and shows non-409 errors", async () => {
    const container = await renderTab();
    const baseFetch = fetchMock;
    let shouldFail = true;
    fetchMock = vi.fn((url: string, init?: { method?: string; body?: string }) => {
      if (url === "/api/memory/mem-stale" && init?.method === "PUT") {
        if (shouldFail) {
          return Promise.resolve({
            ok: false,
            status: 500,
            json: async () => ({ error: { message: "Database temporarily busy" } }),
          });
        }
        return Promise.resolve({ ok: true, json: async () => ({ success: true }) });
      }
      return baseFetch(url, init);
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    await act(async () => {
      (
        container.querySelector("[data-testid='assign-memory-key-mem-stale']") as HTMLButtonElement
      ).click();
    });
    const modal = container.querySelector("[data-testid='modal']") as HTMLElement;
    await choose(
      modal.querySelector("[data-testid='memory-assign-key']") as HTMLSelectElement,
      "key-1"
    );
    await act(async () => {
      (modal.querySelector("[data-testid='memory-assign-submit']") as HTMLButtonElement).click();
    });
    expect(container.querySelector("[data-testid='modal']")).toBeTruthy();
    expect(container.querySelector("[data-testid='memory-assign-error']")?.textContent).toContain(
      "Database temporarily busy"
    );

    shouldFail = false;
    await act(async () => {
      (modal.querySelector("[data-testid='memory-assign-submit']") as HTMLButtonElement).click();
    });
    expect(container.querySelector("[data-testid='modal']")).toBeNull();
  });

  it("blocks closing and disables selection while saving, and updates the row after refresh", async () => {
    let currentMemories = MEMORIES.map((m) => ({ ...m }));
    let resolvePut: (() => void) | null = null;
    fetchMock = vi.fn((url: string, init?: { method?: string; body?: string }) => {
      if (url === "/api/keys") {
        return Promise.resolve({ ok: true, json: async () => ({ keys, total: keys.length }) });
      }
      if (url.startsWith("/api/memory?")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            data: currentMemories,
            total: currentMemories.length,
            totalPages: 1,
            stats: {
              total: currentMemories.length,
              tokensUsed: 0,
              hitRate: 0,
              cacheStats: { hits: 0, misses: 0 },
            },
          }),
        });
      }
      if (url === "/api/memory/mem-orphan" && init?.method === "PUT") {
        const parsed = JSON.parse(init.body ?? "{}") as { apiKeyId?: string };
        return new Promise((resolve) => {
          resolvePut = () => {
            currentMemories = currentMemories.map((m) =>
              m.id === "mem-orphan" ? { ...m, apiKeyId: parsed.apiKeyId ?? m.apiKeyId } : m
            );
            resolve({ ok: true, json: async () => ({ success: true }) });
          };
        });
      }
      return Promise.resolve({ ok: true, json: async () => ({}) });
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const container = await renderTab();
    await act(async () => {
      (
        container.querySelector("[data-testid='assign-memory-key-mem-orphan']") as HTMLButtonElement
      ).click();
    });
    const modal = container.querySelector("[data-testid='modal']") as HTMLElement;
    const select = modal.querySelector("[data-testid='memory-assign-key']") as HTMLSelectElement;
    await choose(select, "key-2");

    // Start PUT without resolving yet
    await act(async () => {
      (modal.querySelector("[data-testid='memory-assign-submit']") as HTMLButtonElement).click();
    });
    expect(select.disabled).toBe(true);
    // Attempting to close mid-flight is ignored
    await act(async () => {
      (modal.querySelector("[data-testid='modal-close']") as HTMLButtonElement).click();
    });
    expect(container.querySelector("[data-testid='modal']")).toBeTruthy();

    // Resolve PUT -> modal closes and refreshed table shows Team B with no assign button
    await act(async () => {
      resolvePut?.();
      await new Promise((r) => setTimeout(r, 50));
    });
    expect(container.querySelector("[data-testid='modal']")).toBeNull();
    expect(container.querySelector("[data-testid='memory-api-key-mem-orphan']")?.textContent).toBe(
      "Team B"
    );
    expect(container.querySelector("[data-testid='assign-memory-key-mem-orphan']")).toBeNull();
  });
});
