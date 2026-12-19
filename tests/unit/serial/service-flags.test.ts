import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dir = mkdtempSync(join(tmpdir(), "service-flags-"));
process.env.DATA_DIR = dir;
const { resetDbInstance } = await import("../../../src/lib/db/core.ts");
const { upsertVersionManagerTool, getVersionManagerTool } =
  await import("../../../src/lib/db/versionManager.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dir, { recursive: true, force: true });
});

for (const tool of [
  "9router",
  "bifrost",
  "cliproxy",
  "dario",
  "llmlingua",
  "mux",
  "openwa",
  "singbox",
]) {
  test(`${tool} validates and updates each service flag independently`, async () => {
    await upsertVersionManagerTool({ tool });
    for (const [route, field] of [
      ["auto-start", "autoStart"],
      ["auto-restart-adopted", "autoRestartAdopted"],
    ] as const) {
      const { POST } = await import(`../../../src/app/api/services/${tool}/${route}/route.ts`);
      const post = (body: string) =>
        POST(new Request("http://localhost", { method: "POST", body }));
      for (const body of ["{", '{"enabled":"yes"}']) {
        assert.equal((await post(body)).status, 400);
      }
      const other = field === "autoStart" ? "autoRestartAdopted" : "autoStart";
      const before = await getVersionManagerTool(tool);
      for (const enabled of [true, false]) {
        const response = await post(JSON.stringify({ enabled }));
        assert.equal(response.status, 204);
        const row = await getVersionManagerTool(tool);
        assert.equal(row?.[field], enabled);
        assert.equal(row?.[other], before?.[other]);
      }
    }
  });
}
