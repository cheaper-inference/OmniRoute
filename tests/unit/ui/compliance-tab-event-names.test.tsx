// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import enMessages from "../../../src/i18n/messages/en.json";
import { normalizeComplianceEventTypes } from "../../../src/i18n/request";

// The shared setup mocks next-intl with the catalog as it is on disk. The app nests the dotted
// event names first, so this file needs the real provider.
vi.unmock("next-intl");

const EVENTS = {
  "team.key.unassign": "Team Key Unassigned",
  "webhook.update": "Webhook Updated",
  "auth.passkey.login.failed": "Passkey Login Failed",
  "auth.passkey.login.failed.locked": "Passkey Login Locked",
  "made.up.action": "made.up.action",
};

vi.stubGlobal(
  "fetch",
  vi.fn(async () =>
    Response.json(
      Object.keys(EVENTS).map((action, id) => ({
        id,
        action,
        timestamp: "2026-12-15T10:00:00.000Z",
        actor: "admin",
      })),
      { headers: { "x-total-count": String(Object.keys(EVENTS).length) } }
    )
  )
);

const { default: ComplianceTab } =
  await import("../../../src/app/(dashboard)/dashboard/audit/ComplianceTab");

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
let unmount: (() => void) | undefined;
afterEach(() => unmount?.());

it("shows the name of each event, with its code on hover, and the code of one it does not know", async () => {
  const element = document.createElement("div");
  document.body.appendChild(element);
  const root = createRoot(element);
  unmount = () => {
    act(() => root.unmount());
    element.remove();
  };
  await act(async () => {
    root.render(
      <NextIntlClientProvider
        locale="en"
        timeZone="UTC"
        messages={normalizeComplianceEventTypes(enMessages) as typeof enMessages}
      >
        <ComplianceTab />
      </NextIntlClientProvider>
    );
  });
  await vi.waitFor(() => expect(element.textContent).toContain("Team Key Unassigned"));
  const badges = [...element.querySelectorAll("tbody tr td:nth-child(2) [title]")];
  expect(badges.map((badge) => [badge.getAttribute("title"), badge.textContent])).toEqual(
    Object.entries(EVENTS)
  );
});
