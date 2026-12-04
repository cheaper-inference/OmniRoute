#!/bin/sh
# fly-offsite-backup.sh: copy OmniRoute's data out of a Fly.io app onto this computer.
#
# Fork-only (chore/fly-deploy-omniroute-motion). It uses the flyctl sign-in this computer
# already has, so it needs no new token, key or storage account. Fly's own daily volume
# snapshots (fly.toml [[mounts]] snapshot_retention) stay inside Fly; this is the copy outside.
#
# Usage:
#   sh fly-offsite-backup.sh [run]      take one backup now
#   sh fly-offsite-backup.sh install    macOS: take one every night with launchd
#   sh fly-offsite-backup.sh uninstall  macOS: stop the nightly job (backups are kept)
#   sh fly-offsite-backup.sh status     list the newest backups and the last log lines
#
# Settings (environment variables):
#   FLY_APP                  Fly app name (default omniroute-motion)
#   OMNIROUTE_BACKUP_DIR     where backups go (default ~/OmniRoute-Backups/<app>)
#   OMNIROUTE_BACKUP_KEEP    how many of the newest backups to keep (default 30)
#   OMNIROUTE_BACKUP_HOUR, OMNIROUTE_BACKUP_MINUTE   install: local time of the run (3:30)
#   FLY_BIN                  the flyctl to use (default: fly, flyctl or ~/.fly/bin/flyctl)
#
# Each backup, omniroute-<app>-<UTC time>.tar.gz, holds storage.sqlite (a consistent copy),
# secrets.env (the keys needed to read it: STORAGE_ENCRYPTION_KEY and friends), server.env
# and the top-level *.json files when present, and manifest.json. Because it holds those
# keys, the folder is private (700) and every backup is readable by you only (600).
#
# Restore on a new or wiped app: `fly secrets import -a <app> < secrets.env`, deploy, sign
# in to the dashboard and load storage.sqlite with Settings > General > Import Database.
#
# Exit codes: 0 done, 1 the backup failed, 2 a setup problem (flyctl missing or signed out,
# bad setting), 3 another backup of the same app is running.

set -eu
set -f
umask 077

APP="${FLY_APP:-omniroute-motion}"
KEEP="${OMNIROUTE_BACKUP_KEEP:-30}"
DEST="${OMNIROUTE_BACKUP_DIR:-${HOME:?HOME is not set}/OmniRoute-Backups/$APP}"
SSH_USER="${OMNIROUTE_FLY_SSH_USER:-node}"
REMOTE_DATA="${OMNIROUTE_REMOTE_DATA_DIR:-/data}"
WAKE_URL="${OMNIROUTE_FLY_WAKE_URL:-https://$APP.fly.dev/healthz}"
READY_TRIES="${OMNIROUTE_FLY_READY_TRIES:-12}"
READY_SLEEP="${OMNIROUTE_FLY_READY_SLEEP:-5}"
HOUR="${OMNIROUTE_BACKUP_HOUR:-3}"
MINUTE="${OMNIROUTE_BACKUP_MINUTE:-30}"
PLATFORM="${OMNIROUTE_BACKUP_PLATFORM:-$(uname -s)}"
LAUNCHCTL="${OMNIROUTE_LAUNCHCTL:-launchctl}"
AGENTS_DIR="${OMNIROUTE_LAUNCH_AGENTS_DIR:-$HOME/Library/LaunchAgents}"
INSTALL_DIR="${OMNIROUTE_BACKUP_INSTALL_DIR:-$HOME/Library/Application Support/OmniRoute/fly-offsite-backup}"

REMOTE_SCRIPT=/tmp/omniroute-offsite.cjs
REMOTE_OUT=/tmp/omniroute-offsite
SCRIPT_DIR=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)
EXPORT_JS="$SCRIPT_DIR/fly-offsite-backup-export.cjs"
LABEL="com.omniroute.fly-offsite-backup.$APP"
LOCK="$DEST/.lock"
FLY=""
STAGE=""
PARTIAL=""
LOCKED=0
EXPORT_FILES=""
ARCHIVE=""

log() { printf '%s %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$*"; }

fail() {
  code=$1
  shift
  log "ERROR: $*" >&2
  exit "$code"
}

usage() { sed -n '2,/^$/p' "$0" | sed -e 's/^# \{0,1\}//'; }

is_number() {
  case "$1" in '' | *[!0-9]*) return 1 ;; *) return 0 ;; esac
}

check_settings() {
  case "$APP" in '' | -* | *[!a-z0-9-]*) fail 2 "FLY_APP must be a Fly app name (a-z, 0-9, -): '$APP'" ;; esac
  is_number "$KEEP" && [ "$KEEP" -ge 1 ] || fail 2 "OMNIROUTE_BACKUP_KEEP must be a whole number of at least 1: '$KEEP'"
  case "$SSH_USER" in '' | -* | *[!a-z0-9_-]*) fail 2 "OMNIROUTE_FLY_SSH_USER is not a user name: '$SSH_USER'" ;; esac
  case "$REMOTE_DATA" in /*) ;; *) fail 2 "OMNIROUTE_REMOTE_DATA_DIR must be an absolute path: '$REMOTE_DATA'" ;; esac
  case "$REMOTE_DATA" in *[!A-Za-z0-9/._-]*) fail 2 "OMNIROUTE_REMOTE_DATA_DIR has unsupported characters: '$REMOTE_DATA'" ;; esac
  is_number "$READY_TRIES" && [ "$READY_TRIES" -ge 1 ] || fail 2 "OMNIROUTE_FLY_READY_TRIES must be at least 1"
  is_number "$READY_SLEEP" || fail 2 "OMNIROUTE_FLY_READY_SLEEP must be a whole number of seconds"
}

find_fly() {
  if [ -n "${FLY_BIN:-}" ]; then
    [ -x "$FLY_BIN" ] || fail 2 "FLY_BIN=$FLY_BIN is not an executable flyctl"
    FLY=$FLY_BIN
  else
    for candidate in "$(command -v fly 2>/dev/null || true)" "$(command -v flyctl 2>/dev/null || true)" \
      "$HOME/.fly/bin/flyctl" /opt/homebrew/bin/flyctl /usr/local/bin/flyctl; do
      if [ -n "$candidate" ] && [ -x "$candidate" ]; then
        FLY=$candidate
        break
      fi
    done
    [ -n "$FLY" ] || fail 2 "flyctl not found. Install it (https://fly.io/docs/flyctl/install/), then run: fly auth login"
  fi
  case "$FLY" in /*) ;; *) FLY="$(CDPATH='' cd -- "$(dirname -- "$FLY")" && pwd)/$(basename -- "$FLY")" ;; esac
}

require_signed_in() {
  "$FLY" auth whoami >/dev/null 2>&1 || fail 2 "flyctl is not signed in on this computer. Run: fly auth login"
}

cleanup() {
  if [ -n "$STAGE" ]; then rm -rf "$STAGE"; fi
  if [ -n "$PARTIAL" ]; then rm -f "$PARTIAL"; fi
  if [ "$LOCKED" = 1 ]; then rmdir "$LOCK" 2>/dev/null || true; fi
}

take_lock() {
  if mkdir "$LOCK" 2>/dev/null; then
    LOCKED=1
    return 0
  fi
  # A lock older than two hours is left over from a run that was killed.
  if [ -n "$(find "$LOCK" -maxdepth 0 -mmin +120 2>/dev/null)" ] && rmdir "$LOCK" 2>/dev/null && mkdir "$LOCK" 2>/dev/null; then
    LOCKED=1
    return 0
  fi
  fail 3 "another backup of $APP is running ($LOCK)"
}

fly_ssh() { "$FLY" ssh console -a "$APP" --user "$SSH_USER" -C "$1"; }

ssh_error() { tail -n 3 "$STAGE/ssh.err" 2>/dev/null | tr '\n' ' '; }

wake_app() {
  # The app stops when idle (min_machines_running = 0); one HTTPS request starts it again.
  if command -v curl >/dev/null 2>&1; then
    curl -fsS -m 90 -o /dev/null "$WAKE_URL" 2>/dev/null || log "the wake-up request to $WAKE_URL failed; trying ssh anyway"
  fi
}

upload_export() {
  payload=$(base64 <"$EXPORT_JS" | tr -d '\n')
  cmd="node -e \"require('fs').writeFileSync('$REMOTE_SCRIPT',Buffer.from(process.argv[1],'base64'))\" $payload"
  try=1
  # The first attempts can fail while the machine is still starting.
  until fly_ssh "$cmd" >/dev/null 2>"$STAGE/ssh.err"; do
    [ "$try" -lt "$READY_TRIES" ] || fail 1 "could not reach $APP over fly ssh: $(ssh_error)"
    try=$((try + 1))
    sleep "$READY_SLEEP"
  done
}

run_export() {
  out=$(fly_ssh "node $REMOTE_SCRIPT $REMOTE_DATA" 2>"$STAGE/ssh.err") || fail 1 "the export inside $APP failed: $(ssh_error)"
  line=$(printf '%s\n' "$out" | tr -d '\r' | grep '^OMNIROUTE_EXPORT_FILES ' | tail -n 1)
  [ -n "$line" ] || fail 1 "the export inside $APP printed no file list"
  EXPORT_FILES=${line#OMNIROUTE_EXPORT_FILES }
}

download() {
  mkdir "$STAGE/data"
  for name in $EXPORT_FILES; do
    case "$name" in .* | *[!A-Za-z0-9._-]*) fail 1 "unexpected file name from the export: '$name'" ;; esac
    "$FLY" ssh sftp get -a "$APP" "$REMOTE_OUT/$name" "$STAGE/data/$name" >/dev/null 2>"$STAGE/ssh.err" ||
      fail 1 "downloading $name failed: $(ssh_error)"
  done
  fly_ssh "rm -rf $REMOTE_OUT $REMOTE_SCRIPT" >/dev/null 2>&1 ||
    log "could not remove $REMOTE_OUT on $APP; it is in /tmp and goes away when the machine restarts"
}

verify() {
  db="$STAGE/data/storage.sqlite"
  [ -s "$db" ] || fail 1 "the download has no storage.sqlite"
  [ "$(head -c 15 "$db")" = "SQLite format 3" ] || fail 1 "the downloaded storage.sqlite is not a SQLite database"
  if command -v sqlite3 >/dev/null 2>&1; then
    check=$(sqlite3 "$db" 'PRAGMA quick_check;' 2>&1) || true
    [ "$check" = ok ] || fail 1 "quick_check of the downloaded database failed: $check"
  fi
}

archive() {
  name="omniroute-$APP-$(date -u +%Y%m%dT%H%M%SZ).tar.gz"
  PARTIAL="$DEST/.partial-$name"
  tar -czf "$PARTIAL" -C "$STAGE/data" . || fail 1 "could not write $PARTIAL"
  chmod 600 "$PARTIAL"
  mv -f "$PARTIAL" "$DEST/$name"
  PARTIAL=""
  ARCHIVE="$DEST/$name"
}

list_backups() {
  ls -1 "$DEST" 2>/dev/null | grep -E "^omniroute-$APP-[0-9]{8}T[0-9]{6}Z\\.tar\\.gz\$" | sort -r
}

prune() {
  list_backups | tail -n "+$((KEEP + 1))" | while IFS= read -r old; do
    rm -f "$DEST/$old"
    log "removed old backup $old"
  done
}

run_backup() {
  check_settings
  [ -f "$EXPORT_JS" ] || fail 2 "missing $EXPORT_JS (keep it next to this script)"
  find_fly
  require_signed_in
  mkdir -p "$DEST"
  chmod 700 "$DEST"
  take_lock
  trap cleanup EXIT
  trap 'exit 1' INT TERM HUP
  STAGE=$(mktemp -d "${TMPDIR:-/tmp}/omniroute-offsite.XXXXXX")
  log "backing up $APP to $DEST"
  wake_app
  upload_export
  run_export
  download
  verify
  archive
  prune
  log "saved $(basename "$ARCHIVE") ($(du -h "$ARCHIVE" | cut -f1 | tr -d ' '))"
}

xml() { printf '%s' "$1" | sed -e 's/&/\&amp;/g' -e 's/</\&lt;/g' -e 's/>/\&gt;/g'; }

write_plist() {
  cat >"$1" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>$(xml "$LABEL")</string>
  <key>ProgramArguments</key>
  <array>
    <string>/bin/sh</string>
    <string>$(xml "$INSTALL_DIR/fly-offsite-backup.sh")</string>
    <string>run</string>
  </array>
  <key>EnvironmentVariables</key>
  <dict>
    <key>PATH</key>
    <string>$(xml "$(dirname -- "$FLY"):/usr/bin:/bin:/usr/sbin:/sbin:/opt/homebrew/bin:/usr/local/bin")</string>
    <key>FLY_BIN</key>
    <string>$(xml "$FLY")</string>
    <key>FLY_APP</key>
    <string>$(xml "$APP")</string>
    <key>OMNIROUTE_BACKUP_DIR</key>
    <string>$(xml "$DEST")</string>
    <key>OMNIROUTE_BACKUP_KEEP</key>
    <string>$KEEP</string>
    <key>OMNIROUTE_FLY_SSH_USER</key>
    <string>$(xml "$SSH_USER")</string>
    <key>OMNIROUTE_REMOTE_DATA_DIR</key>
    <string>$(xml "$REMOTE_DATA")</string>
  </dict>
  <key>StartCalendarInterval</key>
  <dict>
    <key>Hour</key>
    <integer>$HOUR</integer>
    <key>Minute</key>
    <integer>$MINUTE</integer>
  </dict>
  <key>StandardOutPath</key>
  <string>$(xml "$DEST/backup.log")</string>
  <key>StandardErrorPath</key>
  <string>$(xml "$DEST/backup.log")</string>
  <key>ProcessType</key>
  <string>Background</string>
</dict>
</plist>
EOF
}

install_agent() {
  check_settings
  [ "$PLATFORM" = Darwin ] || fail 2 "install sets up a macOS launchd job. On Linux, add a cron line instead: $MINUTE $HOUR * * * sh $SCRIPT_DIR/fly-offsite-backup.sh run >>$DEST/backup.log 2>&1"
  { is_number "$HOUR" && [ "$HOUR" -le 23 ]; } || fail 2 "OMNIROUTE_BACKUP_HOUR must be 0-23: '$HOUR'"
  { is_number "$MINUTE" && [ "$MINUTE" -le 59 ]; } || fail 2 "OMNIROUTE_BACKUP_MINUTE must be 0-59: '$MINUTE'"
  [ -f "$EXPORT_JS" ] || fail 2 "missing $EXPORT_JS (keep it next to this script)"
  find_fly
  require_signed_in
  mkdir -p "$INSTALL_DIR" "$AGENTS_DIR" "$DEST"
  chmod 700 "$INSTALL_DIR" "$DEST"
  if [ "$(CDPATH='' cd -- "$INSTALL_DIR" && pwd)" != "$SCRIPT_DIR" ]; then
    cp "$SCRIPT_DIR/fly-offsite-backup.sh" "$EXPORT_JS" "$INSTALL_DIR/"
  fi
  plist="$AGENTS_DIR/$LABEL.plist"
  write_plist "$plist"
  uid=$(id -u)
  "$LAUNCHCTL" bootout "gui/$uid/$LABEL" >/dev/null 2>&1 || true
  "$LAUNCHCTL" bootstrap "gui/$uid" "$plist" || fail 1 "launchctl could not load $plist"
  log "installed $LABEL: a backup of $APP every day at $HOUR:$(printf '%02d' "$MINUTE") local time into $DEST"
  log "if the Mac is asleep then, the backup runs when it wakes; take one now with: sh \"$INSTALL_DIR/fly-offsite-backup.sh\" run"
}

uninstall_agent() {
  check_settings
  plist="$AGENTS_DIR/$LABEL.plist"
  "$LAUNCHCTL" bootout "gui/$(id -u)/$LABEL" >/dev/null 2>&1 || true
  rm -f "$plist" "$INSTALL_DIR/fly-offsite-backup.sh" "$INSTALL_DIR/fly-offsite-backup-export.cjs"
  rmdir "$INSTALL_DIR" 2>/dev/null || true
  log "removed the nightly backup job for $APP; the backups in $DEST are kept"
}

show_status() {
  check_settings
  count=$(list_backups | wc -l | tr -d ' ')
  echo "$count backup(s) of $APP in $DEST"
  list_backups | head -n 5 | sed -e 's/^/  /'
  if [ -f "$AGENTS_DIR/$LABEL.plist" ]; then
    echo "nightly job: installed ($AGENTS_DIR/$LABEL.plist)"
  else
    echo "nightly job: not installed"
  fi
  if [ -f "$DEST/backup.log" ]; then
    echo "last log lines:"
    tail -n 5 "$DEST/backup.log" | sed -e 's/^/  /'
  fi
}

case "${1:-run}" in
  run) run_backup ;;
  install) install_agent ;;
  uninstall) uninstall_agent ;;
  status) show_status ;;
  -h | --help | help) usage ;;
  *)
    usage >&2
    exit 2
    ;;
esac
