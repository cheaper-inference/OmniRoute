import assert from "node:assert/strict";
import test from "node:test";

import { CREDENTIAL_PATTERNS } from "../../open-sse/utils/credentialPatterns.ts";
import { credentialSensitiveTailStart } from "../../src/lib/credentialStreamBoundary.ts";
import {
  findCredentialPartialTailIndex,
  findPrefixFragmentIndex,
} from "../../src/lib/streamingCredentialTransform.ts";

// The streaming transform holds a metadata value back when its tail may be the start of a
// credential. It knows the start of a key from a table of fixed prefixes, which is written by
// hand next to a catalog that keeps growing. This suite derives the literal prefix of every
// catalog pattern from its regular expression and fails when the tail probe does not know it.

type Prefix = { text: string; open: boolean };

// End (exclusive) of the character class that opens at start.
function classEnd(source: string, start: number): number {
  for (let at = start + 1; at < source.length; at++) {
    if (source[at] === "\\") at++;
    else if (source[at] === "]") return at + 1;
  }
  throw new Error("unbalanced class in " + source);
}

// End (exclusive) of the group that opens at start.
function groupEnd(source: string, start: number): number {
  let depth = 0;
  for (let at = start; at < source.length; at++) {
    const char = source[at];
    if (char === "\\") at++;
    else if (char === "[") at = classEnd(source, at) - 1;
    else if (char === "(") depth++;
    else if (char === ")" && --depth === 0) return at + 1;
  }
  throw new Error("unbalanced group in " + source);
}

// The alternatives of a pattern body, split on its top-level bars.
function alternatives(body: string): string[] {
  const parts: string[] = [];
  let from = 0;
  for (let at = 0; at < body.length; at++) {
    const char = body[at];
    if (char === "\\") at++;
    else if (char === "[") at = classEnd(body, at) - 1;
    else if (char === "(") at = groupEnd(body, at) - 1;
    else if (char === "|") {
      parts.push(body.slice(from, at));
      from = at + 1;
    }
  }
  parts.push(body.slice(from));
  return parts;
}

// The characters of a class that lists them one by one; null for a range, a negation or an
// escape class, which do not stand for a fixed character.
function classChars(body: string): Prefix[] | null {
  if (body.startsWith("^")) return null;
  const chars: string[] = [];
  for (let at = 0; at < body.length; at++) {
    if (body[at] === "-" && at > 0 && at < body.length - 1) return null;
    if (body[at] !== "\\") {
      chars.push(body[at]);
      continue;
    }
    const escaped = body[++at];
    if (/[dDwWsS]/.test(escaped)) return null;
    if (escaped === "x") {
      chars.push(String.fromCharCode(parseInt(body.slice(at + 1, at + 3), 16)));
      at += 2;
    } else chars.push(escaped);
  }
  return chars.map((text) => ({ text, open: true }));
}

const NOTHING: Prefix[] = [{ text: "", open: true }];

// One element of a pattern: where it ends and the literal strings it can stand for. A
// zero-width assertion stands for the empty string, and null means "not a fixed string".
function readAtom(source: string, at: number): { end: number; prefixes: Prefix[] | null } {
  const char = source[at];
  if (char === "^" || char === "$") return { end: at + 1, prefixes: NOTHING };
  if (char === ".") return { end: at + 1, prefixes: null };
  if (char === "[") {
    const end = classEnd(source, at);
    return { end, prefixes: classChars(source.slice(at + 1, end - 1)) };
  }
  if (char === "(") {
    const end = groupEnd(source, at);
    const group = source.slice(at, end);
    if (/^\(\?<?[=!]/.test(group)) return { end, prefixes: NOTHING };
    const opening = /^\((?:\?:|\?<[A-Za-z]\w*>)?/.exec(group)![0].length;
    return { end, prefixes: alternatives(group.slice(opening, -1)).flatMap(sequence) };
  }
  if (char !== "\\") return { end: at + 1, prefixes: [{ text: char, open: true }] };
  const escaped = source[at + 1];
  if (escaped === "b" || escaped === "B") return { end: at + 2, prefixes: NOTHING };
  if (/[dDwWsS]/.test(escaped)) return { end: at + 2, prefixes: null };
  if (escaped === "x") {
    const text = String.fromCharCode(parseInt(source.slice(at + 2, at + 4), 16));
    return { end: at + 4, prefixes: [{ text, open: true }] };
  }
  return { end: at + 2, prefixes: [{ text: escaped, open: true }] };
}

// The quantifier after an element: the least number of times it occurs and whether that
// number can vary.
function readQuantifier(source: string, at: number): { end: number; min: number; varies: boolean } {
  const char = source[at];
  if (char === "?") return { end: at + 1, min: 0, varies: false };
  if (char === "*") return { end: at + 1, min: 0, varies: true };
  if (char === "+") return { end: at + 1, min: 1, varies: true };
  const braces = /^\{(\d+)(,\d*)?\}/.exec(source.slice(at));
  if (!braces) return { end: at, min: 1, varies: false };
  const min = Number(braces[1]);
  return { end: at + braces[0].length, min, varies: braces[2] !== undefined || min !== 1 };
}

// The literal strings a sequence can start with. A prefix stays open while everything read so
// far is a fixed string; the first element that is not one closes it.
function sequence(source: string): Prefix[] {
  let found = NOTHING;
  for (let at = 0; at < source.length && found.some((prefix) => prefix.open);) {
    const atom = readAtom(source, at);
    const quantifier = readQuantifier(source, atom.end);
    at = quantifier.end;
    const closed = found.filter((prefix) => !prefix.open);
    const open = found.filter((prefix) => prefix.open);
    const literal = atom.prefixes;
    if (literal === null || (quantifier.varies && quantifier.min === 0)) {
      found = [...closed, ...open.map((prefix) => ({ ...prefix, open: false }))];
      continue;
    }
    const extended = open.flatMap((prefix) =>
      literal.map((next) => ({
        text: prefix.text + next.text,
        open: next.open && !quantifier.varies,
      }))
    );
    // An optional element branches: the prefix goes on with it and without it.
    found = [...closed, ...extended, ...(quantifier.min === 0 ? open : [])];
  }
  return found;
}

/** Every literal string a match of the pattern can start with. */
function literalPrefixes(source: string): string[] {
  const found = alternatives(source)
    .flatMap(sequence)
    .map((prefix) => prefix.text);
  return [...new Set(found)].sort();
}

test("the prefix reader follows alternations, listed classes and optional elements", () => {
  assert.deepEqual(literalPrefixes(String.raw`(?:ab|cd)_(?:x|y)-[0-9]{4}`), [
    "ab_x-",
    "ab_y-",
    "cd_x-",
    "cd_y-",
  ]);
  assert.deepEqual(literalPrefixes(String.raw`\bq[rs]t?u[0-9]+`), ["qrtu", "qru", "qstu", "qsu"]);
  assert.deepEqual(literalPrefixes(String.raw`(?<![a-z])zz\.[a-z]*`), ["zz."]);
  assert.deepEqual(literalPrefixes(String.raw`[JK][a-z]{3}\.`), ["J", "K"]);
  assert.deepEqual(literalPrefixes(String.raw`(?:foo(?:\+bar)?|baz):\/\/[^:]+`), [
    "baz://",
    "foo+bar://",
    "foo://",
  ]);
  assert.deepEqual(literalPrefixes(String.raw`(?<![a-z])[a-z]*(?:word)=`), [""]);
});

// A body long enough for every entry of the prefix table.
const BODY = "0".repeat(16);
// The shortest fixed prefix the table can list.
const SHORTEST_PREFIX = 2;

// A literal start is covered when the tail probe holds it from its first character, or when
// it is a label, which the label rule holds once its separator arrives.
function held(literal: string): boolean {
  const label = literal.replace(/^["']/, "") + "=";
  return (
    findCredentialPartialTailIndex(literal + BODY) === 0 ||
    credentialSensitiveTailStart(label) === 0
  );
}

const withoutFixedPrefix: string[] = [];
for (const { name, regex } of CREDENTIAL_PATTERNS) {
  const literals = literalPrefixes(regex.source);
  // A pattern that opens with a character class or with free text has no fixed prefix to list.
  if (literals.some((literal) => literal.length < SHORTEST_PREFIX)) {
    withoutFixedPrefix.push(name);
    continue;
  }
  test(`${name}: a stream holds back every literal prefix of the pattern`, () => {
    const missing = literals.filter((literal) => !held(literal));
    assert.deepEqual(missing, [], "add the prefix to PARTIAL_PREFIXES");
  });
}

// The table cannot list a pattern with no fixed prefix. The count is exact, so a new pattern
// of that kind fails here and has to be looked at.
test("the catalog patterns without a fixed prefix are counted", () => {
  assert.equal(withoutFixedPrefix.length, 2, withoutFixedPrefix.join(", "));
});

// An ordinary word can end like the start of a listed prefix. That tail is held too, because
// the next value may complete the prefix.
test("a word that ends like the start of a prefix keeps that tail", () => {
  assert.equal(findPrefixFragmentIndex("zero"), 3);
  assert.equal(findPrefixFragmentIndex("random"), 4);
  assert.equal(findPrefixFragmentIndex("aroma"), 2);
  assert.equal(findPrefixFragmentIndex("fork"), 2);
  assert.equal(findPrefixFragmentIndex("ready"), undefined);
});
