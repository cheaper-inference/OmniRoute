import test, { mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-test-pii-rule-time-"));
process.env.DATA_DIR = tmpDir;

const { setPiiSettings } = await import("../../src/lib/db/piiSettings.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getPiiRuleConfig } = await import("../../src/lib/pii/piiRuleConfig.ts");
const { compilePiiCustomPattern, compilePiiCustomRules, previewPiiCustomPattern } =
  await import("../../src/shared/utils/piiCustomPatterns.ts");

const RULE = { type: "regex" as const, pattern: "PRJ-[0-9]{4}" };
/** One probe per run shape when nothing times out. */
const PROBE_RUNS = 7;

const runInNewContext = vm.Script.prototype.runInNewContext;

/** Replaces the probe run: `failureFor` decides, per call number and rule, whether it throws. */
function mockProbe(failureFor: (call: number, ruleSource: string) => Error | undefined) {
  return mock.method(
    vm.Script.prototype,
    "runInNewContext",
    function (this: vm.Script, ...args: Parameters<vm.Script["runInNewContext"]>) {
      const failure = failureFor(probe.calls++, (args[0] as { re: RegExp }).re.source);
      if (failure) throw failure;
      return runInNewContext.apply(this, args);
    }
  );
}
const probe = { calls: 0 };

function timeout(): Error {
  return Object.assign(new Error("Script execution timed out"), {
    code: "ERR_SCRIPT_EXECUTION_TIMEOUT",
  });
}

test.beforeEach(() => {
  probe.calls = 0;
});
test.afterEach(() => {
  mock.restoreAll();
});
test.after(() => {
  resetDbInstance();
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

for (const timeouts of [1, 2]) {
  test(`a rule that finishes after ${timeouts} timeout(s) is accepted`, () => {
    mockProbe((call) => (call < timeouts ? timeout() : undefined));
    assert.equal(compilePiiCustomPattern(RULE).ok, true);
    assert.equal(probe.calls, PROBE_RUNS + timeouts);
  });
}

test("timeouts are counted per probe text, not added up across texts", () => {
  // Two timeouts before each of the first two texts succeeds.
  mockProbe((call) => ([0, 1, 3, 4].includes(call) ? timeout() : undefined));
  assert.equal(compilePiiCustomPattern(RULE).ok, true);
});

test("three timeouts in a row refuse the rule and say it was for time", () => {
  mockProbe(() => timeout());
  assert.deepEqual(compilePiiCustomPattern(RULE), {
    ok: false,
    reason: "unsafe",
    timedOut: true,
  });
  assert.equal(probe.calls, 3);

  const stored = { ...RULE, id: "1", name: "proj", enabled: true };
  assert.equal(compilePiiCustomRules([stored]).length, 0);
});

test("the preview also retries a timed out run", () => {
  mockProbe((call) => (call === 0 ? timeout() : undefined));
  const preview = previewPiiCustomPattern({ ...RULE, sampleText: "ticket PRJ-1234" });
  assert.equal(preview.valid, true);
});

test("any other probe error refuses at once, without a retry", () => {
  mockProbe(() => new Error("boom"));
  assert.deepEqual(compilePiiCustomPattern(RULE), { ok: false, reason: "unsafe" });
  assert.equal(probe.calls, 1);
});

test("a rule left out for time comes back after 30 s, with one warning by name", () => {
  let now = 1_000_000;
  mock.method(Date, "now", () => now);
  const warn = mock.method(console, "warn", () => {});
  let slow = true;
  mockProbe(() => (slow ? timeout() : undefined));
  setPiiSettings({
    enabledTypes: null,
    customPatterns: [{ ...RULE, id: "1", name: "proj", enabled: true }],
  });
  const ruleNames = () => getPiiRuleConfig().customRules.map((rule) => rule.name);

  assert.deepEqual(ruleNames(), []);
  now += 29_999;
  assert.deepEqual(ruleNames(), []);
  assert.equal(probe.calls, 3, "no recompile before the delay is over");

  // Still slow on the next attempt: retried, but not reported again.
  now += 1;
  assert.deepEqual(ruleNames(), []);
  assert.equal(probe.calls, 6);

  // The second delay is twice the first.
  slow = false;
  now += 59_999;
  assert.deepEqual(ruleNames(), []);
  assert.equal(probe.calls, 6);
  now += 1;
  assert.deepEqual(ruleNames(), ["custom:proj"]);

  // Once every rule compiled, the list is kept until the settings change.
  const calls = probe.calls;
  now += 3_600_000;
  assert.deepEqual(ruleNames(), ["custom:proj"]);
  assert.equal(probe.calls, calls);

  assert.equal(warn.mock.callCount(), 1);
  const message = warn.mock.calls[0].arguments.join(" ");
  assert.match(message, /proj/);
  assert.ok(!message.includes(RULE.pattern));
});

test("a retry only checks the rules that timed out and keeps the others", () => {
  let now = 9_000_000;
  mock.method(Date, "now", () => now);
  const warn = mock.method(console, "warn", () => {});
  let busy = false;
  mockProbe((_call, source) => (busy || source.startsWith("SLOW") ? timeout() : undefined));
  setPiiSettings({
    enabledTypes: null,
    customPatterns: [
      { type: "regex", pattern: "SLOW-[0-9]{4}", id: "1", name: "slow", enabled: true },
      { ...RULE, id: "2", name: "quick", enabled: true },
    ],
  });
  const ruleNames = () => getPiiRuleConfig().customRules.map((rule) => rule.name);
  assert.deepEqual(ruleNames(), ["custom:quick"]);

  // Every check times out during the retry, the quick rule's too if it were checked.
  busy = true;
  now += 30_000;
  probe.calls = 0;
  assert.deepEqual(ruleNames(), ["custom:quick"]);
  assert.equal(probe.calls, 3, "only the slow rule is checked again");
  assert.equal(warn.mock.callCount(), 1);
  assert.match(warn.mock.calls[0].arguments.join(" "), /\["slow"\]/);

  // A rule that comes back takes its place in the configured order.
  mock.restoreAll();
  mock.method(Date, "now", () => now);
  now += 60_000;
  assert.deepEqual(ruleNames(), ["custom:slow", "custom:quick"]);
});
