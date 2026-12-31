import assert from "node:assert/strict";
import test from "node:test";

import {
  readConfiguredOnlyPreference,
  readProviderDisplayModePreference,
  writeConfiguredOnlyPreference,
  writeProviderDisplayModePreference,
} from "../../../src/app/(dashboard)/dashboard/providers/providerPageStorage.ts";

for (const scenario of ["missing", "blocked"] as const) {
  test(`provider filters use safe defaults when browser storage is ${scenario}`, (t) => {
    const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
    t.after(() => {
      if (original) Object.defineProperty(globalThis, "localStorage", original);
      else Reflect.deleteProperty(globalThis, "localStorage");
    });
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      get() {
        if (scenario === "blocked") throw new DOMException("Storage unavailable", "SecurityError");
        return undefined;
      },
    });
    assert.equal(readConfiguredOnlyPreference(), false);
    assert.equal(readProviderDisplayModePreference(), "all");
    writeConfiguredOnlyPreference(true);
    writeProviderDisplayModePreference("compact");
    assert.equal(readConfiguredOnlyPreference(), false);
    assert.equal(readProviderDisplayModePreference(), "all");
  });
}
