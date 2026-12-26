/**
 * #22416: t3.chat answers 429 to requests that do not come from its own web app, and the
 * executor has never been validated against live traffic. The catalog must say so up front,
 * with the same "(Unofficial/Experimental)" label the other unvalidated web-session providers
 * carry, so nobody connects it expecting a supported integration.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { WEB_COOKIE_PROVIDERS } = await import("../../src/shared/constants/providers/web-cookie.ts");

const EXPERIMENTAL_LABEL = "(Unofficial/Experimental)";

test("#22416: t3-web is labelled experimental in the provider catalog", () => {
  const entry = WEB_COOKIE_PROVIDERS["t3-web"];
  assert.ok(entry, "t3-web is still in the catalog");
  assert.ok(
    entry.name.endsWith(EXPERIMENTAL_LABEL),
    `expected the name to end with ${EXPERIMENTAL_LABEL}, got "${entry.name}"`
  );
});

test("#22416: the label does not change how t3-web is addressed or routed", () => {
  const entry = WEB_COOKIE_PROVIDERS["t3-web"];
  assert.equal(entry.id, "t3-web");
  assert.equal(entry.alias, "t3chat");
  assert.equal(entry.riskNoticeVariant, "unofficial-service");
  assert.equal(entry.subscriptionRisk, true);
});
