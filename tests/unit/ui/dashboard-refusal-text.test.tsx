// @vitest-environment jsdom
//
// These screens put the server's refusal in an error message as it came. A route refuses with
// `{ error: { message, details } }` and the guard with `{ error: { code, message } }`, so the person
// read "[object Object]", or a general sentence in place of the reason. Each case makes a mistake a
// person can make on the screen, or lets the session end. The request goes to the real route
// handler, or to the real guard, and the real answer goes back to the real screen.
import { fireEvent, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import ComplianceTab from "@/app/(dashboard)/dashboard/audit/ComplianceTab";
import { PlayView } from "@/app/(dashboard)/dashboard/compression/studio/PlayView";
import ApiEndpointsTab from "@/app/(dashboard)/dashboard/endpoint/ApiEndpointsTab";
import LogsPage from "@/app/(dashboard)/dashboard/logs/page";
import { ImportCodexAuthModal } from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/ImportCodexAuthModal";
import { DarioAccountPanel } from "@/app/(dashboard)/dashboard/providers/services/components/DarioAccountPanel";
import MemorySkillsTab from "@/app/(dashboard)/dashboard/settings/components/MemorySkillsTab";
import TranslateTab from "@/app/(dashboard)/dashboard/translator/components/TranslateTab";
import CompressionPreviewAccordion from "@/app/(dashboard)/dashboard/translator/components/advanced/CompressionPreviewAccordion";
import RawJsonPanel from "@/app/(dashboard)/dashboard/translator/components/advanced/RawJsonPanel";
import StreamTransformerAccordion from "@/app/(dashboard)/dashboard/translator/components/advanced/StreamTransformerAccordion";
import { chooseKitSelectValue, kitSelectByLabel } from "../../helpers/kitSelect";
import {
  expectReason,
  fill,
  type Handler,
  mount,
  mountWithToasts,
  pickTab,
  press,
  pressOnceShown,
  serve,
  serverStopping,
  sessionEnded,
  throughTunnel,
} from "../../helpers/refusedRequests";

vi.setConfig({ testTimeout: 60_000 });
const { blank } = vi.hoisted(() => ({ blank: () => ({ default: () => null }) }));
// The shared mock has no rich text and no plurals, and some of these screens need them.
vi.unmock("next-intl");
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/dashboard",
}));
// The code editor needs a browser. The panel shows the reason above it.
vi.mock("@/shared/components/MonacoEditor", blank);
// The request list under the "Clean history" button loads its own data.
vi.mock("@/shared/components/RequestLoggerV2", blank);

const translate = await import("@/app/api/translator/translate/route");
const send = await import("@/app/api/translator/send/route");
const transformStream = await import("@/app/api/translator/transform-stream/route");
const codexBulkImport = await import("@/app/api/providers/codex-auth/import-bulk/route");
const darioImport = await import("@/app/api/services/dario/admin/import-from-omniroute/route");

const connected = { connections: [{ provider: "openai" }, { provider: "gemini" }] };
const claudeRequest = JSON.stringify({
  model: "claude-sonnet",
  max_tokens: 10,
  messages: [{ role: "user", content: "Hello" }],
});

/** Fills the Translate tab for an app that speaks `source` and a provider, then sends. */
async function sendTranslation(source: string, provider: string, request: string): Promise<void> {
  mount(<TranslateTab />);
  await vi.waitFor(() => expect(kitSelectByLabel("Send to")).toHaveProperty("disabled", false));
  chooseKitSelectValue(kitSelectByLabel("My app uses"), source);
  chooseKitSelectValue(kitSelectByLabel("Send to"), provider);
  fill(screen.getByRole("textbox", { name: "Input" }), request);
  press("Send");
}

it("translating an empty request says that the body is empty", async () => {
  serve("POST", "/api/translator/translate", translate.POST, connected);
  await sendTranslation("claude", "openai", "{}");

  await expectReason(/^Failed: Invalid request: body: /);
});

it("translating an empty request between two other formats says that the body is empty", async () => {
  serve("POST", "/api/translator/translate", translate.POST, connected);
  await sendTranslation("claude", "gemini", "{}");

  await expectReason(/^Failed: Invalid request: body: /);
});

it("a translation that loses the session at its second step asks the person to sign in", async () => {
  let steps = 0;
  const endsAfterFirstStep: Handler = (request) =>
    ++steps === 1 ? translate.POST(request) : sessionEnded(request);
  serve("POST", "/api/translator/translate", endsAfterFirstStep, connected);
  await sendTranslation("claude", "gemini", claudeRequest);

  await expectReason(/^Failed: Authentication required$/);
  expect(steps).toBe(2);
});

it("sending an empty request says that the body is empty", async () => {
  serve("POST", "/api/translator/send", send.POST, connected);
  await sendTranslation("openai", "openai", "{}");

  await expectReason(/^Failed: Invalid request: body: /);
});

it.each([
  ["OpenAI", "openai"],
  ["Gemini", "gemini"],
])(
  "the raw JSON translator, from Claude to %s, says that the body is empty",
  async (_to, target) => {
    serve("POST", "/api/translator/translate", translate.POST);
    const seed = {
      input: "{}",
      output: "",
      intermediate: null,
      sourceFormat: "claude",
      targetFormat: target,
      path: null,
    } as const;
    mount(<RawJsonPanel forceOpen seed={seed} />);
    press("Translate");

    await expectReason(/^Invalid request: body: /);
  }
);

it("the stream transformer says that the pasted stream is too long", async () => {
  serve("POST", "/api/translator/transform-stream", transformStream.POST);
  mount(<StreamTransformerAccordion forceOpen slug="streamtransform" />);

  fill(screen.getByLabelText("Raw chat completions SSE"), "x".repeat(100_001));
  press("Transform to Responses");

  await expectReason(/^Invalid request: rawSse: .*100000/);
});

it("the bulk Codex import says how many accounts it accepts", async () => {
  serve("POST", "/api/providers/codex-auth/import-bulk", codexBulkImport.POST);
  mountWithToasts(<ImportCodexAuthModal onClose={vi.fn()} onSuccess={vi.fn()} />);

  pickTab("Bulk");
  pickTab("Paste list");
  const accounts = Array.from({ length: 51 }, () => ({ auth_mode: "chatgpt" }));
  fill(screen.getByRole("textbox", { name: "Paste list" }), JSON.stringify(accounts));
  press("Import 51 accounts");

  await expectReason(/^Invalid request: entries: At most 50 entries per bulk import$/);
});

it("importing a removed connection into Dario says that it was not found", async () => {
  serve("POST", "/api/services/dario/admin/import-from-omniroute", darioImport.POST, {
    connections: [{ id: "a-removed-connection", name: "Work" }],
  });
  mount(<DarioAccountPanel />);
  await pressOnceShown("Import");

  await expectReason(/^Connection not found$/);
});

const darioAccounts = "/api/services/dario/admin/accounts";
// The login start answers with this, and the account list too.
const darioLogin = {
  alias: "work",
  authorize_url: "https://claude.example/authorize",
  accounts: [{ alias: "work" }],
};

it("the list of Dario accounts opened through a tunnel says that it needs localhost access", async () => {
  serve("GET", darioAccounts, throughTunnel);
  mount(<DarioAccountPanel />);

  await expectReason(/^This endpoint requires localhost access$/);
});

it("a Dario login started through a tunnel says that it needs localhost access", async () => {
  serve("POST", "/api/services/dario/admin/login-start", throughTunnel);
  mount(<DarioAccountPanel />);
  press("Start Login");

  await expectReason(/^This endpoint requires localhost access$/);
});

it("a Dario login completed while the server stops says so", async () => {
  serve("POST", "/api/services/dario/admin/login-complete", serverStopping, darioLogin);
  mount(<DarioAccountPanel />);
  press("Start Login");
  fill(await screen.findByLabelText("code#state or bare code"), "a-code");
  press("Complete Login");

  await expectReason(/^Server is shutting down$/);
});

it("a Dario account removed while the server stops says so", async () => {
  serve("DELETE", `${darioAccounts}?alias=work`, serverStopping, darioLogin);
  mount(<DarioAccountPanel />);
  await pressOnceShown("Remove");

  await expectReason(/^Server is shutting down$/);
});

const endpoint = {
  method: "GET",
  path: "/api/v1/models",
  tags: ["Models"],
  summary: "List models",
  security: false,
  parameters: [],
  requestBody: false,
  responses: ["200"],
};
type EndedSession = [
  action: string,
  method: string,
  url: string,
  rest: object,
  act: () => unknown,
  reason?: RegExp,
];
const endedSessions: EndedSession[] = [
  [
    "a compression preview",
    "POST",
    "/api/compression/preview",
    {},
    () => {
      mount(<CompressionPreviewAccordion forceOpen slug="compression" inputContent="Hello" />);
      press("Preview Compression");
    },
  ],
  [
    "a run of the compression studio",
    "POST",
    "/api/compression/preview",
    {},
    () => {
      mount(<PlayView text="Hello" onText={vi.fn()} />);
      press("Run");
    },
    /^Combined pipeline preview failed: Authentication required$/,
  ],
  [
    "a cleanup of the vector memory",
    "POST",
    "/api/settings/qdrant/cleanup",
    { enabled: true, maxTokens: 2000, retentionDays: 30 },
    async () => {
      mount(<MemorySkillsTab />);
      await pressOnceShown("Clean now");
    },
    /^Error: Authentication required$/,
  ],
  [
    "trying an endpoint of the API catalog",
    "POST",
    "/api/openapi/try",
    { info: {}, servers: [], tags: [{ name: "Models" }], schemas: [], endpoints: [endpoint] },
    async () => {
      mount(<ApiEndpointsTab />);
      fireEvent.click(await screen.findByRole("button", { name: /\/api\/v1\/models/ }));
      press("Try It");
      press("Send Request");
    },
    /"error": "Authentication required"/,
  ],
  [
    "the compliance audit log",
    "GET",
    "/api/compliance/audit-log?limit=50&offset=0",
    [],
    () => mount(<ComplianceTab />),
  ],
  [
    "cleaning the log history",
    "POST",
    "/api/settings/purge-request-history",
    {},
    async () => {
      mount(<LogsPage />);
      press("Clean history");
      const dialog = within(await screen.findByRole("alertdialog"));
      fireEvent.click(dialog.getByRole("button", { name: "Clean history" }));
    },
  ],
];

it.each(endedSessions)(
  "%s asks the person to sign in once the session ended",
  async (_action, method, url, rest, act, reason = /^Authentication required$/) => {
    serve(method, url, sessionEnded, rest);
    await act();

    await expectReason(reason);
  }
);
