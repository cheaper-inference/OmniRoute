import assert from "node:assert/strict";
import test from "node:test";

import * as api from "../../../src/app/api/[...omnirouteApiCatchAll]/route.ts";
import * as v1 from "../../../src/app/api/v1/[...omnirouteCatchAll]/route.ts";

for (const [prefix, route] of [
  ["/api", api],
  ["/api/v1", v1],
] as const) {
  test(`${prefix} catch-all reports only the encoded pathname`, async () => {
    const path = `${prefix}/missing%20resource`;
    const response = await route.GET(new Request(`https://example.com${path}?q=private`));
    assert.deepEqual(await response.json(), {
      error: {
        message: `Unknown API route: ${path}`,
        type: "not_found",
        code: "unknown_route",
        path,
      },
    });
  });
}
