import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { MuxServiceTab } from "@/app/(dashboard)/dashboard/providers/services/tabs/MuxServiceTab";
import { BifrostServiceTab } from "@/app/(dashboard)/dashboard/providers/services/tabs/BifrostServiceTab";
import { SingboxServiceTab } from "@/app/(dashboard)/dashboard/providers/services/tabs/SingboxServiceTab";
import { LlmlinguaServiceTab } from "@/app/(dashboard)/dashboard/providers/services/tabs/LlmlinguaServiceTab";
vi.mock("@/app/(dashboard)/dashboard/providers/services/components/ServiceStatusCard", () => ({
  ServiceStatusCard: ({ name }: { name: string }) => <span>ServiceStatusCard:{name}</span>,
}));
vi.mock(
  "@/app/(dashboard)/dashboard/providers/services/components/ServiceLifecycleButtons",
  () => ({
    ServiceLifecycleButtons: ({ name }: { name: string }) => (
      <span>ServiceLifecycleButtons:{name}</span>
    ),
  })
);
vi.mock("@/app/(dashboard)/dashboard/providers/services/components/AutoStartToggle", () => ({
  AutoStartToggle: ({ name }: { name: string }) => <span>AutoStartToggle:{name}</span>,
}));
vi.mock(
  "@/app/(dashboard)/dashboard/providers/services/components/AutoRestartAdoptedToggle",
  () => ({
    AutoRestartAdoptedToggle: ({ name }: { name: string }) => (
      <span>AutoRestartAdoptedToggle:{name}</span>
    ),
  })
);
vi.mock("@/app/(dashboard)/dashboard/providers/services/components/ServiceLogsPanel", () => ({
  ServiceLogsPanel: ({ name }: { name: string }) => <span>ServiceLogsPanel:{name}</span>,
}));
it.each([
  ["mux", MuxServiceTab],
  ["bifrost", BifrostServiceTab],
  ["singbox", SingboxServiceTab],
  ["llmlingua", LlmlinguaServiceTab],
] as const)("renders the controls in order for %s", (name, Tab) => {
  const markup = renderToStaticMarkup(<Tab />);
  expect(markup.match(/\w+:\w+/g)).toEqual([
    `ServiceStatusCard:${name}`,
    `ServiceLifecycleButtons:${name}`,
    `AutoStartToggle:${name}`,
    `AutoRestartAdoptedToggle:${name}`,
    `ServiceLogsPanel:${name}`,
  ]);
});
