#!/usr/bin/env bash
# bin/rollback.sh — roll OmniRoute back to a previous release to mitigate a bad
# deploy. Part of the deploy-rollback incident-recovery flow.
#
# The v2 breaker-key boundary supports a guarded downgrade to the adjacent
# previous stable 3.8 release, not a direct swap on a migrated database.
# npm requires one managed PM2 instance and an explicit DATA_DIR; Docker
# requires the production Compose service and its existing named volume.
set -euo pipefail
SCRIPT_NAME="rollback"
# shellcheck source=bin/_ops-common.sh
source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/_ops-common.sh"
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

usage() {
  cat <<'EOF'
Usage: bin/rollback.sh [<version>] [--method npm|docker] [--data-dir <path>] [--yes]

Supports the adjacent previous stable release across the connection-breaker migration.
For npm, --data-dir must match the single managed PM2 instance's absolute DATA_DIR.
Docker uses the verified production Compose service and data volume.

For example, from 3.8.57 specify 3.8.56 or v3.8.56. Without a version,
the script selects the highest published stable version below package.json.
It refuses a non-adjacent target. Use --method to override detection.
EOF
}

VERSION=""
METHOD=""
ROLLBACK_DATA_DIR=""
while [ $# -gt 0 ]; do
  case "$1" in
    --yes | -y) ASSUME_YES=1; shift ;;
    --data-dir) ROLLBACK_DATA_DIR="${2:?--data-dir needs a path}"; shift 2 ;;
    --method) METHOD="${2:?--method needs npm|docker}"; shift 2 ;;
    -h | --help) usage; exit 0 ;;
    -*) ops_die "unknown argument: $1 (see --help)" ;;
    *) VERSION="${1#v}"; shift ;;
  esac
done

if [ -z "$METHOD" ]; then
  if command -v docker >/dev/null 2>&1 && [ -f "$REPO_ROOT/docker-compose.prod.yml" ] \
    && docker compose -f "$REPO_ROOT/docker-compose.prod.yml" ps -q 2>/dev/null | grep -q .; then
    METHOD="docker"
  elif command -v npm >/dev/null 2>&1; then
    METHOD="npm"
  else
    ops_die "no deploy method detected (no running prod compose, no npm) — pass --method npm|docker"
  fi
fi

# Resolve the previous published version when none was given.
if [ -z "$VERSION" ]; then
  ops_require_cmd npm
  ops_require_cmd node
  current="$(node -p "require('$REPO_ROOT/package.json').version" 2>/dev/null || true)"
  [ -n "$current" ] || ops_die "cannot read current version from package.json — pass <version>"
  VERSION="$(npm view omniroute versions --json 2>/dev/null | node -e '
    let s = "";
    process.stdin.on("data", (d) => (s += d)).on("end", () => {
      let vs;
      try { vs = JSON.parse(s); } catch { vs = []; }
      if (!Array.isArray(vs)) vs = [vs];
      const ok = (v) => /^[0-9]+\.[0-9]+\.[0-9]+$/.test(v);
      const cmp = (a, b) => {
        const x = a.split(".").map(Number), y = b.split(".").map(Number);
        return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
      };
      const cur = process.argv[1];
      const prev = vs.filter(ok).filter((v) => cmp(v, cur) < 0).sort(cmp).pop() || "";
      process.stdout.write(prev);
    });
  ' "$current")"
  [ -n "$VERSION" ] || ops_die "could not resolve the previous published version — pass <version> explicitly"
fi

[[ "$VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || ops_die "target must be a stable version"
ops_log "target: omniroute@$VERSION via $METHOD"
ops_confirm "Roll OmniRoute back to $VERSION via $METHOD?" || ops_die "aborted"

ops_require_cmd node
# shellcheck source=bin/_breaker-rollback.sh
source "$REPO_ROOT/bin/_breaker-rollback.sh"
case "$METHOD" in
  npm) rollback_npm ;;
  docker) rollback_docker ;;
  *) ops_die "unknown method: $METHOD (use npm or docker)" ;;
esac
ops_log "rollback to $VERSION complete"
