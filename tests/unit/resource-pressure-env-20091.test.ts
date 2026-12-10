import assert from "node:assert/strict";
import { it } from "node:test";
import { resolveResourcePressureEnv } from "../../open-sse/utils/resourcePressureEnv.ts";
import { DEFAULT_RESOURCE_PRESSURE_THRESHOLDS } from "../../open-sse/utils/resourcePressurePolicy.ts";

const defaults = DEFAULT_RESOURCE_PRESSURE_THRESHOLDS;

function resolve(env: NodeJS.ProcessEnv) {
  const warnings: string[] = [];
  const thresholds = resolveResourcePressureEnv(env, (message) => warnings.push(message));
  return { thresholds, warnings };
}

it("uses the exact resource pressure defaults for an empty environment", () => {
  assert.deepEqual(resolve({}), { thresholds: defaults, warnings: [] });
});

it("applies valid overrides to all nine resource pressure thresholds", () => {
  const result = resolve({
    OMNIROUTE_PRESSURE_HIGH_RATIO: " 0.72 ",
    OMNIROUTE_PRESSURE_CRITICAL_RATIO: "0.90",
    OMNIROUTE_PRESSURE_RECOVERY_RATIO: "0.70",
    OMNIROUTE_PRESSURE_PSI_HIGH: "10.5",
    OMNIROUTE_PRESSURE_PSI_CRITICAL: "100",
    OMNIROUTE_PRESSURE_PSI_RECOVERY: "0",
    OMNIROUTE_PRESSURE_SUSTAINED_HIGH: "3",
    OMNIROUTE_PRESSURE_SUSTAINED_CRITICAL: "4",
    OMNIROUTE_PRESSURE_SUSTAINED_RECOVERY: "5",
  });
  assert.deepEqual(result, {
    thresholds: {
      ...defaults,
      highRatio: 0.72,
      criticalRatio: 0.9,
      recoveryRatio: 0.7,
      highPsiAvg10: 10.5,
      criticalPsiAvg10: 100,
      recoveryPsiAvg10: 0,
      sustainedSamplesHigh: 3,
      sustainedSamplesCritical: 4,
      sustainedSamplesRecovery: 5,
    },
    warnings: [],
  });
});

it("ignores blank strings and still applies nonblank overrides", () => {
  const result = resolve({
    OMNIROUTE_PRESSURE_HIGH_RATIO: " \t ",
    OMNIROUTE_PRESSURE_CRITICAL_RATIO: "0.95",
    OMNIROUTE_PRESSURE_PSI_HIGH: "",
    OMNIROUTE_PRESSURE_SUSTAINED_RECOVERY: "\n",
  });
  assert.deepEqual(result, { thresholds: { ...defaults, criticalRatio: 0.95 }, warnings: [] });
});

const invalidCases = [
  {
    description: "a partially numeric ratio",
    variable: "OMNIROUTE_PRESSURE_HIGH_RATIO",
    raw: "0.8oops",
    companion: { OMNIROUTE_PRESSURE_CRITICAL_RATIO: "0.95" },
    reason: /finite number/,
  },
  {
    description: "a zero recovery ratio",
    variable: "OMNIROUTE_PRESSURE_RECOVERY_RATIO",
    raw: "0",
    companion: { OMNIROUTE_PRESSURE_CRITICAL_RATIO: "0.95" },
    reason: /greater than 0 and less than 1/,
  },
  {
    description: "a critical ratio of one",
    variable: "OMNIROUTE_PRESSURE_CRITICAL_RATIO",
    raw: "1",
    companion: { OMNIROUTE_PRESSURE_HIGH_RATIO: "0.8" },
    reason: /greater than 0 and less than 1/,
  },
  {
    description: "a high ratio above the default critical ratio",
    variable: "OMNIROUTE_PRESSURE_HIGH_RATIO",
    raw: "0.95",
    companion: { OMNIROUTE_PRESSURE_RECOVERY_RATIO: "0.7" },
    reason: /recovery < high < critical/,
  },
  {
    description: "a PSI value above 100 percent",
    variable: "OMNIROUTE_PRESSURE_PSI_CRITICAL",
    raw: "101",
    companion: { OMNIROUTE_PRESSURE_PSI_RECOVERY: "10" },
    reason: /between 0 and 100/,
  },
  {
    description: "a recovery PSI equal to the overlaid high PSI",
    variable: "OMNIROUTE_PRESSURE_PSI_RECOVERY",
    raw: "25",
    companion: { OMNIROUTE_PRESSURE_PSI_HIGH: "25" },
    reason: /recovery < high < critical/,
  },
  {
    description: "a fractional sustained sample count",
    variable: "OMNIROUTE_PRESSURE_SUSTAINED_HIGH",
    raw: "1.5",
    companion: { OMNIROUTE_PRESSURE_SUSTAINED_RECOVERY: "4" },
    reason: /must be an integer/,
  },
  {
    description: "a sustained sample count above the policy maximum",
    variable: "OMNIROUTE_PRESSURE_SUSTAINED_CRITICAL",
    raw: "10001",
    companion: { OMNIROUTE_PRESSURE_SUSTAINED_RECOVERY: "4" },
    reason: /between 1 and 10000/,
  },
];

for (const { description, variable, raw, companion, reason } of invalidCases) {
  it(`discards the whole threshold group and warns for ${description}`, () => {
    const { thresholds, warnings } = resolve({ ...companion, [variable]: raw });
    assert.deepEqual(thresholds, defaults);
    assert.equal(warnings.length, 1);
    assert.ok(warnings[0].includes(variable));
    assert.match(warnings[0], reason);
  });
}

it("retains valid groups and reports invalid groups in one warning", () => {
  const { thresholds, warnings } = resolve({
    OMNIROUTE_PRESSURE_RECOVERY_RATIO: "0.86",
    OMNIROUTE_PRESSURE_PSI_HIGH: "Infinity",
    OMNIROUTE_PRESSURE_SUSTAINED_RECOVERY: "3",
  });
  assert.deepEqual(thresholds, { ...defaults, sustainedSamplesRecovery: 3 });
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /OMNIROUTE_PRESSURE_RECOVERY_RATIO.*recovery < high < critical/);
  assert.match(warnings[0], /OMNIROUTE_PRESSURE_PSI_HIGH.*finite number/);
});
