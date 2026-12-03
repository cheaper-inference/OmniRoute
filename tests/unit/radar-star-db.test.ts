import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";

process.env.STORAGE_ENCRYPTION_KEY = randomUUID();

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const radar = await import("../../src/lib/db/radar.ts");

const emptyStar = { login: null, pass: null, passExpiresAt: null, githubToken: null };
const unlocked = {
  login: "octo",
  pass: `osp1.${randomUUID()}.test`,
  passExpiresAt: "2026-12-31T00:00:00.000Z",
};
const githubToken = randomUUID();

test.after(() => {
  resetDbInstance();
  delete process.env.STORAGE_ENCRYPTION_KEY;
});

test("Radar stores the star pass and token encrypted and can clear each credential", () => {
  const db = getDbInstance();
  const readStoredCredentials = db.prepare<{ pass: string; token: string }>(`
    SELECT star_pass_encrypted AS pass, star_github_token_encrypted AS token
    FROM radar_settings WHERE id = 1
  `);
  assert.deepEqual(radar.getRadarStarState(), emptyStar);

  radar.setRadarStarGithubToken(githubToken);
  radar.setRadarStarUnlocked(unlocked);
  assert.deepEqual(radar.getRadarStarState(), { ...unlocked, githubToken });
  const stored = readStoredCredentials.get();
  assert.ok(stored);
  assert.ok(stored.pass.startsWith("enc:v1:"));
  assert.ok(stored.token.startsWith("enc:v1:"));
  assert.ok(!stored.pass.includes(unlocked.pass));
  assert.ok(!stored.token.includes(githubToken));

  radar.clearRadarStarPass();
  assert.deepEqual(radar.getRadarStarState(), { ...emptyStar, githubToken });
  radar.clearRadarStar();
  assert.deepEqual(radar.getRadarStarState(), emptyStar);
});

test("Radar retains the gate observation after reopening the database", () => {
  assert.deepEqual(radar.getRadarStarGateState(), {
    mode: null,
    enforceAfter: null,
    lastGateResult: null,
  });
  const gate = { mode: "enforce", enforceAfter: "2027-01-10T00:00:00Z" } as const;
  radar.setRadarStarGateFromHealth(gate);
  radar.setRadarStarLastGateResult("star_required");
  resetDbInstance();
  assert.deepEqual(radar.getRadarStarGateState(), { ...gate, lastGateResult: "star_required" });

  radar.setRadarStarGateFromHealth(null);
  assert.deepEqual(radar.getRadarStarGateState(), {
    mode: null,
    enforceAfter: null,
    lastGateResult: "star_required",
  });
});

test("turning off Radar clears the stored star credentials", () => {
  radar.setRadarOptIn(true);
  radar.setRadarStarGithubToken(githubToken);
  radar.setRadarStarUnlocked(unlocked);

  radar.setRadarOptIn(false);

  assert.deepEqual(radar.getRadarStarState(), emptyStar);
});
