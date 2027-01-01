import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";

test("bare Node can import both sidecar launchers without starting either process", () => {
  const result = spawnSync(process.execPath, ["--input-type=module"], {
    cwd: new URL("../../", import.meta.url),
    encoding: "utf8",
    timeout: 10000,
    env: { ...process.env, OMNIROUTE_ENABLE_LIVE_WS: "0", OMNIROUTE_LAUNCH_REAPER_SPEC: "" },
    input: `
      import { parseReaperSpec } from "./bin/cli/launch/core/reaper.mjs";
      import { buildSidecarSpawn } from "./scripts/start-ws-server.mjs";
      console.log(typeof parseReaperSpec, typeof buildSidecarSpawn);
    `,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout.trim(), "function function");
});
