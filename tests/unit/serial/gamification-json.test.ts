import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { NextRequest } from "next/server";
import { CORS_HEADERS } from "@/shared/utils/cors";
import { createManagementSessionHeaders } from "../../helpers/managementSession.ts";

const dir = mkdtempSync(join(tmpdir(), "gamification-json-"));
process.env.DATA_DIR = dir;
process.env.JWT_SECRET ||= "gamification-validation-test";
const { resetDbInstance } = await import("../../../src/lib/db/core.ts");
const invite = await import("../../../src/app/api/gamification/invite/route.ts");
const redeem = await import("../../../src/app/api/gamification/invite/redeem/route.ts");
const transfer = await import("../../../src/app/api/gamification/transfer/route.ts");
const servers = await import("../../../src/app/api/gamification/servers/route.ts");
test.after(() => {
  resetDbInstance();
  rmSync(dir, { recursive: true, force: true });
});

for (const [path, route, required] of [
  ["invite", invite, ["apiKeyId"]],
  ["invite/redeem", redeem, ["code", "apiKeyId"]],
  ["transfer", transfer, ["fromApiKeyId", "toApiKeyId", "amount"]],
  ["servers", servers, ["name", "url", "apiKey"]],
] as const) {
  test(`${path} returns CORS headers and distinct errors for malformed and incomplete requests`, async () => {
    const headers = await createManagementSessionHeaders({ "Content-Type": "application/json" });
    const send = async (body: string) => {
      const response = await route.POST(
        new NextRequest(`http://localhost/api/gamification/${path}`, {
          method: "POST",
          headers,
          body,
        })
      );
      assert.equal(response.status, 400);
      for (const [key, value] of new Headers(CORS_HEADERS))
        assert.equal(response.headers.get(key), value);
      return response.json();
    };
    assert.deepEqual(await send("{"), { error: "Invalid JSON body" });
    const invalid = await send("{}");
    assert.equal(invalid.error, "Invalid request");
    assert.deepEqual(
      invalid.details.map((issue: { path: string[] }) => issue.path[0]),
      required
    );
  });
}
