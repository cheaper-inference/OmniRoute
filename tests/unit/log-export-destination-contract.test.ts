import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";

test("log export dashboard types bundle without the server presenter or its dependencies", async () => {
  const entry = "src/app/(dashboard)/dashboard/log-export/types.ts";
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    platform: "browser",
    format: "esm",
    write: false,
    metafile: true,
  });

  assert.deepEqual(Object.keys(result.metafile.inputs), [entry]);
  const [output] = Object.values(result.metafile.outputs);
  assert.deepEqual(output.exports, ["SECRET_PLACEHOLDER"]);
});
