// README free-tier budget card in the Cheaper Inference UI Kit style (KEA-6307). Every figure
// comes from the catalog through computeFreeModelTotals() — the same loader the counts gate, the
// dashboard and scripts/research/gen-budget-card-svg.mjs use — so the picture cannot rot by hand
// again (controller ruling R4). Provider names come from AI_PROVIDERS. The catalog is read at
// RELEASE time, not here: the facts probe reduces it to the rows this card draws
// (scripts/docs/readmeFactsFreeTier.mjs over computePublicFreeHeadline(), the real figure) and
// stores them in the facts snapshot as `code.publicFreeTierBudget`; this generator draws from the
// snapshot (scripts/docs/readmeFacts.mjs), so regenerating on any branch reproduces the committed
// card and only `npm run release:refresh-derived` moves it.
//
// The starred row sum is the headline. A note below the current-month strip explains how it is
// counted and gives the recurring figure and, when signup credits raise it, the first-month
// figure. Those labels come from the facts probe; fmtTokens() formats only the amounts in the
// body of the card.
// Output lives in docs/diagrams/free-tier-budget.svg.
// tests/unit/docs/readme-free-tier-budget-svg.test.ts fails when the committed file no longer
// matches this generator, and runs the counts gate's own validators on it (catalog entries,
// recurring pools, canonical numbers).
//
//   node scripts/docs/gen-readme-free-tier-budget.mjs [--out path.svg]
//
// buildFreeTierBudgetCopy() returns every string the card draws, formatted exactly as drawn: it is
// both the drawn text and what the outlining step shapes. Numbers stay in <text> nodes
// because scripts/check/check-docs-counts-sync.mjs reads them from the raw file.
import { realpathSync, writeFileSync } from "node:fs";
import { outlineSvg } from "./readme-outline.mjs";
import { svgOpen, gridDefs, esc, roleWidth } from "./readme-diagram-theme.mjs";
import { README_FACTS, RF, readmeFact } from "./readmeFacts.mjs";

const W = 1200;
const BASE_POOL_ROWS = 5;
const POOL_FIRST_Y = 452;
const POOL_ROW_PITCH = 30;
const SIGNUP_SECTION_HEIGHT = 68;
const FOOTER_OFFSET = 198;
const FOOTER_H = 60;
const NOTE_BASELINE_OFFSET = 18;
const NOTE_LINE_PITCH = 16;
// Base canvas with up to five pool rows, signup credits and a one-line note, plus bottom margin.
const H =
  POOL_FIRST_Y +
  (BASE_POOL_ROWS - 1) * POOL_ROW_PITCH +
  FOOTER_OFFSET +
  FOOTER_H +
  NOTE_BASELINE_OFFSET +
  20;
const NUMBER_WORDS = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
];

// Figures as the card draws them: billions with two decimals, millions with one decimal below
// 10M (7.2M, 4.8M — the card's own fmt() would round them to 7M/5M), thousands rounded. A value
// that rounds up to the next unit rolls over (999,999 → 1M, 999.6M → 1.00B), never "1000K".
function scaleTokens(n) {
  if (n < 1e6) {
    const k = Math.round(n / 1e3);
    if (k < 1000) return { k };
    n = k * 1e3;
  }
  if (n < 1e9) {
    const m = n >= 1e7 ? Math.round(n / 1e6) : Math.round(n / 1e5) / 10;
    if (m < 1000) return { m };
    n = m * 1e6;
  }
  return { b: (n / 1e9).toFixed(2) };
}
export function fmtTokens(n) {
  const s = scaleTokens(n);
  return s.b != null ? `${s.b}B` : s.m != null ? `${s.m}M` : `${s.k}K`;
}

// The same figure spelled out for the accessible title ("1.62 billion", "1 billion", "210 million").
export function fmtWords(n) {
  const s = scaleTokens(n);
  if (s.b != null) return `${s.b.replace(/\.?0+$/, "")} billion`;
  return s.m != null ? `${s.m} million` : `${s.k} thousand`;
}

// A pool grid cell: 280 px column, a 12 px dot gutter and a gap to the next column. A row that does
// not fit fails loudly here (and in the stale test) instead of colliding silently.
const POOL_CELL_W = 256;

// Chip row layout, on the real label width: chips that do not fit before `maxX` (keeping room for
// one "…" chip) are folded into the ellipsis chip.
const CHIP_W = (label) => Math.ceil(16 + roleWidth("label-sm", label));
function fitChips(labels, startX, maxX, gap) {
  const shown = [];
  let x = startX;
  for (let i = 0; i < labels.length; i++) {
    const w = CHIP_W(labels[i]);
    const remaining = labels.length - i - 1;
    const reserve = remaining > 0 ? gap + 34 : 0;
    if (x + w + reserve > maxX) break;
    shown.push({ label: labels[i], x, w });
    x += w + gap;
  }
  const overflow = shown.length < labels.length;
  return { shown, overflow, ellipsisX: x };
}

// The card's data from the facts snapshot (see scripts/docs/readmeFactsFreeTier.mjs).
function freeTierBudgetFacts() {
  const b = README_FACTS.code?.publicFreeTierBudget;
  if (!b || !Array.isArray(b.pools)) {
    throw new Error(
      "free-tier-budget: the facts snapshot has no code.publicFreeTierBudget — run `node scripts/release/refresh-derived.mjs --only=facts`"
    );
  }
  return b;
}

export function buildFreeTierBudgetModel() {
  const t = freeTierBudgetFacts();
  const pools = t.pools;
  const quantified = pools.filter((p) => p.caps === 0);
  const capped = pools.filter((p) => p.caps > 0);
  const poolTokens = pools.reduce((s, p) => s + p.tokens, 0);
  for (const p of pools) {
    const value = p.caps ? `${fmtTokens(p.tokens)} · ${p.caps} caps` : fmtTokens(p.tokens);
    if (roleWidth("label", `${p.name} ${value}`) > POOL_CELL_W) {
      throw new Error(
        `free-tier-budget: pool row "${p.name} ${value}" (${p.provider}) is wider than the ${POOL_CELL_W} px the pool grid fits — shorten it or widen the layout`
      );
    }
  }

  const oneTime = t.oneTime;
  const first = readmeFact("code.headlineFirst");
  const steady = readmeFact("code.headlineSteady");
  const hasFirstMonthCredits = oneTime.length > 0 && first > steady;

  const uncappedNames = t.uncappedNames;
  // The line names OpenRouter, so it prints that gain alone. A snapshot older than the field keeps
  // the sum it was drawn with, until the next refresh.
  const boost = t.openrouterBoost ?? t.boost;
  const numberWord = (n) => NUMBER_WORDS[n] ?? String(n);

  // Layout rows derived from the data.
  const gridRows = Math.ceil(pools.length / 4);
  const lastRowY = POOL_FIRST_Y + (gridRows - 1) * POOL_ROW_PITCH;
  const creditChips = fitChips(
    hasFirstMonthCredits ? oneTime.map((r) => `${r.provider} ${fmtTokens(r.v)}`) : [],
    60,
    1140,
    10
  );
  const uncappedChips = fitChips(uncappedNames, 60, 730, 8);

  const capsTitle = capped
    .map((p) => ` + ${p.caps} ${p.name.toUpperCase()} PER-MODEL CAPS`)
    .join("");
  const capsCaption = capped.length
    ? ` (${capped.map((p) => `${p.name} = its ${numberWord(p.caps)} per-model caps`).join("; ")})`
    : "";

  const copy = {
    kicker: ["FREE-TIER BUDGET · LIVE ON ", "/dashboard/free-tiers"],
    hero: [`${RF.rowSumTotalLabel}*`],
    heroLabel: ["FREE TOKENS / MONTH"],
    stats: [
      String(RF.providers),
      "AI PROVIDERS",
      RF.hasFreeLabel,
      "WITH A FREE OFFER",
      String(RF.freeAccessRows),
      "FREE-ACCESS CATALOG ROWS",
      String(RF.freePublishedPools),
      "PUBLISHED QUOTA POOLS",
    ],
    heroMeta: [
      `${RF.freePublishedPools} pools with a published quota`,
      " · ",
      `${RF.freeAccessRows} catalog rows with free access`,
      " · one endpoint",
    ],
    ladder: [`${RF.rowSumLiveLabel} summed per live row · catalog audited ${RF.catalogDate}`],
    barTitle: ["RECURRING QUOTAS · ", `${quantified.length} QUANTIFIED POOLS${capsTitle}`],
    barCaption: [
      `each segment = one recurring pool${capsCaption} · widths floored so every pool shows · audited pool budgets below`,
    ],
    poolNames: pools.map((p) => `${p.name} `),
    poolValues: pools.map((p) =>
      p.caps ? `${fmtTokens(p.tokens)} · ${p.caps} caps` : fmtTokens(p.tokens)
    ),
    credits: hasFirstMonthCredits
      ? [
          "+ FIRST MONTH · ONE-TIME SIGNUP CREDITS ",
          `~${fmtTokens(oneTime.reduce((s, r) => s + r.v, 0))}`,
        ]
      : [],
    creditChips: [...creditChips.shown.map((c) => c.label), ...(creditChips.overflow ? ["…"] : [])],
    uncapped: ["∞", "PLUS THE UN-COUNTABLE ", "— PERMANENTLY FREE · NO TOKEN CAP"],
    uncappedChips: [
      ...uncappedChips.shown.map((c) => c.label),
      ...(uncappedChips.overflow ? ["…"] : []),
    ],
    boost: ["$10", " OpenRouter top-up → ", `+${fmtTokens(boost)}/mo`],
    separately: ["surfaced separately — never inflates the headline"],
    footer: [
      "CURRENT MONTH",
      "LIVE",
      "used / remaining · per-model breakdown · transparent ",
      "terms flag",
      " per provider",
    ],
    note: [
      "* Sum of every catalog row, ended offers included, the way free-tier catalogs count.",
      `Counting each shared quota once: ${RF.headlineSteadyLabel} a month today` +
        (hasFirstMonthCredits
          ? `, up to ${RF.headlineFirstLabel} in your first month with signup credits`
          : "") +
        ".",
    ],
  };

  const tokenDescription = `${RF.rowSumTotalLabel} free tokens a month adding up every catalog row, ended offers included; ${RF.headlineSteadyLabel} a month counting each shared quota once.`;
  const title = `OmniRoute free-tier budget: ${tokenDescription}`;
  const desc =
    `${tokenDescription} ` +
    (hasFirstMonthCredits
      ? `Up to ${RF.headlineFirstLabel} in your first month with one-time signup credits. `
      : "") +
    `${RF.rowSumLiveLabel} summed per live row. ` +
    `${RF.freePublishedPools} pools with a published quota and ${RF.freeAccessRows} catalog rows with free access, catalog audited ${RF.catalogDate}. The bar shows the pools behind the recurring figure.`;

  return {
    copy,
    title,
    desc,
    pools,
    poolTokens,
    hasFirstMonthCredits,
    creditChips,
    uncappedChips,
    gridRows,
    lastRowY,
  };
}

export function buildFreeTierBudgetCopy() {
  return buildFreeTierBudgetModel().copy;
}

// Segment / dot tones: the largest pool is the card's one accent emphasis; the rest cycle the
// kit's status and neutral fills (the grid dots repeat the same sequence as the bar).
const TONES = ["info", "ok", "warn", "ink", "muted"];
const tone = (i) => (i === 0 ? "accent" : TONES[(i - 1) % TONES.length]);
const dotClass = (i) => (i === 0 ? "accent stroke-ink" : tone(i));

export async function renderReadmeFreeTierBudget() {
  const M = buildFreeTierBudgetModel();
  const C = M.copy;
  const footerNoteX = 356 + Math.ceil(roleWidth("lbl", C.footer[1])) + 28;
  const noteW = 1080;
  const noteWidth = (text) => roleWidth("label-sm", text);
  const joinedNote = C.note.join(" ");
  const noteLines =
    noteWidth(joinedNote) <= noteW
      ? [joinedNote]
      : C.note.flatMap((sentence) => {
          const lines = [];
          let line = "";
          for (const word of sentence.split(" ")) {
            const next = line ? `${line} ${word}` : word;
            if (line && noteWidth(next) > noteW) {
              lines.push(line);
              line = word;
            } else {
              line = next;
            }
          }
          return [...lines, line];
        });
  for (const line of noteLines) {
    const width = noteWidth(line);
    if (width > noteW) {
      throw new Error(
        `free-tier-budget: a footnote line is ${Math.ceil(width)} px wide and exceeds the ${noteW} px available below the current-month strip`
      );
    }
  }

  const base = M.lastRowY; // 572 with five grid rows
  const omittedHeight = M.hasFirstMonthCredits ? 0 : SIGNUP_SECTION_HEIGHT;
  const lowerBase = base - omittedHeight;
  const height =
    H +
    Math.max(0, M.gridRows - BASE_POOL_ROWS) * POOL_ROW_PITCH -
    omittedHeight +
    (noteLines.length - 1) * NOTE_LINE_PITCH;
  const Y = {
    credits: base + 50,
    chips: base + 60,
    inf: lowerBase + 118,
    ukicker: lowerBase + 116,
    uchips: lowerBase + 130,
    boost: lowerBase + 146,
    sep: lowerBase + 174,
    foot: lowerBase + FOOTER_OFFSET,
  };

  const statsX = 716;
  const statsY = 92;
  const statsW = 424;
  const statsH = 208;
  const statColumnPitch = 196;
  // The label under the big figure shares a baseline with the panel's bottom row of labels.
  const statsLabelBottom = statsY + 72 + 92 + 24;
  const headlineY = statsLabelBottom - 38;
  const stats = [];
  for (let i = 0; i < C.stats.length; i += 2) {
    const col = (i / 2) % 2;
    const row = Math.floor(i / 4);
    const x = statsX + 36 + col * statColumnPitch;
    const y = statsY + 72 + row * 92;
    const maxWidth = col === 0 ? statColumnPitch - 16 : statsX + statsW - x - 24;
    if (roleWidth("num", C.stats[i]) > maxWidth || roleWidth("lbl", C.stats[i + 1]) > maxWidth) {
      throw new Error(
        `free-tier-budget: stat "${C.stats[i + 1]}" exceeds its ${maxWidth} px column`
      );
    }
    stats.push(
      `  <text x="${x}" y="${y}" class="num">${esc(C.stats[i])}</text>\n` +
        `  <text x="${x}" y="${y + 24}" class="lbl">${esc(C.stats[i + 1])}</text>\n`
    );
  }

  // Budget bar segments: 7px floor each, 1px gaps, the rest proportional to the pool budget.
  const BAR_X = 60;
  const BAR_W = 1080;
  const MIN = 7;
  const n = M.pools.length;
  const extra = BAR_W - MIN * n - (n - 1);
  let bx = BAR_X;
  const segs = M.pools.map((p, i) => {
    const w = MIN + (p.tokens / M.poolTokens) * extra;
    const s = `      <rect x="${bx.toFixed(1)}" y="372" width="${w.toFixed(1)}" height="18" class="${tone(i)}"/>`;
    bx += w + 1;
    return s;
  });

  const grid = M.pools.map((p, i) => {
    const cx = 66 + (i % 4) * 280;
    const cy = POOL_FIRST_Y + Math.floor(i / 4) * POOL_ROW_PITCH;
    return (
      `    <circle cx="${cx}" cy="${cy}" r="5" class="${dotClass(i)}"${i === 0 ? ' stroke-width="1"' : ""}/>` +
      `<text x="${cx + 12}" y="${cy + 4}" class="label">${esc(C.poolNames[i])}<tspan style="fill:var(--muted)">${esc(C.poolValues[i])}</tspan></text>`
    );
  });

  const chip = (c, y, rectClass, textStyle) =>
    `    <rect x="${c.x}" y="${y}" width="${c.w}" height="22" rx="11" class="${rectClass}" stroke-width="1"/>\n` +
    `    <text x="${c.x + c.w / 2}" y="${y + 15}" text-anchor="middle" class="label-sm"${textStyle}>${esc(c.label)}</text>`;
  const creditChips = [
    ...M.creditChips.shown,
    ...(M.creditChips.overflow ? [{ label: "…", x: M.creditChips.ellipsisX, w: 34 }] : []),
  ]
    .map((c) => chip(c, Y.chips, "ok-bg stroke-ok", ' style="fill:var(--ok)"'))
    .join("\n");
  const creditsSection = M.hasFirstMonthCredits
    ? `  <text x="60" y="${Y.credits}" class="lbl" style="fill:var(--ok)">${esc(C.credits[0])}<tspan style="fill:var(--ink)">${esc(C.credits[1])}</tspan></text>\n` +
      `  <g>\n${creditChips}\n  </g>\n`
    : "";
  const uncappedChips = [
    ...M.uncappedChips.shown,
    ...(M.uncappedChips.overflow ? [{ label: "…", x: M.uncappedChips.ellipsisX, w: 34 }] : []),
  ]
    .map((c) => chip(c, Y.uchips, "surface-muted rule", ' style="fill:var(--muted)"'))
    .join("\n");

  return outlineSvg(
    svgOpen({
      viewBox: `0 0 ${W} ${height}`,
      title: M.title,
      desc: M.desc,
    }) +
      gridDefs("ftb-grid") +
      `  <defs>\n` +
      `    <radialGradient id="ftb-glow" cx="50%" cy="50%" r="50%">\n` +
      `      <stop offset="0%" style="stop-color:var(--surface)" stop-opacity="0.9"/>\n` +
      `      <stop offset="100%" style="stop-color:var(--surface)" stop-opacity="0"/>\n` +
      `    </radialGradient>\n` +
      // Tokens leave the right edge of the big figure and run into the counts panel.
      `    <path id="ftb-tk1" d="M 316,${headlineY - 44} C 440,${headlineY - 44} 560,${statsY + 66} 704,${statsY + 66}"/>\n` +
      `    <path id="ftb-tk2" d="M 316,${headlineY - 22} C 450,${headlineY - 22} 560,${statsY + 112} 704,${statsY + 112}"/>\n` +
      `    <path id="ftb-tk3" d="M 316,${headlineY} C 440,${headlineY} 560,${statsY + 158} 704,${statsY + 158}"/>\n` +
      `    <clipPath id="ftb-bar-shape"><rect x="60" y="372" width="1080" height="18" rx="9"/></clipPath>\n` +
      `    <clipPath id="ftb-bar-reveal">\n` +
      `      <rect x="60" y="372" width="0" height="18">\n` +
      `        <animate attributeName="width" values="1080;0;1080;1080" keyTimes="0;0.02;0.24;1" dur="10s" repeatCount="indefinite"/>\n` +
      `      </rect>\n` +
      `    </clipPath>\n` +
      `  </defs>\n` +
      `  <rect class="bg" x="0" y="0" width="${W}" height="${height}"/>\n` +
      `  <rect x="0" y="0" width="${W}" height="${height}" fill="url(#ftb-grid)"/>\n` +
      // header
      `  <text x="60" y="52" class="kicker">${esc(C.kicker[0])}<tspan style="fill:var(--ink)">${esc(C.kicker[1])}</tspan></text>\n` +
      // hero (left)
      `  <ellipse cx="280" cy="${headlineY - 48}" rx="270" ry="130" fill="url(#ftb-glow)"><animate attributeName="rx" values="250;290;250" dur="4s" repeatCount="indefinite"/></ellipse>\n` +
      `  <g class="ink">\n` +
      ["ftb-tk1", "ftb-tk2", "ftb-tk3"]
        .map(
          (id, i) =>
            `    <circle r="3.4" opacity="0"><animateMotion dur="2.4s" repeatCount="indefinite" begin="${(i * 0.8).toFixed(1)}s"><mpath href="#${id}"/></animateMotion>` +
            `<animate attributeName="opacity" values="0;1;1;0" dur="2.4s" begin="${(i * 0.8).toFixed(1)}s" repeatCount="indefinite"/></circle>`
        )
        .join("\n") +
      `\n  </g>\n` +
      `  <text x="60" y="${headlineY}" class="headline">${esc(C.hero[0])}</text>\n` +
      `  <text x="62" y="${statsLabelBottom}" class="kicker">${esc(C.heroLabel[0])}</text>\n` +
      `  <rect x="${statsX}" y="${statsY}" width="${statsW}" height="${statsH}" rx="12" class="surface" stroke-width="1"/>\n` +
      `  <rect x="${statsX}" y="${statsY}" width="6" height="${statsH}" rx="3" class="accent"/>\n` +
      stats.join("") +
      `  <text x="62" y="326" class="label-sm" style="fill:var(--muted)">${esc(C.heroMeta.join(""))}</text>\n` +
      `  <text x="1140" y="326" text-anchor="end" class="label-sm" style="fill:var(--muted)">${esc(C.ladder[0])}</text>\n` +
      // budget bar
      `  <text x="60" y="356" class="lbl">${esc(C.barTitle[0])}<tspan style="fill:var(--ink)">${esc(C.barTitle[1])}</tspan></text>\n` +
      `  <g clip-path="url(#ftb-bar-shape)">\n` +
      `    <rect x="60" y="372" width="1080" height="18" class="surface-muted"/>\n` +
      `    <g clip-path="url(#ftb-bar-reveal)">\n${segs.join("\n")}\n    </g>\n` +
      `  </g>\n` +
      `  <circle r="3.2" class="ink"><animateMotion path="M 60,381 L 1140,381" keyPoints="0;0;1;1" keyTimes="0;0.02;0.24;1" calcMode="linear" dur="10s" repeatCount="indefinite"/>` +
      `<animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.02;0.23;0.26;1" dur="10s" repeatCount="indefinite"/></circle>\n` +
      `  <text x="60" y="416" class="label-sm" style="fill:var(--muted)">${esc(C.barCaption[0])}</text>\n` +
      // per-pool grid
      `  <g>\n${grid.join("\n")}\n  </g>\n` +
      creditsSection +
      // plus the un-countable
      `  <text x="60" y="${Y.inf}" class="num-sm">${esc(C.uncapped[0])}<animate attributeName="opacity" values="1;0.55;1" dur="4s" repeatCount="indefinite"/></text>\n` +
      `  <text x="86" y="${Y.ukicker}" class="lbl">${esc(C.uncapped[1])}<tspan style="fill:var(--muted)">${esc(C.uncapped[2])}</tspan></text>\n` +
      `  <g>\n${uncappedChips}\n  </g>\n` +
      `  <text x="760" y="${Y.boost}" class="label"><tspan style="fill:var(--warn)">${esc(C.boost[0])}</tspan>${esc(C.boost[1])}<tspan style="fill:var(--ok)">${esc(C.boost[2])}</tspan></text>\n` +
      `  <text x="60" y="${Y.sep}" class="label-sm" style="fill:var(--muted)">${esc(C.separately[0])}</text>\n` +
      // footer strip
      `  <rect x="60" y="${Y.foot}" width="1080" height="${FOOTER_H}" rx="12" class="surface" stroke-width="1"/>\n` +
      `  <text x="84" y="${Y.foot + 22}" class="lbl">${esc(C.footer[0])}</text>\n` +
      `  <rect x="84" y="${Y.foot + 30}" width="240" height="8" rx="4" class="surface-muted rule" stroke-width="1"/>\n` +
      `  <rect x="85" y="${Y.foot + 31}" width="132" height="6" rx="3" class="ink"/>\n` +
      `  <circle r="2.6" class="bg"><animateMotion path="M 85,${Y.foot + 34} L 217,${Y.foot + 34}" dur="3s" repeatCount="indefinite"/>` +
      `<animate attributeName="opacity" values="0;1;1;0" dur="3s" repeatCount="indefinite"/></circle>\n` +
      `  <circle cx="344" cy="${Y.foot + 34}" r="3.5" class="ok"><animate attributeName="opacity" values="1;0.3;1" dur="1.2s" repeatCount="indefinite"/></circle>\n` +
      `  <text x="356" y="${Y.foot + 38}" class="lbl" style="fill:var(--ok)">${esc(C.footer[1])}</text>\n` +
      `  <text x="${footerNoteX}" y="${Y.foot + 38}" class="label-sm" style="fill:var(--muted)">${esc(C.footer[2])}<tspan style="fill:var(--warn)">${esc(C.footer[3])}</tspan>${esc(C.footer[4])}</text>\n` +
      noteLines
        .map(
          (line, i) =>
            `  <text x="60" y="${Y.foot + FOOTER_H + NOTE_BASELINE_OFFSET + i * NOTE_LINE_PITCH}" class="label-sm" style="fill:var(--muted)">${esc(line)}</text>\n`
        )
        .join("") +
      "</svg>\n"
  );
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  const i = process.argv.indexOf("--out");
  if (i >= 0 && !process.argv[i + 1]) throw new Error("--out requires a path");
  const out = i >= 0 ? process.argv[i + 1] : "docs/diagrams/free-tier-budget.svg";
  const svg = await renderReadmeFreeTierBudget();
  writeFileSync(out, svg);
  console.log(`free-tier-budget → ${out} (${Math.round(Buffer.byteLength(svg) / 1024)} KB)`);
}
