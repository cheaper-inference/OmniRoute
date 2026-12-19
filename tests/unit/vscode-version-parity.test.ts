import assert from "node:assert/strict";
import test from "node:test";

import * as standard from "../../src/app/api/v1/vscode/[token]/api/version/route.ts";
import * as raw from "../../src/app/api/v1/vscode/raw/[token]/api/version/route.ts";

test("raw and standard VS Code version routes share GET and preflight behavior", async () => {
  for (const method of ["GET", "OPTIONS"] as const) {
    const [normal, alternate] = await Promise.all([standard[method](), raw[method]()]);
    assert.equal(normal.status, method === "GET" ? 200 : 204);
    assert.equal(alternate.status, normal.status);
    assert.deepEqual([...alternate.headers], [...normal.headers]);
    assert.match(normal.headers.get("access-control-allow-methods") ?? "", /GET/);
    assert.equal(await alternate.text(), await normal.text());
  }
});
