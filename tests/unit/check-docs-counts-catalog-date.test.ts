import test from "node:test";
import assert from "node:assert/strict";
import { buildChecks, planDerivedRewrites } from "../../scripts/check/check-docs-counts-sync.mjs";

const OLD_DATE = "2026-11-23";
const NEW_DATE = "2026-11-27";
const README = "README.md";
const FREE_TIERS = "docs/reference/FREE_TIERS.md";
const readmeNote = `> <br/> <sub>Catalog last audited on ${OLD_DATE}. The figures move both ways.</sub>`;
const readmeImage = `<img src="./docs/diagrams/free-tier-budget.svg" width="100%" alt="Two dates, ${OLD_DATE} in the caption, catalog audited ${OLD_DATE}. More copy."/>`;
const referenceHeading = `## Per-provider free-tier (catalog audited ${OLD_DATE})`;
const referenceNote =
  "> Maintained by hand from the per-model catalog (`open-sse/config/freeModelCatalog.data.ts`); " +
  `last checked ${OLD_DATE}. Sorted by the real monthly tokens.`;
const otherDate = `Earlier catalog research (${OLD_DATE}). A provider was last checked 2026-09-02.`;

const claims = [
  { id: "free-catalog-date-readme-budget-alt", file: README, sentence: readmeImage },
  { id: "free-catalog-date-readme", file: README, sentence: readmeNote },
  { id: "free-catalog-date-reference-heading", file: FREE_TIERS, sentence: referenceHeading },
];

function catalogChecks(catalogDate: unknown) {
  const code = catalogDate === undefined ? {} : { catalogDate };
  const checks = buildChecks({ facts: { code } });
  assert.equal(
    checks.some(({ claimId }) => claimId === "free-catalog-date-reference-note"),
    false
  );
  return claims.map((claim) => {
    const check = checks.find(({ claimId }) => claimId === claim.id);
    assert.ok(check, `missing ${claim.id}`);
    assert.deepEqual(check.files, [claim.file]);
    assert.equal(check.scope, "derived");
    assert.equal(check.strict, true);
    assert.ok(check.validate && check.plan);
    return { ...claim, validate: check.validate, plan: check.plan };
  });
}

test("each catalog date check rewrites only its own stale date and is idempotent", () => {
  for (const { sentence, validate, plan } of catalogChecks(NEW_DATE)) {
    const content = `${otherDate}\n\n${sentence}\n`;
    const before = validate(content);
    assert.equal(before.ok, false);
    assert.match(before.detail, /2026-11-23.*2026-11-27/);
    const start = content.lastIndexOf(OLD_DATE);
    assert.deepEqual(plan(content), {
      edits: [{ start, end: start + OLD_DATE.length, to: NEW_DATE }],
      manual: [],
    });
    const after = content.slice(0, start) + NEW_DATE + content.slice(start + OLD_DATE.length);
    assert.equal(validate(after).ok, true);
    assert.deepEqual(plan(after), { edits: [], manual: [] });
  }
});

test("the catalog date plan refreshes the README image and note and only the reference heading", () => {
  const contents: Record<string, string> = {
    [README]: `${readmeImage}\n\n${readmeNote}\n\n${otherDate}\n`,
    [FREE_TIERS]: `${referenceHeading}\n\n${referenceNote}\n\n${otherDate}\n`,
  };
  const { files, manual } = planDerivedRewrites({
    facts: { code: { catalogDate: NEW_DATE } },
    readFile: (file) => contents[file] ?? null,
  });
  assert.deepEqual(
    files.map(({ path, after, changes }) => ({
      path,
      after,
      changes: changes.map(({ claimId, from, to }) => ({ claimId, from, to })),
    })),
    [README, FREE_TIERS].map((path) => ({
      path,
      after: [
        ...claims
          .filter(({ file }) => file === path)
          .map(({ sentence }) =>
            sentence
              .replace(`audited ${OLD_DATE}`, `audited ${NEW_DATE}`)
              .replace(`audited on ${OLD_DATE}`, `audited on ${NEW_DATE}`)
          ),
        ...(path === FREE_TIERS ? [referenceNote] : []),
        `${otherDate}\n`,
      ].join("\n\n"),
      changes: claims
        .filter(({ file }) => file === path)
        .map(({ id }) => ({ claimId: id, from: OLD_DATE, to: NEW_DATE })),
    }))
  );
  assert.ok(!manual.some(({ label }) => label.startsWith("Free-tier catalog audit date")));
});

test("an absent catalog date fact leaves all three checks unjudged", () => {
  for (const { validate, plan } of catalogChecks(undefined)) {
    assert.equal(validate(otherDate).ok, true);
    assert.deepEqual(plan(otherDate), { edits: [], manual: [] });
  }
});

test("a malformed catalog date fact fails with an explicit error and no edits", () => {
  for (const invalid of ["2026-11-7", "2026-02-30", "", 20261127]) {
    for (const { sentence, validate, plan } of catalogChecks(invalid)) {
      const verdict = validate(sentence);
      assert.equal(verdict.ok, false);
      assert.match(verdict.detail, /code\.catalogDate.*YYYY-MM-DD/);
      assert.deepEqual(plan(sentence), { edits: [], manual: [verdict.detail] });
    }
  }
});

test("missing, malformed and duplicate catalog date claims require a manual edit", () => {
  for (const { sentence, validate, plan } of catalogChecks(NEW_DATE)) {
    const cases = [
      { content: otherDate, detail: /missing/ },
      { content: sentence.replaceAll(OLD_DATE, "2026-11-2"), detail: /malformed/ },
      { content: `${sentence}\n\n${sentence}`, detail: /ambiguous/ },
    ];
    for (const { content, detail } of cases) {
      const verdict = validate(content);
      assert.equal(verdict.ok, false);
      assert.match(verdict.detail, detail);
      assert.deepEqual(plan(content), { edits: [], manual: [verdict.detail] });
    }
  }
});
