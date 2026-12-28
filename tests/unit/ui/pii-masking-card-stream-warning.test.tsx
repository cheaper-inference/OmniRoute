// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import PiiMaskingCard from "@/app/(dashboard)/dashboard/settings/components/PiiMaskingCard";

const SETTINGS = {
  requestMaskingEnabled: false,
  responseSanitizationEnabled: true,
  enabledTypes: null,
  customPatterns: [],
  stats: { since: "2026-12-25T00:00:00.000Z", total: 0, request: {}, response: {} },
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  { masksInStream: false, warnings: 1 },
  { masksInStream: true, warnings: 0 },
])("shows $warnings stream warning(s) when masksInStream is $masksInStream", async (result) => {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>(async (url) =>
      url === "/api/settings/pii/test"
        ? Response.json({
            count: 1,
            preview: "id [CUSTOM_REDACTED] ok",
            masksInStream: result.masksInStream,
          })
        : Response.json(SETTINGS)
    )
  );
  render(<PiiMaskingCard />);
  fireEvent.change(await screen.findByLabelText("Pattern"), { target: { value: "CORP-\\d+" } });
  fireEvent.click(screen.getByRole("button", { name: "Test" }));
  await screen.findByText("id [CUSTOM_REDACTED] ok");
  expect(screen.queryAllByText(/^In a streamed reply/)).toHaveLength(result.warnings);
});
