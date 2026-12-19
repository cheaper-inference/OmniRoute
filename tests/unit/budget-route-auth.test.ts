import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const routePath = path.join(repoRoot, "src/app/api/usage/budget/route.ts");

test("/api/usage/budget enforces management auth inside GET and POST handlers", () => {
  const source = fs.readFileSync(routePath, "utf8");

  assert.match(source, /from ["']@\/lib\/api\/requireManagementAuth["']/);

  const getIndex = source.indexOf("export async function GET");
  const postIndex = source.indexOf("export async function POST");
  assert.ok(getIndex >= 0, "GET handler must exist");
  assert.ok(postIndex >= 0, "POST handler must exist");

  const getBody = source.slice(getIndex, postIndex);
  const postBody = source.slice(postIndex);

  assert.match(getBody, /const authError = await requireManagementAuth\(request\);/);
  assert.match(getBody, /if \(authError\) return authError;/);
  assert.ok(
    getBody.indexOf("requireManagementAuth(request)") < getBody.indexOf("new URL(request.url)"),
    "GET must authorize before reading arbitrary apiKeyId"
  );

  assert.match(postBody, /const authError = await requireManagementAuth\(request\);/);
  assert.match(postBody, /if \(authError\) return authError;/);
  assert.ok(
    postBody.indexOf("if (authError) return authError;") <
      postBody.indexOf("validatedJsonBody(request, setBudgetSchema)"),
    "POST must authorize before parsing budget mutations"
  );
});

test("budget and quota writes distinguish malformed JSON from negative limits", async (t) => {
  const dir = fs.mkdtempSync(path.join(tmpdir(), "usage-validation-"));
  process.env.DATA_DIR = dir;
  process.env.JWT_SECRET ||= "usage-validation-test";
  const core = await import("../../src/lib/db/core.ts");
  t.after(() => {
    core.resetDbInstance();
    fs.rmSync(dir, { recursive: true, force: true });
  });
  const budget = await import("../../src/app/api/usage/budget/route.ts");
  const quota = await import("../../src/app/api/usage/key-quota/route.ts");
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
