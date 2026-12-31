import assert from "node:assert/strict";
import test from "node:test";
import { parseSkillsshRef } from "../../bin/cli/commands/skills.mjs";
import { SkillsShSkillIdSchema, SkillsShSourceSchema } from "../../src/lib/skills/skillssh.ts";

test("skills.sh references preserve source casing and discard URL decorations", () => {
  const expected = { source: "Example/Docs.v2", skillId: "Review_1-beta" };
  assert.equal(SkillsShSourceSchema.safeParse(expected.source).success, true);
  for (const input of [
    "  Example/Docs.v2/Review_1-beta  ",
    "https://www.skills.sh/Example/Docs.v2/Review_1-beta/?lang=en#usage",
  ]) {
    assert.deepEqual(parseSkillsshRef(input), expected);
  }
});

test("skills.sh reference IDs agree with the route schema at the length boundary", () => {
  const skillId = "a".repeat(100);
  const source = "example/docs";
  assert.equal(SkillsShSkillIdSchema.safeParse(skillId).success, true);
  assert.deepEqual(parseSkillsshRef(`${source}/${skillId}`), { source, skillId });
  assert.equal(SkillsShSkillIdSchema.safeParse(skillId + "b").success, false);
  assert.equal(parseSkillsshRef(`${source}/${skillId}b`), null);
});

test("skills.sh parsing returns null for missing input, malformed URLs and invalid source segments", () => {
  for (const value of [
    null,
    undefined,
    "https://",
    "https://skills.sh:invalid/example/docs/review",
    "example team/docs/review",
    "example/doc set/review",
    "example/./review",
  ]) {
    assert.equal(parseSkillsshRef(value), null, String(value));
  }
});
