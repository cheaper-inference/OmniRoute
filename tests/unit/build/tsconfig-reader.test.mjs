import assert from "node:assert/strict";
import { existsSync, mkdtempSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { programFingerprint } from "../../../scripts/check/ratchet.mjs";

function fixture(t) {
  const root = mkdtempSync(path.join(tmpdir(), "tsconfig reader-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const file = path.join(root, "tsconfig.build.json");
  writeFileSync(
    file,
    `{
    // Preserve globs and the order of overrides in the recorded fingerprint.
    "extends":"./base.json", "include":["src/**/*.ts"], "exclude":["src/generated"],
    "compilerOptions":{"strict":true, "noEmit":true,}
  }`
  );
  writeFileSync(
    path.join(root, "base.json"),
    '{"compilerOptions":{"strict":false,"paths":{"@/*":["./src/*"]}}}'
  );
  return { root, file };
}

test("the installed config reader preserves JSONC paths, inherited options and overrides", (t) => {
  const { root, file } = fixture(t);
  symlinkSync(
    fileURLToPath(new URL("../../../node_modules", import.meta.url)),
    path.join(root, "node_modules"),
    "junction"
  );
  assert.deepEqual(programFingerprint(root, file, 42), {
    files: 42,
    include: ["src/**/*.ts"],
    exclude: ["src/generated"],
    compilerOptions: { strict: true, paths: { "@/*": ["./src/*"] }, noEmit: true },
  });
  writeFileSync(path.join(root, "base.json"), '{"compilerOptions": ?}');
  assert.throws(() => programFingerprint(root, file, 42), /cannot read base\.json: .+/);
});

test("a native config error closes the client and never retries with a different compiler", (t) => {
  const { root, file } = fixture(t);
  const alias = path.join(root, "node_modules/typescript-7");
  mkdirSync(alias, { recursive: true });
  writeFileSync(
    path.join(alias, "package.json"),
    JSON.stringify({ exports: { "./sync": "./sync.cjs" } })
  );
  writeFileSync(
    path.join(alias, "sync.cjs"),
    `
    const fs = require("node:fs");
    exports.API = class {
      readConfigFile(file) {
        this.file = file;
        return {error:{text: "native config error"}};
      }
      close() { fs.writeFileSync(this.file + ".closed",""); }
    };
  `
  );
  assert.throws(
    () => programFingerprint(root, file, 42),
    /cannot read tsconfig\.build\.json: native config error/
  );
  assert.ok(existsSync(file + ".closed"));
});

test("a CLI fixture without an installed native package keeps its local config reader", (t) => {
  const { root, file } = fixture(t);
  mkdirSync(path.join(root, "node_modules/typescript-7/bin"), { recursive: true });
  symlinkSync(
    fileURLToPath(new URL("../../../node_modules/typescript", import.meta.url)),
    path.join(root, "node_modules/typescript"),
    "junction"
  );
  assert.deepEqual(programFingerprint(root, file, 1).include, ["src/**/*.ts"]);
});
