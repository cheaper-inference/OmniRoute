import assert from "node:assert/strict";
import test, { after, type TestContext } from "node:test";
import { act, cleanup, fireEvent, render, within } from "@testing-library/react";
import { JSDOM } from "jsdom";
import { NextIntlClientProvider } from "next-intl";
import React, { type ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import AntigravityToolCard from "../../../src/app/(dashboard)/dashboard/cli-code/components/AntigravityToolCard.tsx";
import EndpointPageClient from "../../../src/app/(dashboard)/dashboard/endpoint/EndpointPageClient.tsx";
import { OmniSandboxTab } from "../../../src/app/(dashboard)/dashboard/omni-skills/components/OmniSandboxTab.tsx";
import { SkillInspectorPane } from "../../../src/app/(dashboard)/dashboard/omni-skills/components/SkillInspectorPane.tsx";
import ServicesPage from "../../../src/app/(dashboard)/dashboard/providers/services/page.tsx";
import AgentBridgePageClient from "../../../src/app/(dashboard)/dashboard/tools/agent-bridge/AgentBridgePageClient.tsx";
import { TrafficInspectorPageClient } from "../../../src/app/(dashboard)/dashboard/tools/traffic-inspector/TrafficInspectorPageClient.tsx";
import messages from "../../../src/i18n/messages/en.json" with { type: "json" };
import { StoreEditionProvider } from "../../../src/shared/hooks/useStoreEdition.tsx";

const storeNotice = messages.common.storeEditionUnavailable;
const markupDom = new JSDOM();
after(() => markupDom.window.close());

function dashboard(element: React.ReactElement, storeEdition: boolean) {
  return React.createElement(
    NextIntlClientProvider,
    { locale: "en", timeZone: "UTC", messages },
    React.createElement<{ value: boolean }>(StoreEditionProvider, { value: storeEdition }, element)
  );
}

function renderDashboard(element: React.ReactElement, storeEdition: boolean) {
  const container = markupDom.window.document.createElement("div");
  container.append(JSDOM.fragment(renderToStaticMarkup(dashboard(element, storeEdition))));
  return within(container);
}

async function mountDashboard(t: TestContext, element: React.ReactElement, storeEdition: boolean) {
  const dom = new JSDOM("<!doctype html><html><body></body></html>", {
    url: "http://localhost/dashboard",
    pretendToBeVisual: true,
  });
  const { window } = dom;
  const globals = {
    window,
    self: window,
    document: window.document,
    Element: window.Element,
    HTMLElement: window.HTMLElement,
    Node: window.Node,
    MutationObserver: window.MutationObserver,
    getComputedStyle: window.getComputedStyle.bind(window),
  };
  const previousGlobals = Object.entries(globals).map(([name, value]) => {
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
    return [name, descriptor] as const;
  });
  t.after(() => {
    try {
      cleanup();
    } finally {
      window.close();
      for (const [name, descriptor] of previousGlobals) {
        if (descriptor) Object.defineProperty(globalThis, name, descriptor);
        else Reflect.deleteProperty(globalThis, name);
      }
    }
  });
  const view = render(dashboard(element, storeEdition));
  await act(async () => {});
  return view;
}

test("Agent Bridge replaces the server controls with the Store notice in SSR", () => {
  const props: ComponentProps<typeof AgentBridgePageClient> = {
    initialData: {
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
    },
    targets: [],
    hasProviders: true,
  };
  const page = React.createElement(AgentBridgePageClient, props);
  const store = renderDashboard(page, true);
  assert.ok(store.getByRole("heading", { name: messages.agentBridge.title }));
  assert.ok(store.getByText(storeNotice));
  assert.equal(store.queryByRole("button", { name: messages.agentBridge.startServer }), null);

  const standard = renderDashboard(page, false);
  assert.equal(standard.queryByText(storeNotice), null);
  assert.ok(standard.getByRole("button", { name: messages.agentBridge.startServer }));
});

test("Antigravity replaces the MITM controls with the Store notice in SSR", () => {
  const props: ComponentProps<typeof AntigravityToolCard> = {
    tool: { id: "antigravity", name: "Antigravity" },
    isExpanded: true,
    baseUrl: "http://localhost:20128",
    apiKeys: [],
    activeProviders: [],
    hasActiveProviders: true,
    cloudEnabled: false,
  };
  const card = React.createElement(AntigravityToolCard, props);
  const store = renderDashboard(card, true);
  assert.ok(store.getByRole("heading", { name: props.tool.name }));
  assert.ok(store.getByText(storeNotice));
  assert.equal(store.queryByRole("button", { name: messages.cliTools.startMitm }), null);

  const standard = renderDashboard(card, false);
  assert.equal(standard.queryByText(storeNotice), null);
  assert.ok(standard.getByRole("button", { name: messages.cliTools.startMitm }));
});

test("Omni Sandbox replaces its configuration with the Store notice in SSR", () => {
  const tab = React.createElement(OmniSandboxTab);
  const store = renderDashboard(tab, true);
  assert.ok(store.getByText(storeNotice));
  assert.equal(store.queryByText(messages.skills.sandboxConfig), null);

  const standard = renderDashboard(tab, false);
  assert.equal(standard.queryByText(storeNotice), null);
  assert.ok(standard.getByText(messages.skills.sandboxConfig));
});

test("Embedded Services replaces the service tabs with the Store notice in SSR", () => {
  const store = renderDashboard(React.createElement(ServicesPage), true);
  assert.ok(store.getByRole("heading", { name: messages.embeddedServices.title }));
  assert.ok(store.getByText(storeNotice));
  assert.equal(store.queryAllByRole("tab").length, 0);
});

test("Traffic Inspector replaces the workspace with the Store notice in SSR", () => {
  const page = React.createElement(TrafficInspectorPageClient, { title: "Traffic Inspector" });
  const store = renderDashboard(page, true);
  const collapseList = { name: messages.trafficInspector.collapseList };
  assert.ok(store.getByRole("heading", { name: "Traffic Inspector" }));
  assert.ok(store.getByText(storeNotice));
  assert.equal(store.queryByRole("button", collapseList), null);

  const standard = renderDashboard(page, false);
  assert.equal(standard.queryByText(storeNotice), null);
  assert.ok(standard.getByRole("button", collapseList));
});

test("Skill Inspector shows the Store notice when the Sandbox tab is selected", async (t) => {
  const props: ComponentProps<typeof SkillInspectorPane> = {
    skill: {
      id: "s1",
      name: "Sample skill",
      version: "1.0.0",
      description: "Sample skill description",
      enabled: true,
      createdAt: "2026-11-19T10:00:00Z",
    },
    selectedSkillId: "s1",
    onSetMode: () => {},
    onUninstall: () => {},
  };
  const pane = React.createElement(SkillInspectorPane, props);
  const { schemaTab, sandboxTab, runTestPlaceholder } = messages.skills;
  const initial = renderDashboard(pane, true);
  assert.ok(initial.getByRole("tab", { name: schemaTab, selected: true }));
  assert.equal(initial.queryByText(storeNotice), null);

  t.mock.method(globalThis, "fetch", async () => Response.json(props.skill));
  const store = await mountDashboard(t, pane, true);
  fireEvent.click(store.getByRole("tab", { name: sandboxTab }));
  assert.ok(store.getByRole("tab", { name: sandboxTab, selected: true }));
  assert.ok(store.getByText(storeNotice));
  assert.equal(store.queryByRole("button", { name: runTestPlaceholder }), null);

  store.rerender(dashboard(pane, false));
  assert.equal(store.queryByText(storeNotice), null);
  assert.ok(store.getByRole("button", { name: runTestPlaceholder }));
});

test("Endpoint shows Store notices for Cloudflare and Tailscale after loading", async (t) => {
  const page = React.createElement(EndpointPageClient, { machineId: "" });
  const initial = renderDashboard(page, true);
  assert.equal(initial.queryByText(storeNotice), null);

  const responses: Record<string, unknown> = {
    "/api/settings": { hideEndpointNgrokTunnel: true },
    "/api/tunnels/cloudflared": {
      supported: true,
      installed: true,
      phase: "stopped",
      running: false,
    },
    "/api/tunnels/tailscale": { supported: true, installed: false, phase: "not_installed" },
  };
  t.mock.method(globalThis, "fetch", async (input: Parameters<typeof fetch>[0]) =>
    Response.json(responses[String(input)] ?? {})
  );

  const store = await mountDashboard(t, page, true);
  const endpoint = messages.endpoint;
  assert.ok(await store.findByText(endpoint.cloudflaredStoppedState));
  assert.ok(store.getByRole("button", { name: endpoint.tailscaleTitle }));
  assert.equal(store.getAllByText(storeNotice).length, 2);
  assert.equal(store.queryByRole("button", { name: endpoint.cloudflaredEnable }), null);
  assert.equal(store.queryByRole("button", { name: endpoint.tailscaleInstallAndEnable }), null);
});
