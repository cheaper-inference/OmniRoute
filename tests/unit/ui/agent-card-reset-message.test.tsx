import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import { AgentCard } from "@/app/(dashboard)/dashboard/tools/agent-bridge/components/AgentCard";
import en from "@/i18n/messages/en.json";
import es from "@/i18n/messages/es.json";

// The real next-intl: it renders `namespace.key` when a message misses an argument.
vi.mock("next-intl", async (importOriginal) => await importOriginal());

afterEach(cleanup);

const target = {
  id: "copilot" as const,
  name: "GitHub Copilot",
  icon: "code",
  color: "#10B981",
  hosts: ["api.githubcopilot.com"],
  port: 443,
  endpointPatterns: ["/chat/completions"],
  defaultModels: [{ id: "gpt-4o", name: "GPT-4o", alias: "gpt-4o" }],
  setupTutorial: {
    steps: ["Step 1"],
    detection: { command: "which copilot", platform: "all" as const },
  },
  handler: () => Promise.resolve({ default: class {} as never }),
  riskNoticeKey: "providers.riskNotice.oauth",
  viability: "supported" as const,
};

const serverState = {
  running: true,
  port: 20128,
  certTrusted: false,
  upstreamCa: null,
  lastStartedAt: null,
  activeConns: 0,
  interceptedCount: 0,
  dnsConfigured: false,
  orphanedStateDetected: false,
};

it.each([
  ["en", en],
  ["es", es],
])("names the agent in the restore-default confirmation in %s", async (locale, messages) => {
  const text = messages.agentBridge;
  const onReset = vi.fn().mockResolvedValue(true);
  render(
    <NextIntlClientProvider
      locale={locale}
      messages={{ ...messages, compliance: {} }}
      timeZone="UTC"
    >
      <AgentCard
        target={target}
        agentState={{ agent_id: "copilot", dns_enabled: true, setup_completed: true } as never}
        serverRunning
        serverState={serverState}
        mappings={[]}
        onDnsToggle={vi.fn()}
        onMappingsSave={vi.fn()}
        onReset={onReset}
      />
    </NextIntlClientProvider>
  );

  fireEvent.click(screen.getByRole("button", { name: /GitHub Copilot/ }));
  fireEvent.click(await screen.findByRole("button", { name: text.resetAgent }));
  fireEvent.click(screen.getByRole("button", { name: text.confirm }));

  const alert = (await screen.findByRole("button", { name: messages.common.close })).parentElement;
  expect(alert?.textContent).toContain(text.resetDone.replace("{agent}", "GitHub Copilot"));
  expect(onReset).toHaveBeenCalledWith("copilot");
});
