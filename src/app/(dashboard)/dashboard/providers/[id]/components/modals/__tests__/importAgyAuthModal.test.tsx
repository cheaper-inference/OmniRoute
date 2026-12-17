// @vitest-environment jsdom
//
// Drives ImportAgyAuthModal end to end against a stubbed fetch: the Bulk tab must speak
// the wire format of POST /api/providers/agy-auth/import-bulk (importAgyAuthBulkSchema
// reads entries[].json, the handler answers with `success`), and the single tab must not
// send an email it inferred from a token the user has since replaced.
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { importAgyAuthBulkSchema } from "@/shared/validation/schemas";
import { ImportAgyAuthModal } from "../ImportAgyAuthModal";

const notify = vi.hoisted(() => ({
  success: vi.fn(),
  error: vi.fn(),
  warning: vi.fn(),
  info: vi.fn(),
}));

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));
vi.mock("@/store/notificationStore", () => ({
  useNotificationStore: () => notify,
}));

const TOKEN_A = { access_token: "access-a", refresh_token: "refresh-a" };
const TOKEN_B = { access_token: "access-b", refresh_token: "refresh-b" };

const cleanups: Array<() => void> = [];

function renderModal(onSuccess = vi.fn(), acpOnly = false) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() =>
    root.render(<ImportAgyAuthModal onClose={vi.fn()} onSuccess={onSuccess} acpOnly={acpOnly} />)
  );
  cleanups.push(() => {
    act(() => root.unmount());
    container.remove();
  });
  return onSuccess;
}

function buttonNamed(label: string): HTMLButtonElement {
  const pool = Array.from(document.body.querySelectorAll<HTMLElement>("button, [role='radio']"));
  const match = pool.find((el) => el.textContent?.trim() === label);
  if (!match) throw new Error(`no control named ${label}`);
  return match as HTMLButtonElement;
}

async function click(label: string) {
  await act(async () => {
    buttonNamed(label).click();
  });
}

async function typeInto(el: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const proto =
    el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
  await act(async () => {
    setter?.call(el, value);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function textarea(): HTMLTextAreaElement {
  const el = document.body.querySelector("textarea");
  if (!el) throw new Error("no textarea on screen");
  return el;
}

function emailInput(): HTMLInputElement {
  const el = document.body.querySelector<HTMLInputElement>('input[type="email"]');
  if (!el) throw new Error("no email input on screen");
  return el;
}

function stubFetch(body: Record<string, unknown>) {
  const fetchMock = vi.fn(async (_url: string, _init?: RequestInit) => ({
    ok: true,
    json: async () => body,
  }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function sentBody(fetchMock: ReturnType<typeof stubFetch>) {
  const init = fetchMock.mock.calls[0]?.[1];
  return JSON.parse(String(init?.body));
}

/** Answers each call in order, so `start` and `complete` can differ in one flow. */
function stubFetchSteps(steps: Array<{ ok: boolean; body: Record<string, unknown> }>) {
  let call = 0;
  const fetchMock = vi.fn(async (_url: string, _init?: RequestInit) => {
    const step = steps[call++] ?? { ok: false, body: {} };
    return { ok: step.ok, json: async () => step.body };
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

const SIGN_IN_URL = "https://accounts.google.com/o/oauth2/auth?client_id=x&code_challenge=y";

/** The code field is the only one on the ACP tab; its placeholder is the i18n key. */
function codeInput(): HTMLInputElement {
  const el = document.body.querySelector<HTMLInputElement>(
    'input[placeholder="agyImportAcpCodePlaceholder"]'
  );
  if (!el) throw new Error("no code input on screen");
  return el;
}

function signInLink(): HTMLAnchorElement | null {
  return document.body.querySelector<HTMLAnchorElement>('a[href^="https://accounts.google.com"]');
}

describe("ImportAgyAuthModal", () => {
  it("ACP-only hides the token tabs and opens the CLI sign-in", () => {
    renderModal(vi.fn(), true);
    expect(document.body.textContent).not.toContain("agyImportTabLocal");
    expect(document.body.textContent).not.toContain("agyImportTabBulk");
    expect(buttonNamed("agyImportAcpOpen")).toBeTruthy();
  });

  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    Object.values(notify).forEach((fn) => fn.mockClear());
  });

  afterEach(() => {
    while (cleanups.length) cleanups.pop()?.();
    document.body.innerHTML = "";
    vi.unstubAllGlobals();
  });

  async function openBulkPaste(entries: unknown[]) {
    await click("agyImportTabBulk");
    await click("agyImportPasteJsonArray");
    await typeInto(textarea(), JSON.stringify(entries));
  }

  it("posts bulk entries in the shape the import-bulk schema keeps", async () => {
    const fetchMock = stubFetch({ success: 2, failed: 0, total: 2, created: [], errors: [] });
    const onSuccess = renderModal();
    await openBulkPaste([
      { token: TOKEN_A, id_token_email: "a@example.com" },
      { token: TOKEN_B, id_token_email: "b@example.com" },
    ]);
    await click("agyImportSubmitBulk");

    expect(fetchMock.mock.calls[0]?.[0]).toBe("/api/providers/agy-auth/import-bulk");
    const parsed = importAgyAuthBulkSchema.parse(sentBody(fetchMock));
    expect(parsed.entries.map((entry) => entry.json)).toEqual([
      { token: TOKEN_A, id_token_email: "a@example.com" },
      { token: TOKEN_B, id_token_email: "b@example.com" },
    ]);
    expect(notify.success).toHaveBeenCalledWith("agyImportBulkSuccess");
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it("keeps the modal open and reports a failure when no bulk entry was imported", async () => {
    stubFetch({
      success: 0,
      failed: 1,
      total: 1,
      created: [],
      errors: [{ index: 0, name: "a@example.com", message: "refresh rejected" }],
    });
    const onSuccess = renderModal();
    await openBulkPaste([{ token: TOKEN_A, id_token_email: "a@example.com" }]);
    await click("agyImportSubmitBulk");

    expect(notify.success).not.toHaveBeenCalled();
    expect(notify.error).toHaveBeenCalledWith("agyImportBulkFailed");
    expect(onSuccess).not.toHaveBeenCalled();
    expect(document.body.textContent).toContain("refresh rejected");
  });

  it("warns instead of reporting plain success when only part of the bulk imported", async () => {
    stubFetch({
      success: 1,
      failed: 1,
      total: 2,
      created: [],
      errors: [{ index: 1, name: "b@example.com", message: "refresh rejected" }],
    });
    const onSuccess = renderModal();
    await openBulkPaste([{ token: TOKEN_A }, { token: TOKEN_B }]);
    await click("agyImportSubmitBulk");

    expect(notify.success).not.toHaveBeenCalled();
    expect(notify.warning).toHaveBeenCalledWith("agyImportResultsSummary");
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it("marks a shape-invalid bulk entry as invalid and leaves it out of the request", async () => {
    const fetchMock = stubFetch({ success: 1, failed: 0, total: 1, created: [], errors: [] });
    renderModal();
    await openBulkPaste([{ token: TOKEN_A }, { token: { access_token: "only-access" } }]);

    expect(document.body.textContent).toContain("agyImportInvalidToken");
    await click("agyImportSubmitBulk");

    const { entries } = sentBody(fetchMock);
    expect(entries).toHaveLength(1);
    expect(entries[0].json).toEqual({ token: TOKEN_A });
  });

  it("replaces the inferred email when another token is previewed", async () => {
    const fetchMock = stubFetch({ connection: {}, created: true });
    renderModal();
    await click("agyImportTabSingle");
    await click("agyImportPasteJson");
    await typeInto(textarea(), JSON.stringify({ token: TOKEN_A, id_token_email: "a@example.com" }));
    expect(emailInput().value).toBe("a@example.com");

    await typeInto(textarea(), JSON.stringify({ token: TOKEN_B, id_token_email: "b@example.com" }));
    expect(emailInput().value).toBe("b@example.com");

    await click("agyImportSubmitSingle");
    expect(sentBody(fetchMock).email).toBe("b@example.com");
  });

  it("does not send a previous token's email for a token that carries none", async () => {
    const fetchMock = stubFetch({ connection: {}, created: true });
    renderModal();
    await click("agyImportTabSingle");
    await click("agyImportPasteJson");
    await typeInto(textarea(), JSON.stringify({ token: TOKEN_A, id_token_email: "a@example.com" }));
    await typeInto(textarea(), JSON.stringify({ token: TOKEN_B }));
    await click("agyImportSubmitSingle");

    expect(sentBody(fetchMock).email).toBeUndefined();
  });

  it("keeps an email the user typed when the previewed token changes", async () => {
    const fetchMock = stubFetch({ connection: {}, created: true });
    renderModal();
    await click("agyImportTabSingle");
    await click("agyImportPasteJson");
    await typeInto(textarea(), JSON.stringify({ token: TOKEN_A, id_token_email: "a@example.com" }));
    await typeInto(emailInput(), "typed@example.com");
    await typeInto(textarea(), JSON.stringify({ token: TOKEN_B, id_token_email: "b@example.com" }));
    await click("agyImportSubmitSingle");

    expect(sentBody(fetchMock).email).toBe("typed@example.com");
  });

  // ── Add Account (CLI sign-in) ──────────────────────────────────────────────
  // The token never passes through the dashboard: the tab opens the CLI's own
  // sign-in and only carries the code back, so these tests pin the wire calls.

  it("opens the CLI sign-in, shows the link, and posts the code with its login id", async () => {
    const fetchMock = stubFetchSteps([
      { ok: true, body: { loginId: "3f6c1d2e-0000-4000-8000-000000000000", url: SIGN_IN_URL } },
      { ok: true, body: { connection: { id: "conn-1" }, created: true } },
    ]);
    const onSuccess = renderModal();
    await click("agyImportTabAcp");
    await click("agyImportAcpOpen");

    expect(fetchMock.mock.calls[0]?.[0]).toBe("/api/providers/agy-auth/acp-login/start");
    expect(signInLink()?.href).toBe(SIGN_IN_URL);

    await typeInto(codeInput(), "4/0AbCdEf");
    await click("agyImportAcpFinish");

    expect(fetchMock.mock.calls[1]?.[0]).toBe("/api/providers/agy-auth/acp-login/complete");
    expect(JSON.parse(String(fetchMock.mock.calls[1]?.[1]?.body))).toEqual({
      loginId: "3f6c1d2e-0000-4000-8000-000000000000",
      code: "4/0AbCdEf",
    });
    expect(notify.success).toHaveBeenCalledWith("agyImportAcpCreated");
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it("asks for a fresh link when the sign-in it belonged to is gone", async () => {
    stubFetchSteps([
      { ok: true, body: { loginId: "3f6c1d2e-0000-4000-8000-000000000000", url: SIGN_IN_URL } },
      { ok: false, body: { error: "This sign-in is over.", code: "login_expired" } },
    ]);
    const onSuccess = renderModal();
    await click("agyImportAcpOpen");
    await typeInto(codeInput(), "4/0AbCdEf");
    await click("agyImportAcpFinish");

    expect(document.body.textContent).toContain("agyImportAcpExpired");
    // A dead link is not left on screen pretending it still works.
    expect(signInLink()).toBeNull();
    expect(notify.success).not.toHaveBeenCalled();
    expect(onSuccess).not.toHaveBeenCalled();
    // ...and the first step is reachable again.
    expect(() => buttonNamed("agyImportAcpOpen")).not.toThrow();
  });

  it("shows the manual install command and triggers opt-in install when agy CLI is missing", async () => {
    const fetchMock = stubFetchSteps([
      {
        ok: false,
        body: {
          error: "No agy CLI found on this host.",
          code: "agy_not_found",
          installCommand:
            "curl -fsSL https://antigravity.google/cli/install.sh -o /tmp/agy-install.sh && sh /tmp/agy-install.sh",
          installEnabled: true,
        },
      },
      { ok: true, body: { installed: true, binaryPath: "/usr/local/bin/agy" } },
    ]);
    renderModal();
    await click("agyImportTabAcp");
    await click("agyImportAcpOpen");

    expect(document.body.textContent).toContain(
      "curl -fsSL https://antigravity.google/cli/install.sh -o /tmp/agy-install.sh && sh /tmp/agy-install.sh"
    );
    await click("agyImportAcpInstallCli");

    expect(fetchMock.mock.calls[1]?.[0]).toBe("/api/providers/agy-auth/install-cli");
    expect(JSON.parse(String(fetchMock.mock.calls[1]?.[1]?.body))).toEqual({ confirm: true });
    expect(notify.success).toHaveBeenCalledWith("agyImportAcpInstallSuccess");
  });
});
