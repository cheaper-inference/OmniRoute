import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import DefaultToolCard from "@/app/(dashboard)/dashboard/cli-code/components/DefaultToolCard";
import messages from "@/i18n/messages/en.json";
import { CLI_TOOLS } from "@/shared/constants/cliTools";

const INSTALL_COMMAND = "npm install -g @atomgit.com/atomcode";

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});

it("the AtomCode install step shows the command alone and copies exactly that", async () => {
  const writeText = vi.fn(async (_text: string) => {});
  vi.stubGlobal("navigator", Object.assign(Object.create(navigator), { clipboard: { writeText } }));
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({ ok: true, json: async () => ({ installed: true, runnable: true }) }))
  );
  render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <DefaultToolCard
        toolId="atomcode"
        tool={CLI_TOOLS.atomcode}
        isExpanded
        baseUrl="http://localhost:20128"
        apiKeys={[]}
      />
    </NextIntlClientProvider>
  );

  // The whole text of the element is the command, so a user can also select the line and paste it.
  const command = await screen.findByText(INSTALL_COMMAND);
  expect(command.tagName).toBe("CODE");
  expect(screen.getAllByText(/npm install/)).toEqual([command]);

  const row = command.parentElement as HTMLElement;
  fireEvent.click(within(row).getByRole("button", { name: messages.cliTools.copy }));
  await waitFor(() => expect(writeText).toHaveBeenCalledWith(INSTALL_COMMAND));
});
