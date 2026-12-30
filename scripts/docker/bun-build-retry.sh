#!/bin/sh
# Runs the given build command and retries it ONCE when, and only when, its output contains
# Next's "Could not parse output from TypeScript's --showConfig." error.
#
# Next 16 reads the tsconfig by running `tsc --showConfig` as a child process and parsing its
# stdout (next/dist/lib/typescript/runTypeScriptCli.js). Under Bun on linux/arm64 that stdout is
# sometimes cut short and the build stops with that message: 2 of 12 docker-publish runs on
# 2026-12-02 lost the -bun image that way, while the same tree built on the next run. Any other
# failure, and a second failure of the retry, exits with the command's own status.
#
# Usage: sh scripts/docker/bun-build-retry.sh bun run --quiet build
set -u

MESSAGE="Could not parse output from TypeScript's --showConfig."
log="$(mktemp)"
status_file="$(mktemp)"
trap 'rm -f "$log" "$status_file"' EXIT

run() {
  # POSIX sh has no pipefail: keep the command's status in a file while tee streams the output.
  { "$@" 2>&1; echo "$?" >"$status_file"; } | tee "$log"
  return "$(cat "$status_file")"
}

run "$@" && exit 0
status=$?

if grep -qF "$MESSAGE" "$log"; then
  echo "bun-build-retry: the build stopped with \"$MESSAGE\" (tsc --showConfig output cut short under Bun); retrying once." >&2
  run "$@"
  exit $?
fi

exit "$status"
