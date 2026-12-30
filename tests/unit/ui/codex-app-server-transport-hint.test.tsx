// @vitest-environment jsdom
// Picking "App-server" only takes effect when its address and token are set. Without them the
// account silently stays on HTTP and still stops taking inline audio, so the selector must say so.
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import en from "@/i18n/messages/en.json";
import { CodexConnectionFields } from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/CodexFingerprintFields";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/components", () => ({
  Toggle: () => null,
  Select: ({ label, hint }: { label: string; hint?: React.ReactNode }) => (
    <div data-label={label}>{hint}</div>
  ),
}));

const messages = en.providers as Record<string, string>;
const t = Object.assign((key: string) => messages[key] ?? key, {
  has: (key: string) => key in messages,
});

vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);

let root: Root;
let el: HTMLDivElement;
beforeEach(() => {
  el = document.createElement("div");
  document.body.appendChild(el);
  root = createRoot(el);
});
afterEach(async () => {
  await act(async () => root.unmount());
  el.remove();
});

async function transportHint(transport: "" | "http" | "websocket" | "app-server") {
  await act(async () =>
    root.render(
      <CodexConnectionFields
        t={t as never}
        reasoningEffort="medium"
        serviceTier="default"
        fingerprintMode="session"
        promptCacheKeyScope="client"
        openaiStoreEnabled={false}
        showOpenaiStore={false}
        allowPaidCredits={false}
        showFingerprintMode={false}
        transport={transport}
        onChange={() => {}}
      />
    )
  );
  return el.querySelector(`[data-label="${messages.codexTransportLabel}"]`)?.textContent ?? "";
}

it("warns that app-server needs an address and a token, and what happens without them", async () => {
  const hint = await transportHint("app-server");
  expect(hint).toMatch(/\bOMNIROUTE_CODEX_APPSERVER_WS\b/);
  expect(hint).toMatch(/\bOMNIROUTE_CODEX_APPSERVER_WS_TOKEN\b/);
  expect(hint).toMatch(/stays on HTTP/);
  expect(hint).toMatch(/audio/);
});

it("keeps the general description for the other transports", async () => {
  for (const transport of ["", "http", "websocket"] as const) {
    expect(await transportHint(transport)).toBe(messages.codexTransportDescription);
  }
});
