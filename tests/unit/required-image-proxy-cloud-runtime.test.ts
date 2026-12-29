import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

test("strict assigned image proxy and legacy behavior in an isolated cloud bootstrap", () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const child = spawnSync(
    process.execPath,
    [
      "--import",
      "tsx/esm",
      "--import",
      "./open-sse/utils/setupPolyfill.ts",
      "--import",
      "./tests/_setup/isolateDataDir.ts",
      fileURLToPath(
        new URL("../fixtures/required-image-proxy-cloud-runtime.child.ts", import.meta.url)
      ),
    ],
    {
      cwd: root,
      encoding: "utf8",
      env: { ...process.env, DATA_DIR: "", OMNIROUTE_PLUGINS_DIR: "", NODE_TEST_CONTEXT: "" },
      timeout: 30_000,
    }
  );
  assert.equal(child.error, undefined);
  assert.equal(child.status, 0, child.stderr || child.stdout);
  assert.match(child.stdout, /cloud image proxy isolation verified/);
});
