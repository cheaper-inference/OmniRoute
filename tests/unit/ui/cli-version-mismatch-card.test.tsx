// CLI_VERSION_MISMATCH_BADGE card side: the runtime Notice lists both copies and the warning only
// when the status carries them. A status without the new keys (flag off) renders as before.
import { cleanup, render, screen, waitFor } from "@testing-library/react";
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

const baseStatus = {
  installed: true,
  runnable: true,
  version: "2.4.5",
  commandPath: "/usr/bin/opencode",
  configPath: "/home/u/.config/opencode/opencode.json",
};

async function renderCard(status: Record<string, unknown>) {
  const fetchMock = vi.fn(async (url: string) => ({
    ok: true,
    json: async () => (url.startsWith("/api/cli-tools/runtime/") ? status : {}),
  }));
  vi.stubGlobal("fetch", fetchMock);
  render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <DefaultToolCard
        toolId="opencode"
        tool={CLI_TOOLS.opencode}
        isExpanded
        baseUrl="http://localhost:20128"
        apiKeys={[]}
        activeProviders={[]}
        batchStatus={null}
      />
    </NextIntlClientProvider>
  );
  await waitFor(() => expect(screen.getByText(messages.cliTools.cliRuntimeDetected)).toBeTruthy());
}

it("a status with two differing copies lists both and shows the warning", async () => {
  await renderCard({
    ...baseStatus,
    copies: [
      { path: "/usr/bin/opencode", version: "2.4.5" },
      { path: "/home/u/.opencode/bin/opencode", version: "2.4.1" },
    ],
    versionMismatch: true,
  });
  expect(screen.getByText("/usr/bin/opencode", { selector: "code" })).toBeTruthy();
  expect(screen.getByText("/home/u/.opencode/bin/opencode", { selector: "code" })).toBeTruthy();
  expect(screen.getByText(messages.cliTools.cliVersionMismatch)).toBeTruthy();
});

it("two copies with the same version are listed without the warning", async () => {
  await renderCard({
    ...baseStatus,
    copies: [
      { path: "/usr/bin/opencode", version: "2.4.5" },
      { path: "/home/u/.opencode/bin/opencode", version: "2.4.5" },
    ],
    versionMismatch: false,
  });
  expect(screen.getByText("/home/u/.opencode/bin/opencode", { selector: "code" })).toBeTruthy();
  expect(screen.queryByText(messages.cliTools.cliVersionMismatch)).toBeNull();
});

it("a status without the new keys (flag off) renders the old card", async () => {
  await renderCard(baseStatus);
  expect(screen.getByText("/usr/bin/opencode", { selector: "code" })).toBeTruthy();
  expect(screen.queryByText(messages.cliTools.cliVersionMismatch)).toBeNull();
  expect(screen.queryAllByText(/Binary/).length).toBe(1);
});
