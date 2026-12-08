import { registerHooks } from "node:module";

// Version-agnostic: no file list, no chunk hashes. The edit applies to whichever
// Next server chunk still contains the anchor exactly once; otherwise the chunk is
// served untouched, so an upstream refactor degrades to "patch inactive", never a crash.
const CHUNK = "/.build/next/";

export function portableEdit(before, after) {
  return (url, source) => {
    if (!url.includes(CHUNK) || typeof source !== "string") return source;
    const i = source.indexOf(before);
    if (i < 0 || source.indexOf(before, i + 1) !== -1) return source;
    return source.slice(0, i) + after + source.slice(i + before.length);
  };
}

export function installChunkEdit(patch) {
  return registerHooks({
    load(url, context, next) {
      const result = next(url, context);
      if (!url.includes(CHUNK) || result.source == null) return result;
      const source =
        typeof result.source === "string"
          ? result.source
          : Buffer.from(result.source).toString("utf8");
      const edited = patch(url, source);
      return edited === source ? result : { ...result, source: edited };
    },
  });
}
