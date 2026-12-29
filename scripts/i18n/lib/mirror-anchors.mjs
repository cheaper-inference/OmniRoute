// In-page links in a translated mirror keep the source's fragments (`[Quick start](#quick-start)`),
// but GitHub derives a heading's anchor from its text, and the mirror's heading is translated, so
// the link lands nowhere (#23743). pinSourceAnchors puts the source heading's anchor back as an
// explicit `<a id="…"></a>` above the translated heading, the form the root README already uses.
//
// A source heading is paired with a mirror heading only on evidence that they head the same
// section, because an anchor on the wrong heading is worse than a link that goes nowhere:
//   - segments: the run of headings after each of the source's explicit `<a id>` anchors (or
//     before the first one). The mirror carries those anchors over, so a segment is found in
//     both even when the source has moved sections since the mirror was translated;
//   - within a segment the headings must agree in count and level, and are paired by position.
//     A page title that an older mirror repeats at the top of its body is left out: the
//     source's body starts below the title;
//   - each pair must also hold the same untranslated parts in its section (link and image
//     targets resolved to the repo path they reach, inline code), so a stale mirror whose
//     sections were reordered or rewritten is not paired. The one extra allowed is inline code
//     around a name the source's section writes as plain text. `requireEvidence`, for a mirror
//     that may be behind its source, allows no extra and does not pair a section that holds no
//     such part at all: position is the only evidence for it, which proves nothing there.
//
// Only fragments something links to are pinned: the mirror itself or, from another page, a
// root-level source (inboundFragments). And only when the mirror does not already resolve them,
// so the pass is idempotent and leaves the source's own `<a id>` anchors alone.
// Both writers pin the body below run-translation's header (title, language bar, `---`) against
// the source body below its top heading, so they pin the same anchors.

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { isRelativeReference, rebasesMirrorOf, rootLevelMirrors } from "./mirror-paths.mjs";

const FENCE = /^\s{0,3}(`{3,}|~{3,})/;
const ATX_HEADING = /^ {0,3}(#{1,6})(?:[ \t]+(.*?))?(?:[ \t]+#+)?[ \t]*$/;
const EXPLICIT_ID = /<a\s[^>]*?\b(?:id|name)\s*=\s*["']([^"']+)["']/gi;
const FRAGMENT_LINK = /\]\(\s*<?#([^)\s>]+)>?\s*\)|\bhref\s*=\s*["']#([^"']+)["']/gi;
const PAGE_FRAGMENT_LINK =
  /\]\(\s*<?([^)\s>#]+)#([^)\s>]+)>?\s*\)|\bhref\s*=\s*["']([^"'#]+)#([^"']+)["']/gi;
const LINK_TARGET = /\]\(\s*(<[^>\n]*>|[^)\s]+)/g;
const HTML_TARGET = /\b(?:src|href)\s*=\s*["']([^"']*)["']/gi;
const CODE_SPAN = /`([^`\n]+)`/g;
const ADDRESS = /(\]\(\s*)(?:<[^>\n]*>|[^)\s]+)|\b(?:src|href)\s*=\s*["'][^"']*["']/gi;
const PINNED = /^<a id="([^"]+)"><\/a>\r?$/;
const START = "\u0000start";

/** The text GitHub slugs: inline markup reduced to what renders as text. */
function headingText(raw) {
  return raw
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*|\*|~~/g, "")
    .trim();
}

/** GitHub's heading anchor (github-slugger), before the `-1`, `-2` suffix for repeats. */
export function githubSlug(raw) {
  return headingText(raw)
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, "")
    .replace(/ /g, "-");
}

// A link target by the repo path it reaches from `dir`, the document's directory, with a mirror's
// `docs/i18n/<locale>/` prefix dropped: `LICENSE` in the source and both `../../../LICENSE`
// (rebased) and `LICENSE` (not yet rebased) in a mirror compare equal, while `docs/a/index.md`
// and `docs/b/index.md` stay apart. URLs and fragments are kept as written.
function targetKey(target, dir) {
  const raw = target.replace(/^<|>$/g, "");
  if (/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(raw)) return `→${raw}`;
  const cut = raw.search(/[?#]/);
  const file = cut === -1 ? raw : raw.slice(0, cut);
  const suffix = cut === -1 ? "" : raw.slice(cut);
  const resolved = path.posix.normalize(path.posix.join(dir, file));
  return `→${resolved.replace(/^docs\/i18n\/[^/]+\//, "")}${suffix}`;
}

/** The parts of a line a translation keeps verbatim. */
function untranslatedParts(line, dir) {
  return [
    ...[...line.matchAll(LINK_TARGET)].map((m) => targetKey(m[1], dir)),
    ...[...line.matchAll(HTML_TARGET)].map((m) => targetKey(m[1], dir)),
    ...[...line.matchAll(CODE_SPAN)].map((m) => `\`${m[1]}`),
  ];
}

/**
 * Headings outside fenced code, with their line index, GitHub anchor, segment (the last explicit
 * anchor before them that `landmarks` accepts), the untranslated parts of their section and its
 * text without inline code and link addresses, plus every explicit id. Relative link targets are
 * read from `dir`.
 */
function outline(markdown, landmarks = () => true, dir = ".") {
  const lines = markdown.split("\n");
  const headings = [];
  const ids = new Set();
  const seen = new Map();
  let fence = null;
  let segment = START;
  lines.forEach((raw, index) => {
    const line = raw.replace(/\r$/, "");
    const open = FENCE.exec(line);
    if (fence) {
      if (open && open[1][0] === fence[0] && open[1].length >= fence.length) fence = null;
      return;
    }
    if (open) {
      fence = open[1];
      return;
    }
    for (const m of line.matchAll(EXPLICIT_ID)) {
      ids.add(m[1]);
      if (landmarks(m[1])) segment = m[1];
    }
    const heading = ATX_HEADING.exec(line);
    if (!heading) {
      const section = headings.at(-1);
      if (!section) return;
      section.parts.push(...untranslatedParts(line, dir));
      section.prose += `${line.replace(CODE_SPAN, " ").replace(ADDRESS, "$1")}\n`;
      return;
    }
    const base = githubSlug(heading[2] ?? "");
    const repeat = seen.get(base) ?? 0;
    seen.set(base, repeat + 1);
    const slug = repeat ? `${base}-${repeat}` : base;
    headings.push({ level: heading[1].length, slug, index, segment, parts: [], prose: "" });
  });
  return { lines, headings, ids };
}

function decodeFragment(raw) {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

function linkedFragments(markdown) {
  return new Set([...markdown.matchAll(FRAGMENT_LINK)].map((m) => decodeFragment(m[1] ?? m[2])));
}

/**
 * The anchors root-level sources link to in other pages, by page. Their mirrors are read on
 * GitHub and link to the translated page with the source's fragment
 * (`docs/reference/FREE_TIERS.md#how-we-count`), so that page has to resolve it too.
 *
 * @param {Iterable<[string, string]>} sources root-level sources, as [repo path, English text]
 * @returns {Map<string, Set<string>>} repo path of the linked page → fragments
 */
export function inboundFragments(sources) {
  const inbound = new Map();
  for (const [rel, text] of sources) {
    for (const m of text.matchAll(PAGE_FRAGMENT_LINK)) {
      const target = m[1] ?? m[3];
      if (!isRelativeReference(target)) continue;
      const page = path.posix.join(path.posix.dirname(rel), target);
      if (!inbound.has(page)) inbound.set(page, new Set());
      inbound.get(page).add(decodeFragment(m[2] ?? m[4]));
    }
  }
  return inbound;
}

/** inboundFragments of the root-level sources that have a mirror on disk under `root`. */
export function readInboundFragments(root) {
  const sources = new Set(rootLevelMirrors(root).map((rel) => path.posix.basename(rel)));
  return inboundFragments(
    [...sources]
      .filter((rel) => existsSync(path.join(root, rel)))
      .map((rel) => [rel, readFileSync(path.join(root, rel), "utf8")])
  );
}

/**
 * The fragments the mirror of `sourceRel` has to resolve: the ones `inbound` lists for it and, in
 * a root-level mirror, the ones it links to itself. A `docs/**` page's own in-page links are left
 * to the /docs route, which gives the translated headings the source's ids.
 */
export function fragmentsToPin(mirror, sourceRel, inbound) {
  return new Set([
    ...(rebasesMirrorOf(sourceRel) ? linkedFragments(mirror) : []),
    ...(inbound.get(sourceRel) ?? []),
  ]);
}

function bySegment(headings) {
  const groups = new Map();
  for (const h of headings) groups.set(h.segment, [...(groups.get(h.segment) ?? []), h]);
  return groups;
}

/** Whether `prose` has `name` as a word or phrase of its own, not inside a longer one. */
function writesName(prose, name) {
  const literal = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(
    `(?<![\\p{L}\\p{N}_/.-])${literal}(?![\\p{L}\\p{N}_/-]|\\.[\\p{L}\\p{N}])`,
    "u"
  ).test(prose);
}

/**
 * Whether the mirror's section holds the source's parts and nothing else. Unless `exact`, it may
 * also have in inline code a name the source's section writes as plain text (the `omniroute` CLI).
 */
function sameParts(source, mirror, exact) {
  const extra = [...mirror.parts];
  for (const part of source.parts) {
    const at = extra.indexOf(part);
    if (at === -1) return false;
    extra.splice(at, 1);
  }
  if (exact) return extra.length === 0;
  return extra.every((part) => part.startsWith("`") && writesName(source.prose, part.slice(1)));
}

/** The mirror heading for each source heading that passes the checks described above. */
function alignHeadings(from, target, requireEvidence) {
  const targetGroups = bySegment(target.headings);
  const mapped = new Map(); // source heading → mirror heading
  for (const [segment, sources] of bySegment(from.headings)) {
    const mirrors = targetGroups.get(segment) ?? [];
    if (mirrors.length !== sources.length) continue;
    if (!sources.every((h, i) => h.level === mirrors[i].level)) continue;
    sources.forEach((h, i) => {
      if (requireEvidence && h.parts.length === 0) return;
      if (sameParts(h, mirrors[i], requireEvidence)) mapped.set(h, mirrors[i]);
    });
  }
  return mapped;
}

/** Every anchor GitHub resolves in an outlined document. */
const anchorsOf = ({ ids, headings }) => new Set([...ids, ...headings.map((h) => h.slug)]);

/** The `fragments` that `source` resolves and `mirror` does not: links to them open at the top. */
export function unresolvedFragments(mirror, source, fragments) {
  const inMirror = anchorsOf(outline(mirror));
  const inSource = anchorsOf(outline(source));
  return [...fragments].filter((f) => inSource.has(f) && !inMirror.has(f));
}

function uniqueIds(markdown) {
  const counts = new Map();
  for (const m of markdown.matchAll(EXPLICIT_ID)) counts.set(m[1], (counts.get(m[1]) ?? 0) + 1);
  return new Set([...counts].filter(([, n]) => n === 1).map(([id]) => id));
}

/**
 * Pins the source's heading anchors in `fragments` that `mirror` no longer resolves.
 *
 * @param {string} mirror translated markdown body
 * @param {string} source the English body it was translated from
 * @param {{ mirrorDir?: string, sourceDir?: string, requireEvidence?: boolean, fragments?: Iterable<string> }} [options]
 *   the documents' repo directories, for comparing link targets; `requireEvidence` for a
 *   mirror that may be behind its source (see above); `fragments`, by default the ones
 *   `mirror` links to
 * @returns {string} `mirror`, with `<a id="…"></a>` lines added where needed
 */
export function pinSourceAnchors(
  mirror,
  source,
  {
    mirrorDir = ".",
    sourceDir = ".",
    requireEvidence = false,
    fragments = linkedFragments(mirror),
  } = {}
) {
  const resolved = anchorsOf(outline(mirror));
  const missing = [...fragments].filter((f) => !resolved.has(f));
  if (missing.length === 0) return mirror;

  // Landmarks: explicit anchors that appear exactly once in both documents.
  const inMirror = uniqueIds(mirror);
  const shared = new Set([...uniqueIds(source)].filter((id) => inMirror.has(id)));
  const from = outline(source, (id) => shared.has(id), sourceDir);
  const target = outline(mirror, (id) => shared.has(id), mirrorDir);
  // the page title an older mirror repeats in its body
  if (target.headings[0]?.level === 1 && from.headings[0]?.level !== 1) target.headings.shift();
  const mapped = alignHeadings(from, target, requireEvidence);

  const pins = new Map(); // mirror line index → anchors to put above it
  for (const fragment of missing) {
    if (from.ids.has(fragment)) continue; // an explicit anchor the translation dropped, not a slug
    const heading = from.headings.find((h) => h.slug === fragment);
    const into = heading && mapped.get(heading);
    if (!into) continue; // broken in the source too, or no proven counterpart in the mirror
    pins.set(into.index, [...(pins.get(into.index) ?? []), fragment]);
  }
  if (pins.size === 0) return mirror;

  const eol = target.lines[0]?.endsWith("\r") ? "\r" : "";
  const out = [];
  target.lines.forEach((line, index) => {
    for (const id of pins.get(index) ?? []) out.push(`<a id="${id}"></a>${eol}`, eol);
    out.push(line);
  });
  return out.join("\n");
}

/**
 * Removes the anchors pinSourceAnchors added (an `<a id>` line whose id is no explicit anchor of
 * the source), so a mirror can be compared with its source tag for tag.
 */
export function stripPinnedAnchors(mirror, source) {
  const own = new Set([...source.matchAll(EXPLICIT_ID)].map((m) => m[1]));
  const lines = mirror.split("\n");
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const pin = PINNED.exec(lines[i]);
    if (pin && !own.has(pin[1])) {
      if (lines[i + 1] !== undefined && lines[i + 1].trim() === "") i++;
      continue;
    }
    out.push(lines[i]);
  }
  return out.join("\n");
}

// run-translation writes `# <title> (<locale>)`, the language bar and `---` above the body; its
// extractMirrorBody and stripTopHeading split them off the same way.
const MIRROR_HEADER = /^# .+\r?\n+(?:🌐 .*\r?\n+)?(?:---\r?\n+)?/;
const FRONT_MATTER = /^---\r?\n[\s\S]*?\r?\n---\r?\n+/;
const TOP_HEADING = /^# .+\r?\n+/;

/** pinSourceAnchors on a whole mirror file: its body against the source's body. */
export function pinMirrorAnchors(mirrorText, sourceText, options) {
  const header = MIRROR_HEADER.exec(mirrorText)?.[0] ?? "";
  const sourceBody = sourceText.replace(FRONT_MATTER, "").replace(TOP_HEADING, "");
  return header + pinSourceAnchors(mirrorText.slice(header.length), sourceBody, options);
}
