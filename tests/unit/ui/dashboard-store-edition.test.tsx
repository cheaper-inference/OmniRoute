import type { ComponentProps, ReactNode } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";

import DashboardRootLayout from "@/app/(dashboard)/layout";
import AntigravityToolCard from "@/app/(dashboard)/dashboard/cli-code/components/AntigravityToolCard";
import EndpointPageClient from "@/app/(dashboard)/dashboard/endpoint/EndpointPageClient";
import { OmniSandboxTab } from "@/app/(dashboard)/dashboard/omni-skills/components/OmniSandboxTab";
import { SkillInspectorPane } from "@/app/(dashboard)/dashboard/omni-skills/components/SkillInspectorPane";
import ServicesPage from "@/app/(dashboard)/dashboard/providers/services/page";
import AgentBridgePageClient from "@/app/(dashboard)/dashboard/tools/agent-bridge/AgentBridgePageClient";
import { TrafficInspectorPageClient } from "@/app/(dashboard)/dashboard/tools/traffic-inspector/TrafficInspectorPageClient";
import messages from "@/i18n/messages/en.json";
import { useStoreEdition } from "@/shared/hooks/useStoreEdition";

vi.mock("next/headers", () => ({
  cookies: async () => new Map(),
  headers: async () => new Headers(),
}));

const { compliance: _compliance, ...dashboardMessages } = messages;

vi.mock("next-intl/server", () => ({ getMessages: async () => dashboardMessages }));
vi.mock("@/i18n/request", () => ({ normalizeComplianceEventTypes: (catalog: unknown) => catalog }));
vi.mock("@/lib/security/dashboardLocalAccess", () => ({
  resolveDashboardLocalAccess: () => ({ locality: "local", remoteBlockedPaths: [] }),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => "/dashboard",
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock("@/shared/components", async () => ({
  Badge: (await import("@/shared/components/Badge")).default,
  Button: (await import("@/shared/components/Button")).default,
  Card: (await import("@/shared/components/Card")).default,
  IconChip: (await import("@/shared/components/IconChip")).default,
  Input: (await import("@/shared/components/Input")).default,
  Textarea: (await import("@/shared/components/Textarea")).default,
  Toggle: (await import("@/shared/components/Toggle")).default,
  ...(await import("@/shared/components/Modal")),
  Modal: (await import("@/shared/components/Modal")).default,
  ModelSelectModal: () => null,
  DashboardLayout: ({ children }: { children: ReactNode }) => children,
}));

vi.mock("next-intl", async (importOriginal) => {
  const actual = await importOriginal<typeof import("next-intl")>();
  return {
    ...actual,
    NextIntlClientProvider: ({
      children,
      ...props
    }: ComponentProps<typeof NextIntlClientProvider>) => (
      <actual.NextIntlClientProvider locale="en" timeZone="UTC" {...props}>
        {children}
      </actual.NextIntlClientProvider>
    ),
  };
});

vi.mock(
  "@/app/(dashboard)/dashboard/tools/traffic-inspector/components/RequestStreamingList",
  () => ({
    RequestStreamingList: () => <div>Traffic requests</div>,
  })
);

vi.mock("@/app/(dashboard)/dashboard/providers/services/components/ServiceLogsPanel", () => ({
  ServiceLogsPanel: () => null,
}));

const STORE_NOTICE = "Unavailable in the Microsoft Store edition.";

function EditionLabel() {
  return <span>{useStoreEdition() ? "Store edition" : "Standard edition"}</span>;
}

async function renderDashboard(children: ReactNode, storeEdition: boolean) {
  vi.stubEnv("OMNIROUTE_STORE_EDITION", storeEdition ? "1" : undefined);
  const layout = await DashboardRootLayout({
    children: (
      <NextIntlClientProvider messages={dashboardMessages}>{children}</NextIntlClientProvider>
    ),
  });
  await act(async () => {
    render(layout);
  });
}

function stubFetch(responses: Record<string, unknown> = {}) {
  const fetchMock = vi.fn<typeof fetch>(async (input) =>
    Response.json(responses[String(input)] ?? {})
  );
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe.each([true, false])("dashboard with Store edition = %s", (storeEdition) => {
  it("exposes the server edition through the dashboard hook", async () => {
    await renderDashboard(<EditionLabel />, storeEdition);

    expect(screen.getByText(storeEdition ? "Store edition" : "Standard edition")).toBeTruthy();
  });

  it.each([false, true])(
    "gates tunnel actions with Tailscale installed = %s",
    async (installed) => {
      const fetchMock = stubFetch({
        "/api/settings": { hideEndpointNgrokTunnel: true },
        "/api/tunnels/cloudflared": {
          supported: true,
          installed: true,
          phase: installed ? "running" : "stopped",
          running: installed,
        },
        "/api/tunnels/tailscale": {
          supported: true,
          installed,
          loggedIn: false,
          phase: installed ? "needs_login" : "not_installed",
        },
        "/v1/models": { data: [] },
      });

      await renderDashboard(<EndpointPageClient machineId="" />, storeEdition);

      expect(
        await screen.findAllByText(
          installed
            ? messages.endpoint.cloudflaredRunning
            : messages.endpoint.cloudflaredStoppedState
        )
      ).not.toHaveLength(0);
      expect(
        await screen.findByText(
          installed
            ? messages.endpoint.tailscaleNeedsLogin
            : messages.endpoint.tailscaleNotInstalled
        )
      ).toBeTruthy();
      expect(fetchMock).toHaveBeenCalledWith("/api/tunnels/cloudflared", { cache: "no-store" });
      expect(screen.getByText(messages.endpoint.cloudflaredTitle)).toBeTruthy();
      expect(screen.getByRole("button", { name: messages.endpoint.tailscaleTitle })).toBeTruthy();

      const cloudflareAction = screen.queryByRole("button", {
        name: installed
          ? messages.endpoint.cloudflaredDisable
          : messages.endpoint.cloudflaredEnable,
      });
      const install = screen.queryByRole("button", {
        name: messages.endpoint.tailscaleInstallAndEnable,
      });
      expect(Boolean(cloudflareAction)).toBe(!storeEdition);
      expect(Boolean(install)).toBe(!storeEdition && !installed);
      expect(
        Boolean(screen.queryByRole("button", { name: messages.endpoint.tailscaleLoginAndEnable }))
      ).toBe(installed);
      expect(screen.queryAllByText(STORE_NOTICE)).toHaveLength(
        storeEdition ? (installed ? 1 : 2) : 0
      );

      if (install) {
        fireEvent.click(install);
        expect(
          screen.getByRole("heading", { name: messages.endpoint.tailscaleInstallTitle })
        ).toBeTruthy();
      }
    }
  );

  it("gates all embedded-service tabs and their requests", async () => {
    const fetchMock = stubFetch({
      "/api/services/cliproxy/status": { state: "stopped", port: 8317 },
    });
    await renderDashboard(<ServicesPage />, storeEdition);

    expect(screen.getByRole("heading", { name: messages.embeddedServices.title })).toBeTruthy();
    expect(Boolean(screen.queryByRole("tab", { name: "CLIProxyAPI" }))).toBe(!storeEdition);
    expect(Boolean(screen.queryByText(STORE_NOTICE))).toBe(storeEdition);
    if (storeEdition) {
      expect(
        fetchMock.mock.calls.filter(([input]) => String(input).startsWith("/api/services/"))
      ).toHaveLength(0);
    } else {
      expect(
        fetchMock.mock.calls.some(([input]) => input === "/api/services/cliproxy/status")
      ).toBe(true);
    }
  });

  it("gates the skills sandbox summary", async () => {
    await renderDashboard(<OmniSandboxTab />, storeEdition);

    expect(Boolean(screen.queryByText(messages.skills.sandboxConfig))).toBe(!storeEdition);
    expect(Boolean(screen.queryByText(STORE_NOTICE))).toBe(storeEdition);
  });

  it("gates the skill inspector sandbox controls", async () => {
    const skill = {
      id: "s1",
      name: "Sample skill",
      version: "1.0.0",
      description: "Sample skill description",
      enabled: true,
      createdAt: "2026-11-19T10:00:00Z",
    };
    stubFetch({ "/api/skills/s1": skill });
    await renderDashboard(
      <SkillInspectorPane
        skill={skill}
        selectedSkillId="s1"
        onSetMode={vi.fn()}
        onUninstall={vi.fn()}
      />,
      storeEdition
    );

    fireEvent.click(screen.getByRole("tab", { name: messages.skills.sandboxTab }));
    expect(
      Boolean(screen.queryByRole("button", { name: messages.skills.runTestPlaceholder }))
    ).toBe(!storeEdition);
    expect(Boolean(screen.queryByText(STORE_NOTICE))).toBe(storeEdition);
  });

  it("gates the Antigravity MITM card", async () => {
    const fetchMock = stubFetch();
    await renderDashboard(
      <AntigravityToolCard
        tool={{ id: "antigravity", name: "Antigravity" }}
        isExpanded
        baseUrl="http://localhost:20128"
        apiKeys={[]}
        activeProviders={[]}
        hasActiveProviders
        cloudEnabled={false}
      />,
      storeEdition
    );

    expect(screen.getByRole("heading", { name: "Antigravity" })).toBeTruthy();
    expect(Boolean(screen.queryByRole("button", { name: messages.cliTools.startMitm }))).toBe(
      !storeEdition
    );
    expect(Boolean(screen.queryByText(STORE_NOTICE))).toBe(storeEdition);
    expect(
      fetchMock.mock.calls.some(([input]) => input === "/api/cli-tools/antigravity-mitm")
    ).toBe(!storeEdition);
  });

  it("gates the Agent Bridge controls", async () => {
    stubFetch();
    await renderDashboard(
      <AgentBridgePageClient
        initialData={{
          serverState: {
            running: false,
            port: 443,
            certTrusted: false,
            upstreamCa: null,
            lastStartedAt: null,
            activeConns: 0,
            interceptedCount: 0,
            dnsConfigured: false,
            orphanedStateDetected: false,
          },
          agentStates: [],
          bypassPatterns: [],
          mappings: {},
        }}
        targets={[]}
        hasProviders
      />,
      storeEdition
    );

    expect(screen.getByRole("heading", { name: messages.agentBridge.title })).toBeTruthy();
    expect(Boolean(screen.queryByRole("button", { name: messages.agentBridge.startServer }))).toBe(
      !storeEdition
    );
    expect(Boolean(screen.queryByText(STORE_NOTICE))).toBe(storeEdition);
  });

  it("gates the Traffic Inspector workspace and its requests", async () => {
    const fetchMock = stubFetch({ "/api/tools/traffic-inspector/sessions": [] });
    const openSocket = vi.fn();
    vi.stubGlobal(
      "WebSocket",
      class {
        readyState = 0;
        constructor(url: string) {
          openSocket(url);
        }
        close() {}
      }
    );
    await renderDashboard(<TrafficInspectorPageClient title="Traffic Inspector" />, storeEdition);

    expect(screen.getByRole("heading", { name: "Traffic Inspector" })).toBeTruthy();
    expect(Boolean(screen.queryByText("Traffic requests"))).toBe(!storeEdition);
    expect(Boolean(screen.queryByText(STORE_NOTICE))).toBe(storeEdition);
    expect(
      fetchMock.mock.calls.some(([input]) => input === "/api/tools/traffic-inspector/capture-modes")
    ).toBe(!storeEdition);
    expect(openSocket).toHaveBeenCalledTimes(storeEdition ? 0 : 1);
  });
});
