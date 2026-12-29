// @vitest-environment jsdom
//
// A dashboard left open after its session ended kept every button on the screen, and each one
// failed on its own. The shell now says it once. The guard's answer and the login state come from
// the real pipeline and the real route, so a change in either one shows up here.
import { useState } from "react";
import { fireEvent, screen } from "@testing-library/react";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createManagementSessionToken } from "../../helpers/managementSession";
import { type Handler, fill, mount, press, sessionEnded } from "../../helpers/refusedRequests";

const { blank } = vi.hoisted(() => ({ blank: () => ({ default: () => null }) }));
vi.unmock("next-intl");
vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard",
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("@/shared/components/Sidebar", () => ({
  default: () => null,
  useSidebarSide: () => "left",
}));
vi.mock("@/shared/components/Header", blank);
vi.mock("@/shared/components/CommandPalette", blank);
vi.mock("@/shared/components/MaintenanceBanner", blank);
vi.mock("@/shared/components/NavigationProgress", blank);

const { default: DashboardShell } = await import("@/shared/components/layouts/DashboardShell");
const { updateSettings } = await import("@/lib/db/settings");
const loginState = await import("@/app/api/settings/require-login/route");

const NOTICE = "Your session has ended. Copy anything you have not saved, then sign in again.";

let signedIn: boolean;
/** Answers the page's own request. Each case picks who refuses it. */
let answer: Handler;
let readLoginState: Handler;
const requested: string[] = [];
let pending = 0;

/** A page with something typed in it and one action, which shows the answer it got. */
function Page() {
  const [result, setResult] = useState("");
  const save = async () => {
    const response = await fetch("/api/settings/database");
    const body = await response.json();
    setResult(body.error?.message ?? "Saved");
  };
  return (
    <>
      <input aria-label="Note" />
      <button onClick={save}>Save</button>
      <output>{result}</output>
    </>
  );
}

function openDashboard() {
  mount(
    <DashboardShell>
      <Page />
    </DashboardShell>
  );
}

/** Saves and waits for the page to show `result` and for the login state, if it was asked for. */
async function save(result: string) {
  press("Save");
  await screen.findByText(result);
  await vi.waitFor(() => expect(pending).toBe(0));
  await new Promise((done) => setTimeout(done, 20));
}

beforeEach(async () => {
  signedIn = false;
  answer = sessionEnded;
  readLoginState = loginState.GET;
  requested.length = 0;
  await updateSettings({ requireLogin: true, oidcEnabled: false });
  loginState.requireLoginRouteInternals.getCookieStore = (async () => ({
    get: () => (signedIn ? { value: token } : undefined),
  })) as unknown as typeof loginState.requireLoginRouteInternals.getCookieStore;
  const token = await createManagementSessionToken();
  vi.stubGlobal("fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    requested.push(url);
    const request = new NextRequest(`http://localhost:20128${url}`, { method: init?.method });
    pending += 1;
    try {
      if (url === "/api/settings/require-login") return await readLoginState(request);
      if (url === "/api/settings/database") return await answer(request);
      return Response.json({});
    } finally {
      pending -= 1;
    }
  });
});

afterEach(() => {
  window.history.replaceState(null, "", "/");
  vi.unstubAllEnvs();
});

it("says once that the session ended and keeps what the person typed", async () => {
  openDashboard();
  fill(screen.getByLabelText("Note"), "not saved yet");
  await save("Authentication required");
  await save("Authentication required");

  expect(screen.getAllByText(NOTICE)).toHaveLength(1);
  expect(screen.getByRole("link", { name: "Sign in again" }).getAttribute("href")).toBe("/login");
  expect(screen.getByLabelText("Note")).toHaveProperty("value", "not saved yet");
});

it("goes away when the person comes back from signing in on another tab", async () => {
  openDashboard();
  await save("Authentication required");
  screen.getByText(NOTICE);

  signedIn = true;
  fireEvent.focus(window);

  await vi.waitFor(() => expect(screen.queryByText(NOTICE)).toBeNull());
});

it("stays when the login state cannot be read", async () => {
  openDashboard();
  await save("Authentication required");

  const readState = vi.spyOn(globalThis, "fetch").mockRejectedValue(new TypeError("offline"));
  fireEvent.focus(window);
  await vi.waitFor(() => expect(readState).toHaveBeenCalled());
  await new Promise((done) => setTimeout(done, 20));

  screen.getByText(NOTICE);
});

it("says nothing with the login turned off, where some routes still ask for one", async () => {
  await updateSettings({ requireLogin: false });
  openDashboard();
  await save("Authentication required");

  expect(requested).toContain("/api/settings/require-login");
  expect(screen.queryByText(NOTICE)).toBeNull();
});

it("says nothing on a new install, which has no password and opens without a session", async () => {
  vi.stubEnv("INITIAL_PASSWORD", "");
  openDashboard();
  await save("Authentication required");

  expect(requested).toContain("/api/settings/require-login");
  expect(screen.queryByText(NOTICE)).toBeNull();
});

it("says it where people sign in with OIDC and there is no password", async () => {
  vi.stubEnv("INITIAL_PASSWORD", "");
  await updateSettings({ oidcEnabled: true });
  openDashboard();
  await save("Authentication required");

  screen.getByText(NOTICE);
});

it("says nothing when another server sent the same refusal and the session is valid", async () => {
  signedIn = true;
  answer = async () =>
    Response.json({ error: { code: "AUTH_001", message: "Refused upstream" } }, { status: 401 });
  openDashboard();
  await save("Refused upstream");

  expect(requested).toContain("/api/settings/require-login");
  expect(screen.queryByText(NOTICE)).toBeNull();
});

it("says nothing when the server could not read its settings and assumed the worst", async () => {
  signedIn = true;
  readLoginState = async () =>
    Response.json({
      authenticated: false,
      requireLogin: true,
      hasPassword: true,
      settingsUnavailable: true,
    });
  openDashboard();
  await save("Authentication required");

  expect(requested).toContain("/api/settings/require-login");
  expect(screen.queryByText(NOTICE)).toBeNull();
});

it("does not ask for the login state when a provider refuses its own key", async () => {
  answer = async () =>
    Response.json({ error: { code: "invalid_api_key", message: "Bad key" } }, { status: 401 });
  openDashboard();
  await save("Bad key");

  expect(requested).not.toContain("/api/settings/require-login");
  expect(screen.queryByText(NOTICE)).toBeNull();
});

it("says nothing in the first-run wizard, which opens without a session", async () => {
  window.history.replaceState(null, "", "/dashboard/onboarding");
  openDashboard();
  await save("Authentication required");

  expect(screen.queryByText(NOTICE)).toBeNull();
});
