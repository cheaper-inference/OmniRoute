import assert from "node:assert/strict";
import { test } from "node:test";

import {
  compareNodeVersions,
  parseNodeVersion,
} from "../../src/shared/utils/nodeRuntimeSupport.ts";

test("partial versions retain their display form and fill missing components with zero", () => {
  assert.deepEqual(parseNodeVersion("  V24.7  "), {
    raw: "v24.7",
    normalized: "24.7",
    major: 24,
    minor: 7,
    patch: 0,
  });
  assert.deepEqual(parseNodeVersion("22"), {
    raw: "v22",
    normalized: "22",
    major: 22,
    minor: 0,
    patch: 0,
  });
});

test("nonnumeric components keep their positions and never propagate NaN", () => {
  assert.deepEqual(parseNodeVersion("unknown.12.x"), {
    raw: "vunknown.12.x",
    normalized: "unknown.12.x",
    major: 0,
    minor: 12,
    patch: 0,
  });
  assert.deepEqual(parseNodeVersion("24.invalid.3"), {
    raw: "v24.invalid.3",
    normalized: "24.invalid.3",
    major: 24,
    minor: 0,
    patch: 3,
  });
  assert.deepEqual(parseNodeVersion(" v "), parseNodeVersion("0.0.0"));
});

test("omitting the version or passing an empty string uses the running Node version", () => {
  const running = parseNodeVersion(process.versions.node);
  assert.equal(running.normalized, process.versions.node);
  assert.deepEqual(parseNodeVersion(), running);
  assert.deepEqual(parseNodeVersion(""), running);
});

test("numeric version ordering gives earlier components priority over later ones", () => {
  const versions = ["10.0.0", "9.10.2", "9.9.99", "9.10.11"].map(parseNodeVersion);
  assert.deepEqual(
    versions.sort(compareNodeVersions).map((v) => v.normalized),
    ["9.9.99", "9.10.2", "9.10.11", "10.0.0"]
  );
  assert.equal(compareNodeVersions(parseNodeVersion("v24.1"), parseNodeVersion("24.1.0")), 0);
});
