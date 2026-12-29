import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";

/**
 * A pull request opened before the one-file-per-flag migration adds its flag to a module the
 * migration deleted (featureFlagDefinitionsExtras.ts or a per-area split). Resolving that
 * modify/delete conflict by deleting the module drops the flag silently: an unknown key still
 * resolves (DB override > env > "false"), so nothing fails. This test reads every flag key that
 * src/ and open-sse/ pass as a literal to a flag reader and requires it to be a registered flag.
 */

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

/** Functions that resolve a feature flag by key (src/shared/utils/featureFlags.ts and wrappers). */
const FLAG_READERS = [
  "isFeatureFlagEnabled", // src/shared/utils/featureFlags.ts
  "resolveFeatureFlag", // src/shared/utils/featureFlags.ts
  "isDefaultOffFlagEnabled", // src/shared/utils/featureFlags.ts
  "getFeatureFlagOverride", // src/lib/db/featureFlags.ts
  "resolveRegisteredFeatureFlag", // src/shared/utils/featureFlagResolverBridge.ts
  "isRegisteredFeatureFlagEnabled", // open-sse/utils/registeredFeatureFlag.ts
  "resolveBooleanFeatureFlag", // src/lib/resilience/settings/normalize.ts
  "readFlag", // src/lib/guardrails/agentGuard/settings.ts
  "getFlag", // src/lib/radar/scheduler.ts (defaults to isFeatureFlagEnabled)
];

/**
 * Keys read through the flag resolver on purpose without a catalog definition: env / DB
 * override knobs that predate this test. Each entry names the file that reads it.
 */
const UNREGISTERED_BY_DESIGN: Record<string, string> = {
  PROBE_CAN_DISABLE: "src/shared/utils/probeOrigin.ts",
  STREAM_THROUGHPUT_WATCHDOG_ENABLED: "src/lib/resilience/settings/normalize.ts",
};

const CALL = new RegExp(
  `\\b(?:${FLAG_READERS.join("|")})\\(\\s*["'\`]([A-Z][A-Z0-9_]*)["'\`]`,
  "g"
);

function* sourceFiles(dir: string): Generator<string> {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* sourceFiles(abs);
    else if (/\.(?:ts|tsx|mts|mjs|js|cjs)$/.test(entry.name)) yield abs;
  }
}

/** Every literal key passed to a flag reader, with the files that read it. */
function flagKeysReadInCode(dirs: string[]): Map<string, Set<string>> {
  const found = new Map<string, Set<string>>();
  for (const dir of dirs) {
    for (const file of sourceFiles(dir)) {
      for (const match of fs.readFileSync(file, "utf8").matchAll(CALL)) {
        const files = found.get(match[1]) ?? new Set<string>();
        files.add(path.relative(root, file));
        found.set(match[1], files);
      }
    }
  }
  return found;
}

const readInCode = flagKeysReadInCode([path.join(root, "src"), path.join(root, "open-sse")]);
const registered = new Set(FEATURE_FLAG_DEFINITIONS.map((d) => d.key));

test("every flag key the code reads by literal is a registered flag", () => {
  const missing = [...readInCode]
    .filter(([key]) => !registered.has(key) && !(key in UNREGISTERED_BY_DESIGN))
    .map(([key, files]) => `${key} (read in ${[...files].join(", ")})`);
  assert.deepEqual(
    missing,
    [],
    "add src/shared/constants/featureFlags/<KEY>.ts and run npm run gen:feature-flags"
  );
});

test("the scan finds the flag reads it is meant to guard", () => {
  assert.ok(readInCode.size > 50, `only ${readInCode.size} flag keys found in src/ and open-sse/`);
  assert.ok(readInCode.has("PII_REDACTION_ENABLED") || readInCode.has("RADAR_ENABLED"));
});

test("each key unregistered by design is still read where it says, and still unregistered", () => {
  for (const [key, file] of Object.entries(UNREGISTERED_BY_DESIGN)) {
    assert.ok(readInCode.get(key)?.has(file), `${key} is no longer read in ${file}: drop it`);
    assert.ok(!registered.has(key), `${key} is registered now: drop it from the list`);
  }
});
