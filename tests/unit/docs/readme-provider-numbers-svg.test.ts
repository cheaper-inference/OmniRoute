import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { releaseOnlyUnlessTouched } from "../../../scripts/check/lib/derivedArtifactScope.mjs";
import {
  buildProviderNumbersCards,
  renderReadmeProviderNumbers,
} from "../../../scripts/docs/gen-readme-provider-numbers.mjs";
import { captureTextBoxes } from "../../../scripts/docs/readme-outline.mjs";
import {
  DERIVED_FACTS_PATH_ENV,
  hasFreeLabel,
  readmeFact,
  readmeFactText,
  README_FACTS,
} from "../../../scripts/docs/readmeFacts.mjs";
import { AI_PROVIDERS } from "../../../src/shared/constants/providers.ts";

const path = "docs/diagrams/provider-numbers.svg";

test(
  "provider-numbers.svg matches its generator byte for byte",
  {
    skip: releaseOnlyUnlessTouched(path),
  },
  async () => {
    assert.equal(readFileSync(path, "utf8"), await renderReadmeProviderNumbers());
  }
);

test("the provider figures use separate denominators for offers, rows, IDs and pools", async () => {
  const cards = await buildProviderNumbersCards();
  const [registered, freeOffers, catalog, recurring, active, distinct, pools, budget] = cards;
  const categoryCounts = registered.lines.flatMap((line) => line.match(/\d+/g) ?? []).map(Number);

  assert.equal(categoryCounts.length, 10);
  assert.equal(
    categoryCounts.reduce((sum, count) => sum + count, 0),
    Object.keys(AI_PROVIDERS).length
  );
  assert.equal(registered.value, readmeFact("providers"));
  assert.equal(freeOffers.value, hasFreeLabel(readmeFact("code.hasFreeProviders")));
  assert.equal(catalog.value, readmeFact("code.freeProviders.total"));
  assert.deepEqual(catalog.lines.slice(0, 4), [
    `${readmeFact("code.freeProviders.apiKey")} with an API key`,
    `${readmeFact("code.freeProviders.keyless")} without a key`,
    `${readmeFact("code.freeProviders.toolAccount")} through a tool account`,
    `${readmeFact("code.freeProviders.webChat")} through a web chat`,
  ]);
  assert.equal(recurring.value, readmeFact("code.freeForever"));
  assert.equal(active.value, readmeFact("code.freeAccessRows"));
  assert.equal(distinct.value, readmeFact("code.freeModels"));
  assert.equal(pools.value, readmeFact("code.freePublishedPools"));
  assert.equal(budget.value, `${readmeFactText("code.rowSumTotalLabel")}*`);
  assert.equal(budget.label, "Free tokens a month");
  assert.equal(
    budget.lines.join(" "),
    `* Sum of every catalog row, ended offers included. ${readmeFactText("code.headlineSteadyLabel")} counting each shared quota once. Not an OmniRoute allowance.`
  );
});

test("the provider figure SVG shows two rows of four outlined cards and embeds the mono flag", async () => {
  const svg = await renderReadmeProviderNumbers();
  const doc = new JSDOM(svg, { contentType: "image/svg+xml" }).window.document;
  const cards = [...doc.querySelectorAll(".provider-stat")];
  assert.deepEqual(
    cards.map((card) => card.getAttribute("transform")),
    [
      "translate(32,96)",
      "translate(320,96)",
      "translate(608,96)",
      "translate(896,96)",
      "translate(32,328)",
      "translate(320,328)",
      "translate(608,328)",
      "translate(896,328)",
    ]
  );
  assert.deepEqual(
    cards.map((card) => card.querySelector('text.ol[y="96"]')?.textContent),
    (await buildProviderNumbersCards()).map(({ label }) => label)
  );
  for (const card of cards) {
    const surface = card.querySelector("rect.surface");
    assert.ok(surface);
    const cardHeight = Number(surface.getAttribute("height"));
    const baselines = [...card.querySelectorAll("text")].map((text) =>
      Number(text.getAttribute("y"))
    );
    const bottomClearance = cardHeight - Math.max(...baselines);
    assert.ok(
      bottomClearance >= 16,
      `${card.getAttribute("transform")} has ${bottomClearance}px below its last baseline`
    );
  }
  assert.equal(doc.querySelector("text.mono")?.textContent, "hasFree");
  const budgetCard = cards.at(-1);
  assert.equal(doc.querySelectorAll("rect.accent").length, 1);
  assert.equal(budgetCard?.querySelector("rect.accent")?.getAttribute("width"), "6");
  const metric = budgetCard?.querySelector("g.num");
  assert.ok(metric);
  assert.equal(metric.hasAttribute("style"), false, "the metric inherits the kit's ink");
  assert.match(svg, /\.num\{[^}]*fill:var\(--ink\)/);
  assert.match(svg, /@font-face\{font-family:"CI Mono"/);
  assert.match(svg, /<use href="#g[0-9a-z]+"/);
  assert.match(doc.querySelector("desc")?.textContent ?? "", /None of them is added to another\./);
  assert.ok(
    doc
      .querySelector("desc")
      ?.textContent?.includes(
        `${readmeFactText("code.rowSumTotalLabel")} free tokens a month adding up every catalog row, ended offers included; ${readmeFactText("code.headlineSteadyLabel")} a month counting each shared quota once.`
      )
  );

  assert.ok(Buffer.byteLength(svg) < 200 * 1024);
});

const fitTest =
  "the provider figures and definitions fit their cards with readable horizontal padding";

test(fitTest, async () => {
  const boxes = await captureTextBoxes(renderReadmeProviderNumbers);
  const cardBoxes = boxes.filter(({ top }) => top >= 96);
  assert.ok(cardBoxes.length > 0);
  for (const box of cardBoxes) {
    const column = Math.floor((box.left - 32) / 288);
    const innerRight = 32 + column * 288 + 272 - 12;
    assert.ok(box.right <= innerRight, `${box.text} extends past x=${innerRight}`);
    const cardBottom = (box.top >= 328 ? 328 : 96) + 216;
    assert.ok(box.bottom <= cardBottom - 16, `${box.text} extends into the bottom padding`);
  }
  assert.ok(
    cardBoxes
      .filter(({ left, top }) => left === 916 && top >= 328)
      .map(({ text }) => text)
      .join(" ")
      .includes(`${readmeFactText("code.headlineSteadyLabel")} counting each shared quota once.`)
  );
});

for (const label of ["~117M", "~999M", "~1.2B", "~11.7B", "~123.4B"]) {
  test(`the provider numbers diagram fits the catalog headline ${label}`, () => {
    const dir = mkdtempSync(join(process.env.DATA_DIR || tmpdir(), "readme-provider-numbers-"));
    try {
      const factsFile = join(dir, "facts.json");
      writeFileSync(
        factsFile,
        JSON.stringify({
          ...README_FACTS,
          code: { ...README_FACTS.code, headlineSteadyLabel: label },
        })
      );
      const env: NodeJS.ProcessEnv = { ...process.env, [DERIVED_FACTS_PATH_ENV]: factsFile };
      delete env.NODE_TEST_CONTEXT;
      const result = spawnSync(
        process.execPath,
        [
          "--import",
          "tsx/esm",
          "--test",
          "--test-reporter=tap",
          `--test-name-pattern=^${fitTest}$`,
          fileURLToPath(import.meta.url),
        ],
        {
          encoding: "utf8",
          env,
          timeout: 60_000,
        }
      );
      assert.ifError(result.error);
      assert.equal(result.status, 0, result.stdout + result.stderr);
      assert.match(result.stdout, /^# pass 1$/m);
    } finally {
      rmSync(dir, { recursive: true });
    }
  });
}
