// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import {
  bulkImportProxiesSchema,
  createProxyRegistrySchema,
} from "../../../src/shared/validation/schemas/proxy";
import { isValidationFailure, validateBody } from "../../../src/shared/validation/helpers";

const translate = (key: string) => key;

// The kit Table measures itself with ResizeObserver, which jsdom lacks.
beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

vi.mock("next-intl", () => ({
  useTranslations: () => translate,
  useLocale: () => "en",
}));

// Static import on purpose: the transform cost is paid at collection, not inside a test's timeout.
import ProxyRegistryManager from "@/app/(dashboard)/dashboard/settings/components/ProxyRegistryManager";

const LONG_NAME = "x".repeat(300);

let root: Root;
let container: HTMLDivElement;
/** Set by a test that has to act while a request is in flight; the answer waits for it. */
let answerGate: Promise<void> | null = null;

function response(status: number, body: unknown): Response {
  return { ok: status < 400, status, json: async () => body } as Response;
}

/** What the route answers: the real schema, in the envelope of createErrorResponse. */
function validated(schema: Parameters<typeof validateBody>[0], init: RequestInit): Response {
  const result = validateBody(schema, JSON.parse(String(init.body)));
  if (!isValidationFailure(result)) return response(200, { item: result.data });
  return response(400, {
    error: {
      message: result.error.message,
      type: "invalid_request",
      details: result.error.details,
    },
    requestId: "req-1",
  });
}

function byTestId<T extends HTMLElement>(id: string): T {
  const element = document.body.querySelector<T>(`[data-testid="${id}"]`);
  if (!element) throw new Error(`Element not found: ${id}`);
  return element;
}

function dialog(): HTMLElement {
  const element = document.body.querySelector<HTMLElement>('[role="dialog"]');
  if (!element) throw new Error("No dialog is open");
  return element;
}

const dialogAlert = () => dialog().querySelector('[role="alert"]')?.textContent ?? "";
// Dialogs are portalled to the body, so the container holds only what the page shows.
const pageAlert = () => container.querySelector('[role="alert"]')?.textContent ?? "";

/** Holds the next answers; the returned function lets them through. */
function holdAnswers(): () => Promise<void> {
  let release = () => {};
  answerGate = new Promise((resolve) => {
    release = resolve;
  });
  return () =>
    act(async () => {
      release();
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
}

async function saveRefusedProxy() {
  await click(byTestId("proxy-registry-open-create"));
  type(byTestId<HTMLInputElement>("proxy-registry-name-input"), LONG_NAME);
  type(byTestId<HTMLInputElement>("proxy-registry-host-input"), "proxy.example.test");
  await click(buttonInDialog("save"));
}

function buttonInDialog(text: string): HTMLButtonElement {
  const button = Array.from(dialog().querySelectorAll("button")).find((candidate) =>
    candidate.textContent?.includes(text)
  );
  if (!button) throw new Error(`Button not found: ${text}`);
  return button;
}

function inputByLabel(label: string): HTMLInputElement {
  const node = Array.from(dialog().querySelectorAll("label")).find(
    (candidate) => candidate.textContent?.trim() === label
  );
  const input = node?.parentElement?.querySelector<HTMLInputElement>("input");
  if (!input) throw new Error(`Input not found: ${label}`);
  return input;
}

function type(element: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const prototype =
    element instanceof window.HTMLTextAreaElement
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(prototype, "value")?.set;
  if (!setter) throw new Error("value setter is unavailable");
  act(() => {
    setter.call(element, value);
    element.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function click(element: HTMLElement) {
  await act(async () => {
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
}

async function waitFor(assertion: () => void, timeoutMs = 4000) {
  const startedAt = Date.now();
  let lastError: unknown;
  while (Date.now() - startedAt <= timeoutMs) {
    try {
      assertion();
      return;
    } catch (error) {
      lastError = error;
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 20));
      });
    }
  }
  throw lastError;
}

async function openFromImportMenu() {
  const trigger = Array.from(document.body.querySelectorAll("button")).find(
    (candidate) => candidate.getAttribute("aria-haspopup") === "menu"
  );
  if (!trigger) throw new Error("The actions menu is not on the page");
  await act(async () => {
    trigger.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true })
    );
  });
  const item = Array.from(document.body.querySelectorAll<HTMLElement>('[role="menuitem"]')).find(
    (candidate) => candidate.textContent?.includes("bulkImport")
  );
  if (!item) throw new Error("The bulk import item is not in the menu");
  await click(item);
}

beforeEach(async () => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (init?.method === "POST") await answerGate;
      if (url === "/api/settings/proxies/bulk-import" && init) {
        return validated(bulkImportProxiesSchema, init);
      }
      if (url === "/api/settings/proxies" && init?.method === "POST") {
        return validated(createProxyRegistrySchema, init);
      }
      return response(200, { items: [] });
    })
  );
  await act(async () => {
    root.render(<ProxyRegistryManager />);
  });
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  answerGate = null;
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("proxy dialogs name the refused fields", () => {
  it("shows each refused field inside the Add proxy dialog", { timeout: 60000 }, async () => {
    await click(byTestId("proxy-registry-open-create"));
    type(byTestId<HTMLInputElement>("proxy-registry-name-input"), LONG_NAME);
    type(byTestId<HTMLInputElement>("proxy-registry-host-input"), "proxy.example.test");
    type(inputByLabel("labelPort"), "999999");
    await click(buttonInDialog("save"));

    await waitFor(() => expect(dialogAlert()).toContain("Invalid request"));
    expect(dialogAlert()).toMatch(/name: .*120/);
    expect(dialogAlert()).toMatch(/port: .*65535/);
  });

  it("asks for the name and host inside the dialog", { timeout: 60000 }, async () => {
    await click(byTestId("proxy-registry-open-create"));
    await click(buttonInDialog("save"));
    await waitFor(() => expect(dialogAlert()).toContain("errorNameHostRequired"));
  });

  it("opens the dialog again without the previous error", { timeout: 60000 }, async () => {
    await click(byTestId("proxy-registry-open-create"));
    await click(buttonInDialog("save"));
    await waitFor(() => expect(dialogAlert()).not.toBe(""));
    await click(buttonInDialog("cancel"));
    await click(byTestId("proxy-registry-open-create"));
    expect(dialogAlert()).toBe("");
  });

  it("shows the refused entry inside the bulk import dialog", { timeout: 60000 }, async () => {
    await openFromImportMenu();
    type(
      byTestId<HTMLTextAreaElement>("proxy-registry-bulk-import-textarea"),
      `${LONG_NAME}|proxy.example.test|8080`
    );
    await click(byTestId("proxy-registry-bulk-import-parse"));
    await click(byTestId("proxy-registry-bulk-import-execute"));

    await waitFor(() => expect(dialogAlert()).toContain("Invalid request"));
    expect(dialogAlert()).toMatch(/items\.0\.name: .*120/);
  });
});

describe("a refusal that arrives after Cancel", () => {
  it("is shown on the page", { timeout: 60000 }, async () => {
    const answer = holdAnswers();
    await saveRefusedProxy();
    await click(buttonInDialog("cancel"));
    await answer();
    await waitFor(() => expect(pageAlert()).toMatch(/name: .*120/));
  });

  it("stays out of a dialog opened in the meantime", { timeout: 60000 }, async () => {
    const answer = holdAnswers();
    await saveRefusedProxy();
    await click(buttonInDialog("cancel"));
    await click(byTestId("proxy-registry-open-create"));
    await answer();
    await waitFor(() => expect(pageAlert()).toMatch(/name: .*120/));
    expect(dialogAlert()).toBe("");
  });

  it("is shown on the page for a bulk import too", { timeout: 60000 }, async () => {
    const answer = holdAnswers();
    await openFromImportMenu();
    type(
      byTestId<HTMLTextAreaElement>("proxy-registry-bulk-import-textarea"),
      `${LONG_NAME}|proxy.example.test|8080`
    );
    await click(byTestId("proxy-registry-bulk-import-parse"));
    await click(byTestId("proxy-registry-bulk-import-execute"));
    await click(buttonInDialog("cancel"));
    await answer();
    await waitFor(() => expect(pageAlert()).toMatch(/items\.0\.name: .*120/));
  });
});
