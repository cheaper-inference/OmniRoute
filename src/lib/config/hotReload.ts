import fs from "node:fs";
import path from "node:path";
import { SQLITE_FILE } from "@/lib/db/core";
import { getSettings } from "@/lib/db/settings";
import { isBackgroundServicesDisabled } from "@/lib/env/backgroundServices";
import { applyRuntimeSettings, type RuntimeReloadChange } from "./runtimeSettings";
import { noteHotReload } from "@/lib/readinessChecks";

const DEFAULT_POLL_INTERVAL_MS = 5_000;
const MIN_POLL_INTERVAL_MS = 1_000;
// Request-log writes touch the SQLite files many times per second; one reload per window is enough.
const FS_WATCH_DEBOUNCE_MS = 250;

let activeCheck: Promise<void> | null = null;
let queuedSource: string | null = null;
let pollTimer: ReturnType<typeof setInterval> | null = null;
let sqliteWatcher: fs.FSWatcher | null = null;
let fsWatchTimer: ReturnType<typeof setTimeout> | null = null;
let hotReloadStarted = false;

function getPollIntervalMs() {
  const parsed = Number.parseInt(process.env.OMNIROUTE_CONFIG_HOT_RELOAD_MS || "", 10);
  if (!Number.isFinite(parsed) || parsed < MIN_POLL_INTERVAL_MS) {
    return DEFAULT_POLL_INTERVAL_MS;
  }
  return parsed;
}

function isRelevantSqliteChange(filename: string | null): boolean {
  if (!filename || !SQLITE_FILE) return false;
  const baseName = path.basename(SQLITE_FILE);
  return filename === baseName || filename.startsWith(`${baseName}-`);
}

function logChanges(source: string, changes: RuntimeReloadChange[]) {
  if (changes.length === 0) return;
  console.log(
    `[HOT_RELOAD] source=${source} reloaded sections: ${changes
      .map((entry) => entry.section)
      .join(", ")}`
  );
}

async function runHotReloadCheck(source: string) {
  const settings = await getSettings();
  const changes = await applyRuntimeSettings(settings, { source });
  logChanges(source, changes);
  noteHotReload(true);
}

function queueHotReloadCheck(source: string) {
  if (activeCheck) {
    queuedSource = source;
    return;
  }

  activeCheck = runHotReloadCheck(source)
    .catch((error) => {
      noteHotReload(false);
      console.warn(
        `[HOT_RELOAD] Runtime config reload failed for ${source}:`,
        error instanceof Error ? error.message : error
      );
    })
    .finally(() => {
      activeCheck = null;
      if (!queuedSource) return;
      const nextSource = queuedSource;
      queuedSource = null;
      queueHotReloadCheck(nextSource);
    });
}

function armPoll(pollIntervalMs: number) {
  pollTimer = setInterval(() => {
    queueHotReloadCheck("hot-reload:poll");
  }, pollIntervalMs);
  if (typeof pollTimer === "object" && "unref" in pollTimer) {
    (pollTimer as { unref?: () => void }).unref?.();
  }
}

function watchSqliteFile(pollEnabled: boolean) {
  if (!SQLITE_FILE) return;
  try {
    sqliteWatcher = fs.watch(path.dirname(SQLITE_FILE), (_eventType, filename) => {
      const normalizedFilename = typeof filename === "string" ? filename : filename?.toString();
      if (isRelevantSqliteChange(normalizedFilename || null)) {
        if (fsWatchTimer) return;
        fsWatchTimer = setTimeout(() => {
          fsWatchTimer = null;
          queueHotReloadCheck("hot-reload:fs-watch");
        }, FS_WATCH_DEBOUNCE_MS);
        fsWatchTimer.unref?.();
      }
    });
  } catch (error) {
    console.warn(
      pollEnabled
        ? "[HOT_RELOAD] SQLite file watch unavailable, polling only:"
        : "[HOT_RELOAD] SQLite file watch unavailable and polling is off, settings apply at restart:",
      error instanceof Error ? error.message : error
    );
  }
}

export function startRuntimeConfigHotReload(options: { pollIntervalMs?: number } = {}) {
  if (hotReloadStarted) return;
  hotReloadStarted = true;

  const pollEnabled = !isBackgroundServicesDisabled();
  const pollIntervalMs = Math.max(
    options.pollIntervalMs || getPollIntervalMs(),
    MIN_POLL_INTERVAL_MS
  );

  if (pollEnabled) armPoll(pollIntervalMs);
  watchSqliteFile(pollEnabled);

  console.log(
    `[HOT_RELOAD] Runtime config hot-reload started (poll=${pollEnabled ? `${pollIntervalMs}ms` : "off"}, fsWatch=${
      sqliteWatcher ? "on" : "off"
    })`
  );

  queueHotReloadCheck("hot-reload:start");
}

export function stopRuntimeConfigHotReloadForTests() {
  if (pollTimer) {
    clearInterval(pollTimer);
    pollTimer = null;
  }
  sqliteWatcher?.close();
  sqliteWatcher = null;
  if (fsWatchTimer) clearTimeout(fsWatchTimer);
  fsWatchTimer = null;
  hotReloadStarted = false;
  queuedSource = null;
  activeCheck = null;
}
