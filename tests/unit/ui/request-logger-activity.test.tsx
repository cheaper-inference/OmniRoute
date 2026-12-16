// @vitest-environment jsdom
import React from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import type {
  ActivityAttempt,
  OrchestrationActivitySnapshot,
} from "@omniroute/open-sse/services/orchestrationActivityTypes.ts";
import RequestLoggerActivity from "@/shared/components/RequestLoggerActivity";
import messages from "../../../src/i18n/messages/en.json";

const now = 1_798_000_000_000;
const reviewer: ActivityAttempt = {
  id: "activity-attempt-1",
  role: "reviewer",
  phase: "review",
  target: "review-target",
  provider: "antigravity",
  model: "reviewer-model",
  connectionRef: "masked-connection",
  effort: {
    requestedEffort: "high",
    effectiveEffort: "medium",
    serializedEffort: { parameter: "output_config.effort", value: "medium" },
  },
  retryOrdinal: 0,
  startedAt: now,
  headersAt: now + 5,
  endedAt: now + 200,
  status: 200,
  outcome: "completed",
  reservationState: "settled",
  cacheControl: "unsupported",
  cacheReadEvidence: "zero",
  usage: {
    inputTokens: 40,
    outputTokens: 10,
    cacheReadTokens: 0,
    cacheWriteTokens: null,
    reasoningTokens: null,
  },
  estimatedCostUsd: 0.128,
  costUsd: null,
  pricingSource: null,
};
const snapshot: OrchestrationActivitySnapshot = {
  scope: {
    id: "activity-binding-1",
    kind: "binding",
    state: "active",
    mode: "native-prompt-enforcement",
    deadlineAt: now + 1_200,
    maxUpstreamCalls: 7,
    maxConcurrentAttempts: 2,
    maxEstimatedCostUsd: 1,
    attemptsConsumed: 2,
    attemptsReserved: 0,
    activeLeases: 0,
    knownCostAttempts: 0,
    knownCostUsd: null,
    unknownCostAttempts: 2,
    outstandingEstimateUsd: 0.128,
  },
  requests: [
    {
      id: "request-1",
      actorRef: "masked-reviewer",
      parentActorRef: "masked-planner",
      correlationSource: "native-prompt",
      parentageSource: "observed-header",
      profileId: "profile-1",
      profileRevision: 1,
      policyRevision: 1,
      requestClass: "subagent",
      route: "review-route",
      requestLimits: { maxUpstreamCalls: 5, maxEstimatedCostUsd: 0.5 },
      startedAt: now,
      endedAt: now + 200,
      status: 200,
      outcome: "completed",
      gatewayCache: "bypassed",
      attempts: [
        reviewer,
        { ...reviewer, id: "activity-attempt-2", cacheReadEvidence: "unreported", usage: null },
      ],
    },
  ],
  coverage: {
    requests: 1,
    attempts: 2,
    knownUsageAttempts: 1,
    knownCostAttempts: 0,
    knownUsage: {
      inputTokens: 40,
      outputTokens: 10,
      cacheReadTokens: 0,
      cacheWriteTokens: null,
      reasoningTokens: null,
    },
    knownCostUsd: null,
  },
  serverTime: now + 400,
  updatedAt: now + 200,
  nextCursor: null,
  attemptsTruncated: false,
};

function activity(id = "request-1") {
  return (
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <RequestLoggerActivity requestId={id} />
    </NextIntlClientProvider>
  );
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("distinguishes reported cache zero, unavailable controls, unknown usage and actual wire effort", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json(snapshot))
  );
  render(activity());
  await screen.findByText(/Last checked/);
  expect(screen.getByText("Known input tokens").nextElementSibling?.textContent).toBe("40");
  expect(screen.getByText("Usage coverage").nextElementSibling?.textContent).toBe(
    "1 of 2 attempts"
  );
  expect(screen.getByText("Shared attempts used").nextElementSibling?.textContent).toBe("2 of 7");
  expect(screen.getByText(/Observed parent.*masked-planner/)).toBeTruthy();
  expect(screen.getByText("Reported zero")).toBeTruthy();
  expect(screen.getByText("Unreported")).toBeTruthy();
  expect(screen.getAllByText("Unsupported")).toHaveLength(2);
  expect(screen.getAllByText("output_config.effort = medium")).toHaveLength(2);
  expect(screen.getAllByText("Provider-reported effort")[0]?.nextElementSibling?.textContent).toBe(
    "Unknown"
  );
});

it("aborts a hidden page's refresh, marks earlier data stale, and clears data when access expires", async () => {
  const first = vi.fn(async () => Response.json(snapshot));
  let pending: AbortSignal | undefined;
  let hidden = false;
  vi.spyOn(document, "hidden", "get").mockImplementation(() => hidden);
  const fetchActivity = vi
    .fn<(input: string, options: RequestInit) => Promise<Response>>()
    .mockImplementationOnce(first)
    .mockImplementationOnce(async (_url, options) => {
      pending = options.signal ?? undefined;
      return new Promise((_, reject) =>
        pending?.addEventListener("abort", () => reject(pending?.reason), { once: true })
      );
    })
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(new Response(null, { status: 404 }));
  vi.stubGlobal("fetch", fetchActivity);
  const panel = render(activity());
  await screen.findByText(/Last checked/);
  act(() => document.dispatchEvent(new Event("visibilitychange")));
  expect(fetchActivity).toHaveBeenCalledTimes(2);
  hidden = true;
  act(() => document.dispatchEvent(new Event("visibilitychange")));
  expect(pending?.aborted).toBe(true);
  expect(screen.getByRole("status").textContent).toMatch(/Updates paused/);
  expect(fetchActivity).toHaveBeenCalledTimes(2);
  hidden = false;
  act(() => document.dispatchEvent(new Event("visibilitychange")));
  await screen.findByText(/Could not refresh activity/);
  expect(screen.getByText(/Observed parent.*masked-planner/)).toBeTruthy();
  panel.rerender(activity("request-unavailable"));
  await screen.findByText(/Activity is unavailable/);
  expect(screen.queryByText(/Observed parent.*masked-planner/)).toBeNull();
});
