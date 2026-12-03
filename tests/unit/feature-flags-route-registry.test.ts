/**
 * GET /api/settings/feature-flags is what the dashboard grid (and the Enterprise overlay of it)
 * reads. Moving each flag definition to its own file must not change that response: one entry
 * per registered flag, in registry order, carrying the definition's own fields.
 */
import { test, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omni-ff-route-registry-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const settings = await import("../../src/lib/db/settings.ts");
const ffDb = await import("../../src/lib/db/featureFlags.ts");
const { FEATURE_FLAG_DEFINITIONS } =
  await import("../../src/shared/constants/featureFlagDefinitions.ts");
const route = await import("../../src/app/api/settings/feature-flags/route.ts");
const { NextRequest } = await import("next/server");

after(() => {
  core.resetDbInstance?.();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const PAYLOAD_FIELDS = [
  "key",
  "label",
  "description",
  "category",
  "type",
  "enumValues",
  "defaultValue",
  "effectiveValue",
  "source",
  "requiresRestart",
  "warningLevel",
];

test("GET lists every registered flag once, in registry order, with its definition", async () => {
  const previousRequireLogin = (await settings.getSettings()).requireLogin;
  await settings.updateSettings({ requireLogin: false });
  ffDb.clearAllFeatureFlagOverrides();
  try {
    const res = await route.GET(new NextRequest("http://localhost/api/settings/feature-flags"));
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.deepEqual(Object.keys(body), ["flags", "summary"]);
    assert.deepEqual(
      body.flags.map((flag: { key: string }) => flag.key),
      FEATURE_FLAG_DEFINITIONS.map((def) => def.key)
    );
    assert.equal(body.summary.total, FEATURE_FLAG_DEFINITIONS.length);

    FEATURE_FLAG_DEFINITIONS.forEach((def, i) => {
      const flag = body.flags[i];
      for (const field of PAYLOAD_FIELDS) {
        assert.ok(field in flag || field === "warningLevel", `${def.key}: no ${field}`);
      }
      assert.deepEqual(
        {
          label: flag.label,
          description: flag.description,
          category: flag.category,
          type: flag.type,
          enumValues: flag.enumValues,
          defaultValue: flag.defaultValue,
          requiresRestart: flag.requiresRestart,
          warningLevel: flag.warningLevel,
        },
        {
          label: def.label,
          description: def.description,
          category: def.category,
          type: def.type,
          enumValues: def.enumValues ?? null,
          defaultValue: def.defaultValue,
          requiresRestart: def.requiresRestart,
          warningLevel: def.warningLevel,
        },
        def.key
      );
    });
  } finally {
    await settings.updateSettings({ requireLogin: previousRequireLogin });
  }
});
