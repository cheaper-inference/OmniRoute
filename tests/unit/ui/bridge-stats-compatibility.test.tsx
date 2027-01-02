// @vitest-environment jsdom
import React from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ModalityBridgeStatsRow from "@/app/(dashboard)/dashboard/settings/components/modalityBridge/ModalityBridgeStatsRow";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const legacy = { bridged: 3, failures: 2, cacheHits: 1, lastUsedAt: null };

it("derives attempts, successes and total latency from a legacy average", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(Response.json({ audio: { ...legacy, averageLatencyMs: 12 } }))
  );
  const view = render(<ModalityBridgeStatsRow kind="audio" />);
  await view.findByText("5 requestlogger.attempts");
  view.getByText("3 modalityBridgeStatsBridged");
  view.getByText("trafficInspector.timingTotalLatency: 60 ms");
  view.getByText("avgLatency: 12 ms");
});

it.each([
  [{ totalLatencyMs: 80 }, "80 ms"],
  [{ totalLatencyMs: 0 }, "—"],
  [{ totalLatencyMs: 0, latencySamples: 1 }, "0 ms"],
  [{ totalLatencyMs: 80, latencySamples: -2 }, "—"],
] as const)("distinguishes unsampled and recorded latency for %j", async (timing, expected) => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(Response.json({ audio: { ...legacy, ...timing } }))
  );
  const view = render(<ModalityBridgeStatsRow kind="audio" />);
  await view.findByText(`trafficInspector.timingTotalLatency: ${expected}`);
});

it.each([
  { video: null },
  { video: { ...legacy, lastUsedAt: 42 } },
  { video: { ...legacy, failures: "2" } },
  { video: { ...legacy, bridged: null } },
  { video: { ...legacy, cacheHits: false } },
  null,
])("clears previous counters when switching to an invalid response %j", async (payload) => {
  const request = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ audio: legacy }))
    .mockResolvedValueOnce(
      payload === null ? new Response(null, { status: 503 }) : Response.json(payload)
    );
  vi.stubGlobal("fetch", request);
  const view = render(<ModalityBridgeStatsRow kind="audio" />);
  await view.findByText("3 modalityBridgeStatsBridged");
  await act(async () => {
    view.rerender(<ModalityBridgeStatsRow kind="video" />);
  });
  expect(request).toHaveBeenCalledTimes(2);
  expect(view.container.childElementCount).toBe(0);
});
