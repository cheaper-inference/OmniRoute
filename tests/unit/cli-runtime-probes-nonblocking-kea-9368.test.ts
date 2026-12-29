import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { getCliRuntimeStatus } from "../../src/shared/services/cliRuntime.ts";

test(
  "KEA-9368: cold CLI status waits for both shared probes without blocking timers",
  { skip: !["linux", "darwin"].includes(process.platform) },
  async (t) => {
    const root = mkdtempSync(path.join(os.tmpdir(), "omniroute-kea-9368-"));
    const prefix = path.join(root, "npm-prefix");
    const npmBin = path.join(prefix, "bin");
    const shellBin = path.join(root, "shell-bin");
    mkdirSync(npmBin, { recursive: true });
    mkdirSync(shellBin);

    const npmLog = path.join(root, "npm.log");
    const shellLog = path.join(root, "shell.log");
    writeFileSync(npmLog, "");
    writeFileSync(shellLog, "");
    writeFileSync(
      path.join(root, "npm"),
      `#!/bin/sh
printf 'start\n' >> "$KEA_NPM_LOG"
sleep 1
printf 'done\n' >> "$KEA_NPM_LOG"
printf '%s\n' "$KEA_NPM_PREFIX"
`,
      { mode: 0o755 }
    );
    const shell = path.join(root, "login-shell");
    writeFileSync(
      shell,
      `#!/bin/sh
printf 'start\n' >> "$KEA_SHELL_LOG"
sleep 1
printf 'done\n' >> "$KEA_SHELL_LOG"
printf 'PATH=%s\n' "$KEA_SHELL_BIN"
`,
      { mode: 0o755 }
    );
    const droidBin = path.join(npmBin, "droid");
    writeFileSync(droidBin, '#!/bin/sh\nprintf "%s\\n" "1.2.3"\n', { mode: 0o755 });
    writeFileSync(path.join(shellBin, "qodercli"), '#!/bin/sh\nprintf "%s\\n" "4.5.6"\n', {
      mode: 0o755,
    });

    const env = {
      PATH: `${root}:/usr/bin:/bin`,
      SHELL: shell,
      HOME: root,
      CLI_EXTRA_PATHS: "",
      CLI_DROID_BIN: "",
      CLI_QODER_BIN: "",
      npm_config_prefix: "",
      KEA_NPM_PREFIX: prefix,
      KEA_NPM_LOG: npmLog,
      KEA_SHELL_BIN: shellBin,
      KEA_SHELL_LOG: shellLog,
    };
    const originalEnv = Object.entries(env).map(([key]) => [key, process.env[key]] as const);
    Object.assign(process.env, env);
    t.after(() => {
      for (const [key, value] of originalEnv) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
      rmSync(root, { recursive: true, force: true });
    });

    let npmTicks = 0;
    let shellTicks = 0;
    const timer = setInterval(() => {
      if (readFileSync(npmLog, "utf8") === "start\n") npmTicks += 1;
      if (readFileSync(shellLog, "utf8") === "start\n") shellTicks += 1;
    }, 20);
    const [droid, qoder] = await Promise.all([
      getCliRuntimeStatus("droid"),
      getCliRuntimeStatus("qoder"),
    ]).finally(() => clearInterval(timer));
    t.diagnostic(`20 ms ticks during probes: npm=${npmTicks}, login shell=${shellTicks}`);

    assert.equal(readFileSync(npmLog, "utf8"), "start\ndone\n");
    assert.equal(readFileSync(shellLog, "utf8"), "start\ndone\n");
    assert.equal(droid.commandPath, droidBin);
    assert.equal(droid.version, "1.2.3");
    assert.equal(qoder.version, "4.5.6");
    await t.test("timers keep firing during the npm prefix probe", () => {
      assert.ok(npmTicks >= 10, `expected at least 10 ticks, got ${npmTicks}`);
    });
    await t.test("timers keep firing during the login-shell PATH probe", () => {
      assert.ok(shellTicks >= 10, `expected at least 10 ticks, got ${shellTicks}`);
    });
  }
);
