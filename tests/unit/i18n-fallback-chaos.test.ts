import assert from "node:assert/strict";
import test from "node:test";
import { createTranslator } from "next-intl";

import { chaosText } from "../../src/app/(dashboard)/dashboard/chaos/chaosI18n.ts";

test("a translator without key lookup leaves the supplied fallback intact", () => {
  const unexpected = () => assert.fail("translation requires a confirmed key");
  assert.equal(chaosText(unexpected, "resetFailed", "Reset failed"), "Reset failed");
});

test("a partial chaos catalog uses the prepared fallback without reporting a missing message", () => {
  const t = createTranslator<Record<string, string>>({
    locale: "en",
    messages: { running: "Test in progress" },
    onError: (error) => assert.fail(error.message),
  });
  assert.equal(chaosText(t, "running", "Running..."), "Test in progress");
  assert.equal(chaosText(t, "started", "Started at 12:00", { time: "12:00" }), "Started at 12:00");
});

test("chaos results pass the mode and numeric provider count to ICU plural selection", () => {
  const t = createTranslator<Record<string, string>>({
    locale: "en",
    messages: { testResults: "{mode} ({count, plural, one {# provider} other {# providers}})" },
  });
  for (const [count, expected] of [
    [0, "parallel (0 providers)"],
    [1, "parallel (1 provider)"],
  ] as const) {
    assert.equal(chaosText(t, "testResults", "Results", { mode: "parallel", count }), expected);
  }
});
