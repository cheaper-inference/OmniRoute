import assert from "node:assert/strict";
import test from "node:test";

/**
 * The prebuilt PII bundle name lives in three places that cannot import each
 * other: the loader (runtime), the assembler (build) and the pack policy
 * (static lists). Renaming it in one place, or moving it out of the staging
 * allowlist, is silent until a packaged tree fails with ERR_MODULE_NOT_FOUND,
 * so pin both the name and the list that must hold it.
 */
test("the loader, the assembler and the pack lists agree on the bundle name", async () => {
  const loader = await import("../../../scripts/dev/responses-pii.mjs");
  const assembler = await import("../../../scripts/build/assembleStandalone.mjs");
  const policy = await import("../../../scripts/build/pack-artifact-policy.ts");
  const name = loader.RESPONSES_PII_BUNDLE;
  assert.equal(typeof name, "string");
  assert.match(name, /^[a-z0-9.-]+\.mjs$/);

  // The assembler must use the shared constant rather than its own spelling.
  const assemblerSource = (await import("node:fs")).readFileSync(
    new URL("../../../scripts/build/assembleStandalone.mjs", import.meta.url),
    "utf8"
  );
  // Any spelling counts: a quoted literal, a path-joined "./name", a template.
  assert.ok(
    !assemblerSource.includes(name),
    "the assembler must not carry the bundle filename at all"
  );
  assert.ok(assemblerSource.includes("RESPONSES_PII_BUNDLE"), "assembly must read the constant");

  // The staging allowlist is what the prepublish prune reads: if the bundle is
  // not there, it is deleted and the packaged boot dies.
  assert.ok(
    policy.APP_STAGING_ALLOWED_EXACT_PATHS.includes(name),
    `APP_STAGING_ALLOWED_EXACT_PATHS must admit ${name}`
  );
  // The pack allowlist prefixes every staging entry with dist/.
  assert.ok(
    policy.PACK_ARTIFACT_ALLOWED_EXACT_PATHS.includes(`dist/${name}`),
    `the derived allowlist must admit dist/${name}`
  );
  assert.ok(
    policy.PACK_ARTIFACT_REQUIRED_PATHS.includes(`dist/${name}`),
    `PACK_ARTIFACT_REQUIRED_PATHS must require dist/${name}`
  );
  assert.equal(typeof assembler.syncStandaloneExtraModules, "function");
});
