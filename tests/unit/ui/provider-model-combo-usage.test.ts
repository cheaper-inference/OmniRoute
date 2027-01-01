import assert from "node:assert/strict";
import test from "node:test";
import { act, cleanup, renderHook } from "@testing-library/react";
import { JSDOM } from "jsdom";

import { useModelComboUsage } from "../../../src/app/(dashboard)/dashboard/providers/[id]/hooks/useModelComboUsage.ts";

test.beforeEach(() => {
  const { window } = new JSDOM();
  Object.assign(globalThis, { window, document: window.document });
});
test.afterEach(() => {
  cleanup();
  window.close();
  Reflect.deleteProperty(globalThis, "window");
  Reflect.deleteProperty(globalThis, "document");
});

function catalog(providerId: string, name: string, status = 200) {
  const step = { kind: "model", providerId, model: "prefix/group/model" };
  return Response.json(
    {
      combos: [
        null,
        { name: " ", models: [step] },
        { name, models: [null, { ...step, model: 42 }, { ...step, model: "" }, step, step] },
        { name: "Backup", models: [step] },
      ],
    },
    { status }
  );
}

test("late combo badges cannot replace the current provider's valid model references", async (t) => {
  const old = Promise.withResolvers<Response>();
  const request = t.mock.method(globalThis, "fetch", async () => catalog("second", " Primary "));
  request.mock.mockImplementationOnce(() => old.promise);
  const { result, rerender } = renderHook((id: string) => useModelComboUsage(id), {
    initialProps: "",
  });
  assert.equal(request.mock.callCount(), 0);
  rerender("first");
  await act(async () => {
    rerender("second");
  });
  assert.equal(request.mock.callCount(), 2);
  assert.deepEqual(result.current, { "group/model": ["Primary", "Backup"] });

  await act(async () => {
    old.resolve(catalog("first", "Old"));
  });
  assert.deepEqual(result.current, { "group/model": ["Primary", "Backup"] });
});

for (const failure of ["HTTP error", "invalid JSON"]) {
  test("keeps badges empty on " + failure, async (t) => {
    const response =
      failure === "HTTP error" ? catalog("demo", "Unavailable", 503) : new Response("invalid");
    const request = t.mock.method(globalThis, "fetch", async () => response);
    const { result } = renderHook(() => useModelComboUsage("demo"));
    await act(async () => {
      await request.mock.calls[0].result;
    });
    assert.deepEqual(request.mock.calls[0].arguments, ["/api/combos", { cache: "no-store" }]);
    assert.deepEqual(result.current, {});
  });
}
