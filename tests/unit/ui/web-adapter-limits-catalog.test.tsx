import React from "react";
import { render, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import en from "../../../src/i18n/messages/en.json";
import ModelCatalogTable from "../../../src/app/(dashboard)/dashboard/models/ModelCatalogTable";
import { flattenCatalog } from "../../../src/app/(dashboard)/dashboard/models/modelCatalogUtils";

vi.unmock("next-intl");
vi.mock("@/shared/components/ProviderIcon", () => ({ default: () => null }));
const { NextIntlClientProvider } = await import("next-intl");

const labels = {
  provider: "Provider",
  model: "Model",
  type: "Type",
  capabilities: "Capabilities",
  context: "Context",
  output: "Output",
  flags: "Flags",
  custom: "Custom",
  free: "Free",
};

test("the dashboard shows local adapter bounds apart from context tokens", () => {
  const rows = flattenCatalog({
    "chatgpt-web": {
      provider: "ChatGPT Web",
      models: [
        {
          id: "chatgpt-web/gpt-6-thinking",
          name: "ChatGPT example",
          context_length: 128_000,
          account_context_window: null,
          adapter_limits: {
            max_prepared_prompt_characters: 24_000,
            max_attachments: 10,
            attachment_scope: "request_history",
          },
        },
      ],
    },
    gweb: {
      provider: "Gemini Web",
      models: [
        {
          id: "gweb/helium",
          name: "Gemini example",
          context_length: 1_048_576,
          account_context_window: null,
          adapter_limits: { max_attachments: 10, attachment_scope: "last_user_message" },
        },
      ],
    },
    openai: {
      provider: "OpenAI",
      models: [{ id: "openai/gpt-4o", name: "API example", context_length: 128_000 }],
    },
  });
  render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={en}>
      <ModelCatalogTable
        rows={rows}
        sortField="provider"
        sortDirection="asc"
        onSort={vi.fn()}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
        page={1}
        pageCount={1}
        startIndex={0}
        totalCount={rows.length}
        loading={false}
        error={false}
        labels={labels}
      />
    </NextIntlClientProvider>
  );
  const chatgpt = within(screen.getByRole("row", { name: /ChatGPT example/ }));
  const gemini = within(screen.getByRole("row", { name: /Gemini example/ }));
  const unrelated = within(screen.getByRole("row", { name: /API example/ }));
  expect(chatgpt.getByText("128,000")).toBeTruthy();
  expect(chatgpt.getByText("24,000 UTF-16 code units per prepared prompt")).toBeTruthy();
  expect(chatgpt.getByText("10 attachments across the submitted history")).toBeTruthy();
  expect(chatgpt.getByText("Account context unknown")).toBeTruthy();
  expect(gemini.getByText("1,048,576")).toBeTruthy();
  expect(gemini.getByText("10 attachments on the latest user turn")).toBeTruthy();
  expect(gemini.getByText("Account context unknown")).toBeTruthy();
  expect(unrelated.getByText("128,000")).toBeTruthy();
  expect(unrelated.queryByText(/per prepared prompt|across the submitted history/)).toBeNull();
  expect(gemini.queryByText(/per prepared prompt|across the submitted history/)).toBeNull();
  expect(unrelated.queryByText("Account context unknown")).toBeNull();
});
