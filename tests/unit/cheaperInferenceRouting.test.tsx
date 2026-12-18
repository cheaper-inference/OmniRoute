// @vitest-environment node
import { beforeEach, expect, test, vi } from "vitest";

import { isSavingsOnlyConnection } from "../../open-sse/services/savingsOnlyConnection.ts";
import {
  dispatchWithProviderFailover,
  type ProviderFailoverAttemptOptions,
} from "../../src/sse/handlers/chat/providerFailover.ts";

const fixtures = vi.hoisted(() => ({
  lookup: vi.fn(),
  connection: vi.fn(),
  resolve: vi.fn(),
  gate: vi.fn(),
}));
vi.mock("@/lib/db/cheaperInferenceRoutes", () => ({ getSavingsRoute: fixtures.lookup }));
vi.mock("@/lib/db/readCache", () => ({ getCachedProviderConnectionById: fixtures.connection }));
vi.mock("@/sse/services/model", () => ({ getModelInfo: fixtures.resolve }));
vi.mock("@/sse/handlers/chat/resolvedModelPolicy.ts", () => ({
  createVisibleResolvedModelGate: () => fixtures.gate,
}));
vi.mock("@/sse/utils/logger", () => ({ warn: vi.fn(), debug: vi.fn() }));

const model = "gpt-5.5";
const provider = "cheaperinference";
const target = `${provider}/${model}`;
const approval = { provider, model, connectionId: "tested-account" };
const request = new Request("http://localhost:20128/v1/chat/completions");

beforeEach(() => {
  vi.resetAllMocks();
  fixtures.lookup.mockReturnValue(approval);
  fixtures.resolve.mockImplementation(async (id: string) =>
    id === model ? { provider: "openai", model } : { provider, model }
  );
  fixtures.connection.mockResolvedValue({ provider, isActive: true });
  fixtures.gate.mockResolvedValue(null);
});

function dispatch(
  overrides: Partial<Omit<Parameters<typeof dispatchWithProviderFailover>[0], "dispatch">> = {},
  firstResponse = Response.json({ ok: true })
) {
  const calls: Array<{ id: string; options: ProviderFailoverAttemptOptions }> = [];
  const response = dispatchWithProviderFailover({
    request,
    modelStr: model,
    apiKeyInfo: null,
    pins: {},
    savingsCandidate: true,
    ...overrides,
    dispatch: async (id, options) => {
      calls.push({ id, options });
      return calls.length === 1 ? firstResponse : Response.json({ ok: true });
    },
  });
  return response.then((result) => ({ calls, result }));
}

test("routes approved direct traffic only to the benchmarked connection and leaves streams intact", async () => {
  const stream = new Response("data: sample\n\n", {
    headers: { "content-type": "text/event-stream" },
  });
  const { calls, result } = await dispatch({}, stream);
  expect(result).toBe(stream);
  expect(result.bodyUsed).toBe(false);
  expect(fixtures.lookup).toHaveBeenCalledWith("openai", model);
  expect(fixtures.gate.mock.calls).toEqual([[[`openai/${model}`]], [[target]]]);
  expect(calls).toEqual([
    {
      id: target,
      options: {
        allowedConnectionIds: ["tested-account"],
        providerFailoverPending: true,
        authorizationContextModel: model,
        modelPinned: true,
      },
    },
  ]);
});

test("falls back to the original model only on an eligible failover, without the CI account restriction", async () => {
  const { calls } = await dispatch(
    {},
    Response.json({ error: { message: "Service unavailable" } }, { status: 503 })
  );
  expect(calls.map(({ id }) => id)).toEqual([target, model]);
  expect(calls[1].options).toEqual({ authorizationContextModel: model, fallbackAttempts: 1 });
  const denied = await dispatch({}, Response.json({ error: "forbidden" }, { status: 403 }));
  expect(denied.calls.map(({ id }) => id)).toEqual([target]);
});

test("manual pins, quotas, probes, bound sessions and other API surfaces opt out before lookup", async () => {
  for (const overrides of [
    { modelStr: `openai/${model}` },
    { pins: { forcedConnectionId: "manual" } },
    { pins: { comboLiveTest: true } },
    { pins: { managedLease: {} } },
    { pins: { boundContinuation: true } },
    { apiKeyInfo: { forcedModel: model } },
    { apiKeyInfo: { preferredConnections: ["original"] } },
    { apiKeyInfo: { allowedConnections: ["original"] } },
    { apiKeyInfo: { allowedQuotas: ["original"] } },
    { request: new Request(request, { headers: { "x-route-model": model } }) },
    { request: new Request("http://localhost:20128/v1/responses") },
    { savingsCandidate: false },
  ]) {
    const { calls } = await dispatch(overrides);
    expect(calls).toEqual([{ id: overrides.modelStr ?? model, options: {} }]);
  }
  expect(fixtures.lookup).not.toHaveBeenCalled();
});

test("missing, revoked, unavailable, remapped or unauthorized routes preserve native routing", async () => {
  for (const setup of [
    () => fixtures.lookup.mockReturnValueOnce(null),
    () => fixtures.lookup.mockReturnValueOnce(approval).mockReturnValueOnce(null),
    () => fixtures.lookup.mockReturnValueOnce({ ...approval, model: "other" }),
    () => fixtures.lookup.mockReturnValueOnce({ ...approval, provider: "other" }),
    () => fixtures.connection.mockResolvedValueOnce({ provider, isActive: false }),
    () => fixtures.connection.mockResolvedValueOnce(null),
    () => fixtures.connection.mockRejectedValueOnce(new Error("offline")),
    () => fixtures.resolve.mockResolvedValueOnce({ provider: "openai", model: "alias" }),
    () =>
      fixtures.resolve
        .mockResolvedValueOnce({ provider: "openai", model })
        .mockResolvedValueOnce({ provider: "other", model }),
    () => fixtures.gate.mockResolvedValueOnce(new Response(null, { status: 403 })),
    () =>
      fixtures.gate
        .mockResolvedValueOnce(null)
        .mockResolvedValueOnce(new Response(null, { status: 404 })),
  ]) {
    setup();
    expect((await dispatch()).calls).toEqual([{ id: model, options: {} }]);
  }
});

test("only workflow-created CI connections are excluded from automatic inference pools", () => {
  expect(isSavingsOnlyConnection({ provider, providerSpecificData: { savingsOnly: true } })).toBe(
    true
  );
  expect(isSavingsOnlyConnection({ provider, providerSpecificData: {} })).toBe(false);
  expect(
    isSavingsOnlyConnection({ provider: "openai", providerSpecificData: { savingsOnly: true } })
  ).toBe(false);
});

test("an already-ranked candidate moves to the front once and keeps the original fallback budget", async () => {
  const original = { provider: "openai", model, failoverTargets: [target, "third/" + model] };
  fixtures.resolve.mockImplementation(async (id: string) =>
    id === model ? original : { provider: id.split("/")[0], model }
  );
  const dispatched: string[] = [];
  const response = await dispatchWithProviderFailover({
    request,
    modelStr: model,
    apiKeyInfo: null,
    pins: {},
    savingsCandidate: true,
    dispatch: async (id) => {
      dispatched.push(id);
      return Response.json({ error: { message: "Service unavailable" } }, { status: 503 });
    },
  });
  expect(response.status).toBe(503);
  expect(dispatched).toEqual([target, model, "third/" + model]);
  fixtures.lookup.mockReturnValue(null);
  expect((await dispatch()).calls.map((call) => call.id)).toEqual([model]);
});
