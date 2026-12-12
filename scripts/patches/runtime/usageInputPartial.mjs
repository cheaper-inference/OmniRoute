import { existsSync, lstatSync, opendirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const MAX_ENTRIES = 4_096;
const MAX_CHUNK_BYTES = 8 * 1024 * 1024;
const MAX_TOTAL_BYTES = 64 * 1024 * 1024;
const HINT_KEYS = '?"inputSplitUnavailable":"inputTokensHint"';
const HINT_PATTERN = String.raw`\?` + HINT_KEYS.slice(1);
const IDENTIFIER = String.raw`[$A-Z_a-z][\w$]{0,31}`;
const SLOT = String.raw`[0-9]{1,6}`;
const DIRECT_HINT = new RegExp(
  String.raw`(?<=[{,])hint:(?<translate>${IDENTIFIER})\(null===(?<tokens>${IDENTIFIER})\.inputTokens${HINT_PATTERN}\)(?=[,}])`,
  "g"
);

// The React compiler can memoize the original hint against only its translator and input count.
// The amended hint also depends on the total and cache counts, so it must run before the card memo.
const MEMO_HINT = new RegExp(
  [
    String.raw`(?<=[;,])(?<memo>${IDENTIFIER})\[(?<translatorSlot>${SLOT})\]!==(?<translate>${IDENTIFIER})`,
    String.raw`\|\|\k<memo>\[(?<inputSlot>${SLOT})\]!==(?<tokens>${IDENTIFIER})\.inputTokens\?`,
    String.raw`\((?<hint>${IDENTIFIER})=\k<translate>\(null===\k<tokens>\.inputTokens${HINT_PATTERN}\),`,
    String.raw`\k<memo>\[\k<translatorSlot>\]=\k<translate>,\k<memo>\[\k<inputSlot>\]=\k<tokens>\.inputTokens,`,
    String.raw`\k<memo>\[(?<hintSlot>${SLOT})\]=\k<hint>\):\k<hint>=\k<memo>\[\k<hintSlot>\]`,
  ].join(""),
  "g"
);

function withPartialHint(translate, tokens) {
  const hint = `${translate}(null===${tokens}.inputTokens${HINT_KEYS})`;
  const condition = ["totalInputTokens", "cachedInputTokens", "inputTokens"]
    .map((key) => `Number.isSafeInteger(${tokens}.${key})`)
    .join("&&");
  const remainder = `${tokens}.totalInputTokens-${tokens}.cachedInputTokens-${tokens}.inputTokens`;
  return (
    `${hint}+(${tokens}.inputTokensPartial&&${condition}?` +
    '((remaining)=>Number.isSafeInteger(remaining)&&remaining>0?" \\u00b7 ~"+' +
    'new Intl.NumberFormat(undefined,{notation:"compact",maximumFractionDigits:1}).format(remaining)' +
    `+" input tokens not split":"")(${remainder}):"")`
  );
}

function planChunk(file, original) {
  let planned;
  for (const pattern of [DIRECT_HINT, MEMO_HINT]) {
    for (const match of original.matchAll(pattern)) {
      if (planned) return { status: "ambiguous" };
      const { translate, tokens, hint } = match.groups;
      const prefix = hint ? `${hint}=` : "hint:";
      planned = {
        status: "ready",
        file,
        original,
        source:
          original.slice(0, match.index) +
          prefix +
          withPartialHint(translate, tokens) +
          original.slice(match.index + match[0].length),
      };
    }
  }
  return planned;
}

/** Find exactly one supported edit in the JavaScript the installed server delivers to browsers. */
export function planUsageInputPartial(install) {
  // Match installedAppDir and the default distDir baked into the packaged Next server.
  const app = existsSync(join(install, "dist", "server.js")) ? "dist" : "app";
  const build = join(install, app, ".build", "next");
  const integrityManifest = join(build, "server", "subresource-integrity-manifest.json");
  if (existsSync(integrityManifest)) return { status: "unsupported" };
  let directory = install;
  for (const segment of [app, ".build", "next", "static", "chunks"]) {
    directory = join(directory, segment);
    const stat = lstatSync(directory, { throwIfNoEntry: false });
    if (!stat) return { status: "missing" };
    if (!stat.isDirectory()) return { status: "unsupported" };
  }

  const directories = [directory];
  const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
  let entries = 0;
  let bytes = 0;
  let planned;
  while (directories.length > 0) {
    const dir = opendirSync(directories.pop());
    try {
      for (let entry; (entry = dir.readSync()) !== null;) {
        entries++;
        if (entries > MAX_ENTRIES || entry.isSymbolicLink()) return { status: "unsupported" };
        const file = join(dir.path, entry.name);
        if (entry.isDirectory()) directories.push(file);
        if (!entry.isFile() || !entry.name.endsWith(".js")) continue;
        const { size } = lstatSync(file);
        bytes += size;
        if (size > MAX_CHUNK_BYTES || bytes > MAX_TOTAL_BYTES) return { status: "unsupported" };
        const chunk = readFileSync(file);
        if (!chunk.includes(HINT_KEYS)) continue;
        const candidate = planChunk(file, decoder.decode(chunk));
        if (!candidate) continue;
        if (planned || candidate.status === "ambiguous") return { status: "ambiguous" };
        if (existsSync(`${file}.gz`) || existsSync(`${file}.br`)) return { status: "unsupported" };
        planned = candidate;
      }
    } finally {
      dir.closeSync();
    }
  }
  return planned ?? { status: "missing" };
}
