import assert from "node:assert/strict";
import test from "node:test";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import { CORS_HEADERS } from "../../src/shared/utils/cors.ts";

test.after(() => resetDbInstance());

for (const feed of ["offers", "intel", "promotions"]) {
  for (const suffix of ["", "/sync"]) {
    test(`Radar ${feed}${suffix} exposes an asynchronous preflight with fresh responses`, async () => {
      const route = await import(`../../src/app/api/radar/${feed}${suffix}/route.ts`);
      assert.equal(typeof route[suffix ? "POST" : "GET"], "function");
      assert.equal(route.dynamic, "force-dynamic");
      assert.equal(route.revalidate, 0);
      const pending = route.OPTIONS();
      assert.ok(pending instanceof Promise);
      const response = await pending;
      assert.equal(response.status, 204);
      assert.equal(response.body, null);
      assert.deepEqual([...response.headers], [...new Headers(CORS_HEADERS)]);
      assert.notEqual(await route.OPTIONS(), response);
    });
  }
}
