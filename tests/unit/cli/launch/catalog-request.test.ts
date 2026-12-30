import assert from "node:assert/strict";
import test from "node:test";

import {
  catalogViewStep,
  connectedProvidersFrom,
  requestConnectedProviders,
} from "../../../../bin/cli/launch/core/pipeline/catalog-view.mjs";

test("catalog with no matching models gives an actionable error even with --all-models", async () => {
  const requests: string[] = [];
  const launch = {
    tool: "sample",
    flags: { allModels: true },
    adapter: {
      capabilities: {
        modelList: { view: { name: "chat", filter: { includeIds: ["sample/missing"] } } },
      },
    },
    deps: {},
    doFetch: async (url: string) => {
      requests.push(new URL(url).pathname);
      return Response.json({ data: [{ id: "sample/present", owned_by: "sample" }] });
    },
  };
  await assert.rejects(catalogViewStep(launch, { session: {} }, "https://example.invalid"), {
    code: "NoProviders",
    message: /no catalog model fits sample .*view chat/,
    hint: /connect a provider.*omniroute setup/,
  });
  assert.deepEqual(requests, ["/v1/models"]);
});

test("connected providers without a failure reason produce one fallback warning", async () => {
  const warnings: string[] = [];
  const request = { result: Promise.resolve({ ok: true, value: { ok: false } }) };
  const providers = await connectedProvidersFrom(request, (message: string) =>
    warnings.push(message)
  );
  assert.equal(providers, undefined);
  assert.deepEqual(warnings, ["connected providers unknown; showing every catalog model"]);
});

for (const mode of ["no signal", "caller abort", "catalog abort"]) {
  test("connected providers cancellation with " + mode, async () => {
    const caller = new AbortController();
    const signals: AbortSignal[] = [];
    const request = requestConnectedProviders({
      flags: {},
      rootUrl: "https://example.invalid",
      token: "",
      deps: {
        fetchConnectedProviders: ({ fetch }: { fetch: typeof globalThis.fetch }) =>
          mode === "no signal"
            ? fetch("https://example.invalid")
            : fetch("https://example.invalid", { signal: caller.signal }),
      },
      doFetch: (_url: string, init: RequestInit) => {
        const signal = init.signal;
        assert.ok(signal);
        signals.push(signal);
        return new Promise((_resolve, reject) => {
          signal.addEventListener("abort", () => reject(signal.reason), { once: true });
        });
      },
    });
    assert.ok(request);
    assert.equal(signals.length, 1);
    assert.equal(signals[0].aborted, false);
    if (mode === "caller abort") caller.abort();
    else request.cancel();
    assert.equal(signals[0].aborted, true);
    assert.equal(caller.signal.aborted, mode === "caller abort");
    const result = await request.result;
    assert.equal(result.ok, false);
    assert.equal(result.error, signals[0].reason);
  });
}
