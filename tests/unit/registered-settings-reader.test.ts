import assert from "node:assert/strict";
import test from "node:test";

import {
  readRegisteredSettings,
  registerSettingsReader,
} from "../../open-sse/utils/registeredSettingsReader.ts";

const key = Symbol.for("omniroute.settingsReader");
test.beforeEach((t) => {
  const prior = Object.getOwnPropertyDescriptor(globalThis, key);
  t.after(() => {
    if (prior) Object.defineProperty(globalThis, key, prior);
    else registerSettingsReader(null);
  });
});

test("registered settings follow replacements and removal across the shared symbol", async () => {
  const first = async () => ({ enabled: true });
  registerSettingsReader(first);
  assert.equal(Object.getOwnPropertyDescriptor(globalThis, key)?.value, first);
  assert.deepEqual(await readRegisteredSettings(), { enabled: true });
  registerSettingsReader(async () => ({ enabled: false }));
  assert.deepEqual(await readRegisteredSettings(), { enabled: false });
  registerSettingsReader(null);
  assert.equal(Object.hasOwn(globalThis, key), false);
  assert.deepEqual(await readRegisteredSettings(), {});
});

test("non-callable entries fall back to empty settings while reader errors propagate", async () => {
  Object.defineProperty(globalThis, key, { value: 42, writable: true, configurable: true });
  assert.deepEqual(await readRegisteredSettings(), {});
  const failure = new Error("read failed");
  registerSettingsReader(async () => {
    throw failure;
  });
  await assert.rejects(readRegisteredSettings(), failure);
});
