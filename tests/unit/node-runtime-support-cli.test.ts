import assert from "node:assert/strict";
import { test } from "node:test";

import { getNodeRuntimeSupport, getNodeRuntimeWarning } from "../../bin/nodeRuntimeSupport.mjs";

test("the CLI reports both the installed version and the required patch below the Node 22 floor", () => {
  for (const version of ["22.21.99", "22.22.1", "22.22"]) {
    const support = getNodeRuntimeSupport(version);
    assert.equal(support.nodeCompatible, false);
    assert.equal(support.reason, "below-security-floor");
    assert.equal(support.minimumSecureVersion, "v22.22.2");
    assert.equal(
      getNodeRuntimeWarning(version),
      "Node.js v" + version + " is below the patched minimum v22.22.2 for this LTS line."
    );
  }
});

test("the CLI clears the warning at the patch floor and on a later minor with a lower patch", () => {
  for (const version of ["  V22.22.2  ", "22.23.0", "24.0.0", "25.0.0", "26.0.0"]) {
    assert.equal(getNodeRuntimeSupport(version).reason, "supported", version);
    assert.equal(getNodeRuntimeWarning(version), null, version);
  }
});

test("the CLI distinguishes an unsupported gap between release lines from a future major", () => {
  const gap = getNodeRuntimeSupport("v23.99.99");
  assert.equal(gap.nodeCompatible, false);
  assert.equal(gap.reason, "unsupported-major");
  assert.equal(gap.minimumSecureVersion, null);
  assert.match(
    getNodeRuntimeWarning("23.99.99") ?? "",
    /v23\.99\.99 is outside OmniRoute's approved secure runtime policy/
  );
  const future = getNodeRuntimeSupport("27.0.0");
  assert.equal(future.reason, "unreleased-major");
  assert.equal(future.minimumSecureVersion, null);
  assert.match(
    getNodeRuntimeWarning("27.0.0") ?? "",
    /v27\.0\.0 is outside the supported LTS lines/
  );
});
