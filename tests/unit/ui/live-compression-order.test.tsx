// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useLiveCompression } from "@/hooks/useLiveCompression";
import type { WsEventPayload } from "@/hooks/useLiveDashboard";
import type { CompressionCompletedPayload, CompressionStepPayload } from "@/lib/events/types";

let receive: (event: WsEventPayload) => void;
vi.mock("@/hooks/useLiveDashboard", () => ({
  useLiveDashboard({ onEvent }: { onEvent: typeof receive }) {
    receive = onEvent;
    return { connection: { isConnected: true }, reconnect: vi.fn() };
  },
}));

afterEach(cleanup);

function completed(requestId: string): CompressionCompletedPayload {
  return {
    requestId,
    comboId: null,
    mode: "stacked",
    originalTokens: 100,
    compressedTokens: 60,
    savingsPercent: 40,
    engineBreakdown: [],
    timestamp: 1000,
  };
}

function emit(event: string, data: unknown, channel: WsEventPayload["channel"] = "compression") {
  act(() => receive({ channel, event, data, timestamp: 1000 }));
}

it("keeps a streaming run visible when another request finishes first", () => {
  const { result } = renderHook(() => useLiveCompression());
  expect(result.current.lastRun).toBeNull();
  const step: CompressionStepPayload = {
    ...completed("live"),
    stepIndex: 0,
    totalSteps: 1,
    engine: "rtk",
    state: "running",
    compressedTokens: 100,
    savingsPercent: 0,
  };
  emit("compression.step", step);
  expect(result.current.lastRun).toMatchObject({ requestId: "live", compressedTokens: 100 });
  expect(result.current.getRunById("live")).toBeUndefined();
  emit("compression.completed", completed("older"));
  expect(result.current.lastRun?.requestId).toBe("live");
  expect(result.current.runs.map((run) => run.requestId)).toEqual(["older"]);
  emit("compression.completed", completed("live"));
  expect(result.current.lastRun).toBe(result.current.runs[0]);
  expect(result.current.lastRun).toMatchObject({ requestId: "live", compressedTokens: 60 });
  expect(result.current.getRunById("older")).toBe(result.current.runs[1]);
  expect(result.current.getRunById("missing")).toBeUndefined();
});

it("ignores completions on unrelated channels and unknown compression events", () => {
  const { result } = renderHook(() => useLiveCompression());
  emit("compression.completed", completed("wrong"), "requests");
  emit("compression.pending", completed("pending"));
  expect(result.current.runs).toEqual([]);
  expect(result.current.lastRun).toBeNull();
});
