"use strict";

// Plain CommonJS for Electron's packaged main process (no TS loader or Zod).
const fs = require("node:fs");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const { hasLocalActivity, localActivity, reserveRestart } = require("./idleActivity");

const COUNTDOWN_SECONDS = 30;

function updateLog(level, message) {
  const method = { DEBUG: "debug", INFO: "info", WARNING: "warn", ERROR: "error" }[level];
  console[method](new Date().toISOString(), level, "[Desktop updates]", message);
}

function supportsIdleInstall({
  platform,
  env = {},
  storeEdition,
  isDev,
  remoteServerUrl,
  headless,
}) {
  if (storeEdition || isDev || remoteServerUrl || headless) return false;
  if (platform === "linux") return Boolean(env.APPIMAGE) && !env.SNAP && !env.FLATPAK_ID;
  if (platform === "win32") return !env.PORTABLE_EXECUTABLE_FILE && !env.PORTABLE_EXECUTABLE_DIR;
  return platform === "darwin";
}

// The idle feature must never replace the ordinary updater when opted out or unsupported.
function usesIdleUpdatePolicy(status) {
  return Boolean(
    status.supported &&
    (status.enabled || status.deferred || status.recovery || status.invalid || status.installing)
  );
}

function installWithUpdatePolicy(status, legacyInstall, guardedInstall) {
  return usesIdleUpdatePolicy(status) ? guardedInstall() : legacyInstall();
}

function resolveProfilePath(value, platform = process.platform) {
  const windows = platform === "win32";
  // A foreign absolute path would otherwise become a new profile under the cwd or current drive.
  if ((windows && /^\/(?!\/)/.test(value)) || (!windows && /^(?:[a-z]:|\\\\)/i.test(value))) {
    throw new Error("Open this profile from the environment where it was created.");
  }
  return (windows ? path.win32 : path.posix).resolve(value);
}

function validVersion(value) {
  return (
    typeof value === "string" && /^\d{1,9}\.\d{1,9}\.\d{1,9}(?:[-+][\w.+-]{1,80})?$/.test(value)
  );
}

function validSettings(value) {
  return (
    typeof value?.enabled === "boolean" &&
    Number.isInteger(value.minutes) &&
    value.minutes >= 1 &&
    value.minutes <= 120
  );
}

function readState(file) {
  const defaults = { enabled: false, minutes: 5, later: null, recovery: null };
  try {
    const state = JSON.parse(fs.readFileSync(file, "utf8"));
    if (
      !validSettings(state) ||
      (state.later !== null && !validVersion(state.later)) ||
      (state.recovery !== null &&
        !(
          validVersion(state.recovery?.version) &&
          validVersion(state.recovery?.previous) &&
          Number.isSafeInteger(state.recovery?.started)
        ))
    ) {
      throw new Error("Invalid desktop update state");
    }
    return state;
  } catch (error) {
    if (error.code === "ENOENT") return defaults;
    updateLog("ERROR", "Could not read update preferences. Automatic installation is paused.");
    return { ...defaults, invalid: true };
  }
}

function writeState(file, state) {
  const temp = file + "." + randomUUID() + ".tmp";
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  try {
    fs.writeFileSync(temp, JSON.stringify(state) + "\n", {
      encoding: "utf8",
      mode: 0o600,
      flag: "wx",
      flush: true,
    });
    fs.renameSync(temp, file);
  } finally {
    fs.rmSync(temp, { force: true });
  }
}

function createIdleInstaller({
  statePath,
  version,
  supported,
  idleSeconds,
  sample,
  install,
  publish = () => {},
  now = Date.now,
}) {
  let state = readState(statePath);
  let pending = null;
  let verified = null;
  let lastActivity = now();
  let lastPoll = lastActivity;
  let deadline = null;
  let checking = false;
  let installing = false;
  let revision = 0;
  let lastSnapshot = "";
  const dataDir = path.dirname(statePath);
  let lastLocal;
  let activityReview = false;
  let restart = null;
  let quitBlocked = false;

  function locallyQuiet(automatic) {
    const current = localActivity(dataDir);
    const changed = lastLocal && (lastLocal.busy || lastLocal.revision !== current.revision);
    lastLocal = current;
    activityReview = current.review;
    return !current.busy && !(automatic && changed);
  }

  function releaseRestart() {
    process.off("exit", releaseRestart);
    try {
      restart?.();
    } catch {
      updateLog("WARNING", "Check the desktop restart marker before starting new work.");
    }
    restart = null;
  }

  function snapshot() {
    return {
      supported: supported(),
      enabled: state.enabled && !state.recovery && !state.invalid,
      minutes: state.minutes,
      version: pending,
      deferred: !!pending && pending === state.later,
      recovery: state.recovery,
      installing,
      verified,
      invalid: !!state.invalid,
      activityReview,
      seconds: deadline === null ? null : Math.max(0, Math.ceil((deadline - now()) / 1000)),
    };
  }

  function notify() {
    const status = snapshot();
    const encoded = JSON.stringify(status);
    if (lastSnapshot !== encoded) {
      lastSnapshot = encoded;
      publish(status);
    }
    return status;
  }

  function reset() {
    revision++;
    lastActivity = now();
    deadline = null;
  }

  function save(next) {
    if (state.invalid) throw new Error("Check the desktop update preferences.");
    writeState(statePath, next);
    state = next;
    reset();
    return notify();
  }

  function configure(settings) {
    if (!supported() || !validSettings(settings) || installing)
      throw new Error("Invalid idle settings");
    // A failed update must be recovered manually. Changing the interval cannot silently retry it.
    if (state.recovery && settings.enabled) throw new Error("Verify the previous update first.");
    return save({ ...state, enabled: settings.enabled, minutes: settings.minutes });
  }

  function downloaded(value) {
    if (!validVersion(value) || value === version || installing) return;
    reset();
    pending = value;
    verified = null;
    notify();
  }

  function later() {
    if (!pending || installing) return snapshot();
    reset();
    // In-memory deferral also applies if saving to disk fails.
    state = { ...state, later: pending };
    notify();
    return save(state);
  }

  function verify(running, ready) {
    if (!state.recovery || installing) return false;
    const success = ready === true && running === state.recovery.version;
    try {
      if (success) {
        verified = running;
        save({ ...state, recovery: null, later: null });
        updateLog("INFO", "Verified the installed version and server readiness.");
      } else {
        save({ ...state, enabled: false });
        updateLog(
          "WARNING",
          "The previous installation could not be verified. Automatic installation is paused."
        );
      }
      return success;
    } catch {
      verified = null;
      updateLog("ERROR", "Could not save the restart verification result.");
      return false;
    }
  }

  function failed() {
    if (!installing) return;
    installing = false;
    releaseRestart();
    state.enabled = false;
    try {
      save(state);
    } catch {
      notify();
    }
    updateLog("ERROR", "Installation failed. Check the saved update status before trying again.");
  }

  function shouldInstallOnQuit() {
    const status = snapshot();
    return (
      status.supported &&
      !quitBlocked &&
      !restart &&
      !!status.version &&
      !status.installing &&
      !status.enabled &&
      !status.deferred &&
      !status.recovery &&
      !status.invalid
    );
  }

  async function start(onQuit = false, validate = null) {
    if (installing || restart || !pending || !supported() || state.invalid) return;
    try {
      const ticket = revision;
      restart = reserveRestart(dataDir);
      process.once("exit", releaseRestart);
      if (
        (validate && !(await validate())) ||
        ticket !== revision ||
        !supported() ||
        !locallyQuiet(!!validate)
      ) {
        if (onQuit) quitBlocked = true;
        reset();
        notify();
        return;
      }
      installing = true;
      // Keep this guard in memory even if the recovery write fails.
      state = { ...state, recovery: { version: pending, previous: version, started: now() } };
      save(state);
      await install(onQuit);
    } catch {
      if (installing) failed();
      else {
        if (onQuit) quitBlocked = true;
        reset();
        updateLog("WARNING", "Could not confirm desktop inactivity. Restart postponed.");
      }
    } finally {
      // Keep admission closed until process exit after quitAndInstall.
      if (!installing) releaseRestart();
    }
  }

  function active() {
    return (
      !installing &&
      state.enabled &&
      !state.invalid &&
      !state.recovery &&
      pending &&
      pending !== state.later &&
      supported()
    );
  }

  async function tick() {
    if (checking) return;
    if (!active()) {
      if (deadline !== null) {
        reset();
        notify();
      }
      return;
    }
    checking = true;
    // Never count suspension, an unresponsive UI or a system clock jump as observed quiet time.
    if (now() - lastPoll > 5000 || now() < lastPoll) reset();
    lastPoll = now();
    const ticket = revision;
    const safe = async () =>
      (await sample()) === true && ticket === revision && active() && now() - lastPoll < 5000;
    const userIdle = () => {
      const seconds = idleSeconds();
      return Number.isFinite(seconds) && seconds >= state.minutes * 60;
    };
    try {
      if (!locallyQuiet(true) || !(await safe())) {
        reset();
        return;
      }
      if (!userIdle()) {
        deadline = null;
        return;
      }
      if (now() - lastActivity < state.minutes * 60000) return;
      if (deadline === null) {
        deadline = now() + COUNTDOWN_SECONDS * 1000;
        updateLog("DEBUG", "Idle countdown started.");
      } else if (now() >= deadline) {
        await start(false, async () => (await safe()) && userIdle());
      }
    } catch {
      reset();
    } finally {
      checking = false;
      notify();
    }
  }
  return {
    configure,
    downloaded,
    snapshot,
    later,
    verify,
    tick,
    failed,
    shouldInstallOnQuit,
    manual: start,
    releaseRestart,
  };
}

module.exports = {
  createIdleInstaller,
  supportsIdleInstall,
  usesIdleUpdatePolicy,
  installWithUpdatePolicy,
  resolveProfilePath,
  hasLocalActivity,
  updateLog,
};
