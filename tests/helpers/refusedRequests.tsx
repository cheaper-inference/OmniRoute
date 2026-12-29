// Shared by the tests that send a refused request to the real route, or to the real guard, and
// read the answer on the real screen. The `vi.mock` calls stay in each test file.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { NextRequest } from "next/server";
import { afterAll, afterEach, expect, vi } from "vitest";
import { dismissToast } from "@omniroute/ui-kit/toast";
import en from "@/i18n/messages/en.json";
import NotificationToast from "@/shared/components/NotificationToast";
import { useNotificationStore } from "@/store/notificationStore";
import { createManagementSessionHeaders } from "./managementSession";

export const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-structured-errors-"));
process.env.DATA_DIR = dataDir;
process.env.INITIAL_PASSWORD = "the-current-password";
// jsdom brings its own Uint8Array, and jose refuses the session key unless it is Node's.
globalThis.Uint8Array = new TextEncoder().encode("").constructor as typeof Uint8Array;

const core = await import("@/lib/db/core");
const { runAuthzPipeline } = await import("@/server/authz/pipeline");
core.getDbInstance();

export type Handler = (request: NextRequest) => Promise<Response>;

/** Answers `method url` with the real handler and the screen's other requests with `rest`. */
export function serve(method: string, url: string, handler: Handler, rest: unknown = {}): void {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>(async (input, init) => {
      if (String(input) !== url || (init?.method ?? "GET") !== method) return Response.json(rest);
      const headers = await createManagementSessionHeaders(init?.headers);
      return handler(
        new NextRequest(`http://localhost:20128${url}`, { method, headers, body: init?.body })
      );
    })
  );
}

/** The guard's answer once the session ended: the browser drops the cookie and stops sending it. */
export const sessionEnded: Handler = (request) => {
  request.cookies.delete("auth_token");
  return runAuthzPipeline(request, { enforce: true });
};

/** The guard's answer while the server stops, whatever the request is. */
export const serverStopping: Handler = async (request) => {
  globalThis.__omnirouteShutdown = { init: true, shuttingDown: true, activeRequests: 0 };
  try {
    return await runAuthzPipeline(request, { enforce: true });
  } finally {
    globalThis.__omnirouteShutdown = undefined;
  }
};

/** The guard's answer to a dashboard opened through a tunnel. The session is still valid. */
export const throughTunnel: Handler = ({ headers, method, nextUrl }) => {
  const url = `https://omniroute.example.com${nextUrl.pathname}${nextUrl.search}`;
  return runAuthzPipeline(new NextRequest(url, { headers, method }), { enforce: true });
};

/** Stands in for error.tsx, which replaces the whole section when a render throws. */
class Section extends React.Component<{ children: React.ReactNode }, { crash: string }> {
  state = { crash: "" };

  static getDerivedStateFromError(error: Error) {
    return { crash: error.message };
  }

  render() {
    return this.state.crash ? <p>Section replaced: {this.state.crash}</p> : this.props.children;
  }
}

export const mount = (page: React.ReactNode) =>
  render(
    <NextIntlClientProvider locale="en" messages={en} timeZone="UTC">
      <Section>{page}</Section>
    </NextIntlClientProvider>
  );
/** The same, with the floating notices the dashboard layout draws. */
export const mountWithToasts = (page: React.ReactNode) =>
  mount(
    <>
      {page}
      <NotificationToast />
    </>
  );
export const fill = (field: HTMLElement, value: string) =>
  fireEvent.change(field, { target: { value } });
export const press = (name: string | RegExp) =>
  fireEvent.click(screen.getByRole("button", { name }));
export const pressOnceShown = async (name: string) =>
  fireEvent.click(await screen.findByRole("button", { name }));
export const pickTab = (name: string) => {
  const tab = screen.getByRole("tab", { name });
  fireEvent.mouseDown(tab);
  fireEvent.click(tab);
};

/** The person reads the route's reason. A crash fails right away, with React's own message. */
export async function expectReason(reason: RegExp): Promise<void> {
  const either = new RegExp(`^Section replaced|${reason.source}`);
  const shown = await screen.findByText(either, undefined, { timeout: 30_000 });
  expect(shown.textContent).toMatch(reason);
}

afterEach(() => {
  cleanup();
  // Both lists outlive the page, and an old notice would answer for the next case.
  useNotificationStore.getState().clearAll();
  dismissToast();
  vi.unstubAllGlobals();
});

afterAll(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});
