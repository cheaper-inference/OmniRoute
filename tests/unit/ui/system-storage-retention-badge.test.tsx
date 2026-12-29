// @vitest-environment jsdom
// The "Call Nd" badge shows the call log age in force, which now depends on the saved setting.
// It must follow a save, and the save must not discard what is being typed in the backup card.
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { DEFAULT_DATABASE_SETTINGS } from "@/types/databaseSettings";
import SystemStorageTab from "@/app/(dashboard)/dashboard/settings/components/SystemStorageTab";

let root: Root;
let el: HTMLDivElement;
let savedCallLogs: number;

const json = (body: unknown) =>
  new Response(JSON.stringify(body), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });

const flush = () =>
  act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 10));
  });

beforeEach(async () => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  savedCallLogs = 7;
  vi.spyOn(console, "error").mockImplementation(() => {});
  globalThis.fetch = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/api/settings/database")) {
      if (init?.method === "PATCH") {
        savedCallLogs = JSON.parse(String(init.body)).retention.callLogs;
      }
      return json({
        ...DEFAULT_DATABASE_SETTINGS,
        retention: { ...DEFAULT_DATABASE_SETTINGS.retention, callLogs: savedCallLogs },
        location: { databasePath: "x", dataDir: "y", walSizeBytes: 0, schemaVersion: 1 },
        stats: { databaseSizeBytes: 0, pageCount: 0, freelistCount: 0 },
      });
    }
    if (url.includes("/api/storage/health")) {
      return json({
        retentionDays: { app: 7, call: savedCallLogs },
        backupRetention: { maxFiles: 20, days: 0 },
      });
    }
    return json({});
  }) as typeof fetch;

  el = document.body.appendChild(document.createElement("div"));
  root = createRoot(el);
  await act(async () => root.render(<SystemStorageTab />));
  await flush();
  await flush();
});

afterEach(() => {
  act(() => root.unmount());
  el.remove();
  vi.restoreAllMocks();
});

function field(label: string): HTMLInputElement {
  const input = Array.from(el.querySelectorAll("input")).find((candidate) =>
    (candidate.labels?.[0]?.textContent || "").includes(label)
  );
  if (!input) throw new Error(`the field "${label}" is not rendered`);
  return input;
}

async function type(label: string, value: string) {
  await act(async () => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    setter.call(field(label), value);
    field(label).dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function saveRetention() {
  const save = Array.from(el.querySelectorAll("button")).find((button) =>
    (button.textContent || "").includes("Save retention settings")
  );
  await act(async () => save!.click());
  await flush();
  await flush();
}

it("shows the new call log age after Save retention settings", async () => {
  expect(el.textContent).toContain("Call 7d");
  await type("Call Logs (days)", "90");
  await saveRetention();
  expect(savedCallLogs).toBe(90);
  expect(el.textContent).toContain("Call 90d");
});

it("keeps an unsaved backup retention edit when the retention settings are saved", async () => {
  await type("Keep latest backups", "5");
  await saveRetention();
  expect(field("Keep latest backups").value).toBe("5");
});
