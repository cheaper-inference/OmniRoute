import { cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import DefaultToolCard from "@/app/(dashboard)/dashboard/cli-code/components/DefaultToolCard";
import messages from "@/i18n/messages/en.json";
import { CLI_TOOLS } from "@/shared/constants/cliTools";

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});

it("the Crush card shows its setup steps and the base URL note, not Coming soon", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({ ok: true, json: async () => ({ installed: true, runnable: true }) }))
  );

  render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <DefaultToolCard
        toolId="crush"
        tool={CLI_TOOLS.crush}
        isExpanded
        baseUrl="http://localhost:20128"
        apiKeys={[]}
        activeProviders={[]}
        batchStatus={null}
      />
    </NextIntlClientProvider>
  );

  expect(await screen.findByText(messages.cliTools.guides.crush.steps["1"].title)).toBeTruthy();
  expect(screen.getByText(/omniroute setup-crush/)).toBeTruthy();
  expect(screen.getByText("http://localhost:20128/v1")).toBeTruthy();
  expect(screen.getByText(messages.cliTools.guides.crush.notes["0"])).toBeTruthy();
  expect(screen.queryByText(messages.cliTools.comingSoon)).toBeNull();
});
