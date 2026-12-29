import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { describeVolatileEnvWarning } from "../../bin/cli/utils/volatileEnvPath.mjs";

test("malformed template lines neither supply defaults nor hide later assignments", (t) => {
  const root = mkdtempSync(join(tmpdir(), "cli-template-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const packageRoot = join(root, "node_modules", "omniroute");
  mkdirSync(packageRoot, { recursive: true });
  writeFileSync(join(packageRoot, ".env.example"), "LABELS\n=orphan\nLABEL=default\n");
  const paths = {
    packageRoot,
    envPath: join(packageRoot, ".env"),
    durableEnvPath: join(root, "data", ".env"),
    suppliedKeys: true,
  };
  const warningFor = (value: string) =>
    describeVolatileEnvWarning({
      ...paths,
      suppliedValues: new Map([["LABEL", value]]),
    });

  assert.equal(warningFor("default"), null);
  const warning = warningFor("LABELS");
  assert.ok(warning);
  assert.ok(warning.includes(paths.durableEnvPath));
  assert.ok(!warning.includes("LABELS"));
});
