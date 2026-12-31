import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { Step3EventsAndTest } from "@/app/(dashboard)/dashboard/webhooks/components/steps/Step3EventsAndTest";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  { reason: new Error("Offline"), expected: "Offline" },
  { reason: { message: "Offline" }, expected: "testFailed" },
])("shows $expected after a rejected webhook test", async ({ reason, expected }) => {
  const request = vi.fn().mockRejectedValue(reason);
  vi.stubGlobal("fetch", request);
  render(
    <Step3EventsAndTest
      webhookId="fixture"
      events={["*"]}
      enabled
      description="Sample"
      onChangeEvents={vi.fn()}
      onChangeEnabled={vi.fn()}
      onChangeDescription={vi.fn()}
      t={(key) => key}
    />
  );
  fireEvent.click(screen.getByRole("button", { name: /testWebhook/ }));
  expect(await screen.findByText(expected)).toBeTruthy();
  expect(request).toHaveBeenCalledWith("/api/webhooks/fixture/test", { method: "POST" });
});
