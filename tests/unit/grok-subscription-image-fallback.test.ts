import assert from "node:assert/strict";
import test from "node:test";

import { isGrokSubscriptionImagesEnabled } from "../../open-sse/config/imageRegistry.ts";
import { registerFeatureFlagResolver } from "../../src/shared/utils/featureFlagResolverBridge.ts";

test("image flag resolver failures preserve the environment fallback", (t) => {
  const key = "GROK_SUBSCRIPTION_IMAGES_ENABLED";
  const previous = process.env[key];
  t.after(() => {
    registerFeatureFlagResolver(null);
    if (previous === undefined) delete process.env[key];
    else process.env[key] = previous;
  });
  const reported: unknown[] = [];
  t.mock.method(console, "error", (_label: string, detail: unknown) => reported.push(detail));
  const failure = { code: "unavailable" };
  registerFeatureFlagResolver(() => {
    throw failure;
  });
  process.env[key] = "yes";
  assert.equal(isGrokSubscriptionImagesEnabled(), true);
  assert.equal(reported[0], failure);

  registerFeatureFlagResolver(() => {
    throw new Error("offline");
  });
  delete process.env[key];
  assert.equal(isGrokSubscriptionImagesEnabled(), false);
  assert.equal(reported[1], "offline");
});
