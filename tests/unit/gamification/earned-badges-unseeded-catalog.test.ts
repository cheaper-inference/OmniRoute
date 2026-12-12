import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Badges are unlocked straight into `user_badges` (events.ts → unlockBadge), but the earned
// reads INNER JOIN `badge_definitions`, and only GET /api/gamification/badges seeded that
// catalog. On an install where nobody had opened the catalog yet, a key that had earned a
// badge got `[]` from /api/gamification/badges/earned; on the profile page that request
// races the catalog request that seeds.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-earned-unseeded-"));
const ORIGINAL_INITIAL_PASSWORD = process.env.INITIAL_PASSWORD;
process.env.DATA_DIR = TEST_DATA_DIR;
delete process.env.INITIAL_PASSWORD;
if (!process.env.API_KEY_SECRET) {
  process.env.API_KEY_SECRET = "test-earned-unseeded-secret-" + Date.now();
}

const { getDbInstance, resetDbInstance } = await import("../../../src/lib/db/core.ts");
const { unlockBadge, getBadgeDefinitions } = await import("../../../src/lib/db/gamification.ts");
const { GET } = await import("../../../src/app/api/gamification/badges/earned/route.ts");
const { NextRequest } = await import("next/server");

interface EarnedBadge {
  apiKeyId: string;
  badgeId: string;
  badgeName?: string;
}

async function getEarned(query = ""): Promise<EarnedBadge[]> {
  const response = await GET(
    new NextRequest(`http://localhost/api/gamification/badges/earned${query}`)
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { badges: EarnedBadge[] };
  return body.badges;
}

test.before(() => {
  unlockBadge("key-a", "first-token");
});

// Every case starts from a catalog nobody has seeded, which is the state of an install where
// the badge catalog page was never opened.
test.beforeEach(() => {
  getDbInstance().prepare("DELETE FROM badge_definitions").run();
  assert.equal(getBadgeDefinitions().length, 0);
});

test.after(() => {
  try {
    getDbInstance().close();
  } catch {
    /* ignore */
  }
  try {
    resetDbInstance();
  } catch {
    /* ignore */
  }
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_INITIAL_PASSWORD === undefined) delete process.env.INITIAL_PASSWORD;
  else process.env.INITIAL_PASSWORD = ORIGINAL_INITIAL_PASSWORD;
});

test("GET /api/gamification/badges/earned?apiKeyId returns a badge earned before the catalog was seeded", async () => {
  const badges = await getEarned("?apiKeyId=key-a");
  assert.deepEqual(badges.map((b) => b.badgeId), ["first-token"]);
  assert.equal(badges[0].badgeName, "First Token");
});

test("GET /api/gamification/badges/earned without apiKeyId returns a badge earned before the catalog was seeded", async () => {
  const badges = await getEarned();
  assert.deepEqual(badges.map((b) => b.badgeId), ["first-token"]);
});
