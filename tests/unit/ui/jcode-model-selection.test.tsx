import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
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

it("saves both selections from the jcode model picker", async () => {
  const provider = "test-gateway";
  const fetchMock = vi.fn(async (url: string, _init?: RequestInit) => ({
    ok: true,
    json: async () =>
      url === "/api/provider-models"
        ? {
            models: {
              [provider]: [
                { id: "fast-model", name: "Fast model" },
                { id: "coding-model", name: "Coding model" },
              ],
            },
          }
        : { success: true },
  }));
  vi.stubGlobal("fetch", fetchMock);

  render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <DefaultToolCard
        toolId="jcode"
        tool={CLI_TOOLS.jcode}
        isExpanded
        baseUrl="http://localhost:20128"
        apiKeys={[]}
        activeProviders={[{ provider }]}
        batchStatus={null}
      />
    </NextIntlClientProvider>
  );

  fireEvent.click(await screen.findByRole("button", { name: messages.cliTools.selectModel }));
  fireEvent.click(await screen.findByRole("button", { name: /fast model/i }));
  fireEvent.click(screen.getByRole("button", { name: /coding model/i }));
  fireEvent.click(screen.getByRole("button", { name: messages.common.done }));
  fireEvent.click(screen.getByRole("button", { name: messages.cliTools.saveConfig }));

  await waitFor(() => expect(screen.getByText(messages.cliTools.configurationSaved)).toBeTruthy());
  const request = fetchMock.mock.calls.find(([url]) => url === "/api/cli-tools/jcode-settings");
  expect(request?.[1]).toMatchObject({ method: "POST" });
  expect(JSON.parse(String(request?.[1]?.body))).toMatchObject({
    baseUrl: "http://localhost:20128/v1",
    model: "test-gateway/fast-model",
    models: ["test-gateway/fast-model", "test-gateway/coding-model"],
  });
});
