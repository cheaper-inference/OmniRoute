// @vitest-environment jsdom
/**
 * Settings, CLIProxyAPI tab: what it shows when the server refuses to import the auth files.
 *
 * The route guard answers with `{ error: { code, message, correlation_id } }`, while the import
 * route answers with `{ error: "text" }`. The tab used to render `error` as it came; React throws
 * on an object, so the settings page went down with it.
 */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";

import messages from "../../../src/i18n/messages/en.json";
import CliproxyapiSettingsTab from "../../../src/app/(dashboard)/dashboard/settings/components/CliproxyapiSettingsTab";

const t = messages.settings;

const LOCAL_ONLY = {
  error: {
    code: "LOCAL_ONLY",
    message: "This endpoint requires localhost access",
    correlation_id: "6c647901-a490-407e-81c7-38aa1e73f8b4",
  },
};
const SESSION_EXPIRED = {
  error: {
    code: "AUTH_001",
    message: "Authentication required",
    correlation_id: "834e23f5-8928-4056-b733-e302c558375b",
  },
};

type Answer = { status: number; body: unknown };

/** The import gets `answer`; the two requests the tab sends when it opens get an empty 200. */
function stubFetch(answer: Answer) {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>(async (input) => {
      const { status, body } =
        String(input) === "/api/oauth/cliproxy-import" ? answer : { status: 200, body: {} };
      return new Response(JSON.stringify(body), { status });
    })
  );
}

async function importAuthFiles() {
  await act(async () => {
    render(
      <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
        <CliproxyapiSettingsTab />
      </NextIntlClientProvider>
    );
  });
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: t.cliproxyapiImportAuthButton }));
  });
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const refusals: Array<[name: string, answer: Answer, shown: string]> = [
  ["the guard's local-only refusal", { status: 403, body: LOCAL_ONLY }, LOCAL_ONLY.error.message],
  [
    "the guard when the session expired",
    { status: 401, body: SESSION_EXPIRED },
    SESSION_EXPIRED.error.message,
  ],
  ["an error sent as text", { status: 500, body: { error: "disk is full" } }, "disk is full"],
  ["an answer with no message", { status: 500, body: {} }, t.importFailed],
];

it.each(refusals)("shows the message of %s", async (_name, answer, shown) => {
  stubFetch(answer);
  await importAuthFiles();

  expect(screen.getByRole("status").textContent).toBe(shown);
  // A render that throws takes the whole tab with it, so the button would be gone too.
  expect(screen.getByRole("button", { name: t.cliproxyapiImportAuthButton })).toBeTruthy();
});
