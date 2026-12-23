import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));

// Preload (CJS, runs before any ESM) reproduces the restricted execution
// environment from #23819: the native account lookup is unavailable, so
// os.userInfo throws, and process.geteuid is missing as on the affected
// runners. bin/omniroute.mjs must install the env-var-backed fallback
// BEFORE importing tsx/esm, or the tsx temporary-directory module crashes
// the CLI before any help text is printed.
const preloadSource = `
const os = require("node:os");
delete process.geteuid;
os.userInfo = () => {
  throw new Error("A system error occurred: uv_os_get_passwd returned ENOMEM (not enough memory)");
};
`;

describe("bin/omniroute.mjs os.userInfo fallback wiring", () => {
  it("keeps --help working when os.userInfo is pre-broken via preload", () => {
    const tmp = mkdtempSync(join(tmpdir(), "omni-userinfo-preload-"));
    try {
      const preloadPath = join(tmp, "break-user-info.cjs");
      writeFileSync(preloadPath, preloadSource);

      const result = spawnSync(process.execPath, [join(root, "bin", "omniroute.mjs"), "--help"], {
        cwd: tmp,
        env: {
          ...process.env,
          NODE_OPTIONS: `--require ${preloadPath}`,
          DATA_DIR: tmp,
          OMNIROUTE_NO_UPDATE_NOTIFIER: "1",
          CI: "1",
          // Without geteuid, tsx caches under tsx-<username>, while the CI coverage check reads
          // only tsx-<uid>. This child's coverage would have no source proof, so turn it off.
          NODE_V8_COVERAGE: "",
        },
        encoding: "utf8",
        timeout: 120_000,
      });
      assert.equal(result.error, undefined, result.error?.message);
      assert.equal(
        result.status,
        0,
        `exit=${result.status} stderr=${result.stderr?.slice(0, 2000)}`
      );
      assert.match(result.stdout, /Usage: omniroute/);
    } finally {
      rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    }
  });
});
