// @vitest-environment jsdom
//
// The rest of the screens described in dashboard-refusal-text.test.tsx. Most of these routes refuse
// with plain text, which the screens always showed, so the refusal here comes from the guard: the
// session ended, the dashboard was opened through a tunnel, or the server is stopping.
import { configure, fireEvent, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import AutoComboCatalog from "@/app/(dashboard)/dashboard/combos/AutoComboCatalog";
import EndpointPage from "@/app/(dashboard)/dashboard/endpoint/EndpointPageClient";
import ProviderDetailPage from "@/app/(dashboard)/dashboard/providers/[id]/ProviderDetailPageClient";
import ProvidersPage from "@/app/(dashboard)/dashboard/providers/page";
import RelayPage from "@/app/(dashboard)/dashboard/relay/RelayProxyClient";
import ModelCooldownsCard from "@/app/(dashboard)/dashboard/runtime/components/ModelCooldownsCard";
import PricingTab from "@/app/(dashboard)/dashboard/settings/components/PricingTab";
import SubscriptionTab from "@/app/(dashboard)/dashboard/settings/components/proxy/SubscriptionTab";
import ProviderLimits from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits";
import { WebhooksPageClient } from "@/app/(dashboard)/dashboard/webhooks/WebhooksPageClient";
import {
  expectReason,
  fill,
  type Handler,
  mount,
  mountWithToasts,
  press,
  pressOnceShown,
  serve,
  serverStopping,
  sessionEnded,
  throughTunnel,
} from "../../helpers/refusedRequests";

vi.setConfig({ testTimeout: 60_000 });
const { blank } = vi.hoisted(() => ({ blank: () => ({ default: () => null }) }));
// The provider page alone can take longer to draw than the default of one second.
configure({ asyncUtilTimeout: 10_000 });
// The shared mock has no rich text and no plurals, and some of these screens need them.
vi.unmock("next-intl");
vi.mock("next/navigation", () => {
  // The providers page draws again whenever this object changes.
  const search = new URLSearchParams();
  return {
    useParams: () => ({ id: "volcengine-agent-plan" }),
    useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
    useSearchParams: () => search,
    usePathname: () => "/dashboard",
  };
});

// The providers page draws hundreds of these, and every search of the page reads them all.
vi.mock("@/app/(dashboard)/dashboard/providers/components/ProviderCard", blank);

const relayTokens = await import("@/app/api/relay/tokens/route");
const modelCooldowns = await import("@/app/api/resilience/model-cooldowns/route");
const proxySubscriptions = await import("@/app/api/v1/management/proxy-subscriptions/route");

/** Answers the first request with "first", and the later ones while the server stops. */
const stopsAfter = (first: object): Handler => {
  let requests = 0;
  return async (request) => (++requests === 1 ? Response.json(first) : serverStopping(request));
};

const confirm = async (name: string) =>
  fireEvent.click(within(await screen.findByRole("alertdialog")).getByRole("button", { name }));

it("a relay token without requests per minute says which limit is wrong", async () => {
  serve("POST", "/api/relay/tokens", relayTokens.POST);
  mountWithToasts(<RelayPage />);
  press("New Relay Token");
  fill(screen.getByLabelText("Name *"), "my-app");
  fill(screen.getByLabelText("Max Requests/Minute"), "0");
  press("Create Token");

  await expectReason(/^Invalid request: maxRequestsPerMinute: /);
});

it("the model cooldowns read while the server restarts say so", async () => {
  let reads = 0;
  const restarts: Handler = (request) =>
    ++reads === 1 ? serverStopping(request) : modelCooldowns.GET(request);
  serve("GET", "/api/resilience/model-cooldowns", restarts);
  mountWithToasts(<ModelCooldownsCard />);

  await expectReason(/^Server is shutting down$/);
});

/** Opens a tunnel row of the Endpoint page, where its notices are, and presses its button. */
async function pressTunnel(row: string, action: string): Promise<void> {
  mount(<EndpointPage machineId="" />);
  await pressOnceShown(row);
  await pressOnceShown(action);
}
const tailscale = "/api/tunnels/tailscale";
const signedIn = { installed: true, loggedIn: true };

it("a Tailscale tunnel enabled through another tunnel says that it needs localhost access", async () => {
  serve("POST", `${tailscale}/enable`, throughTunnel, signedIn);
  await pressTunnel("Tailscale Funnel", "Enable Funnel");

  await expectReason(/^This endpoint requires localhost access$/);
});

it("a Tailscale tunnel disabled through another tunnel says that it needs localhost access", async () => {
  serve("POST", `${tailscale}/disable`, throughTunnel, { ...signedIn, running: true });
  await pressTunnel("Tailscale Funnel", "Stop Funnel");
  await confirm("Stop Funnel");

  await expectReason(/^This endpoint requires localhost access$/);
});

// The page opens Tailscale's own page in a new tab, waits three seconds and asks again.
it.each([
  ["login", { needsLogin: true, authUrl: "https://login.tailscale.com/a/1" }],
  ["approval", { funnelNotEnabled: true, enableUrl: "https://login.tailscale.com/f/1" }],
])("a Tailscale tunnel that waits for the %s while the server stops says so", async (_, wait) => {
  const open = vi.fn();
  vi.stubGlobal("open", open);
  serve("POST", `${tailscale}/enable`, stopsAfter({ success: false, ...wait }), signedIn);
  await pressTunnel("Tailscale Funnel", "Enable Funnel");

  await expectReason(/^Server is shutting down$/);
  expect(open).toHaveBeenCalledOnce();
});

const account = { id: "account-1", provider: "codex", name: "Work", authType: "oauth" };
const quota = {
  connections: [{ ...account, isActive: true }],
  caches: { "account-1": { bankedResetCredits: 1, quotas: {} } },
  credits: [{ selectionToken: "credit-1" }],
  availableCount: 1,
};

/** Opens the layout that draws one card per account, and presses a button of the only card. */
async function pressOnQuotaCard(name: string): Promise<void> {
  mount(<ProviderLimits />);
  await pressOnceShown("Full");
  await pressOnceShown(name);
}

it("a quota refreshed while the server stops says so", async () => {
  serve("GET", "/api/usage/account-1", serverStopping, quota);
  await pressOnQuotaCard("Refresh now");

  await expectReason(/^HTTP 503: Server is shutting down$/);
});

const volcengine = "/api/providers/volcengine-plan/connect";
/** Asks for a login code on the provider page. The dialog then shows the phase of the answer. */
async function startVolcengineLogin(): Promise<void> {
  mountWithToasts(<ProviderDetailPage />);
  await pressOnceShown("Connect Volcano Account");
  fill(await screen.findByLabelText("Phone number"), "13800000000");
  press("Send verification code");
}
const volcengineLogin = (phase: string, more: object = {}) => ({
  success: true,
  session: { sessionId: "login-1", phase, phoneMasked: "138****0000", error: null, ...more },
});

it("a Volcano login moved to the browser while the server stops says so", async () => {
  serve("POST", volcengine, stopsAfter(volcengineLogin("fallback_manual")));
  await startVolcengineLogin();
  await pressOnceShown("Manual browser login");

  await expectReason(/^Server is shutting down$/);
});

it("a Volcano identity picked while the server stops says so", async () => {
  const identities = { identityOptions: [{ index: 0, label: "Work account" }] };
  const answer = volcengineLogin("identity_required", identities);
  serve("POST", `${volcengine}/login-1/identity`, serverStopping, answer);
  await startVolcengineLogin();
  await pressOnceShown("Work account");

  await expectReason(/^Server is shutting down$/);
});

it("a proxy subscription saved after the session ended asks the person to sign in", async () => {
  // The guard lets this path through, and the route asks for the session itself.
  const withoutSession: Handler = (request) => {
    request.cookies.delete("auth_token");
    return proxySubscriptions.POST(request);
  };
  serve("POST", "/api/v1/management/proxy-subscriptions", withoutSession);
  mount(<SubscriptionTab />);
  press("Add Subscription");
  fill(screen.getByPlaceholderText("e.g. My Subscription A"), "Work");
  fill(screen.getByPlaceholderText("http://127.0.0.1:9090"), "http://127.0.0.1:9090");
  press("Create Subscription");

  await expectReason(/^Authentication required$/);
});

const webhook = {
  id: "webhook-1",
  kind: "custom",
  url: "https://hooks.example.com/omniroute",
  events: ["*"],
  secret: null,
  enabled: true,
  description: "Work",
  last_status: null,
  failure_count: 0,
};
const oneWebhook = { webhooks: [webhook] };
const cooldown = { provider: "openai", model: "gpt-5", reason: "error", remainingMs: 60_000 };
const oneCooldown = { items: [cooldown] };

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
    "an ngrok tunnel",
    "POST",
    "/api/tunnels/ngrok",
    {},
    () => pressTunnel("ngrok Tunnel", "Enable Tunnel"),
  ],
  ["the list of webhooks", "GET", "/api/webhooks", {}, () => mount(<WebhooksPageClient />)],
  [
    "a webhook test",
    "POST",
    "/api/webhooks/webhook-1/test",
    oneWebhook,
    async () => {
      mount(<WebhooksPageClient />);
      await pressOnceShown("Send Test");
    },
  ],
  [
    "a webhook turned off",
    "PUT",
    "/api/webhooks/webhook-1",
    oneWebhook,
    async () => {
      mount(<WebhooksPageClient />);
      await pressOnceShown("Enabled");
    },
  ],
  [
    "a deleted webhook",
    "DELETE",
    "/api/webhooks/webhook-1",
    oneWebhook,
    async () => {
      mount(<WebhooksPageClient />);
      await pressOnceShown("Delete");
      await confirm("Delete");
    },
  ],
  [
    "the last deliveries of a webhook",
    "GET",
    "/api/webhooks/webhook-1/deliveries?limit=5",
    oneWebhook,
    async () => {
      mount(<WebhooksPageClient />);
      await pressOnceShown("Show details");
    },
  ],
  [
    "a webhook test in the last step of the wizard",
    "POST",
    "/api/webhooks/webhook-1/test",
    oneWebhook,
    async () => {
      mount(<WebhooksPageClient />);
      await pressOnceShown("Edit");
      await pressOnceShown("Next");
      press("Next");
      await pressOnceShown("Send Test");
    },
  ],
  [
    // The account is fine, so the card must not ask for its login.
    "a refreshed quota",
    "GET",
    "/api/usage/account-1",
    quota,
    () => pressOnQuotaCard("Refresh now"),
  ],
  [
    "the cost of an account",
    "GET",
    "/api/usage/provider-window-costs?provider=codex&connectionId=account-1",
    quota,
    () => pressOnQuotaCard("USD Cost"),
  ],
  [
    "the reset credits of an account",
    "GET",
    "/api/usage/codex-reset-credit?connectionId=account-1",
    quota,
    () => pressOnQuotaCard("View credits"),
  ],
  [
    "a redeemed reset credit",
    "POST",
    "/api/usage/codex-reset-credit",
    quota,
    async () => {
      await pressOnQuotaCard("View credits");
      await pressOnceShown("Redeem");
      await pressOnceShown("Redeem credit");
    },
  ],
  [
    "a copy of an automatic combo",
    "POST",
    "/api/combos/duplicate",
    {},
    async () => {
      mountWithToasts(<AutoComboCatalog />);
      press("Expand auto-routing catalog");
      const copies = await screen.findAllByRole("button", { name: /^Create a static combo from / });
      fireEvent.click(copies[0]);
      await confirm("Confirm");
    },
    /^Failed to duplicate auto-combo: Authentication required$/,
  ],
  [
    "a repair of the .env file",
    "POST",
    "/api/system/env/repair",
    { available: true, missingCount: 1 },
    async () => {
      mountWithToasts(<ProvidersPage />);
      await pressOnceShown("Repair env");
    },
  ],
  [
    "a model taken out of its cooldown",
    "DELETE",
    "/api/resilience/model-cooldowns",
    oneCooldown,
    async () => {
      mountWithToasts(<ModelCooldownsCard />);
      await pressOnceShown("Reactivate");
    },
  ],
  [
    "all the models taken out of their cooldown",
    "DELETE",
    "/api/resilience/model-cooldowns",
    oneCooldown,
    async () => {
      mountWithToasts(<ModelCooldownsCard />);
      await screen.findByText("openai/gpt-5");
      press("Reactivate all");
    },
  ],
  [
    "a sync of the prices",
    "POST",
    "/api/pricing/sync",
    {},
    async () => {
      mount(<PricingTab />);
      await pressOnceShown("Sync Now");
    },
    /^Pricing sync failed: Authentication required$/,
  ],
  [
    "a cleanup of the synced prices",
    "DELETE",
    "/api/pricing/sync",
    {},
    async () => {
      mount(<PricingTab />);
      await pressOnceShown("Clear Synced Pricing");
      await confirm("Confirm");
    },
    /^Failed to clear pricing: Authentication required$/,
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
