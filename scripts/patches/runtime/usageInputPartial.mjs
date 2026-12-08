import { portableEdit, installChunkEdit } from "./diagnosticChunkPatch.mjs";

// Display only: when the cache read is unknown, show how much input could not be split.
const before = 'hint:l(null===p.inputTokens?"inputSplitUnavailable":"inputTokensHint")';
const label = before.slice("hint:".length);
const remainder = "p.totalInputTokens-p.cachedInputTokens-p.inputTokens";

export const patchUsageInputPartial = portableEdit(
  before,
  `hint:${label}+(p.inputTokensPartial&&null!==p.totalInputTokens&&null!==p.cachedInputTokens&&${remainder}>0?" \\u00b7 ~"+new Intl.NumberFormat("en",{notation:"compact",maximumFractionDigits:1}).format(${remainder})+" not split (cache read unknown)":"")`
);

if (
  process.execArgv.includes(import.meta.url) &&
  process.env.OMNIROUTE_USAGE_INPUT_PARTIAL !== "0"
) {
  installChunkEdit(patchUsageInputPartial);
}
