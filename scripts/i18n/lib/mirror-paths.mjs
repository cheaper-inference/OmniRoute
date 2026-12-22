// Relative links and images in a translated mirror were copied verbatim from the English source,
// so they still point where the source lives: `./docs/screenshots/x.png` in README.md resolves to
// `docs/i18n/<locale>/docs/screenshots/x.png` once it sits in `docs/i18n/<locale>/README.md`, and
// GitHub shows a broken image. rebaseMirrorPaths rewrites each such reference so it reaches the
// same file from the mirror's directory.
//
// A reference is rewritten only when it is broken from the mirror and resolves from the source.
// That keeps the pass idempotent (a rebased path already resolves from the mirror), leaves the
// language bar and any reference a translator already fixed alone, and never invents a path
// for a reference that is broken in the source too.
//
// Table-of-contents links carry the same defect in another form: a `](#slug)` anchor is a heading
// slug of the source, and the translated mirror's headings slug differently, so every such link
// lands nowhere. rebaseMirrorAnchors rewrites an anchor to the mirror's own heading slug when the
// link text names that heading, which is what a reader sees it point at.
//
// An anchor is rewritten only when it does not already resolve in the mirror and the link text's
// own slug does. That keeps the pass idempotent, leaves an anchor the translator already fixed or
// a hand-written `<a id>` target alone, and never guesses: a link whose text does not name a
// mirror heading keeps the anchor it came with.
//
// Fenced code blocks and inline code spans are literals and are never touched.
import path from "node:path";

const FENCE = /^\s{0,3}(`{3,}|~{3,})/;
const REFERENCE_DEFINITION = /^(\s{0,3}\[[^\]\n]+\]:\s*)(<[^>\n]+>|\S+)/;
const HTML_URL_ATTRIBUTE = /(\b(?:src|href|poster)\s*=\s*)(["'])([^"'\n]*)\2/gi;
const HTML_SRCSET = /(\bsrcset\s*=\s*)(["'])([^"'\n]*)\2/gi;
// Same span shape run-translation's htmlProse strips before it compares HTML, except that a span
// may wrap onto the next line: it only ends at a blank line, like the paragraph that holds it.
const INLINE_CODE = /(`+)(?:(?!\n[ \t]*\n)[\s\S])*?\1/g;
const HEADING = /^(#{1,6})\s+(.+?)\s*#*\s*$/;
const EXPLICIT_ANCHOR = /<a\s+(?:id|name)\s*=\s*(["'])([^"']+)\1/gi;
// An inline link or image: `[label](destination)`. The label may hold one level of nested
// brackets, which is enough for the `[![badge](img)](url)` form the READMEs use.
const INLINE_LINK = /\[((?:[^[\]\n]|\[[^\]\n]*\])*)\]\(([^)\s]*)(?:\s+"[^"\n]*")?\)/g;
const ANCHOR_ONLY = /^#(.+)$/;

/**
 * A GitHub heading slug: lowercase, inline HTML dropped, punctuation and emoji removed, spaces to
 * dashes. Letters and marks of every script are kept, so a translated heading slugs to its own
 * anchor. Emoji go as GitHub drops them, and a variation selector (U+FE0F, which `\p{M}` would
 * otherwise keep) goes with the character it modifies.
 */
export function headingSlug(text) {
  return text
    .trim()
    .replace(/<[^>]+>/g, "")
    .toLowerCase()
    .replace(/[\uFE00-\uFE0F\u200D]/g, "")
    .replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, "")
    .replace(/\s/g, "-");
}

/**
 * Mirrors of root-level sources (`README.md`, `CLAUDE.md`, `CHANGELOG.md`, …) are read on GitHub,
 * so their references have to resolve from `docs/i18n/<locale>/`. Mirrors of `docs/**` pages are
 * what the /docs route serves, and it resolves their links from the English page
 * (normalizeDocsMarkdownLinks), so those keep the source form.
 */
export function rebasesMirrorOf(sourceRel) {
  return !sourceRel.includes("/");
}

/** True for a path-only reference: no scheme, not protocol- or root-relative, not a bare anchor. */
export function isRelativeReference(url) {
  if (!url) return false;
  return !/^(?:[a-z][a-z0-9+.-]*:|\/|#|\?|\{|\$)/i.test(url);
}

/**
 * Rewrites one reference written for `sourceRel` so it resolves from `mirrorRel`.
 * Both paths are repo-relative with forward slashes; `exists(repoRelPath)` answers for files
 * and directories.
 */
export function rebaseReference(url, { sourceRel, mirrorRel, exists }) {
  const wrapped = url.startsWith("<") && url.endsWith(">");
  const raw = wrapped ? url.slice(1, -1) : url;
  if (!isRelativeReference(raw)) return url;
  const cut = raw.search(/[?#]/);
  const target = cut === -1 ? raw : raw.slice(0, cut);
  const suffix = cut === -1 ? "" : raw.slice(cut);
  if (!target) return url;
  const mirrorDir = path.posix.dirname(mirrorRel);
  const sourceDir = path.posix.dirname(sourceRel);
  const fromMirror = path.posix.normalize(path.posix.join(mirrorDir, target));
  if (fromMirror.startsWith("..") || exists(stripSlash(fromMirror))) return url;
  const fromSource = path.posix.normalize(path.posix.join(sourceDir, target));
  if (fromSource.startsWith("..") || !exists(stripSlash(fromSource))) return url;
  let rebased = path.posix.relative(mirrorDir, stripSlash(fromSource)) || ".";
  if (target.endsWith("/")) rebased += "/";
  const next = `${rebased}${suffix}`;
  return wrapped ? `<${next}>` : next;
}

function stripSlash(p) {
  return p.length > 1 ? p.replace(/\/+$/, "") : p;
}

/**
 * End index of the markdown link destination that starts at `from`, or `from` when there is none.
 * A `<…>` destination runs to its `>`; a bare one runs to whitespace or to the first `)` that does
 * not close a `(` it opened, so `docs/main(1).png` is read whole. Backslash escapes are skipped.
 */
function destinationEnd(text, from) {
  if (text[from] === "<") {
    const close = text.indexOf(">", from + 1);
    const newline = text.indexOf("\n", from + 1);
    return close === -1 || (newline !== -1 && newline < close) ? from : close + 1;
  }
  let depth = 0;
  let i = from;
  for (; i < text.length; i++) {
    const ch = text[i];
    if (ch === "\\" && i + 1 < text.length) {
      i++;
    } else if (/\s/.test(ch)) {
      break;
    } else if (ch === "(") {
      depth++;
    } else if (ch === ")") {
      if (depth === 0) break;
      depth--;
    }
  }
  return i;
}

/** Rewrites the destination of every inline markdown link or image (`](…)`) in `text`. */
function rebaseMarkdownDestinations(text, one) {
  let out = "";
  let last = 0;
  let open = text.indexOf("](");
  while (open !== -1) {
    let start = open + 2;
    while (start < text.length && /\s/.test(text[start])) start++;
    const end = destinationEnd(text, start);
    if (end > start) {
      out += text.slice(last, start) + one(text.slice(start, end));
      last = end;
    }
    open = text.indexOf("](", Math.max(end, open + 2));
  }
  return out + text.slice(last);
}

function rebaseProse(text, ctx) {
  const one = (url) => rebaseReference(url, ctx);
  return rebaseMarkdownDestinations(text, one)
    .replace(HTML_URL_ATTRIBUTE, (_m, lead, q, url) => `${lead}${q}${one(url)}${q}`)
    .replace(HTML_SRCSET, (_m, lead, q, list) => {
      const rebased = list.replace(
        /(^|,)(\s*)([^\s,]+)/g,
        (_c, sep, ws, url) => `${sep}${ws}${one(url)}`
      );
      return `${lead}${q}${rebased}${q}`;
    });
}

/**
 * Rebases a run of lines outside fenced code. Code spans are found over the whole run, so a span
 * that wraps onto the next line stays literal on both lines.
 */
function rebaseLines(lines, ctx) {
  const text = lines.join("\n");
  const spans = [...text.matchAll(INLINE_CODE)].map((m) => [m.index, m.index + m[0].length]);
  let offset = 0;
  return lines.map((line) => {
    const start = offset;
    const end = start + line.length;
    offset = end + 1;
    const insideAtStart = spans.some(([s, e]) => s < start && e > start);
    const definition = insideAtStart ? null : REFERENCE_DEFINITION.exec(line);
    if (definition) {
      return `${definition[1]}${rebaseReference(definition[2], ctx)}${line.slice(definition[0].length)}`;
    }
    let out = "";
    let last = 0;
    for (const [s, e] of spans) {
      if (e <= start || s >= end) continue;
      const from = Math.max(s, start) - start;
      const to = Math.min(e, end) - start;
      out += rebaseProse(line.slice(last, from), ctx) + line.slice(from, to);
      last = to;
    }
    return out + rebaseProse(line.slice(last), ctx);
  });
}

/**
 * Rebases every relative link, image and HTML `src`/`href`/`poster`/`srcset` reference in a
 * mirror's markdown from the source's directory to the mirror's directory.
 *
 * @param {string} markdown mirror content
 * @param {{ sourceRel: string, mirrorRel: string, exists: (repoRelPath: string) => boolean }} ctx
 */
export function rebaseMirrorPaths(markdown, ctx) {
  if (path.posix.dirname(ctx.sourceRel) === path.posix.dirname(ctx.mirrorRel)) return markdown;
  const out = [];
  let prose = [];
  let fence = null;
  const flush = () => {
    if (prose.length > 0) out.push(...rebaseLines(prose, ctx));
    prose = [];
  };
  for (const line of markdown.split("\n")) {
    const open = FENCE.exec(line);
    if (fence) {
      if (open && open[1][0] === fence[0] && open[1].length >= fence.length) fence = null;
      out.push(line);
      continue;
    }
    if (open) {
      flush();
      fence = open[1];
      out.push(line);
      continue;
    }
    prose.push(line);
  }
  flush();
  return out.join("\n");
}

/**
 * Slugs that a reader can land on in `markdown`: the slug of every heading, plus every explicit
 * `<a id>`/`<a name>` the document declares. Fenced code is skipped, and an inline code span's
 * backticks are dropped from a heading before it is slugged, as GitHub does.
 */
function anchorTargets(markdown) {
  const { targets } = scanHeadings(markdown);
  for (const line of markdown.split("\n")) {
    for (const match of line.matchAll(EXPLICIT_ANCHOR)) targets.add(match[2]);
  }
  return targets;
}

/**
 * The headings of `markdown` as `{ slug, text }`, and their slugs as a set. A fence's body is not
 * a heading, and backticks inside a heading are dropped before it is slugged, as GitHub does.
 */
function scanHeadings(markdown) {
  const headings = [];
  const targets = new Set();
  let fence = null;
  for (const line of markdown.split("\n")) {
    const open = FENCE.exec(line);
    if (fence) {
      if (open && open[1][0] === fence[0] && open[1].length >= fence.length) fence = null;
      continue;
    }
    if (open) {
      fence = open[1];
      continue;
    }
    const heading = HEADING.exec(line);
    if (!heading) continue;
    const text = heading[2].replace(/\s*#+$/, "").trim();
    const slug = headingSlug(text.replace(/`/g, ""));
    headings.push({ slug, text });
    targets.add(slug);
  }
  return { headings, targets };
}

/**
 * The heading a `](…)` label names, as a slug, or null when it names none or more than one.
 *
 * A table of contents abbreviates a heading, so the label is matched against the heading text
 * three ways, each of which must land on exactly one heading: an exact match, a heading that
 * starts with the label ("组合" for "组合：旗舰功能"), and a heading that contains it ("承诺" for
 * "我们的承诺"). Two candidates at any step mean the link does not name one section, and the
 * anchor is left alone rather than guessed.
 */
function slugNamedBy(label, headings) {
  const text = label
    .replace(/`/g, "")
    .replace(/<[^>]+>/g, "")
    .trim();
  if (!text) return null;
  const headingText = (heading) => heading.text.replace(/`/g, "").trim();
  const pick = (matches) => (matches.length === 1 ? matches[0].slug : null);
  return (
    pick(headings.filter((heading) => headingText(heading) === text)) ??
    pick(headings.filter((heading) => headingText(heading).startsWith(text))) ??
    pick(headings.filter((heading) => headingText(heading).includes(text)))
  );
}

/**
 * Rewrites the `](#slug)` table-of-contents anchors that a mirror inherited from its source, so
 * each one reaches the mirror's own heading.
 *
 * The anchor a mirror copied over is a slug of the source's heading. The mirror's heading is
 * translated, so it slugs to something else and the link dead-ends. When the link text names a
 * heading the mirror has, that heading is the one the reader expects the link to reach, so the
 * anchor becomes its slug.
 *
 * Nothing else moves: an anchor that already resolves, one with no readable link text, and one
 * whose text names no mirror heading (or more than one) keep the form they came with.
 *
 * @param {string} markdown mirror content
 */
export function rebaseMirrorAnchors(markdown) {
  const { headings, targets } = scanHeadings(markdown);
  const anchors = anchorTargets(markdown);
  // The same pass as rebaseMirrorPaths: prose runs outside fenced code, and a link that starts
  // inside a code span is literal text. A code span inside the label is still a link, as markdown
  // reads it, so the decision is made on the match's own start offset.
  const out = [];
  let prose = [];
  let fence = null;
  const flush = () => {
    if (prose.length === 0) return;
    const text = prose.join("\n");
    const spans = [...text.matchAll(INLINE_CODE)].map((m) => [m.index, m.index + m[0].length]);
    let offset = 0;
    out.push(
      ...prose.map((line) => {
        const start = offset;
        offset += line.length + 1;
        return line.replace(INLINE_LINK, (whole, label, destination, at) => {
          const position = start + at;
          if (spans.some(([s, e]) => s <= position && position < e)) return whole;
          const anchor = ANCHOR_ONLY.exec(destination);
          if (!anchor || anchors.has(anchor[1])) return whole;
          const target = slugNamedBy(label, headings);
          if (!target || !targets.has(target)) return whole;
          return whole.replace(`](#${anchor[1]})`, `](#${target})`);
        });
      })
    );
    prose = [];
  };
  for (const line of markdown.split("\n")) {
    const open = FENCE.exec(line);
    if (fence) {
      if (open && open[1][0] === fence[0] && open[1].length >= fence.length) fence = null;
      out.push(line);
      continue;
    }
    if (open) {
      flush();
      fence = open[1];
      out.push(line);
      continue;
    }
    prose.push(line);
  }
  flush();
  return out.join("\n");
}
