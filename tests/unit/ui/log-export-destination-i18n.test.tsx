import { cleanup, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import { DestinationFormModal } from "@/app/(dashboard)/dashboard/log-export/components/DestinationFormModal";
import en from "@/i18n/messages/en.json";
import { describeLogExportDestinationTypes } from "@/lib/logExport/registry";

// The real next-intl, so the dialog reads the catalog of the provider below.
vi.mock("next-intl", async (importOriginal) => await importOriginal());

afterEach(cleanup);

const types = describeLogExportDestinationTypes().filter(({ id }) => id === "bigquery");
const destination = {
  id: "destination-1",
  name: "Warehouse",
  type: "bigquery",
  enabled: true,
  // The API returns this marker in place of a stored secret.
  config: { serviceAccountJson: "__stored__" },
  batchSize: 500,
  includeBodies: true,
  maxBodyBytes: 1000,
  maxRowsPerRun: 1000,
};

// A stand-in for a translated catalog: every logExport text is wrapped in « ».
const translated = {
  ...en,
  compliance: {},
  common: { ...en.common, cancel: `«${en.common.cancel}»` },
  logExport: Object.fromEntries(
    Object.entries(en.logExport).map(([key, value]) => [key, `«${value}»`])
  ),
};

function dialogText(editing: unknown) {
  render(
    <NextIntlClientProvider locale="en" messages={translated} timeZone="UTC">
      <DestinationFormModal
        open
        types={types}
        editing={editing as never}
        saving={false}
        error={null}
        onClose={() => {}}
        onSubmit={() => {}}
      />
    </NextIntlClientProvider>
  );
  const dialog = document.querySelector('[role="dialog"]');
  const placeholders = Array.from(dialog?.querySelectorAll("[placeholder]") ?? []).map((node) =>
    node.getAttribute("placeholder")
  );
  return [dialog?.textContent, ...placeholders].join("\n");
}

const shared = [
  "Name",
  "Production warehouse",
  "Destination type",
  "Batch size",
  "Rows per cursor batch",
  "Max rows per run",
  "Caps a single hourly run",
  "Export prompts and responses",
  "Enabled — include in the hourly export",
  "Cancel",
];

it.each([
  ["add", null, ["Add export destination", "Create destination"]],
  [
    "edit",
    destination,
    [
      "Edit export destination",
      "Save changes",
      "Leave blank to keep the stored value",
      "Max payload bytes per field",
      "Longer payloads are truncated, not dropped",
    ],
  ],
])("takes the %s destination dialog from the message catalog", (_mode, editing, own) => {
  const text = dialogText(editing);
  expect([...shared, ...own].filter((copy) => !text.includes(`«${copy}»`))).toEqual([]);
});

it("translates the prompts-and-responses notice as one sentence block", () => {
  expect(dialogText(destination)).toMatch(
    /«Ships the request and response payloads [^»]+ carry none\.»/
  );
});
