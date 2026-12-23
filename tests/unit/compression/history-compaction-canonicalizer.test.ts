import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

import { validateHistoryConfig } from "../../../open-sse/services/historyCompaction/config.ts";
import {
  canonicalizePinEntries,
  pinSignatureOf,
  formatCacheEpoch,
} from "../../../open-sse/services/historyCompaction/canonicalizer.ts";
import { PIN_REASONS } from "../../../open-sse/services/historyCompaction/types.ts";

const BASIC_RAW: Array<[string, number]> = [
  ["system", 4],
  ["system", 1],
  ["latestUser", 6],
  ["lastGroup", 6],
  ["reasoning", 3],
  ["reasoning", 1],
];
const BASIC_EXPECTED_BYTES =
  '[["system",1],["system",4],["latestUser",6],["lastGroup",6],["reasoning",1],["reasoning",3]]';
const BASIC_SHA = "c097084767e587f18fadfe2611e1a23d2a87f106a74592b9c6750057da2e010b";

const REPEATED_RAW: Array<[string, number]> = [
  ["reference", 5],
  ["referenceSource", 4],
  ["system", 4],
  ["latestUser", 6],
  ["system", 1],
  ["reference", 2],
  ["opaqueDependency", 7],
  ["lastGroup", 6],
  ["reference", 2],
  ["opaqueDependency", 3],
  ["referenceSource", 1],
  ["system", 1],
];
const REPEATED_EXPECTED_BYTES =
  '[["system",1],["system",4],["latestUser",6],["lastGroup",6],["referenceSource",1],["referenceSource",4],["reference",2],["reference",5],["opaqueDependency",3],["opaqueDependency",7]]';
const REPEATED_SHA = "2c93551c16909d3104971db00cc36fd702587115c58c87b995badece16f223b3";

describe("history compaction config validation", () => {
  it("applies documented defaults for targetGroups and protocols", () => {
    const r = validateHistoryConfig({ mode: "shadow", maxGroups: 90 });
    assert.equal(r.ok, true);
    if (!r.ok) return;
    assert.equal(r.config.targetGroups, 72);
    assert.deepEqual(r.config.protocols, [
      "chat_completions",
      "responses_inline",
      "claude_messages",
      "gemini_generate",
    ]);
  });

  it("clamps default targetGroups so S = maxGroups - targetGroups is at least 2", () => {
    const three = validateHistoryConfig({ mode: "shadow", maxGroups: 3 });
    assert.equal(three.ok && three.config.targetGroups, 1);
    const four = validateHistoryConfig({ mode: "shadow", maxGroups: 4 });
    assert.equal(four.ok && four.config.targetGroups, 2);
  });

  it("defaults mode to off when omitted and keeps explicit off", () => {
    const omitted = validateHistoryConfig({ maxGroups: 10 });
    assert.equal(omitted.ok && omitted.config.mode, "off");
    const explicit = validateHistoryConfig({ mode: "off", maxGroups: 10 });
    assert.equal(explicit.ok && explicit.config.mode, "off");
  });

  it("normalizes protocol lists to unique canonical order", () => {
    const r = validateHistoryConfig({
      mode: "shadow",
      maxGroups: 10,
      protocols: ["gemini_generate", "chat_completions", "gemini_generate"],
    });
    assert.equal(r.ok, true);
    if (!r.ok) return;
    assert.deepEqual(r.config.protocols, ["chat_completions", "gemini_generate"]);
  });

  it("rejects invalid objects, unknown keys, ranges and enums", () => {
    const bad: unknown[] = [
      null,
      [],
      "shadow",
      { mode: "shadow" },
      { mode: "shadow", maxGroups: 2 },
      { mode: "shadow", maxGroups: 10.5 },
      { mode: "shadow", maxGroups: "10" },
      { mode: "shadow", maxGroups: 10, targetGroups: 0 },
      { mode: "shadow", maxGroups: 10, targetGroups: 9 },
      { mode: "shadow", maxGroups: 10, targetGroups: 3.2 },
      { mode: "live", maxGroups: 10 },
      { mode: "shadow", maxGroups: 10, protocols: [] },
      { mode: "shadow", maxGroups: 10, protocols: ["websocket"] },
      { mode: "shadow", maxGroups: 10, protocols: "chat_completions" },
      { mode: "shadow", maxGroups: 10, thresholdMs: 1000 },
    ];
    for (const value of bad) {
      const r = validateHistoryConfig(value);
      assert.equal(r.ok, false, `expected rejection for ${JSON.stringify(value)}`);
      if (!r.ok) assert.equal(r.code, "history_compaction_invalid_config");
    }
  });
});

describe("pin entry canonicalizer and cacheEpoch", () => {
  it("lists the closed pin reason order with all twelve labels", () => {
    assert.deepEqual(PIN_REASONS, [
      "system",
      "specialFirst",
      "latestUser",
      "lastGroup",
      "configuration_update",
      "additional_tools",
      "latestCompaction",
      "reasoning",
      "referenceSource",
      "reference",
      "opaqueDependency",
      "unknown",
    ]);
  });

  it("matches pinEntries-basic-v1 literal bytes and hash", () => {
    const out = canonicalizePinEntries(BASIC_RAW);
    const bytes = JSON.stringify(out);
    assert.equal(bytes, BASIC_EXPECTED_BYTES);
    assert.equal(createHash("sha256").update(bytes, "utf8").digest("hex"), BASIC_SHA);
    assert.equal(pinSignatureOf(BASIC_RAW), BASIC_SHA);
  });

  it("does not mutate its input array", () => {
    const copy = structuredClone(REPEATED_RAW);
    canonicalizePinEntries(REPEATED_RAW);
    assert.deepEqual(REPEATED_RAW, copy);
  });

  it("matches pinEntries-repeated-types-v2 ordering and deduplication", () => {
    const out = canonicalizePinEntries(REPEATED_RAW);
    const bytes = JSON.stringify(out);
    assert.equal(bytes, REPEATED_EXPECTED_BYTES);
    assert.equal(createHash("sha256").update(bytes, "utf8").digest("hex"), REPEATED_SHA);
  });

  it("separates referenceSource from reference instead of merging them", () => {
    const merged = pinSignatureOf([["reference", 2]]);
    const split = pinSignatureOf([
      ["referenceSource", 2],
      ["reference", 2],
    ]);
    assert.notEqual(merged, split);
  });

  it("verifies the three legacy canonical byte strings by direct UTF-8 hashing only", () => {
    const vectors: Array<[string, string]> = [
      [
        '[["system",1],["system",4],["latestUser",6],["lastGroup",6],["reference",2],["reference",5],["opaqueDependency",3],["opaqueDependency",7]]',
        "53556a0ed6d20362c5626acdaeccee5d16f29088889fef8d2567d6d6dc671646",
      ],
      [
        '[["latestUser",5],["lastGroup",5],["reasoning",2],["reference",5],["opaqueDependency",3]]',
        "7faedf5aef034d8e05bd9d748e6791f7ea6e4f0a7103908ada88e40b8d479bc6",
      ],
      ["[]", "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"],
    ];
    for (const [bytes, digest] of vectors) {
      assert.equal(createHash("sha256").update(Buffer.from(bytes, "utf8")).digest("hex"), digest);
    }
    assert.equal(pinSignatureOf([]), vectors[2][1]);
  });

  it("formats cacheEpoch and the empty-window sentinel", () => {
    const sig = pinSignatureOf([]);
    assert.equal(formatCacheEpoch(1, 1, 18, "abc"), "1:1:18:abc");
    assert.equal(formatCacheEpoch(1, null, null, sig), `1:null:null:${sig}`);
    assert.equal(formatCacheEpoch(0, null, null, sig), `0:null:null:${sig}`);
  });
});
