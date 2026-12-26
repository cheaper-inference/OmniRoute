import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { tmpdir } from "node:os";
import { makeManagementSessionRequest } from "../../helpers/managementSession.ts";

test("budget and quota writes distinguish malformed JSON from negative limits", async (t) => {
  const dir = fs.mkdtempSync(path.join(tmpdir(), "usage-validation-"));
  process.env.DATA_DIR = dir;
  process.env.JWT_SECRET ||= "usage-validation-test";
  const core = await import("../../../src/lib/db/core.ts");
  t.after(() => {
    core.resetDbInstance();
    fs.rmSync(dir, { recursive: true, force: true });
  });
  const budget = await import("../../../src/app/api/usage/budget/route.ts");
  const quota = await import("../../../src/app/api/usage/key-quota/route.ts");
  for (const [name, route, field] of [
    ["budget", budget, "dailyLimitUsd"],
    ["key-quota", quota, "rpmLimit"],
  ] as const) {
    const post = async (body: string) =>
      route.POST(
        await makeManagementSessionRequest(`http://localhost/api/usage/${name}`, {
          method: "POST",
          body,
        })
      );
    const malformed = await post("{");
    assert.equal(malformed.status, 400);
    assert.deepEqual((await malformed.json()).error.details, [
      { field: "body", message: "Invalid JSON body" },
    ]);
    const negative = await post(JSON.stringify({ apiKeyId: "sample", [field]: -1 }));
    assert.equal(negative.status, 400);
    assert.equal((await negative.json()).error.details[0].field, field);
  }
});
