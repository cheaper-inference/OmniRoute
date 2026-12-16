// @vitest-environment jsdom
import React from "react";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import type { OrchestrationAttempt } from "@omniroute/open-sse/services/orchestrationRequest.ts";
import RequestLoggerOrchestration from "@/shared/components/RequestLoggerOrchestration";
import messages from "../../../src/i18n/messages/en.json";

const attempt = {
  id: "attempt-1",
  role: "reviewer",
  phase: "review",
  target: "openai/review-target",
  provider: "openai",
  model: "review-model",
  connectionRef: "masked-ref",
  configRef: null,
  requestedEffort: "high",
  effectiveEffort: "medium",
  startedAt: 1_798_000_000_000,
  endedAt: 1_798_000_000_200,
  status: 200,
  outcome: "completed",
  estimatedCostUsd: 0.000034,
  reportedUsage: {
    input_tokens: 32,
    cache_read_input_tokens: 12,
    output_tokens: 4,
    total_tokens: 36,
  },
  costUsd: null,
  pricingSource: "catalog-estimate",
} satisfies OrchestrationAttempt;

const details = (id: string) => (
  <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
    <RequestLoggerOrchestration invocationId={id} />
  </NextIntlClientProvider>
);

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("displays the exact linked trace with reported token counts and an unknown recorded price", async () => {
  const fetchTrace = vi.fn(async () =>
    Response.json({ invocationId: "combo-test", orchestrationAttempts: [attempt] })
  );
  vi.stubGlobal("fetch", fetchTrace);
  render(details("combo-test"));

  await screen.findByRole("heading", { name: "Orchestration attempts" });
  expect(fetchTrace).toHaveBeenCalledWith(
    "/api/usage/combo-trace/combo-test",
    expect.objectContaining({ cache: "no-store" })
  );
  expect(screen.getByText(/Reviewer · Review · review-model · Completed/)).toBeTruthy();
  expect(screen.getByText("Input 32 · Output 4 · Total 36 · Cache read 12")).toBeTruthy();
  expect(screen.getByText("Recorded cost").nextElementSibling?.textContent).toBe("Unknown");
});

it("hides attempts after navigation when the next trace has expired", async () => {
  const fetchTrace = vi.fn(async (url: string) =>
    url.endsWith("combo-test")
      ? Response.json({ invocationId: "combo-test", orchestrationAttempts: [attempt] })
      : new Response(null, { status: 404 })
  );
  vi.stubGlobal("fetch", fetchTrace);
  const view = render(details("combo-test"));
  await screen.findByRole("heading", { name: "Orchestration attempts" });
  view.rerender(details("combo-expired"));

  await waitFor(() => expect(fetchTrace).toHaveBeenCalledTimes(2));
  expect(screen.queryByRole("heading", { name: "Orchestration attempts" })).toBeNull();
});
