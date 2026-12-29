import assert from "node:assert/strict";
import test from "node:test";

import {
  getRegisteredDotHooshModelResolver,
  registerDotHooshModelResolver,
  type DotHooshModelResolver,
} from "../../open-sse/utils/registeredDotHooshModelResolver.ts";

test("the process-wide DotHoosh resolver supports replacement and removal", async (t) => {
  const key = Symbol.for("omniroute.dothooshModelResolver");
  const original = Object.getOwnPropertyDescriptor(globalThis, key);
  t.after(() => {
    if (original) Object.defineProperty(globalThis, key, original);
    else Reflect.deleteProperty(globalThis, key);
  });
  Object.defineProperty(globalThis, key, { value: 42, configurable: true, writable: true });
  assert.equal(getRegisteredDotHooshModelResolver(), null);
  const lookup: DotHooshModelResolver = async (model, connectionId) =>
    model === "example" && connectionId === "first" ? { supportsVision: true } : undefined;
  registerDotHooshModelResolver(lookup);
  const registered = getRegisteredDotHooshModelResolver();
  assert.equal(registered, lookup);
  assert.deepEqual(await registered("example", "first"), { supportsVision: true });
  assert.equal(await registered("example", null), undefined);
  const replacement: DotHooshModelResolver = async () => undefined;
  registerDotHooshModelResolver(replacement);
  assert.equal(getRegisteredDotHooshModelResolver(), replacement);
  registerDotHooshModelResolver(null);
  assert.equal(getRegisteredDotHooshModelResolver(), null);
  assert.equal(Object.hasOwn(globalThis, key), false);
});
