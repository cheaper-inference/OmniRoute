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

function stubFetch(runtime: Record<string, unknown>) {
  const fetchMock = vi.fn(async (url: string, _init?: RequestInit) => ({
    ok: true,
    json: async () => {
      if (url === "/api/cli-tools/runtime/opencode") return runtime;
      if (url === "/api/provider-models") return { models: { gw: [{ id: "m1", name: "M1" }] } };
      return { success: true };
    },
  }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function renderCard(batchStatus: unknown = null) {
  return render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <DefaultToolCard
        toolId="opencode"
        tool={CLI_TOOLS.opencode}
        isExpanded
        baseUrl="http://localhost:20128"
        apiKeys={[]}
        activeProviders={[{ provider: "gw" }]}
        batchStatus={batchStatus as never}
      />
    </NextIntlClientProvider>
  );
}

async function pickModelAndSave() {
  fireEvent.click(await screen.findByRole("button", { name: messages.cliTools.selectModel }));
  fireEvent.click(await screen.findByRole("button", { name: /m1/i }));
  fireEvent.click(screen.getByRole("button", { name: messages.common.done }));
  fireEvent.click(screen.getByRole("button", { name: messages.cliTools.saveConfig }));
  await waitFor(() => expect(screen.getByText(messages.cliTools.configurationSaved)).toBeTruthy());
}

it("an OpenCode 2.x runtime version makes the card save with that version and show the v2 block only", async () => {
  const fetchMock = stubFetch({ installed: true, runnable: true, version: "opencode 2.4.5" });
  const { container } = renderCard();

  await pickModelAndSave();

  const request = fetchMock.mock.calls.find(
    ([url]) => url === "/api/cli-tools/guide-settings/opencode"
  );
  expect(JSON.parse(String(request?.[1]?.body))).toMatchObject({
    opencodeVersion: "opencode 2.4.5",
  });
  const preview = container.querySelector("pre")?.textContent ?? "";
  expect(preview).toContain('"providers"');
  expect(preview).toContain("@opencode/ai/providers/openai-compatible");
  expect(preview).not.toContain('"provider"');
  expect(preview).not.toContain("@ai-sdk/openai-compatible");
});

it("the batch status version is used before the runtime check answers", async () => {
  stubFetch({ installed: true, runnable: true });
  const { container } = renderCard({
    detection: { installed: true, runnable: true, version: "2.4.5" },
  });

  await pickModelAndSave();

  expect(container.querySelector("pre")?.textContent ?? "").not.toContain('"provider"');
});

it("an OpenCode 1.x or unknown version keeps the dual-written preview and saves no usable version", async () => {
  for (const version of ["1.18.30", undefined]) {
    const fetchMock = stubFetch({ installed: true, runnable: true, version });
    const { container, unmount } = renderCard();

    await pickModelAndSave();

    const request = fetchMock.mock.calls.find(
      ([url]) => url === "/api/cli-tools/guide-settings/opencode"
    );
    expect(JSON.parse(String(request?.[1]?.body)).opencodeVersion ?? null).toBe(version ?? null);
    const preview = container.querySelector("pre")?.textContent ?? "";
    expect(preview).toContain('"provider"');
    expect(preview).toContain("@ai-sdk/openai-compatible");
    expect(preview).toContain("@opencode-ai/ai/providers/openai-compatible");
    unmount();
    cleanup();
    localStorage.clear();
  }
});
