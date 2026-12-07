import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { renderReadmeHero, HERO_COPY } from "../../../scripts/docs/gen-readme-hero.mjs";
import { buildChecks } from "../../../scripts/check/check-docs-counts-sync.mjs";
import { releaseOnlyUnlessTouched } from "../../../scripts/check/lib/derivedArtifactScope.mjs";
import { loadFactsSnapshot } from "../../../scripts/release/facts.mjs";

// The numbers drawn in this diagram are DERIVED (plan 2026-11-13): the release refresh
// (`npm run release:refresh-derived`) regenerates the SVG from docs/reference/derived-facts.json.
// Between releases the live code moves ahead of the drawing by design, so the counts gate's
// readers are run here with the snapshot facts the drawing was generated from, never with the
// live code. The live comparison is release mode's job.
const snapshotFacts = loadFactsSnapshot();
assert.ok(
  snapshotFacts,
  "docs/reference/derived-facts.json is missing — run npm run release:refresh-derived"
);

// The committed hero must be exactly what the generator produces, draw the kit type as
// outlines, keep every string as text, keep the counts gate's numbers readable as text and
// declare both palettes. Same staleness contract as tests/unit/gen-budget-card-svg.test.ts.

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Release mode (and a change that edits this file) compares it byte for byte; a feature PR
// leaves the drift to the release refresh (scripts/check/lib/derivedArtifactScope.mjs).
const stalenessCheck = { skip: releaseOnlyUnlessTouched("docs/diagrams/readme-hero.svg") };

test(
  "the committed hero is exactly what the generator produces (regenerate with npm run docs:readme-hero)",
  stalenessCheck,
  async () => {
    const generated = await renderReadmeHero();
    const committed = readFileSync("docs/diagrams/readme-hero.svg", "utf8");
    assert.equal(
      committed,
      generated,
      "docs/diagrams/readme-hero.svg is stale — regenerate with `npm run docs:readme-hero`"
    );
  }
);

test("the only embedded font is the mono subset for the install command, and nothing is external", async () => {
  const svg = await renderReadmeHero();
  assert.equal((svg.match(/@font-face/g) || []).length, 1);
  assert.ok(svg.includes('font-family:"CI Mono"'));
  const style = svg.slice(svg.indexOf("<style>"), svg.indexOf("</style>"));
  assert.doesNotMatch(style, /Switzer|CI Serif|CI Sans/, "the mono subset is the only face");
  assert.match(svg, /<use href="#g[0-9a-z]+"/, "the Switzer text is drawn as outlines");
  assert.doesNotMatch(svg, /https?:\/\/(?!www\.w3\.org\/2000\/svg)|@import|<script|<foreignObject/);
  assert.match(svg, /^<svg viewBox="0 0 1200 548" [^>]*role="img"/);
  assert.ok(Buffer.byteLength(svg) < 200 * 1024, "hero must stay under the 200 KB studio target");
});

test("every copy string stays in the file as text", async () => {
  const svg = await renderReadmeHero();
  for (const s of Object.values(HERO_COPY).flat()) {
    assert.ok(svg.includes(esc(s)), `string not drawn: ${s}`);
  }
});

test("the counts gate still reads the hero's canonical numbers (snapshot facts, same check the release runs)", async () => {
  const svg = await renderReadmeHero();
  const check = buildChecks({ facts: snapshotFacts }).find(
    (c) => c.label === "SVG canonical numbers (live code)"
  );
  assert.ok(check, "the counts gate no longer has the SVG canonical-numbers check");
  const res = check.validate(svg);
  assert.equal(res.ok, true, res.detail);
  assert.match(res.detail, /canonical claim\(s\) match the code/);
});

test("light and dark palettes are both declared", async () => {
  const svg = await renderReadmeHero();
  assert.match(svg, /:root\{[^}]*--bg:#f3f1e9/);
  assert.match(svg, /prefers-color-scheme: dark\)\{:root\{[^}]*--bg:#11120f/);
  // after the stylesheet every colour is a var(): no literal hex in the drawing
  assert.doesNotMatch(svg.slice(svg.indexOf("</style>")), /#[0-9a-fA-F]{3,8}(?![\w-])/);
});

test("the hero draws six stats and gives the recurring figure in the footnote below the card", async () => {
  const code = (snapshotFacts as { code: Record<string, string> }).code;
  assert.equal(HERO_COPY.stats.length, 12);
  assert.deepEqual(HERO_COPY.stats.slice(4, 6), [
    `${code.rowSumTotalLabel}*`,
    "FREE TOKENS / MONTH",
  ]);
  assert.deepEqual(HERO_COPY.tokenNote, [
    `* row sum, ended offers included · ${code.headlineSteadyLabel} counting each shared quota once`,
  ]);
  assert.ok(!HERO_COPY.stats.some((s) => s.includes(code.headlineSteadyLabel)));
  const svg = await renderReadmeHero();
  assert.ok(
    svg.includes(
      `${code.rowSumTotalLabel} free tokens a month adding up every catalog row, ended offers included; ${code.headlineSteadyLabel} a month counting each shared quota once.`
    )
  );
  assert.match(HERO_COPY.tools[0], /Antigravity/);
  assert.match(HERO_COPY.tools[0], /FREE Claude \/ GPT \/ Gemini/);
});

test("the hero restores the stat grid spacing and aligns the muted note with the left footer", async () => {
  const svg = await renderReadmeHero();
  const doc = new JSDOM(svg, { contentType: "image/svg+xml" }).window.document;
  const card = doc.querySelector("rect.surface");
  assert.ok(card?.matches('rect[x="760"][y="96"][width="380"][height="356"][rx="12"]'));
  assert.equal(doc.querySelectorAll("line").length, 1, "only the left headline rule remains");
  assert.ok(doc.querySelector('line[x1="60"][y1="236"][x2="300"][y2="236"]'));

  for (const [index, text] of HERO_COPY.stats.entries()) {
    const x = 792 + (Math.floor(index / 2) % 2) * 180;
    const y = 168 + Math.floor(index / 4) * 104 + (index % 2) * 24;
    const node = doc.querySelector(`text[x="${x}"][y="${y}"]`);
    assert.equal(node?.textContent, text);
    const role = index % 2 === 0 ? "num" : "lbl";
    assert.ok(node?.previousElementSibling?.matches(`g.${role}:has(use)`), text);
  }

  const note = doc.querySelector('text[x="760"][y="490"]');
  assert.equal(note?.textContent, HERO_COPY.tokenNote[0]);
  assert.equal(doc.querySelector('text[x="60"][y="490"]')?.textContent, HERO_COPY.foot[0]);
  const cardBottom = Number(card.getAttribute("y")) + Number(card.getAttribute("height"));
  assert.ok(Number(note?.getAttribute("y")) > cardBottom);
  assert.ok(note?.previousElementSibling?.matches("g.foot:has(use)"));
  assert.match(doc.querySelector("style")?.textContent ?? "", /\.foot\{fill:var\(--muted\)\}/);
});
