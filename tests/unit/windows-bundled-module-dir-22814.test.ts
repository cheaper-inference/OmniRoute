import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

describe("#22814: safe module dir resolution when fileURLToPath throws on bundled CI URLs", () => {
  it("loads bin/cli/i18n.mjs and bin/cli/provider-catalog.mjs without throwing", async () => {
    const i18n = await import("../../bin/cli/i18n.mjs");
    const catalog = await import("../../bin/cli/provider-catalog.mjs");
    assert.equal(typeof i18n.t, "function");
    assert.ok(Array.isArray(catalog.COMMON_PROVIDERS));
  });

  it("guards all fileURLToPath(import.meta.url) calls in the patched modules inside try/catch", () => {
    const files = [
      "bin/cli/i18n.mjs",
      "bin/cli/provider-catalog.mjs",
      "src/lib/logExport/childRunner.ts",
      "src/lib/db/healthCheckRunner.ts",
      "src/lib/copilot/codegraphKnowledge.ts",
    ];
    for (const rel of files) {
      const src = readFileSync(resolve(process.cwd(), rel), "utf8");
      const matches = [...src.matchAll(/fileURLToPath\s*\(/g)];
      assert.ok(matches.length >= 1, `expected fileURLToPath in ${rel}`);
      for (const m of matches) {
        const before = src.slice(Math.max(0, m.index! - 200), m.index!);
        assert.match(before, /try\s*\{/, `fileURLToPath in ${rel} must be inside try/catch`);
      }
    }
  });

  it("simulates a bundled Linux file:///home/runner/... URL in safeModuleDir fallback", () => {
    if (process.platform === "win32") {
      assert.throws(() => fileURLToPath("file:///home/runner/work/OmniRoute/OmniRoute/bin/cli/i18n.mjs"));
    }
    const safeResolve = (url: string) => {
      try {
        return fileURLToPath(url);
      } catch {
        return null;
      }
    };
    assert.equal(
      safeResolve("file:///home/runner/work/OmniRoute/OmniRoute/bin/cli/i18n.mjs"),
      null
    );
  });
});
