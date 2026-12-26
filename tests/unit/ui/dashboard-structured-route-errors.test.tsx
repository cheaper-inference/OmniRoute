// @vitest-environment jsdom
//
// Some routes refuse a request with `{ error: { message, … } }`, and the guard in front of every
// route always does. A screen that puts that object in its markup throws "Objects are not valid as
// a React child": the error page replaces the section and the reason is lost. Each case makes a
// mistake a person can make on the screen, or lets the session end. The request goes to the real
// route handler, or to the real guard, and the real answer goes back to the real screen.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextRequest } from "next/server";
import { afterAll, afterEach, expect, it, vi } from "vitest";
import ChaosConfigPage from "@/app/(dashboard)/dashboard/chaos/ChaosConfigPageClient";
import CompressionCombosPage from "@/app/(dashboard)/dashboard/context/combos/CompressionCombosPageClient";
import McpDashboardPage from "@/app/(dashboard)/dashboard/endpoint/components/MCPDashboard";
import ObsidianSourceCard from "@/app/(dashboard)/dashboard/endpoint/components/ObsidianSourceCard";
import OnboardingWizard from "@/app/(dashboard)/dashboard/onboarding/page";
import EditCompatibleNodeModal from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/EditCompatibleNodeModal";
import { ImportCodexAuthModal } from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/ImportCodexAuthModal";
import AddCompatibleProviderModal from "@/app/(dashboard)/dashboard/providers/components/AddCompatibleProviderModal";
import SecurityTab from "@/app/(dashboard)/dashboard/settings/components/SecurityTab";
import GlobalConfigTab from "@/app/(dashboard)/dashboard/settings/components/proxy/GlobalConfigTab";
import TestBenchAccordion from "@/app/(dashboard)/dashboard/translator/components/advanced/TestBenchAccordion";
import CodexConnectClient from "@/app/connect/codex/[token]/CodexConnectClient";
import KiroAuthModal from "@/shared/components/KiroAuthModal";
import { createManagementSessionHeaders } from "../../helpers/managementSession";
import { settleConnectionFollowUpsAfterEachTest } from "../../helpers/connectionFollowUps.vitest.ts";

vi.setConfig({ testTimeout: 60_000 });
const { blank } = vi.hoisted(() => ({ blank: () => ({ default: () => null }) }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
// Cards of the Security tab that load their own data and take no part in a password change.
vi.mock("@/app/(dashboard)/dashboard/settings/components/IPFilterSection", blank);
vi.mock("@/app/(dashboard)/dashboard/settings/components/PiiMaskingCard", blank);
vi.mock("@/app/(dashboard)/dashboard/settings/components/SessionInfoCard", blank);
vi.mock("@/app/(dashboard)/dashboard/settings/components/AuthzSection", blank);
vi.mock("@/app/(dashboard)/dashboard/settings/components/MfaSection", blank);
// The Security tab draws one row per provider, hundreds of them, and none matters here.
vi.mock("@/shared/constants/providers", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  AI_PROVIDERS: {},
}));
// The top of the compression page: it loads its own data and takes no part in saving a combo.
vi.mock("@/app/(dashboard)/dashboard/context/combos/CompressionHub", blank);
// Runs the models. The route refuses before it gets here, and loading it takes most of the time.
vi.mock("@/lib/chaos/chaosExecutor", () => ({ executeChaosRun: vi.fn() }));

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-structured-errors-"));
process.env.DATA_DIR = dataDir;
process.env.INITIAL_PASSWORD = "the-current-password";
// jsdom brings its own Uint8Array, and jose refuses the session key unless it is Node's.
globalThis.Uint8Array = new TextEncoder().encode("").constructor as typeof Uint8Array;

const core = await import("@/lib/db/core");
const { runAuthzPipeline } = await import("@/server/authz/pipeline");
const providers = await import("@/app/api/providers/route");
const requireLogin = await import("@/app/api/settings/require-login/route");
const settings = await import("@/app/api/settings/route");
const proxyTest = await import("@/app/api/proxy-fallback/test/route");
const nodeCheck = await import("@/app/api/provider-nodes/validate/route");
const codexImport = await import("@/app/api/providers/codex-auth/import/route");
const chaosRun = await import("@/app/api/chaos/run/route");
const webdav = await import("@/app/api/settings/obsidian/webdav/route");
const compressionCombos = await import("@/app/api/context/combos/route");
const comboById = await import("@/app/api/combos/[id]/route");
const kiroImport = await import("@/app/api/oauth/kiro/import/route");
const { createCombo } = await import("@/lib/db/combos");
const { QUOTA_MODEL_PREFIX } = await import("@/lib/quota/quotaModelNaming");
core.getDbInstance();

type Handler = (request: NextRequest) => Promise<Response>;

/** Answers `method url` with the real handler and the screen's other requests with `rest`. */
function serve(method: string, url: string, handler: Handler, rest: unknown = {}): void {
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
const sessionEnded: Handler = (request) => {
  request.cookies.delete("auth_token");
  return runAuthzPipeline(request, { enforce: true });
};

/** The guard's answer while the server stops, whatever the request is. */
const serverStopping: Handler = async (request) => {
  globalThis.__omnirouteShutdown = { init: true, shuttingDown: true, activeRequests: 0 };
  try {
    return await runAuthzPipeline(request, { enforce: true });
  } finally {
    globalThis.__omnirouteShutdown = undefined;
  }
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

const mount = (page: React.ReactNode) => render(<Section>{page}</Section>);
const fill = (field: HTMLElement, value: string) => fireEvent.change(field, { target: { value } });
const press = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const pickTab = (name: string) => {
  const tab = screen.getByRole("tab", { name });
  fireEvent.mouseDown(tab);
  fireEvent.click(tab);
};

/** The person reads the route's reason. A crash fails right away, with React's own message. */
async function expectReason(reason: RegExp): Promise<void> {
  const either = new RegExp(`^Section replaced|${reason.source}`);
  const shown = await screen.findByText(either, undefined, { timeout: 30_000 });
  expect(shown.textContent).toMatch(reason);
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
settleConnectionFollowUpsAfterEachTest();

afterAll(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** Opens the wizard at its password step and sets that password. */
async function setFirstPassword(password: string): Promise<void> {
  mount(<OnboardingWizard />);
  fireEvent.click(await screen.findByRole("button", { name: "Get Started" }));
  press("Continue");
  fill(screen.getByLabelText("Enter password"), password);
  fill(screen.getByLabelText("Confirm password"), password);
  press("Set Password");
}

it.each([
  ["short", "abc", /Password must be at least 4 characters/],
  ["long", "a".repeat(201), /Password must be at most 200 characters/],
])("first-run setup says that the password is too %s", async (_size, password, reason) => {
  serve("POST", "/api/settings/require-login", requireLogin.POST, { requireLogin: true });
  await setFirstPassword(password);

  await expectReason(reason);
});

it("Security settings say that the current password is wrong", async () => {
  serve("PATCH", "/api/settings", settings.PATCH, { hasPassword: true, requireLogin: true });
  mount(<SecurityTab />);

  fill(await screen.findByLabelText(/^Current Password/), "not-the-password");
  fill(screen.getByLabelText(/^New Password/), "a-new-password");
  fill(screen.getByLabelText(/^Confirm New Password/), "a-new-password");
  press("Update Password");

  await expectReason(/^Invalid current password$/);
});

it("the proxy healthcheck says that the target address is not a URL", async () => {
  serve("POST", "/api/proxy-fallback/test", proxyTest.POST);
  mount(<GlobalConfigTab />);

  fill(await screen.findByLabelText("Bulk Healthcheck"), "api.openai.com/v1/models");
  press("Healthcheck All");

  await expectReason(/Invalid target URL/);
});

it("the compatible provider check says which path is wrong", async () => {
  serve("POST", "/api/provider-nodes/validate", nodeCheck.POST);
  mount(<AddCompatibleProviderModal isOpen mode="openai" onClose={vi.fn()} onCreated={vi.fn()} />);

  press("Advanced Settings");
  fill(screen.getByLabelText("Base URL"), "https://api.example.com/v1");
  fill(screen.getByLabelText("Models Endpoint Path"), "v1/models");
  press("Check");

  await expectReason(/modelsPath: .*must start with "\/"/);
});

it("the Codex import says that the account email is not valid", async () => {
  serve("POST", "/api/providers/codex-auth/import", codexImport.POST);
  mount(<ImportCodexAuthModal onClose={vi.fn()} onSuccess={vi.fn()} />);

  const claims = JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 3600 });
  const jwt = `header.${Buffer.from(claims).toString("base64url")}.signature`;
  const tokens = { id_token: jwt, access_token: jwt, refresh_token: "refresh", account_id: "id" };
  pickTab("Paste JSON");
  fill(
    await screen.findByLabelText("Paste the JSON content"),
    JSON.stringify({ auth_mode: "chatgpt", OPENAI_API_KEY: null, tokens })
  );
  fill(screen.getByLabelText("Account email"), "someone");
  press("Import");

  await expectReason(/email: Must be a valid email/);
});

it("a chaos test started before saving says that the mode is off", async () => {
  const config = { enabled: false, defaultMode: "parallel", providerOverrides: [] };
  serve("POST", "/api/chaos/run", chaosRun.POST, { config, connections: [] });
  mount(<ChaosConfigPage />);

  fireEvent.click(await screen.findByRole("switch", { name: /Enable Chaos Mode/ }));
  press("Test Chaos Mode");

  await expectReason(/Chaos Mode is not enabled/);
});

it("the Obsidian card says that the vault folder does not exist", async () => {
  serve("POST", "/api/settings/obsidian/webdav", webdav.POST, { connected: true });
  mount(<ObsidianSourceCard />);

  press(/Obsidian/);
  fill(await screen.findByLabelText("Vault Directory Path"), path.join(dataDir, "no-such-vault"));
  press("Enable");

  await expectReason(/Vault directory not found/);
});

it("first-run setup says why the login after the new password was refused", async () => {
  serve("POST", "/api/auth/login", serverStopping, { requireLogin: true });
  await setFirstPassword("a-new-password");

  await expectReason(/^Server is shutting down$/);
});

/** Opens the wizard at its provider step. A password that already exists needs only Continue. */
async function openProviderStep(): Promise<void> {
  mount(<OnboardingWizard />);
  fireEvent.click(await screen.findByRole("button", { name: "Get Started" }));
  press("Continue");
  press("Continue");
}

it("first-run setup says that the provider key is blank", async () => {
  serve("POST", "/api/providers", providers.POST, { hasPassword: true });
  await openProviderStep();

  fireEvent.click(screen.getByRole("radio", { name: /OpenAI/ }));
  fill(screen.getByLabelText("API Key (required)"), "   ");
  press("Add your first provider");

  await expectReason(/apiKey: /);
});

it("the check of a saved compatible provider says which path is wrong", async () => {
  serve("POST", "/api/provider-nodes/validate", nodeCheck.POST);
  const node = { id: "saved", name: "Saved", prefix: "saved", baseUrl: "https://api.example.com" };
  mount(<EditCompatibleNodeModal isOpen node={node} onSave={vi.fn()} onClose={vi.fn()} />);

  press("Advanced Settings");
  fill(screen.getByLabelText("Models Endpoint Path"), "v1/models");
  fill(screen.getByLabelText("API Key (for Check)"), "a-key");
  press("Check");

  await expectReason(/modelsPath: .*must start with "\/"/);
});

const openKiroImport = () => {
  mount(<KiroAuthModal isOpen onMethodSelect={vi.fn()} onClose={vi.fn()} />);
  press(/^Import Token/);
};
const openObsidian = () => {
  mount(<ObsidianSourceCard />);
  press(/Obsidian/);
};
const pressOnceShown = async (name: string) =>
  fireEvent.click(await screen.findByRole("button", { name }));

type EndedSession = [action: string, method: string, url: string, rest: object, act: () => unknown];
const endedSessions: EndedSession[] = [
  [
    "connecting Obsidian",
    "POST",
    "/api/settings/obsidian",
    {},
    async () => {
      openObsidian();
      fill(await screen.findByLabelText("Obsidian Local REST API Token"), "a-token");
      press("Connect");
    },
  ],
  [
    "disconnecting Obsidian",
    "DELETE",
    "/api/settings/obsidian",
    { connected: true },
    async () => {
      openObsidian();
      await pressOnceShown("Disconnect");
    },
  ],
  [
    "turning the Obsidian vault sync off",
    "DELETE",
    "/api/settings/obsidian/webdav",
    { connected: true, webdavEnabled: true },
    async () => {
      openObsidian();
      await pressOnceShown("Disable");
    },
  ],
  [
    "sending a ZIP of Codex accounts",
    "POST",
    "/api/providers/codex-auth/zip-extract",
    {},
    () => {
      mount(<ImportCodexAuthModal onClose={vi.fn()} onSuccess={vi.fn()} />);
      pickTab("Bulk");
      pickTab("ZIP archive");
      const files = [new File(["zip"], "accounts.zip")];
      const picker = screen.getByLabelText("ZIP archive", { selector: "input" });
      fireEvent.change(picker, { target: { files } });
    },
  ],
  [
    "resetting Chaos Mode",
    "DELETE",
    "/api/chaos/config",
    { config: { enabled: true, defaultMode: "parallel", providerOverrides: [] }, connections: [] },
    async () => {
      mount(<ChaosConfigPage />);
      await pressOnceShown("Reset to Defaults");
    },
  ],
  [
    "applying a resilience profile",
    "PATCH",
    "/api/resilience",
    {},
    async () => {
      mount(<McpDashboardPage />);
      await pressOnceShown("Apply profile");
      await pressOnceShown("Confirm");
    },
  ],
  [
    "resetting the circuit breakers",
    "DELETE",
    "/api/monitoring/health",
    {},
    async () => {
      mount(<McpDashboardPage />);
      await pressOnceShown("Reset all breakers");
      await pressOnceShown("Confirm");
    },
  ],
  [
    "testing the first provider",
    "POST",
    "/api/providers/first/test",
    { hasPassword: true, connections: [{ id: "first" }] },
    async () => {
      await openProviderStep();
      press("Skip");
      press("Run Connection Test");
    },
  ],
];

it.each(endedSessions)(
  "%s after the session ended says that it needs a login",
  async (_action, method, url, rest, act) => {
    serve(method, url, sessionEnded, rest);
    await act();

    await expectReason(/^Authentication required$/);
  }
);

it("the MCP page says why a Quota Share combo cannot be deactivated", async () => {
  const combo = await createCombo({
    name: `${QUOTA_MODEL_PREFIX}team/openai/gpt-x`,
    models: [{ model: "openai/gpt-x" }],
    strategy: "priority",
  });
  const id = String(combo.id);
  const put: Handler = (request) => comboById.PUT(request, { params: Promise.resolve({ id }) });
  serve("PUT", `/api/combos/${id}`, put, { combos: [combo] });
  mount(<McpDashboardPage />);

  await pressOnceShown("Deactivate combo");
  await pressOnceShown("deactivate");

  await expectReason(/managed by Quota Share and cannot be modified here/);
});

it("a compression combo says that its name is too long", async () => {
  serve("POST", "/api/context/combos", compressionCombos.POST);
  mount(<CompressionCombosPage />);

  fill(await screen.findByLabelText("Name"), "n".repeat(121));
  press("Create Compression Combo");

  await expectReason(/name: .*120 characters/);
});

/** The guard's answer to a dashboard opened through a tunnel. The session is still valid. */
const throughTunnel: Handler = ({ headers, method, nextUrl }) => {
  const url = `https://omniroute.example.com${nextUrl.pathname}${nextUrl.search}`;
  return runAuthzPipeline(new NextRequest(url, { headers, method }), { enforce: true });
};

it("the Kiro import says that finding the token needs localhost access", async () => {
  serve("GET", "/api/oauth/kiro/auto-import?targetProvider=kiro", throughTunnel);
  openKiroImport();

  await expectReason(/^This endpoint requires localhost access$/);
});

it("importing a Kiro token after the session ended says that it needs a login", async () => {
  // The guard lets this path through, and the route itself asks for the login.
  serve("POST", "/api/oauth/kiro/import?targetProvider=kiro", (request) => {
    request.cookies.delete("auth_token");
    return kiroImport.POST(request);
  });
  openKiroImport();

  fill(await screen.findByLabelText(/^Refresh Token/), "a-token");
  press("Import Token");

  await expectReason(/^Authentication required$/);
});

it.each([
  ["translation", "/api/translator/translate", /Translation failed: Authentication required$/],
  ["request", "/api/translator/send", /^❌ Authentication required$/],
])("a Test Bench %s after the session ended says that it needs a login", async (_, url, reason) => {
  serve("POST", url, sessionEnded, { success: true, result: {} });
  mount(<TestBenchAccordion forceOpen />);

  await pressOnceShown("Run Test Simple Chat");

  await expectReason(reason);
});

it("a Codex link opened while the server stops says so", async () => {
  serve("GET", "/api/codex/connect/a-link", serverStopping);
  mount(<CodexConnectClient token="a-link" />);

  await expectReason(/^Server is shutting down$/);
});

it("a Codex account saved while the server stops says so", async () => {
  // Holds what each step of OpenAI's own login answers. That login runs in the browser.
  const openAi = {
    device_auth_id: "device",
    user_code: "CODE",
    interval: 0.01,
    authorization_code: "code",
    code_verifier: "verifier",
    access_token: "token",
  };
  serve("POST", "/api/codex/connect/a-link", serverStopping, openAi);
  mount(<CodexConnectClient token="a-link" />);

  await pressOnceShown("Start");

  await expectReason(/^Server is shutting down$/);
});
