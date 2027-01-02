// Every /v1 route has the endpoint category of the operation it runs, or a written reason not to
// have one. A new route without either fails here.
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

import {
  resolveCanonicalEndpointPath,
  resolveEndpointCategory,
} from "../../src/shared/constants/endpointCategories.ts";

const categoryOf = (path: string) => resolveEndpointCategory(resolveCanonicalEndpointPath(path));

test("a segment that only looks like an endpoint name does not get its category", () => {
  for (const path of [
    "/v1/vscode/sk-key",
    "/v1/providers/chat/limits",
    "/v1beta",
    "/chat/completionsx",
    "/v1x/chat/completions",
  ]) {
    assert.equal(categoryOf(path), null, path);
  }
});

test("every rewrite onto /v1 has the category of its destination", async () => {
  const { default: nextConfig } = await import("../../next.config.mjs");
  const rewrites = (await nextConfig.rewrites()) as { source: string; destination: string }[];
  const rest = "chat/completions";
  let checked = 0;
  for (const { source, destination } of rewrites) {
    if (!/^\/api\/v1(beta)?(\/|$)/.test(destination)) continue;
    const from = source.replace(":path*", rest);
    assert.equal(categoryOf(from), categoryOf(destination.replace(":path*", rest)), from);
    checked++;
  }
  assert.ok(checked >= 10, `${checked} rewrites checked`);
});

/**
 * Routes with no category: a key with an endpoint list still reaches them. Say why here.
 * "/*" stands for everything below, and "<key>" for the VS Code routes with a key in the path.
 */
const WITHOUT_CATEGORY: Record<string, string> = {
  "/v1": "the root of the API",
  "/v1/[...omnirouteCatchAll]": "answers 404",
  "/v1/accounts/[id]/limits": "management",
  "/v1/api/tags": "a model list",
  "/v1/auto-combo/[channel]/candidates": "a routing preview, no request to a provider",
  "/v1/combos": "the combo list",
  "/v1/explain/routing": "a routing preview, no request to a provider",
  "/v1/issues/report": "management",
  "/v1/management/*": "management",
  "/v1/me/*": "the key's own usage, quota and sessions",
  "/v1/media/[id]": "a file that an allowed endpoint made for the same key",
  "/v1/muse-code/models": "a model list",
  "/v1/provider-plugin-manifest": "a fixed answer",
  "/v1/providers/[provider]/limits": "management",
  "/v1/providers/[provider]/models": "a model list",
  "/v1/providers/suggested-models": "a public model search, no provider account",
  "/v1/quota-recoveries/[id]":
    "the answer to a request that an allowed endpoint took, for the same key",
  "/v1/quotas/check": "a check for new keys, no request to a provider",
  "/v1/registered-keys/*": "management",
  "/v1/relay/*": "takes a relay token, which has rules of its own",
  "/v1/session-leases": "reserves an account; its use goes through a chat route",
  "/v1/vscode/<key>": "the root of the VS Code routes",
  "/v1/vscode/<key>/api/show": "the details of one model",
  "/v1/vscode/<key>/api/tags": "a model list",
  "/v1/vscode/<key>/api/version": "a fixed answer",
  "/v1/vscode/<key>/combos": "the combo list",
  "/v1/vscode/<key>/models": "a model list",
  "/v1/vscode/<key>/v1/models": "a model list",
  "/v1/ws": "the handshake; each message goes through a chat route",
  "/v1beta/models": "a model list",
};

test("every /v1 route has a category, or a reason not to have one", () => {
  const root = new URL("../../src/app/api/", import.meta.url);
  const routes = ["v1", "v1beta"].flatMap((version) =>
    fs
      .readdirSync(new URL(version, root), { recursive: true, encoding: "utf8" })
      .map((name) => `/${version}/${name.replaceAll("\\", "/")}`)
      .filter((name) => name.endsWith("/route.ts"))
      .map((name) => name.slice(0, -"/route.ts".length))
  );
  const without = routes
    .filter((route) => categoryOf(route) === null)
    .map((route) =>
      route.replace(
        /^\/v1\/vscode\/(?:(?:raw|combos)\/)?\[token\](?:\/\[\[\.\.\.slug\]\])?/,
        "/v1/vscode/<key>"
      )
    );
  const covers = (entry: string, route: string) =>
    entry.endsWith("/*") ? `${route}/`.startsWith(entry.slice(0, -1)) : route === entry;
  const reasons = Object.keys(WITHOUT_CATEGORY);

  assert.ok(routes.length > 100, `${routes.length} routes found`);
  assert.deepEqual(
    without.filter((route) => !reasons.some((entry) => covers(entry, route))),
    [],
    "add the route to a category in endpointCategories.ts, or give a reason above"
  );
  assert.deepEqual(
    reasons.filter((entry) => !without.some((route) => covers(entry, route))),
    [],
    "no longer needed above"
  );
});
