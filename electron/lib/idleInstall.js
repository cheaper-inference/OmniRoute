"use strict";

// Plain CommonJS for Electron's packaged main process (no TS loader or Zod).
const fs = require("node:fs");
const path = require("node:path");
const { randomUUID } = require("node:crypto");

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

function resolveProfilePath(value, platform = process.platform) {
  const windows = platform === "win32";
  // A foreign absolute path would otherwise become a new profile under the cwd or current drive.
  if ((windows && /^\/(?!\/)/.test(value)) || (!windows && /^(?:[a-z]:|\\\\)/i.test(value))) {
    throw new Error("Open this profile from the environment where it was created.");
  }
  return (windows ? path.win32 : path.posix).resolve(value);
}

// Delegation owners use an empty marker and a process ID. Ignore only a
// confirmed dead owner. Never remove files or assume that an unknown marker
// or an access error means it is safe to restart.
const delegationOwner =
  /^delegation-([1-9][0-9]{0,9})-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function hasLocalActivity(dataDir, probe = (pid) => process.kill(pid, 0)) {
  try {
    return fs.readdirSync(path.join(dataDir, "desktop-activity")).some((entry) => {
      const match = delegationOwner.exec(entry);
      if (!match) return true;
      try {
        probe(Number(match[1]));
        return true;
      } catch (error) {
        return error.code !== "ESRCH";
      }
    });
  } catch (error) {
    return error.code !== "ENOENT";
  }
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
      !!status.version &&
      !status.installing &&
      !status.enabled &&
      !status.deferred &&
      !status.recovery &&
      !status.invalid
    );
  }

  async function start(onQuit = false) {
    if (installing || !pending || !supported() || state.invalid) return;
    installing = true;
    // Keep the guard in memory too. A failed write must not re-enter this
    // path when the original quit request resumes.
    state = { ...state, recovery: { version: pending, previous: version, started: now() } };
    try {
      save(state);
      await install(onQuit);
    } catch {
      failed();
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
      if (!(await safe())) {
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
        if (!(await safe()) || !userIdle()) {
          reset();
          return;
        }
        await start();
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
  };
}

module.exports = {
  createIdleInstaller,
  supportsIdleInstall,
  resolveProfilePath,
  hasLocalActivity,
  updateLog,
};
