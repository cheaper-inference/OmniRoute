import { test } from "node:test";
import assert from "node:assert/strict";
import { buildProviderDetailsHref } from "../../src/app/(dashboard)/dashboard/providers/components/onboarding/providerOnboardingHref";
import { resolveDashboardProviderInfo } from "../../src/app/(dashboard)/dashboard/providers/providerPageUtils";

const UUID = "9f3c1a4d-1c2b-4a3c-8def-0123456789ab";

test("buildProviderDetailsHref uses the provider id of the connection", () => {
  const href = buildProviderDetailsHref({ id: UUID, provider: "openai" });
  assert.equal(href, "/dashboard/providers/openai");
});

test("the link names a page that the details route knows; a connection id does not", () => {
  const href = buildProviderDetailsHref({ id: UUID, provider: "openai" });
  assert.ok(resolveDashboardProviderInfo(href?.split("/").pop() ?? ""));
  assert.equal(resolveDashboardProviderInfo(UUID), null);
});

test("buildProviderDetailsHref does not put the connection id into the URL", () => {
  // A custom compatible provider has its node id as the connection's provider.
  const href = buildProviderDetailsHref({ id: UUID, provider: "openai-compatible-chat-test" });
  assert.equal(href, "/dashboard/providers/openai-compatible-chat-test");
  assert.doesNotMatch(href ?? "", new RegExp(UUID));
});

test("buildProviderDetailsHref returns null when no provider id is available", () => {
  assert.equal(buildProviderDetailsHref(null), null);
  assert.equal(buildProviderDetailsHref(undefined), null);
  assert.equal(buildProviderDetailsHref({ id: UUID, provider: "" }), null);
  assert.equal(buildProviderDetailsHref({ id: UUID, provider: "   " }), null);
});

test("buildProviderDetailsHref percent-encodes unusual ids", () => {
  const href = buildProviderDetailsHref({ id: UUID, provider: "abc/123 def" });
  assert.equal(href, "/dashboard/providers/abc%2F123%20def");
});
