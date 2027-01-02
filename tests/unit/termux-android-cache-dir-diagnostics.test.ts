import assert from "node:assert/strict";
import { test } from "node:test";

import {
  isFatalInstrumentationHookFailure,
  isFatalStartupDiagnostic,
} from "../../bin/cli/utils/ensureAndroidCacheDir.mjs";

test("a fatal startup line is recognized anywhere in buffered output without implying an Android failure", () => {
  const fatal = "[STARTUP] Fatal: database initialization failed";
  for (const output of [fatal, "starting\n" + fatal + "\nlistening", "starting\r\n" + fatal]) {
    assert.equal(isFatalStartupDiagnostic(output), true);
    assert.equal(isFatalInstrumentationHookFailure(output), false);
  }
});

test("empty output, quoted markers and nonfatal startup messages do not trigger fatal reporting", () => {
  for (const output of [
    "",
    "Example: [STARTUP] Fatal: database initialization failed",
    "[STARTUP] Fatality count: 0",
    "[STARTUP] Warning: retrying",
    "Unsupported platform: android",
  ]) {
    assert.equal(isFatalStartupDiagnostic(output), false, output);
  }
});
