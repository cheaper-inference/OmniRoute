// Independent of the query and other blocks. Compute once per new archive hash.
const stop = new Set(
  "about above after again against also always another anything around away back before being below between both chapter could come current each even every first from going good great have having here into just know last like little long made make many more most much must never next only other over part please quite rather said same shall should since some still such than that their them then there these they thing think this those through time upon very want well were what when where which while will with without would your yourself been does need under using already asked answer because better done keep take took came went down book text reading following read full used data treat Gutenberg give later once enough right himself herself nothing something replied might everything however though looked moment count monsieur madame you not his for but was him and had her yes who all she are one two the how why can has did our any got get too now its may out own off yet say let day see men man old new way ill sir two-sentence whose among use yours themselves myself young three until whom"
    .toLowerCase()
    .split(/\s+/)
);
function ignoreTerm(raw: string, k: string, seen: Set<string>) {
  return (
    raw.length < 3 ||
    raw.length > 28 ||
    seen.has(k) ||
    stop.has(k) ||
    !/^\p{L}[\p{L}\p{N}]*(?:[_-][\p{L}\p{N}]+)*$/u.test(raw) ||
    /[\da-f]{12,}/i.test(raw) ||
    /\d{5}/.test(raw)
  );
}
function termWeight(raw: string, clean: string, m: RegExpMatchArray) {
  const tech = /[a-z][A-Z]|[_-]|\d|^[A-Z]{3,}$/.test(raw);
  const name =
    /^\p{Lu}/u.test(raw) &&
    (m.index ?? 0) > 1 &&
    !/[.?!\n]\s$/.test(clean.slice((m.index ?? 0) - 2, m.index));
  return (tech ? 1.8 : name ? 1 : 0) + Math.min(10, raw.length) * 0.09;
}
function topKeywords(stats: Map<string, { raw: string; n: number; weight: number }>) {
  const top: { raw: string; score: number }[] = [];
  for (const t of stats.values()) {
    const score = t.weight + Math.log2(t.n);
    let j = top.length;
    while (j > 0 && top[j - 1].score < score) j--;
    if (j < 10) {
      top.splice(j, 0, { ...t, score });
      if (top.length > 10) top.pop();
    }
  }
  return formatTerms(top);
}
function formatTerms(top: { raw: string }[]) {
  let out = "";
  for (const { raw } of top)
    if (out.length + raw.length + (out ? 2 : 0) <= 96) out += (out ? ", " : "") + raw;
  return out;
}
function skipSpace(text: string, offset: number) {
  while (offset < text.length && /\s/u.test(text[offset])) offset++;
  return offset;
}

function sensitiveSpan(text: string, match: RegExpExecArray): [number, number] | null {
  let start = match.index;
  let end = start + match[0].length;
  if (match[1]) {
    const separator = skipSpace(text, end);
    if (text[separator] !== ":" && text[separator] !== "=") return null;
    end = skipSpace(text, separator + 1);
  } else if (match[0] === "@") {
    while (start > 0 && !/\s/u.test(text[start - 1])) start--;
  }
  while (end < text.length && !/\s/u.test(text[end])) end++;
  return [start, end];
}

// Match only fixed markers. Skip the rest of each sensitive token once so a
// long, unbroken section never triggers a search for @ from every position.
function searchableText(text: string) {
  const marker = /https?:\/\/|www\.|@|(?:sk|ghp|gcp|gc-books)[-_]|(password|secret|token|key)/gi;
  const parts: string[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  while ((match = marker.exec(text))) {
    const span = sensitiveSpan(text, match);
    if (!span) continue;
    const [start, end] = span;
    parts.push(text.slice(cursor, start), " ");
    cursor = end;
    marker.lastIndex = end;
  }
  return parts.length ? parts.join("") + text.slice(cursor) : text;
}

export function keywords(text: string, preview = "") {
  const seen = new Set(preview.toLowerCase().match(/[\p{L}\p{N}_-]+/gu) || []);
  const stats = new Map<string, { raw: string; n: number; weight: number }>();
  const clean = searchableText(text);
  for (const m of clean.matchAll(/[\p{L}\p{N}_-]+/gu)) {
    const raw = m[0],
      k = raw.toLowerCase();
    if (ignoreTerm(raw, k, seen)) continue;
    const item = stats.get(k);
    if (item) {
      item.n++;
      continue;
    }
    stats.set(k, { raw, n: 1, weight: termWeight(raw, clean, m) });
  }
  return topKeywords(stats);
}

const terms = (text: string) =>
  new Set(
    (
      text
        .toLowerCase()
        .normalize("NFKD")
        .replace(/\p{M}/gu, "")
        .match(/[\p{L}\p{N}_-]{3,28}/gu) ?? []
    ).filter(
      (t) =>
        !stop.has(t) &&
        ![
          "does",
          "did",
          "why",
          "how",
          "where",
          "which",
          "from",
          "your",
          "whats",
          "remember",
          "recall",
          "original",
          "chapter",
          "reviewed",
          "retrieve",
          "question",
          "context",
          "answer",
          "check",
          "please",
          "text",
          "part",
          "what",
          "summarize",
        ].includes(t)
    )
  );
// Entries are derived from the authorized archive at materialization time. They
// never grant access. A missing index entry leaves normal model lookup available.
type Entry = { terms: Set<string>; ids: Set<string>; request: boolean };
const index = new Map<string, Entry>();
const key = (owner: string, hash: string) => JSON.stringify([owner, hash]);

// Keep identifiers separate from prose: "part 1/2" must not become "part 2/2".
// Index the existing preview only. No additional text goes into the prompt.
function identifiers(text: string) {
  const ids = new Set<string>();
  const clean = searchableText(text).toLowerCase();
  for (const m of clean.matchAll(
    /\b(reading|page|chapter|section|part|volume|book|issue|ticket|build|version|revision|line|step|turn|release|episode|item|row|figure|table|task|pr)\s*[:#-]?\s*(\d{1,9}(?:[./]\d{1,9})*)\b/g
  )) {
    ids.add(m[1] === "version" ? "v" + m[2] : m[1] + ":" + m[2]);
  }
  for (const m of clean.matchAll(
    /\b(?:v?\d+(?:\.\d+){2,3}|v\d+\.\d+|[a-z]{2,12}-\d{1,9}|[\w-]{1,64}(?:\.[\w-]{1,24})*\.[a-z]{1,10})\b/g
  )) {
    if (
      !/^(?:[a-z]\.[a-z]|(?:pr|issue|page|chapter|ticket|part|build|version|release|step|turn|section)-\d+)$/.test(
        m[0]
      )
    )
      ids.add(/^\d/.test(m[0]) ? "v" + m[0] : m[0]);
  }
  return ids;
}
const recallIntent =
  /\b(?:remember|recall|previously|earlier|remind me|what did|look back|quote|verbatim|retrieve|look up|prior conversation|from (?:our|the) (?:chat|archive|history))\b/i;
const questionStart =
  /^(?:who|what|when|where|why|how|which|can you|could you|did we|do you|please|quote|recall|retrieve|remind me|look up)\b/i;
export function indexReference(owner: string, hash: string, block: string, preview: string) {
  const id = key(owner, hash);
  if (index.has(id)) return;
  index.set(id, {
    terms: terms(preview + " " + keywords(block, preview)),
    ids: identifiers(preview),
    request:
      questionStart.test(preview.trim()) ||
      (/^(?:for each|from|in|using)\b/i.test(preview) &&
        (recallIntent.test(preview.slice(0, 160)) || preview.trim().endsWith("?"))),
  });
  if (index.size > 8192) index.delete(index.keys().next().value!);
}

function rank(docs: [string, Entry][], question: string) {
  const q = terms(question);
  const ids = identifiers(question);
  const df = new Map<string, number>();
  const candidates: { hash: string; matches: string[]; request: boolean }[] = [];
  for (const [hash, doc] of docs) {
    if (ids.size && ![...ids].every((id) => doc.ids.has(id))) continue;
    const matches = [...q].filter((t) => doc.terms.has(t));
    if (!ids.size && !matches.length) continue;
    for (const t of matches) df.set(t, (df.get(t) ?? 0) + 1);
    candidates.push({ hash, matches, request: doc.request });
  }
  const ranked = candidates
    .filter(
      (c) =>
        ids.size ||
        c.matches.length > 1 ||
        c.matches.some((t) => t.length >= 5 && df.get(t)! <= Math.max(1, docs.length * 0.05))
    )
    .map((c) => ({
      ...c,
      score:
        c.matches.reduce((n, t) => n + Math.log((docs.length + 1) / df.get(t)!), 0) *
        (c.request ? 0.25 : 1),
    }))
    .sort(
      (a, b) => Number(ids.size > 0) * (Number(a.request) - Number(b.request)) || b.score - a.score
    );
  if (ids.size) {
    const sources = ranked.filter((c) => !c.request);
    if (!sources.length) return [];
    if (sources.length === 1) return [sources[0].hash];
    return sources
      .filter((c) => c.score > 0 && c.score >= sources[0].score * 0.32)
      .map((c) => c.hash);
  }
  return ranked.filter((c) => c.score >= ranked[0].score * 0.32).map((c) => c.hash);
}

export function selectReferences(owner: string, allowed: Set<string>, question: string) {
  const text = question.trim();
  if (
    text.length > 1200 ||
    /^(?:Book test |(?:summarize|translate|rewrite|classify)\b)/i.test(text) ||
    (!text.includes("?") &&
      !recallIntent.test(text) &&
      !/^(?:who|what|where|when|which|how|why)\b/i.test(text))
  )
    return [];
  const docs: [string, Entry][] = [];
  for (const hash of allowed) {
    const doc = index.get(key(owner, hash));
    if (doc) docs.push([hash, doc]);
  }
  const lines = text.split(/\r?\n/).map((line) => line.trim().replace(/^(?:\d+[.)]|[-*])\s+/, ""));
  const listed = text.split(/\r?\n/).filter((line) => /^\s*(?:\d+[.)]|[-*])\s+/.test(line));
  const targets = listed.length > 1 ? listed : lines.filter((line) => identifiers(line).size);
  const clauses = text
    .split(
      /\?\s+|;\s+|\s+and\s+(?=(?:what|which|who|where|when|how|chapter|page|issue|ticket|reading|part|section|pr)\b)/i
    )
    .filter(Boolean);
  const parts =
    targets.length > 1
      ? targets
      : clauses.flatMap((clause) => {
          const pieces = clause.split(/\s+and\s+|,\s+/i);
          return pieces.length > 1 &&
            pieces.every(
              (p) => identifiers(p).size === 1 && !Array.from(identifiers(p))[0].includes(":")
            )
            ? pieces
            : [clause];
        });
  const picks = new Set<string>();
  for (const part of parts.slice(0, 3)) {
    const ranked = rank(docs, part);
    for (const hash of ranked.slice(0, parts.length > 1 ? 1 : 3)) picks.add(hash);
  }
  return [...picks];
}
