/**
 * Settings > Resilience has two cards that did not save:
 *  - Wait for Cooldown: 90 s or 5 attempts equal the built-in defaults, so they were left out of the
 *    stored settings and the read went back to the older requestRetry / maxRetryIntervalSec keys.
 *  - Combo cooldown wait: the schema stopped at 30 s while the default is 90 s.
 */
import assert from "node:assert/strict";
import { after, beforeEach, describe, it } from "node:test";

import { GET, PATCH } from "../../src/app/api/resilience/route.ts";
import { getDbInstance, resetDbInstance } from "../../src/lib/db/core.ts";
import { getSettings, updateSettings } from "../../src/lib/db/settings.ts";
import {
  DEFAULT_RESILIENCE_SETTINGS,
  resolveResilienceSettings,
} from "../../src/lib/resilience/settings.ts";

async function save(body: unknown) {
  const response = await PATCH(
    new Request("http://localhost/api/resilience", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    })
  );
  return { status: response.status, body: await response.json() };
}

const read = async () => (await GET()).json();

/** What a direct request uses: chat.ts resolves the stored settings the same way. */
const inUse = async () => resolveResilienceSettings(await getSettings()).waitForCooldown;

beforeEach(async () => {
  await updateSettings({ resilienceSettings: {}, requestRetry: 3, maxRetryIntervalSec: 30 });
});

after(() => {
  resetDbInstance();
});

describe("Wait for Cooldown card", () => {
  it("keeps 90 s and 5 attempts over a stored 30 s and 3", async () => {
    const { waitForCooldown } = await read();
    assert.equal(waitForCooldown.maxRetryWaitSec, 30);
    assert.equal(waitForCooldown.maxRetries, 3);

    const saved = await save({
      waitForCooldown: { ...waitForCooldown, maxRetryWaitSec: 90, maxRetries: 5 },
    });
    assert.equal(saved.status, 200, JSON.stringify(saved.body));

    for (const card of [saved.body.waitForCooldown, (await read()).waitForCooldown]) {
      assert.equal(card.maxRetryWaitSec, 90);
      assert.equal(card.maxRetries, 5);
    }
    const used = await inUse();
    assert.equal(used.maxRetryWaitMs, 90_000);
    assert.equal(used.maxRetries, 5);
  });

  it("keeps each of the two values when only that one is sent", async () => {
    assert.equal((await save({ waitForCooldown: { maxRetryWaitSec: 90 } })).status, 200);
    let card = (await read()).waitForCooldown;
    assert.deepEqual([card.maxRetryWaitSec, card.maxRetries], [90, 3]);

    assert.equal((await save({ waitForCooldown: { maxRetries: 5 } })).status, 200);
    card = (await read()).waitForCooldown;
    assert.deepEqual([card.maxRetryWaitSec, card.maxRetries], [90, 5]);
  });

  it("turns the wait on again with the default values after it was off", async () => {
    await save({ waitForCooldown: { enabled: false, maxRetries: 0, maxRetryWaitSec: 0 } });
    assert.equal((await read()).waitForCooldown.enabled, false);

    await save({ waitForCooldown: { enabled: true, maxRetries: 5, maxRetryWaitSec: 90 } });
    const card = (await read()).waitForCooldown;
    assert.deepEqual([card.enabled, card.maxRetries, card.maxRetryWaitSec], [true, 5, 90]);
  });

  it("stays off after 0 attempts or 0 seconds, even with the switch on", async () => {
    for (const zero of [{ maxRetries: 0 }, { maxRetryWaitSec: 0 }]) {
      await save({ waitForCooldown: { enabled: true, maxRetries: 5, maxRetryWaitSec: 90 } });
      await save({ waitForCooldown: { enabled: true, ...zero } });
      assert.equal((await read()).waitForCooldown.enabled, false, JSON.stringify(zero));
      assert.equal((await inUse()).enabled, false, JSON.stringify(zero));
    }
  });

  it("still keeps a value that is not a default", async () => {
    await save({ waitForCooldown: { maxRetryWaitSec: 45, maxRetries: 2 } });
    const card = (await read()).waitForCooldown;
    assert.deepEqual([card.maxRetryWaitSec, card.maxRetries], [45, 2]);
  });
});

describe("Combo cooldown wait card", () => {
  it("saves with its default values", async () => {
    const { comboCooldownWait } = await read();
    assert.deepEqual(comboCooldownWait, DEFAULT_RESILIENCE_SETTINGS.comboCooldownWait);

    const saved = await save({ comboCooldownWait: { ...comboCooldownWait, maxAttempts: 4 } });
    assert.equal(saved.status, 200, JSON.stringify(saved.body));
    assert.deepEqual((await read()).comboCooldownWait, { ...comboCooldownWait, maxAttempts: 4 });
  });

  it("takes a wait up to the 5 minutes the normalizer allows, and no more", async () => {
    const saved = await save({ comboCooldownWait: { maxWaitMs: 300_000 } });
    assert.equal(saved.status, 200, JSON.stringify(saved.body));
    assert.equal((await read()).comboCooldownWait.maxWaitMs, 300_000);

    assert.equal((await save({ comboCooldownWait: { maxWaitMs: 300_001 } })).status, 400);
    assert.equal((await read()).comboCooldownWait.maxWaitMs, 300_000);
  });
});

describe("saving another card", () => {
  it("keeps 3 attempts and 30 s on a new install, where neither was ever stored", async () => {
    getDbInstance()
      .prepare(
        "DELETE FROM key_value WHERE namespace = 'settings' AND key IN ('requestRetry', 'maxRetryIntervalSec')"
      )
      .run();
    await updateSettings({ resilienceSettings: {} }); // also drops the cached settings
    const before = await read();
    assert.deepEqual(
      [before.waitForCooldown.maxRetries, before.waitForCooldown.maxRetryWaitSec],
      [3, 30]
    );

    const saved = await save({ requestQueue: { ...before.requestQueue, requestsPerMinute: 77 } });
    assert.equal(saved.status, 200, JSON.stringify(saved.body));
    assert.deepEqual((await read()).waitForCooldown, before.waitForCooldown);
  });

  it("keeps both waits", async () => {
    await save({ waitForCooldown: { maxRetryWaitSec: 90, maxRetries: 5 } });
    await save({ comboCooldownWait: { maxWaitMs: 60_000 } });
    const before = await read();

    const saved = await save({ requestQueue: { ...before.requestQueue, requestsPerMinute: 77 } });
    assert.equal(saved.status, 200, JSON.stringify(saved.body));

    const now = await read();
    assert.equal(now.requestQueue.requestsPerMinute, 77);
    assert.deepEqual(now.waitForCooldown, before.waitForCooldown);
    assert.deepEqual(now.comboCooldownWait, before.comboCooldownWait);
  });

  for (const [requestRetry, maxRetryIntervalSec] of [
    [3, 30],
    [7, 45],
    [5, 90],
  ]) {
    it(`changes nothing when any card is saved as loaded, from ${requestRetry} attempts and ${maxRetryIntervalSec} s`, async () => {
      await updateSettings({ requestRetry, maxRetryIntervalSec });
      const loaded = await read();
      const wait = loaded.waitForCooldown;
      assert.deepEqual(
        [wait.maxRetries, wait.maxRetryWaitSec],
        [requestRetry, maxRetryIntervalSec]
      );

      for (const section of Object.keys(loaded).filter((key) => key !== "legacy")) {
        const saved = await save({ [section]: loaded[section] });
        assert.equal(saved.status, 200, `${section}: ${JSON.stringify(saved.body)}`);
        assert.deepEqual(await read(), loaded, section);
      }
    });
  }
});
