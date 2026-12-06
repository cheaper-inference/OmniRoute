#!/usr/bin/env bash
set -euo pipefail

runner_temp=${RUNNER_TEMP:?This packaging step runs in GitHub Actions}
staging="$runner_temp/native-context-evidence"
package_dir="$runner_temp/verified-omniroute-package"
addon_rel=.build/next/native/context-string-estimate.linux-x64-gnu.node
source_sha=$(<"$staging/source-sha.txt")
test "$source_sha" = "$(git rev-parse HEAD)"
test "$source_sha" = "$GITHUB_SHA"
artifact="$staging/context-string-estimate.linux-x64-gnu.node"
test -s "$artifact"
mkdir -p "$(dirname "$addon_rel")" "dist/$(dirname "$addon_rel")" "$package_dir"
install -m 755 "$artifact" "$addon_rel"
trap 'rm -f -- "$addon_rel"' EXIT

# Exercise the real call site with the addon present, before it is moved into the package.
smoke_source=$(cat <<'JS'
import { strict as assert } from 'node:assert';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { estimateTokens } from './open-sse/services/contextManager.ts';

const addon = resolve('.build/next/native/context-string-estimate.linux-x64-gnu.node');
assert.ok(createRequire(import.meta.url).cache[addon], 'The estimator must load the packaged addon');
const value = 'a\u{20000}\u3000\ud800\\\u0000'.repeat(16);
assert.equal(estimateTokens([value]), Math.ceil((JSON.stringify([value]).length + 16 * 6) / 4));
JS
)
# Optional database drivers resolve dependencies relative to the process entrypoint.
NODE_ENV=test DATA_DIR="$runner_temp/package-estimator-data" APP_LOG_LEVEL=error \
  node --import tsx/esm --input-type=module --eval "$smoke_source" "$PWD/package.json"

mv "$addon_rel" "dist/$addon_rel"
pack_json=$(npm pack --ignore-scripts --json --pack-destination "$package_dir")
filename=$(jq -er 'if length == 1 then .[0].filename | select(test("^[A-Za-z0-9._-]+[.]tgz$")) else empty end' <<< "$pack_json")
tarball="$package_dir/$filename"
addon_digest=$(sha256sum "$artifact" | cut -d ' ' -f 1)
packaged_digest=$(tar -xzOf "$tarball" "package/dist/$addon_rel" | sha256sum | cut -d ' ' -f 1)
test "$packaged_digest" = "$addon_digest"
(cd "$package_dir" && sha256sum "$filename" > SHA256SUMS)
package_digest=$(cut -d ' ' -f 1 < "$package_dir/SHA256SUMS")
jq -n --arg sourceSha "$source_sha" \
  --arg ci "$GITHUB_SERVER_URL/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID" \
  --arg filename "$filename" --arg sha256 "$package_digest" --arg nativeSha256 "$addon_digest" \
  '{sourceSha:$sourceSha, ci:$ci, filename:$filename, sha256:$sha256, nativeSha256:$nativeSha256, nativeTarget:"linux-x64-gnu"}' \
  > "$package_dir/receipt.json"
printf 'OMNIROUTE_PACKED_TARBALL=%s\nOMNIROUTE_PACKED_TARBALL_SHA256=%s\n' \
  "$tarball" "$package_digest" >> "$GITHUB_ENV"
