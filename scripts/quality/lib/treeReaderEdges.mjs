// Complements pathLiteralEdges.mjs for tests that walk directories or read excluded paths.
// These edges only add tests, never __RUN_ALL__. Matching changed paths directly covers new files.
import fs from "node:fs";
import path from "node:path";

export const TREE_READERS_RELATIVE_PATH = "config/quality/tia-tree-readers.json";

// Brace segments exclude commas so each brace match takes linear time.
export const GLOB_TOKEN_RE =
  /(?:\/\*\*)+$|(?<=^|\/)(?:\*\*\/)+|\{([^{},]*(?:,[^{},]*)+)\}|\*+|\?|[\\^$.[\]{}()+|]/g;

function globFragment(glob) {
  if (/^(?:\*\*\/)*\*\*$/.test(glob)) return "(?:[^/]+/)*[^/]*";

  // A globstar can absorb its adjacent slash when it matches zero segments.
  return glob.replace(GLOB_TOKEN_RE, (token, alternatives) => {
    if (alternatives !== undefined) {
      return `(?:${alternatives.split(",").map(globFragment).join("|")})`;
    }
    if (token.startsWith("/")) return "(?:/[^/]+)*";
    if (token.endsWith("/")) return "(?:[^/]+/)*";
    if (token.startsWith("*")) return "[^/]*";
    if (token === "?") return "[^/]";
    return `\\${token}`;
  });
}

export function globToRegExp(glob) {
  return new RegExp(`^${globFragment(glob)}$`);
}

export function loadTreeReaders(root) {
  const file = path.join(root, TREE_READERS_RELATIVE_PATH);
  let contents;
  try {
    contents = fs.readFileSync(file, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const tests = JSON.parse(contents)?.tests;
  if (!tests || typeof tests !== "object" || Array.isArray(tests)) {
    throw new Error(`${file} must declare a tests object`);
  }

  return Object.entries(tests).map(([test, entry]) => {
    const reads = entry?.reads;
    if (
      !Array.isArray(reads) ||
      reads.length === 0 ||
      reads.some((glob) => typeof glob !== "string" || !glob.trim())
    ) {
      throw new Error(`${file} must declare a non-empty reads array of globs for ${test}`);
    }
    return { test, reads, patterns: reads.map(globToRegExp) };
  });
}

export function treeReaderTestsFor(file, readers) {
  return readers
    .filter(({ patterns }) => patterns.some((pattern) => pattern.test(file)))
    .map(({ test }) => test);
}
