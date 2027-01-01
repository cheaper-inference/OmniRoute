/**
 * The caveman "pleasantries" rule deleted a bare `sure` / `no problem` anywhere in a user turn, so
 * "I am not sure", "Are you sure the backup finished?" and "There is no problem with the schema"
 * lost the word that carries the meaning (the rule says it must not change request meaning).
 * `sure` and `no problem` are now removed only as an acknowledgement: at the start of a clause
 * and followed by punctuation. The rule exists twice (cavemanRules.ts and rules/en/filler.json).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

import { CAVEMAN_RULES } from "../../../open-sse/services/compression/cavemanRules.ts";
import { loadRulePack } from "../../../open-sse/services/compression/ruleLoader.ts";
import { applyCompression } from "../../../open-sse/services/compression/strategySelector.ts";

const filePack = JSON.parse(
  fs.readFileSync("open-sse/services/compression/rules/en/filler.json", "utf8")
) as { rules: Array<{ name: string; pattern: string }> };

const copies: Array<[string, RegExp]> = [
  ["cavemanRules.ts", CAVEMAN_RULES.find((rule) => rule.name === "pleasantries")!.pattern],
  [
    "rules/en/filler.json",
    loadRulePack("en", "filler").find((rule) => rule.name === "pleasantries")!.pattern,
  ],
];

const strip = (pattern: RegExp, text: string) =>
  text.replace(new RegExp(pattern.source, pattern.flags), "");

test("the two copies of the pleasantries pattern are identical", () => {
  const json = filePack.rules.find((rule) => rule.name === "pleasantries")!;
  assert.equal(copies[0][1].source, json.pattern);
  assert.equal(copies[1][1].source, json.pattern);
});

for (const [name, pattern] of copies) {
  test(`${name}: keeps 'sure' and 'no problem' when they carry the meaning`, () => {
    for (const text of [
      "I am not sure the migration is safe to run.",
      "Are you sure the backup finished before the deploy?",
      "I'm sure the backup finished.",
      "Am I sure? Check again.",
      "There is no problem with the schema, so do not touch it.",
      "Yes, no problem with the schema here is the claim.",
      "Sure enough, the build broke.",
      "Sure? I would double check first.",
      "Is that no problem? Tell me.",
      "Make sure to run the tests and be sure to commit.",
    ]) {
      assert.equal(strip(pattern, text), text, `${name} cut: ${text}`);
    }
  });

  test(`${name}: still removes 'sure' and 'no problem' as acknowledgements`, () => {
    assert.equal(strip(pattern, "Sure, I will do that."), "I will do that.");
    assert.equal(strip(pattern, "Done. Sure! Next step."), "Done. Next step.");
    assert.equal(strip(pattern, "First line\nSure, second line."), "First line\nsecond line.");
    assert.equal(strip(pattern, "Thanks. No problem, go ahead."), "go ahead.");
    assert.equal(strip(pattern, "OK, no problem. Run it."), "OK, Run it.");
    assert.equal(strip(pattern, "Thanks, no problem, you're welcome."), "");
  });
}

async function compressFirstUser(text: string): Promise<string> {
  // Two user turns: the latest one is left alone, the earlier one is what the rules rewrite.
  const body = {
    model: "gpt-4o",
    messages: [
      { role: "user", content: text },
      { role: "assistant", content: "ok" },
      { role: "user", content: "go on" },
    ],
  };
  const result = applyCompression(body, "standard", {
    model: "gpt-4o",
    config: { preserveSystemPrompt: true } as never,
  });
  return (result.body.messages as Array<{ content: string }>)[0].content;
}

test("standard compression keeps 'not sure'", async () => {
  const out = await compressFirstUser(
    "I am not sure the migration is safe to run on the production database, so wait for my go-ahead before you run it."
  );
  assert.match(out, /not sure/i, `uncertainty was cut: ${out}`);
});

test("standard compression keeps the question 'Are you sure'", async () => {
  const out = await compressFirstUser(
    "Are you sure the backup finished before the deploy started? Tell me before you proceed with the release please."
  );
  assert.match(out, /are you sure/i, `question was cut: ${out}`);
});

test("standard compression keeps 'no problem' when it is the claim", async () => {
  const out = await compressFirstUser(
    "There is no problem with the schema, so please do not touch it and keep the current column order exactly as is."
  );
  assert.match(out, /no problem/i, `claim was cut: ${out}`);
});

test("standard compression still drops a leading 'Sure,'", async () => {
  const out = await compressFirstUser(
    "Sure, I will explain how the migration touches the production database tables and indexes."
  );
  assert.doesNotMatch(out, /\bsure\b/i);
});
