import assert from "node:assert/strict";
import { test } from "node:test";

import { getActiveSidebarHref, matchesSidebarHref } from "../../src/shared/utils/sidebarRouteMatch";

test("missing paths never activate a sidebar item", () => {
  for (const pathname of [null, undefined, ""]) {
    assert.equal(matchesSidebarHref(pathname, "/dashboard"), false);
    assert.equal(getActiveSidebarHref(pathname, [{ href: "/dashboard" }]), null);
  }
});

test("an external destination cannot displace an internal parent or activate on its own", () => {
  const parent = { href: "/dashboard" };
  const external = { href: "/dashboard/help", external: true };
  assert.equal(getActiveSidebarHref(external.href, [parent, external]), parent.href);
  assert.equal(getActiveSidebarHref(external.href, [external]), null);
});

test("duplicate exact entries leave the nested route available through its non-exact entry", () => {
  const parent = { href: "/dashboard" };
  const cache = { href: "/dashboard/cache" };
  const exact = { ...cache, exact: true };
  for (const items of [
    [cache, exact, parent],
    [parent, exact, cache],
  ]) {
    assert.equal(getActiveSidebarHref(cache.href, items), cache.href);
    assert.equal(getActiveSidebarHref("/dashboard/cache/media", items), cache.href);
  }
  assert.equal(getActiveSidebarHref("/dashboard/cache/media", [exact, parent]), parent.href);
});
