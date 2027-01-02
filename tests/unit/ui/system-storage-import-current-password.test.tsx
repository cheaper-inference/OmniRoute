// @vitest-environment jsdom
// Importing a database or restoring a backup replaces the login settings too, so the confirmation
// asks a signed-in operator for the current password when one is set.
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import SystemStorageTab from "@/app/(dashboard)/dashboard/settings/components/SystemStorageTab";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => "en",
}));

let root: Root;
let el: HTMLDivElement;
let login: { hasPassword: boolean; requireLogin: boolean } | null;
let imports: Array<Record<string, string>>;
let restores: Array<Record<string, string>>;

async function flush() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 10));
  });
}

function button(label: string): HTMLButtonElement {
  const found = Array.from(el.querySelectorAll("button")).find((b) =>
    (b.textContent || "").includes(label)
  );
  if (!found) throw new Error(`button "${label}" not found`);
  return found;
}

const passwordField = () => el.querySelector<HTMLInputElement>('input[type="password"]');

async function typePassword(value: string) {
  const field = passwordField();
  await act(async () => {
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    setValue.call(field, value);
    field!.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function click(label: string) {
  await act(async () => button(label).click());
  await flush();
}

async function chooseBackup() {
  await act(async () => root.render(<SystemStorageTab />));
  await flush();
  await click("viewBackups");
  await click("restore");
}

async function chooseFile() {
  await act(async () => root.render(<SystemStorageTab />));
  await flush();
  const input = el.querySelector<HTMLInputElement>('input[type="file"][accept=".sqlite"]');
  if (!input) throw new Error("import file input not found");
  const upload = new File([new Uint8Array(8)], "backup.sqlite");
  Object.defineProperty(input, "files", { configurable: true, value: [upload] });
  await act(async () => {
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await flush();
}

describe("SystemStorageTab database import and restore", () => {
  beforeEach(() => {
    (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;
    imports = [];
    restores = [];
    login = { hasPassword: true, requireLogin: true };
    (globalThis as any).fetch = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("/api/settings/require-login")) {
        if (!login) throw new TypeError("Failed to fetch");
        return Response.json(login);
      }
      if (url.includes("/api/db-backups/import")) {
        imports.push(Object.fromEntries(new Headers(init?.headers)));
        return Response.json({ imported: true });
      }
      if (url.endsWith("/api/db-backups")) {
        if (init?.method !== "POST") {
          const backup = { id: "db_1", createdAt: "2026-01-01T00:00:00Z", reason: "manual" };
          return Response.json({ backups: [{ ...backup, size: 1, connectionCount: 0 }] });
        }
        restores.push(Object.fromEntries(new Headers(init.headers)));
        return Response.json({ restored: true });
      }
      if (url.includes("/api/storage/health")) {
        return Response.json({
          driver: "sqlite",
          dbPath: "~/.omniroute/storage.sqlite",
          sizeBytes: 0,
          retentionDays: { app: 7, call: 7 },
          tableMaxRows: { callLogs: 100000, proxyLogs: 100000 },
          backupCount: 0,
          backupRetention: { maxFiles: 20, days: 0 },
          lastBackupAt: null,
        });
      }
      return Response.json({ error: { message: "Authentication required" } }, { status: 401 });
    });
    el = document.createElement("div");
    document.body.appendChild(el);
    root = createRoot(el);
  });

  afterEach(() => {
    act(() => root.unmount());
    el.remove();
    vi.restoreAllMocks();
  });

  it("asks for the current password and sends it with the upload", async () => {
    await chooseFile();
    const field = passwordField();
    expect(field).toBeTruthy();
    expect(button("yesImport").disabled).toBe(true);

    await typePassword("sénha 1");
    await click("yesImport");

    expect(imports).toHaveLength(1);
    expect(imports[0]["x-omniroute-current-password"]).toBe(encodeURIComponent("sénha 1"));
    expect(passwordField()).toBeNull();
  });

  it("asks for the current password and sends it with the restore", async () => {
    await chooseBackup();
    expect(button("yes").disabled).toBe(true);

    await typePassword("sénha 1");
    await click("yes");

    expect(restores).toHaveLength(1);
    expect(restores[0]["x-omniroute-current-password"]).toBe(encodeURIComponent("sénha 1"));
    expect(passwordField()).toBeNull();
  });

  it("asks when it could not read whether a password is set", async () => {
    login = null;
    await chooseFile();
    await typePassword("current");
    await click("yesImport");
    expect(imports[0]["x-omniroute-current-password"]).toBe("current");
  });

  it.each([
    { hasPassword: false, requireLogin: true },
    { hasPassword: true, requireLogin: false },
  ])("does not ask with %o", async (state) => {
    login = state;
    await chooseFile();
    expect(passwordField()).toBeNull();
    await click("yesImport");
    expect(imports).toHaveLength(1);
    expect(imports[0]["x-omniroute-current-password"]).toBeUndefined();

    await chooseBackup();
    expect(passwordField()).toBeNull();
    await click("yes");
    expect(restores).toHaveLength(1);
    expect(restores[0]["x-omniroute-current-password"]).toBeUndefined();
  });
});
