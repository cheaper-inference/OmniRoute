import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import fsPromises from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { tailscaleEnableSchema } from "../../src/app/api/tunnels/tailscale/routeUtils.ts";
import {
  buildWindowsTailscaleInstallCommand,
  createTailscaleInstallStagingDir,
} from "../../src/lib/tailscaleTunnel.ts";

test("tailscale enable accepts only valid TCP ports", () => {
  assert.equal(tailscaleEnableSchema.safeParse({ port: 1 }).success, true);
  assert.equal(tailscaleEnableSchema.safeParse({ port: 65535 }).success, true);
  assert.equal(tailscaleEnableSchema.safeParse({ port: 0 }).success, false);
  assert.equal(tailscaleEnableSchema.safeParse({ port: 65536 }).success, false);
});

test("Windows installer command escapes apostrophes in MSI paths", () => {
  assert.equal(
    buildWindowsTailscaleInstallCommand("C:\\Users\\O'Brien\\tailscale-setup.msi"),
    "Start-Process msiexec -ArgumentList '/i','C:\\Users\\O''Brien\\tailscale-setup.msi','TS_NOLAUNCH=true','/quiet','/norestart' -Verb RunAs -Wait"
  );
});

test("Tailscale installer staging directories are unique and private (#23705)", async () => {
  const first = await createTailscaleInstallStagingDir();
  const second = await createTailscaleInstallStagingDir();
  try {
    assert.notEqual(first, second);
    assert.equal(path.resolve(path.dirname(first)), path.resolve(os.tmpdir()));
    assert.equal(path.resolve(path.dirname(second)), path.resolve(os.tmpdir()));
    if (process.platform !== "win32") {
      const mode = (await fsPromises.stat(first)).mode & 0o777;
      assert.equal(mode & 0o077, 0, "staging directory must not be accessible to other users");
    }
  } finally {
    await Promise.all([
      fsPromises.rm(first, { recursive: true, force: true }),
      fsPromises.rm(second, { recursive: true, force: true }),
    ]);
  }
});

test("Tailscale installer no longer stages downloads at predictable tmp filenames (#23705)", () => {
  const source = fs.readFileSync(path.join(process.cwd(), "src/lib/tailscaleTunnel.ts"), "utf8");
  assert.doesNotMatch(source, /path\.join\(os\.tmpdir\(\), "tailscale(?:-setup)?\.(?:pkg|msi)"\)/);
});
