// Regenerate with node scripts/dev/gen-gemini-pricing.mjs [path/to/prices.json].
// LLM Prices 1.17.0 (MIT, Matthew Busel). Update both pins together after reviewing
// https://aistudio.google.com/docs/pricing. No network or SDK is needed at runtime.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const commit = "ab11563e2beb4a60860c9e3fa66389cd83ace668";
const digest = "7af010d2d51974fbd3e12ee4bd25cafa7d645a3826a8347e2467b43db9ca883c";
const url = `https://gitlab.com/mattbusel/llm-prices/-/raw/${commit}/prices.json`;
const target = new URL("../../src/shared/constants/pricing/gemini.json", import.meta.url);

async function download() {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`LLM Prices returned ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

const bytes = process.argv[2] ? await readFile(process.argv[2]) : await download();
assert.equal(createHash("sha256").update(bytes).digest("hex"), digest, "Unexpected snapshot");
const { models } = JSON.parse(bytes);

// Standard paid text rates only. Google includes thinking tokens in output.
// Cache storage (billed by time) is separate from cache reads and prompt tokens.
function rates({ input, output, cache_read: cached }) {
  for (const value of [input, output, cached]) assert.ok(Number.isFinite(value) && value >= 0);
  return { input, output, cached, reasoning: output, cache_creation: input };
}

// Only models served natively by the Gemini registry. Do not import retired,
// Vertex, subscription, or non-text rows via fuzzy lookup or alias matching.
const rows = {};
for (const model of [
  "gemini-3.8-flash",
  "gemini-3.1-pro-preview",
  "gemini-3.1-flash-lite",
  "gemini-3-flash-preview",
  "gemini-2.5-flash-lite",
]) {
  const match = models.filter((row) => row.provider === "google" && row.model === model);
  assert.equal(match.length, 1, model);
  const [row] = match;
  assert.equal(row.status, "listed", model);
  assert.equal(row.unit, "USD per 1M tokens", model);
  if (model === "gemini-3.8-flash") {
    const scheduled = (row.scheduled ?? []).map((change) => {
      assert.match(change.effective, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(Number.isFinite(Date.parse(change.effective)));
      return { effective: change.effective, rates: rates(change) };
    });
    scheduled.sort((a, b) => a.effective.localeCompare(b.effective));
    rows[model] = { current: rates(row), scheduled };
    continue;
  }
  rows[model] = rates(row);
  if (row.long_context) {
    const threshold = row.long_context.threshold_tokens;
    assert.ok(Number.isSafeInteger(threshold) && threshold > 0);
    rows[model].long_context = { threshold, ...rates(row.long_context) };
  }
}
await writeFile(target, JSON.stringify(rows, null, 2) + "\n");
