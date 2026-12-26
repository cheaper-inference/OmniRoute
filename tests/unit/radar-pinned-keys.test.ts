import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

import { PINNED_FEED_PUBLIC_KEYS, toPublicKey } from "../../src/lib/radar/pinnedKeys.ts";
import { verifyFeedBytes } from "../../src/lib/radar/verify.ts";

const ROOT = path.resolve(import.meta.dirname, "../..");
const CURRENT = "MCowBQYDK2VwAyEAgTRJp8E45rtMLo7LiigexGl230wGiV5/sZddXFfQUdY=";
const RESERVE = "MCowBQYDK2VwAyEAHUg6fef73C/QRg3cfOBjj4iiiZEa9StjbXqsH7YjkRo=";

function keyPair() {
  const { publicKey, privateKey } = crypto.generateKeyPairSync("ed25519");
  return {
    publicB64: publicKey.export({ type: "spki", format: "der" }).toString("base64"),
    sign: (bytes: Buffer) => crypto.sign(null, bytes, privateKey).toString("base64"),
  };
}

test("the key that signs today comes first and the reserve key follows it", () => {
  assert.deepEqual([...PINNED_FEED_PUBLIC_KEYS], [CURRENT, RESERVE]);
});

test("the reserve key fingerprint matches the one the owner confirmed", () => {
  const der = Buffer.from(RESERVE, "base64");
  assert.equal(
    crypto.createHash("sha256").update(der).digest("hex").slice(0, 16),
    "493691287d69ef87"
  );
});

test("every pinned key is an Ed25519 public key", () => {
  for (const key of PINNED_FEED_PUBLIC_KEYS) {
    assert.equal(toPublicKey(key)?.asymmetricKeyType, "ed25519", key);
  }
});

test("a feed signed by the second key of the list is accepted, whatever the order", () => {
  const signing = keyPair();
  const reserve = keyPair();
  const outsider = keyPair();
  const feed = Buffer.from('{"version":"reserve-test"}');
  const keys = [signing.publicB64, reserve.publicB64];

  assert.equal(verifyFeedBytes(feed, reserve.sign(feed), keys), true);
  assert.equal(verifyFeedBytes(feed, signing.sign(feed), keys), true);
  assert.equal(verifyFeedBytes(feed, reserve.sign(feed), [...keys].reverse()), true);
  assert.equal(verifyFeedBytes(feed, outsider.sign(feed), keys), false);
});

test("the radar monitor can still read each pinned key from the source text", () => {
  const source = fs.readFileSync(path.join(ROOT, "src/lib/radar/pinnedKeys.ts"), "utf8");
  for (const key of PINNED_FEED_PUBLIC_KEYS) assert.ok(source.includes(`"${key}"`), key);
});
