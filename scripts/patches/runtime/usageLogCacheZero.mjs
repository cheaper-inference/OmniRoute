import { portableEdit, installChunkEdit } from "./diagnosticChunkPatch.mjs";

// Display only: a reported zero stays 0 in the log line; estimates still read "unknown".
// Usage history and the DB keep null either way.
const seam =
  'let q=(0,g.LQ)(b);p+=` | cache_read=${q??"unknown"}`;let r=(0,g.YW)(b);p+=` | cache_create=${r??"unknown"}`';

export const patchUsageLogCacheZero = portableEdit(
  seam,
  seam.replaceAll('??"unknown"', '??(b.estimated?"unknown":0)')
);

if (
  process.execArgv.includes(import.meta.url) &&
  process.env.OMNIROUTE_USAGE_LOG_CACHE_ZERO !== "0"
) {
  installChunkEdit(patchUsageLogCacheZero);
}
