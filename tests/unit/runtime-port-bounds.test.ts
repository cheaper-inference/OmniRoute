import assert from "node:assert/strict";
import test from "node:test";

import { getRuntimePorts } from "../../src/lib/runtime/ports.ts";

const keys = ["OMNIROUTE_PORT", "PORT", "API_PORT", "DASHBOARD_PORT"] as const;

function readPorts(values: Partial<Record<(typeof keys)[number], string>>) {
  const saved = keys.map((key) => [key, process.env[key]] as const);
  try {
    for (const key of keys) delete process.env[key];
    Object.assign(process.env, values);
    return getRuntimePorts();
  } finally {
    for (const [key, value] of saved) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

test("independent listeners accept both inclusive port limits", () => {
  assert.deepEqual(readPorts({ PORT: "3100", API_PORT: "1", DASHBOARD_PORT: "65535" }), {
    port: 3100,
    apiPort: 1,
    dashboardPort: 65535,
    apiPortExplicit: true,
    dashboardPortExplicit: true,
  });
});

test("out-of-range overrides stay explicit but fall back to the canonical port", () => {
  assert.deepEqual(
    readPorts({ OMNIROUTE_PORT: "4200", PORT: "3100", API_PORT: "0", DASHBOARD_PORT: "65536" }),
    {
      port: 4200,
      apiPort: 4200,
      dashboardPort: 4200,
      apiPortExplicit: true,
      dashboardPortExplicit: true,
    }
  );
});

test("a nonnumeric base port uses the default without marking empty overrides explicit", () => {
  assert.deepEqual(readPorts({ PORT: "invalid", API_PORT: "" }), {
    port: 20128,
    apiPort: 20128,
    dashboardPort: 20128,
    apiPortExplicit: false,
    dashboardPortExplicit: false,
  });
});
