#!/usr/bin/env bash
set -euo pipefail

fast_anything=${FAST_ANYTHING_BIN:?Set FAST_ANYTHING_BIN to the verified Fast Anything executable}
runner_temp=${RUNNER_TEMP:?This verification builds the Rust port on GitHub Actions}
evidence_dir="$runner_temp/native-context-evidence"
work_dir=$(mktemp -d "$runner_temp/context-string-port.XXXXXXXX")
trap 'rm -rf -- "$work_dir"' EXIT
mkdir -p "$evidence_dir" "$work_dir/tmp"

export TMPDIR="$work_dir/tmp"
export NODE_ENV=test
export APP_LOG_LEVEL=error

function_id=open-sse.services.contextManager.estimateStringChars
crate_dir=".fast/ports/$function_id"
source_dir=open-sse/native/context-string-estimate

# Preserve V8's source positions for this file while tsx resolves the app's imports.
cat > "$work_dir/estimate-source.mjs" <<'JS'
import { readFileSync } from 'node:fs';
import { registerHooks, stripTypeScriptTypes } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const sourceUrl = pathToFileURL(resolve('open-sse/services/contextManager.ts')).href;
registerHooks({
  load(url, context, nextLoad) {
    if (url !== sourceUrl) return nextLoad(url, context);
    const source = readFileSync(new URL(url), 'utf8');
    return { format: 'module', source: stripTypeScriptTypes(source), shortCircuit: true };
  },
});
JS

"$fast_anything" scan --json --duration 180 -- node --expose-gc --import tsx/esm \
  --import "$work_dir/estimate-source.mjs" scripts/perf/messages-route-memory-profile.ts \
  --worker --no-snapshot --tokens 300000 --iterations 24 --output-dir "$work_dir/requests" \
  > "$evidence_dir/scan.json"
jq -e --arg function_id "$function_id" \
  'any(.hotspots[]; .id == $function_id and .blockers == [])' "$evidence_dir/scan.json" > /dev/null

# Fast Anything's port response includes example calls. Keep it inside the runner's private directory.
"$fast_anything" port "$function_id" --samples 192 --json > "$work_dir/port.json"
jq -e '.recorded > 0 and .skipped == 0' "$work_dir/port.json" > /dev/null
cmp "$source_dir/Cargo.toml" "$crate_dir/Cargo.toml"
cmp "$source_dir/build.rs" "$crate_dir/build.rs"
cp "$source_dir/src/lib.rs" "$crate_dir/src/lib.rs"
if [[ -f "$source_dir/Cargo.lock" ]]; then
  cp "$source_dir/Cargo.lock" "$crate_dir/Cargo.lock"
else
  cargo generate-lockfile --manifest-path "$crate_dir/Cargo.toml"
fi
cp "$crate_dir/Cargo.lock" "$evidence_dir/Cargo.lock"
cargo check --locked --manifest-path "$crate_dir/Cargo.toml"

NODE_OPTIONS='--import tsx/esm' "$fast_anything" verify "$function_id" --json > "$work_dir/verify.json"
jq '{id, ok, built, total, passed, matched, micro, too_cheap, slower}' \
  "$work_dir/verify.json" > "$evidence_dir/verify.json"

"$fast_anything" enable "$function_id"
git diff -- open-sse/services/contextManager.ts > "$evidence_dir/context-estimator.patch"
FAST_ANYTHING_DISABLE=0 node --import tsx/esm --test tests/unit/context-manager-cjk-estimate.test.ts
"$fast_anything" bench --runs 3 --json > "$work_dir/bench.json"
jq '{before, after, speedup, aa, change_pct, verdict, cpu_speedup}' \
  "$work_dir/bench.json" > "$evidence_dir/bench.json"
find .fast/lib -maxdepth 1 -type f -name '*.node' -exec cp -- '{}' "$evidence_dir/" \;
git rev-parse HEAD > "$evidence_dir/source-sha.txt"
