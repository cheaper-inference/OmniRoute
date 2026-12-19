import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { makeManagementSessionRequest } from "../../helpers/managementSession.ts";

const dir = mkdtempSync(join(tmpdir(), "settings-json-"));
process.env.DATA_DIR = dir;
process.env.JWT_SECRET ||= "settings-json-test-secret";
const { resetDbInstance } = await import("../../../src/lib/db/core.ts");
test.after(() => {
  resetDbInstance();
  rmSync(dir, { recursive: true, force: true });
});

const methods = {
  "auto-disable-accounts": ["PUT"],
  "background-degradation": ["PUT", "POST"],
  "combo-defaults": ["PATCH"],
  "model-aliases": ["PUT", "POST", "DELETE"],
  "payload-rules": ["PUT"],
  "system-prompt": ["PUT"],
  "thinking-budget": ["PUT"],
};
for (const [name, verbs] of Object.entries(methods)) {
  for (const method of verbs) {
    test(`${method} settings/${name} distinguishes malformed JSON from invalid data`, async () => {
      const route = await import(`../../../src/app/api/settings/${name}/route.ts`);
      const send = async (body: string) =>
        route[method](
          await makeManagementSessionRequest(`http://localhost/api/settings/${name}`, {
            method,
            body,
          })
        );
      const malformed = await send("{");
      assert.equal(malformed.status, 400);
      assert.deepEqual(await malformed.json(), {
        error: {
          message: "Invalid request",
          details: [{ field: "body", message: "Invalid JSON body" }],
        },
      });
      const invalid = await send("null");
      assert.equal(invalid.status, 400);
      const { error } = await invalid.json();
      assert.equal(error.message, "Invalid request");
      assert.ok(error.details.length);
      assert.notEqual(error.details[0].message, "Invalid JSON body");
    });
  }
}
