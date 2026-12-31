import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import {
  MODEL_PROBE_BATCH_SIZE,
  MODEL_PROBE_TTL_MS,
} from "@/shared/contracts/modelCapabilityProbes";
import { useModelCapabilityProbes } from "@/shared/hooks/useModelCapabilityProbes";

const providers = [{ provider: "demo", id: "c1" }];
const models = Array.from({ length: MODEL_PROBE_BATCH_SIZE + 1 }, (_, i) => ({
  id: String(i),
  value: "demo/" + i,
}));
const groups = { demo: { models }, web: { isWebOperation: true, models } };

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("combines fresh failure and rate limit evidence and clears filters on close", async () => {
  const probedAt = Date.now();
  const limited = { verdict: "rate_limited", probedAt };
  const results = [
    {
      connectionId: "c1",
      model: "demo/0",
      capabilities: { chat: { verdict: "not_found", probedAt }, tools: limited },
    },
    { connectionId: "c1", model: "demo/1", capabilities: { chat: limited } },
    {
      connectionId: "c1",
      model: "demo/2",
      capabilities: { chat: { ...limited, probedAt: probedAt - MODEL_PROBE_TTL_MS } },
    },
  ];
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ results })));
  const { result, rerender } = renderHook(
    (open: boolean) => useModelCapabilityProbes(open, groups, providers),
    { initialProps: true }
  );
  await waitFor(() => expect(result.current.ready).toBe(true));
  act(() => result.current.onToggleFilter("rateLimited"));
  expect(result.current.groups).toEqual({ demo: { models: models.slice(0, 2) } });
  act(() => result.current.onToggleFilter("failed"));
  expect(result.current.groups.demo.models).toEqual([models[0]]);
  expect(result.current.getPendingTargets(false)).toEqual([]);
  act(() => result.current.onToggleFilter("failed"));
  expect(result.current.getPendingTargets(false)).toEqual([
    { connectionId: "c1", model: "demo/1" },
  ]);
  rerender(false);
  expect(result.current.filters.size).toBe(0);
  expect(result.current.hasResults).toBe(false);
  expect(result.current.groups).toBe(groups);
});

it("recovers from read and batch failures and stops sending later batches for a limited connection", async () => {
  const limited = { chat: { verdict: "rate_limited", probedAt: Date.now() } };
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockRejectedValueOnce(new Error("offline"))
    .mockResolvedValueOnce(
      Response.json({ results: [{ connectionId: "c1", model: "demo/0", capabilities: limited }] })
    );
  vi.stubGlobal("fetch", fetchMock);
  const { result } = renderHook(() => useModelCapabilityProbes(true, groups, providers));
  await waitFor(() => expect(result.current.error).toBe(true));
  const targets = result.current.getPendingTargets(true);
  expect(targets).toHaveLength(models.length);
  await act(() => result.current.detect(targets, true));
  expect(result.current.error).toBe(true);
  expect(result.current.progress).toBeNull();
  await act(() => result.current.detect(targets, true));
  expect(result.current.error).toBe(false);
  expect(result.current.progress).toBeNull();
  expect(result.current.evidenceFor("demo", "demo/0")).toEqual(limited);
  expect(fetchMock).toHaveBeenCalledTimes(3);
  expect(JSON.parse(String(fetchMock.mock.calls[2][1]?.body))).toEqual({
    targets: targets.slice(0, MODEL_PROBE_BATCH_SIZE),
    probeAudio: true,
  });
});
