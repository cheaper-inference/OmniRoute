/**
 * OmniRoute Electron Desktop App - Main Process
 *
 * This is the entry point for the Electron desktop application.
 * It manages the main window, system tray, server lifecycle, and IPC communication.
 *
 * Code Review Fixes Applied:
 * #1  Server readiness — wait for health check before loading window
 * #2  Restart timeout — 5s timeout + SIGKILL to prevent hanging
 * #3  changePort — stop + restart server on new port
 * #4  Tray cleanup — destroy old tray before recreating
 * #5  Emit server-status/port-changed IPC events
 * #8  Removed dead isProduction variable
 * #9  Platform-conditional titleBarStyle
 * #10 stdio: pipe + stdout/stderr capture for readiness detection
 * #14 Removed dead omniroute:// protocol (no handler existed)
 * #15 Content Security Policy via session headers
 */

const {
  app,
  BrowserWindow,
  ipcMain,
  Tray,
  Menu,
  nativeImage,
  shell,
  session,
  Notification,
  powerMonitor,
  dialog,
} = require("electron");
const path = require("path");
const { spawn } = require("child_process");
const fs = require("fs");
const { isStoreEdition } = require("./lib/storeEdition");
const storeEdition = isStoreEdition();
const { autoUpdater } = storeEdition ? {} : require("electron-updater");
const {
  createIdleInstaller,
  resolveProfilePath,
  hasLocalActivity,
  supportsIdleInstall,
  usesIdleUpdatePolicy,
  installWithUpdatePolicy,
  updateLog,
} = require("./lib/idleInstall");
const {
  checkChild,
  checkDashboard,
  matchesDashboard,
  waitForChildExit,
} = require("./lib/idleProbes");
const { hasEncryptedCredentials } = require("./sqlite-inspection");
const { killProcessTree } = require("./processTree");
const { resolveServerEntry } = require("./lib/resolveServerEntry");
const { resolveDarwinHelperExecutable } = require("./lib/resolveNodeHelper");
const { resolveRemoteServerUrl, isValidHttpUrl } = require("./lib/resolveRemoteServerUrl");
const {
  readPreferences,
  writeRemoteServerUrl,
  writeCloseBehavior,
} = require("./lib/remoteServerPreferences");
const { buildReadinessUrl, probeServer, waitForServer } = require("./lib/serverReadiness");
const { shouldRestartHealthCheck } = require("./lib/healthWatchdog");
const {
  ATTEMPT_TOKEN_ENV,
  PORT_FALLBACK_SPAN,
  bundleReportsBind,
  describeStartupFailure,
  resolveFallbackPolicy,
  startLocalEmbeddedServer,
} = require("./lib/localServerStartup");
const { shouldStartHidden, showOrCreateWindow } = require("./lib/windowLifecycle");
const {
  CLOSE_BEHAVIOR_KEEP_LOADED,
  CLOSE_BEHAVIOR_UNLOAD,
  normalizeCloseBehavior,
  resolveRendererUrl,
} = require("./lib/windowClosePolicy");

// ── Single Instance Lock ───────────────────────────────────
const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
  process.exit(0);
}

app.on("second-instance", () => {
  const isHeadless =
    process.argv.includes("--headless") ||
    process.argv.includes("--cli") ||
    process.env.OMNIROUTE_HEADLESS === "true";
  if (isHeadless) return;
  // Port search in flight: serverPort still holds the default, which a foreign program may own.
  // Keep the request and serve it once the child's own bind is confirmed.
  if (embeddedStartup && !embeddedPortConfirmed) {
    secondInstanceDeferred = true;
    return;
  }
  showMainWindow();
});

// ── Environment Detection ──────────────────────────────────
const isDev = process.env.NODE_ENV === "development" || !app.isPackaged;

// ── Paths ──────────────────────────────────────────────────
const APP_PATH = app.getAppPath();
const RESOURCES_PATH = !isDev ? process.resourcesPath : APP_PATH;
const NEXT_SERVER_PATH = path.join(RESOURCES_PATH, "app");

// ── State ──────────────────────────────────────────────────
let mainWindow = null;
let tray = null;
let nextServer = null;
let serverPort = 20128;
let isServerStopped = false;
let remoteServerPromptWindow = null;
let keepAliveWithoutWindows = false;
let lastRendererUrl = null;
// Port search (ELECTRON_LOCAL_PORT_FALLBACK_ENABLED, opt-in): see lib/localServerStartup.js.
// Only the very first local start may search; every later restart keeps the confirmed port.
let initialStartPending = true;
let portDiscoveryEngaged = false;
let embeddedStartup = null;
let embeddedPortConfirmed = false;
let secondInstanceDeferred = false;

// ── Remote Server Mode ──────────────────────────────────────
// Lets the desktop shell attach to an already-running OmniRoute server (e.g. a
// Docker/OrbStack container, or another machine) instead of spawning its own
// bundled Next.js server. See lib/resolveRemoteServerUrl.js for precedence
// (OMNIROUTE_REMOTE_URL env var, then the persisted prefs file below).
const REMOTE_SERVER_PREFS_PATH = path.join(
  resolveDataDir(null, process.env),
  "electron-preferences.json"
);
let embeddedDataDir = path.dirname(REMOTE_SERVER_PREFS_PATH);
const electronPreferences = readPreferences(REMOTE_SERVER_PREFS_PATH);
let closeBehavior = electronPreferences.closeBehavior;
let remoteServerUrl = resolveRemoteServerUrl({
  env: process.env,
  prefsPath: REMOTE_SERVER_PREFS_PATH,
});

const getServerUrl = () => remoteServerUrl || `http://localhost:${serverPort}`;
const getServerReadinessUrl = () => buildReadinessUrl(getServerUrl());

function isHeadlessMode() {
  return (
    process.argv.includes("--headless") ||
    process.argv.includes("--cli") ||
    process.env.OMNIROUTE_HEADLESS === "true"
  );
}

function resolveNodeExecutable(env = process.env) {
  // #1081: Ensure Next.js standalone runs using Electron's Node runtime
  // instead of a randomly found system Node to prevent ABI architecture mismatches.
  //
  // On macOS packaged builds, process.execPath is the main Electron binary
  // (e.g. OmniRoute.app/Contents/MacOS/OmniRoute). Spawning it with
  // ELECTRON_RUN_AS_NODE causes macOS to show a second dock icon and/or
  // flash a shell window. Use the Helper binary instead — macOS treats
  // Helper processes as background tasks with no visible UI artifacts.
  if (process.platform === "darwin" && !isDev) {
    // #7941: derive the Helper name from the packaged binary name
    // (path.basename(process.execPath)) rather than app.getName(). electron-builder
    // generates BOTH the main binary and the Helper.app bundles from build.productName
    // ("OmniRoute"), whereas app.getName() reads package.json `name` ("omniroute-desktop")
    // — the two diverged, so app.getName() never matched a real Helper path and this fell
    // through to process.execPath, spawning the main Electron binary and producing a
    // second, inert macOS Dock icon.
    const helper = resolveDarwinHelperExecutable({ execPath: process.execPath });
    if (helper) {
      return helper;
    }
  }
  return process.execPath;
}

// Stage 7 (issue #10321): optional runtime packs are installed under
// `${DATA_DIR}/packs/<name>/node_modules` (see open-sse/utils/optionalPacks.ts —
// this is the plain-JS mirror; keep semantics identical). Prepending their
// node_modules to NODE_PATH lets the server's dynamic imports (playwright, the
// LLMLingua closure) resolve pack members while the default bundle stays slim.
function resolvePackNodePaths(dataDir) {
  const packsRoot = path.join(dataDir, "packs");
  let names;
  try {
    names = fs.readdirSync(packsRoot);
  } catch {
    return []; // No packs dir yet — nothing installed.
  }
  const dirs = [];
  for (const name of names) {
    const candidate = path.join(packsRoot, name, "node_modules");
    try {
      if (fs.statSync(candidate).isDirectory()) dirs.push(candidate);
    } catch {
      // Unreadable entry — treat as not installed.
    }
  }
  return dirs;
}

function resolveServerNodePath(env = process.env, extraDirs = []) {
  const seen = new Set();
  const entries = [];

  const addEntry = (entry) => {
    if (!entry || typeof entry !== "string") return;
    const trimmed = entry.trim();
    if (!trimmed) return;
    const normalized = path.normalize(trimmed);
    if (seen.has(normalized)) return; // already included
    if (!fs.existsSync(normalized)) {
      console.debug("[Electron] NODE_PATH candidate not found (skipped):", normalized);
      return;
    }
    seen.add(normalized);
    entries.push(normalized);
  };

  for (const existing of (env.NODE_PATH || "").split(path.delimiter)) {
    addEntry(existing);
  }

  // Optional packs take precedence over bundle-resident copies so an installed
  // pack can never be shadowed by a stale bundled duplicate.
  for (const packDir of extraDirs) {
    addEntry(packDir);
  }

  // Electron-builder installs native modules like better-sqlite3 under
  // app.asar.unpacked, while the standalone bundle still carries helper deps
  // such as bindings/file-uri-to-path inside resources/app/node_modules.
  addEntry(path.join(process.resourcesPath, "app.asar.unpacked", "node_modules"));
  addEntry(path.join(NEXT_SERVER_PATH, "node_modules"));

  return entries.join(path.delimiter);
}

// Private modes for the generated secrets (GHSA-mh4f-3xj9-4gc4) — same contract as
// scripts/build/bootstrap-env.mjs and bin/cli/privateDataDir.mjs. Best-effort: a no-op on
// Windows, and a data dir owned by someone else must not stop the app.
function chmodQuietly(target, mode) {
  try {
    fs.chmodSync(target, mode);
  } catch {
    /* best-effort */
  }
}

function tightenServerEnv(dataDir, serverEnvPath) {
  try {
    if (fs.existsSync(dataDir)) {
      const current = fs.statSync(dataDir).mode & 0o777;
      if (current & 0o007) chmodQuietly(dataDir, current & ~0o007);
    }
    if (fs.existsSync(serverEnvPath)) chmodQuietly(serverEnvPath, 0o600);
  } catch {
    /* best-effort */
  }
}

// Mirrors src/lib/dataPaths.ts::getDefaultDataDir (and scripts/build/bootstrap-env.mjs).
// Electron's main process is CJS and cannot import those ESM modules, so the order is
// copied verbatim: explicit DATA_DIR → an EXISTING legacy ~/.omniroute → %APPDATA%
// (Windows) → $XDG_CONFIG_HOME (when set) → ~/.omniroute. Without the legacy check the
// desktop app persisted server.env under $XDG_CONFIG_HOME while the server it spawns
// opened ~/.omniroute/storage.sqlite.
function resolveDataDir(overridePath, env = process.env) {
  const configured = overridePath?.trim() || env.DATA_DIR?.trim();
  if (configured) {
    try {
      return resolveProfilePath(configured);
    } catch {
      dialog.showErrorBox(
        "OmniRoute",
        "Open this profile from the environment where it was created or select a native DATA_DIR."
      );
      process.exit(1);
    }
  }

  // Preserve an existing legacy dir so an upgrade never splits secrets from the database,
  // unless the platform dir holds the database and the legacy dir does not.
  const legacyDir = path.join(require("os").homedir(), ".omniroute");
  let legacyIsDir = false;
  try {
    legacyIsDir = fs.statSync(legacyDir).isDirectory();
  } catch {
    // absent or unreadable — fall through to the platform default
  }

  let platformDir = null;
  if (process.platform === "win32") {
    const appData = env.APPDATA || path.join(require("os").homedir(), "AppData", "Roaming");
    platformDir = path.join(appData, "omniroute");
  } else {
    const xdg = env.XDG_CONFIG_HOME?.trim();
    if (xdg) platformDir = path.join(path.resolve(xdg), "omniroute");
  }

  if (legacyIsDir && !(platformDir && !hasDatabase(legacyDir) && hasDatabase(platformDir))) {
    return legacyDir;
  }
  return platformDir ?? legacyDir;
}

function hasDatabase(dir) {
  try {
    return fs.statSync(path.join(dir, "storage.sqlite")).isFile();
  } catch {
    return false;
  }
}

function getPreferredEnvFilePath(env = process.env) {
  const candidates = [];

  candidates.push(path.join(resolveDataDir(null, env), ".env"));
  candidates.push(path.join(process.cwd(), ".env"));

  return candidates.find((filePath) => fs.existsSync(filePath)) || null;
}

// ── Auto-Updater Configuration ──────────────────────────────
const STORE_UPDATE_MESSAGE = "Updates are delivered by the Microsoft Store.";
if (!storeEdition) {
  autoUpdater.autoDownload = false;
  // Default to the release updater behavior; the idle policy synchronizes this at startup.
  autoUpdater.autoInstallOnAppQuit = true;
  // Avoid updater diagnostics that can include download URLs and cache paths.
  autoUpdater.logger = null;
}

// ── Helper: Send IPC event to renderer (#5) ────────────────
function sendToRenderer(channel, data) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send(channel, data);
  }
}

// ── Helper: Wait for server process exit with timeout (#2) ─
function waitForServerExit(proc, timeoutMs = 5000) {
  return waitForChildExit(
    proc,
    (child) => killProcessTree(child, { signal: "SIGKILL" }),
    timeoutMs
  );
}

let availableVersion = null;
let downloading = false;
let updateStoppedServer = false;
let updateTimer = null;

function idleSupported() {
  return supportsIdleInstall({
    platform: process.platform,
    env: process.env,
    storeEdition: storeEdition || process.mas === true,
    isDev,
    remoteServerUrl,
    headless: isHeadlessMode(),
  });
}

// The existing updater accepts the configured dashboard main frame, including remote mode.
function updateDashboard(event) {
  if (!mainWindow || mainWindow.isDestroyed()) return false;
  return matchesDashboard(event, mainWindow.webContents, getServerUrl());
}

// Only a supported local dashboard can change idle-update preferences.
function localDashboard(event) {
  return idleSupported() && updateDashboard(event);
}

function publishIdleUpdate(status) {
  if (!autoUpdater) return;
  autoUpdater.autoInstallOnAppQuit = !usesIdleUpdatePolicy(status);
  if (!status.supported) return;
  sendToRenderer("idle-update", { ...status, available: availableVersion, downloading });
  if (status.seconds === 30 && Notification.isSupported()) {
    const notification = new Notification({
      title: "OmniRoute Update Ready",
      body: "Restarting for version " + status.version + " in 30 seconds. Click to postpone.",
    });
    notification.on("click", () => {
      if (idleInstaller.snapshot().version !== status.version) return;
      try {
        idleInstaller.later();
      } catch {
        updateLog("WARNING", "The postponement applies only to this session.");
      }
    });
    notification.show();
  }
}

async function desktopIsQuiet() {
  const child = nextServer;
  const window = mainWindow;
  if (
    !child?.connected ||
    !window ||
    window.isDestroyed() ||
    (!window.isVisible() && !Notification.isSupported()) ||
    app.isQuitting ||
    remoteServerPromptWindow ||
    embeddedStartup ||
    remoteServerUrl ||
    hasLocalActivity(embeddedDataDir)
  )
    return false;
  if (!(await checkDashboard(ipcMain, window.webContents, localDashboard))) return false;
  if (!(await checkChild(child, serverPort))) return false;
  return (
    child === nextServer &&
    child.connected &&
    !child.killed &&
    window === mainWindow &&
    !window.isDestroyed() &&
    !window.webContents.isLoadingMainFrame() &&
    !app.isQuitting &&
    !remoteServerPromptWindow &&
    !hasLocalActivity(embeddedDataDir)
  );
}

function recoverStoppedServer() {
  if (!updateStoppedServer) return;
  app.isQuitting = false;
  updateStoppedServer = false;
  autoUpdater.autoRunAppAfterInstall = true;
  if (!nextServer && !remoteServerUrl) startNextServer();
}

async function restartForUpdate(onQuit = false) {
  if (remoteServerUrl || (app.isQuitting && !onQuit)) throw new Error("Desktop server changed");
  const child = nextServer;
  updateStoppedServer = true;
  app.isQuitting = true;
  try {
    // Wait for the owned process tree to release the Windows executable.
    stopNextServer();
    const exited = await waitForServerExit(child);
    if (!exited && child.exitCode === null && child.signalCode === null) {
      nextServer = child;
      child.prependOnceListener("exit", () => {
        if (nextServer !== child || app.isQuitting || remoteServerUrl || isServerStopped) return;
        nextServer = null;
        startNextServer();
      });
      throw new Error("The embedded server is still running");
    }
    autoUpdater.autoRunAppAfterInstall = !onQuit;
    autoUpdater.quitAndInstall(onQuit, !onQuit);
  } catch (error) {
    recoverStoppedServer();
    throw error;
  }
}

let idleInstaller;

function createDesktopInstaller() {
  return createIdleInstaller({
    statePath: path.join(embeddedDataDir, "desktop-updates.json"),
    version: app.getVersion(),
    supported: idleSupported,
    idleSeconds: () => powerMonitor.getSystemIdleTime(),
    sample: desktopIsQuiet,
    publish: publishIdleUpdate,
    install: restartForUpdate,
  });
}

// The renderer requests its state after mounting. A ping alone cannot prove
// that the dashboard loaded, even if the embedded child owns the correct port.
let verifying = false;
async function verifyRestart(window) {
  if (verifying || !idleInstaller?.snapshot().recovery || !idleSupported()) return;
  const child = nextServer;
  const current = () =>
    window === mainWindow &&
    !window.isDestroyed() &&
    !window.webContents.isLoadingMainFrame() &&
    child === nextServer &&
    child?.connected;
  if (!current()) return;
  verifying = true;
  try {
    const ready =
      (await probeServer(getServerReadinessUrl())) &&
      (await checkChild(child, serverPort, true)) &&
      (await checkDashboard(ipcMain, window.webContents, localDashboard, true));
    if (current()) idleInstaller.verify(app.getVersion(), ready);
  } catch {
    updateLog("WARNING", "Restart verification could not confirm the dashboard.");
  } finally {
    verifying = false;
  }
}

// ── Auto-Updater Event Handlers ─────────────────────────────
function setupAutoUpdater() {
  if (storeEdition) return;
  publishIdleUpdate(idleInstaller.snapshot());
  if (!isDev && !isHeadlessMode()) {
    updateTimer = setInterval(() => void idleInstaller.tick(), 1000);
    updateTimer.unref();
  }
  autoUpdater.on("checking-for-update", () => {
    sendToRenderer("update-status", { status: "checking" });
    console.log("[Electron] Checking for updates...");
  });

  autoUpdater.on("update-available", (info) => {
    availableVersion = info.version;
    publishIdleUpdate(idleInstaller.snapshot());
    sendToRenderer("update-status", { status: "available", version: info.version });
    console.log("[Electron] Update available:", info.version);
  });

  autoUpdater.on("update-not-available", (info) => {
    availableVersion = null;
    publishIdleUpdate(idleInstaller.snapshot());
    sendToRenderer("update-status", { status: "not-available", version: info.version });
    console.log("[Electron] No update available");
  });

  autoUpdater.on("download-progress", (progress) => {
    sendToRenderer("update-status", {
      status: "downloading",
      percent: Math.round(progress.percent),
      transferred: progress.transferred,
      total: progress.total,
    });
  });

  autoUpdater.on("update-downloaded", (info) => {
    downloading = false;
    availableVersion = null;
    idleInstaller.downloaded(info.version);
    sendToRenderer("update-status", { status: "downloaded", version: info.version });
    console.log("[Electron] Update downloaded:", info.version);

    if (Notification.isSupported()) {
      const notification = new Notification({
        title: "OmniRoute Update Ready",
        body: `Version ${info.version} is ready to install.`,
      });
      notification.on("click", () => {
        const status = idleInstaller.snapshot();
        if (status.enabled || status.deferred || status.recovery) showMainWindow();
        else installUpdate();
      });
      notification.show();
    }
  });

  autoUpdater.on("error", () => {
    downloading = false;
    idleInstaller.failed();
    recoverStoppedServer();
    publishIdleUpdate(idleInstaller.snapshot());
    sendToRenderer("update-status", { status: "error" });
    updateLog("ERROR", "The updater reported a failure.");
  });
}

async function checkForUpdates(silent = false) {
  if (storeEdition) {
    console.info(`[Electron] ${STORE_UPDATE_MESSAGE}`);
    if (!silent) {
      sendToRenderer("update-status", { status: "error", message: STORE_UPDATE_MESSAGE });
    }
    return;
  }
  if (isDev) {
    console.log("[Electron] Dev mode — skipping auto-update");
    if (!silent) {
      sendToRenderer("update-status", { status: "error", message: "Updates disabled in dev mode" });
    }
    return;
  }
  // Update-check failures (404 when the release manifest isn't published yet,
  // offline, rate-limited) are surfaced to the user via the autoUpdater "error"
  // event handler. The promise returned by checkForUpdates() ALSO rejects on
  // those, so it must be caught here — the startup check (line ~928) fires it
  // unawaited inside a setTimeout, and an uncaught rejection there becomes an
  // "Unhandled Rejection" that the packaged-app smoke test treats as fatal.
  try {
    await autoUpdater.checkForUpdates();
  } catch (err) {
    updateLog("WARNING", "The update check failed. Try again later.");
  }
}

async function downloadUpdate() {
  if (storeEdition) throw new Error(STORE_UPDATE_MESSAGE);
  if (downloading) return;
  downloading = true;
  publishIdleUpdate(idleInstaller.snapshot());
  try {
    await autoUpdater.downloadUpdate();
  } finally {
    downloading = false;
    publishIdleUpdate(idleInstaller.snapshot());
  }
}

function installUpdate() {
  if (storeEdition) return;
  return installWithUpdatePolicy(
    idleInstaller.snapshot(),
    () => {
      // Preserve the release's existing manual installer path. A remote
      // dashboard has no locally owned server to stop.
      if (nextServer) {
        killProcessTree(nextServer, { signal: "SIGTERM" });
        nextServer = null;
      }
      autoUpdater.quitAndInstall();
    },
    () => idleInstaller.manual()
  );
}

// ── Content Security Policy (#15) ──────────────────────────
function setupContentSecurityPolicy() {
  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    // React/Next.js needs 'unsafe-eval' only for source maps + HMR in development.
    // Gate it on the real dev flag (isDev = NODE_ENV==="development" || !app.isPackaged),
    // NOT on the request URL: a packaged production build still talks to its embedded
    // server on localhost:20128, so a URL-substring check would silently grant
    // 'unsafe-eval' in production and open a code-injection vector via XSS.
    const scriptSrc = isDev
      ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:"
      : "script-src 'self' 'unsafe-inline' blob:";

    const csp = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "frame-src 'none'",
      "child-src 'none'",
      "form-action 'self'",
      // Single connect-src: a duplicate directive is ignored by the browser (first wins),
      // which previously dropped the 127.0.0.1 origins. Keep both loopback forms here.
      `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* wss://localhost:* wss://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`,
      scriptSrc,
      "script-src-attr 'none'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https:",
      "media-src 'self' data: blob:",
      "worker-src 'self' blob:",
      "manifest-src 'self'",
    ].join("; ");

    callback({
      responseHeaders: {
        ...details.responseHeaders,
        "Content-Security-Policy": [csp],
      },
    });
  });
}

// ── Create Window ──────────────────────────────────────────
function createWindow({ showWhenReady = true } = {}) {
  if (mainWindow && !mainWindow.isDestroyed()) return mainWindow;

  const rendererStartedAt = Date.now();

  // Platform-conditional options (#9)
  const platformWindowOptions =
    process.platform === "darwin"
      ? { titleBarStyle: "hiddenInset", trafficLightPosition: { x: 16, y: 16 } }
      : { titleBarStyle: "default" };

  const window = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    title: "OmniRoute",
    icon: path.join(RESOURCES_PATH, "assets", "icon.png"),
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      webSecurity: true,
      webviewTag: false,
    },
    show: false,
    backgroundColor: "#0a0a0a",
    ...platformWindowOptions,
  });
  mainWindow = window;

  // Load the Next.js app
  window.loadURL(resolveRendererUrl(lastRendererUrl, getServerUrl())).catch(() => {
    updateLog("WARNING", "The dashboard failed to load.");
  });
  if (isDev) {
    window.webContents.openDevTools({ mode: "detach" });
  }

  // Hidden startup (createWindow({ showWhenReady: false })) skips the initial
  // show(); the window stays created (so tray/dock interactions work) but the
  // renderer only becomes visible on the next explicit showMainWindow() call.
  window.once("ready-to-show", () => {
    console.log(`[Electron] Renderer ready in ${Date.now() - rendererStartedAt}ms`);
    if (showWhenReady) {
      window.show();
    } else {
      console.log("[Electron] Launched hidden in background tray");
    }
  });

  // Handle external links — validate URL protocol to prevent RCE
  window.webContents.setWindowOpenHandler(({ url }) => {
    try {
      const parsedUrl = new URL(url);
      if (["http:", "https:"].includes(parsedUrl.protocol)) {
        shell.openExternal(url);
      } else {
        console.warn("[Electron] Blocked unsafe protocol:", parsedUrl.protocol);
      }
    } catch {
      console.error("[Electron] Blocked invalid URL:", url);
    }
    return { action: "deny" };
  });

  // Keep the server alive while either hiding the renderer for a fast reopen or
  // unloading it to reclaim memory, according to the persisted tray preference.
  window.on("close", (event) => {
    if (!app.isQuitting) {
      event.preventDefault();
      lastRendererUrl = resolveRendererUrl(window.webContents.getURL(), getServerUrl());
      if (closeBehavior === CLOSE_BEHAVIOR_UNLOAD) {
        console.log("[Electron] Dashboard renderer unloaded; server remains running");
        window.destroy();
      } else {
        console.log("[Electron] Dashboard hidden; renderer kept loaded");
        window.hide();
      }
    }
    return false;
  });

  window.on("closed", () => {
    if (mainWindow === window) mainWindow = null;
  });

  return window;
}

function showMainWindow() {
  return showOrCreateWindow({
    appReady: app.isReady(),
    getWindow: () => mainWindow,
    createWindow,
  });
}

function setCloseBehavior(nextBehavior) {
  const normalized = normalizeCloseBehavior(nextBehavior);
  if (!normalized || normalized === closeBehavior) return;
  closeBehavior = normalized;
  writeCloseBehavior(REMOTE_SERVER_PREFS_PATH, closeBehavior);
  createTray();
}

// ── System Tray ────────────────────────────────────────────
function createTray() {
  // Port search in flight: the tray shows the port, so it waits for the confirmed bind (the
  // publish callback of startEmbeddedWithPortSearch builds it).
  if (embeddedStartup && !embeddedPortConfirmed) return;

  // Fix #4: Destroy old tray before recreating
  if (tray) {
    tray.destroy();
    tray = null;
  }

  const iconPath = path.join(RESOURCES_PATH, "assets", "tray-icon.png");
  let icon;
  try {
    icon = nativeImage.createFromPath(iconPath);
    if (icon.isEmpty()) icon = nativeImage.createEmpty();
    if (process.platform === "darwin" && !icon.isEmpty()) {
      icon = icon.resize({ width: 20, height: 20 });
      icon.setTemplateImage(true);
    }
  } catch {
    icon = nativeImage.createEmpty();
  }

  tray = new Tray(icon);

  const contextMenu = Menu.buildFromTemplate([
    {
      label: "Open OmniRoute",
      click: () => showMainWindow(),
    },
    {
      label: "Open Dashboard",
      click: () => shell.openExternal(getServerUrl()),
    },
    { type: "separator" },
    {
      label: "Server Port",
      submenu: [
        { label: `Port: ${serverPort}`, enabled: false },
        { type: "separator" },
        { label: "20128", click: () => changePort(20128) },
        { label: "3000", click: () => changePort(3000) },
        { label: "8080", click: () => changePort(8080) },
      ],
      enabled: !remoteServerUrl,
    },
    {
      label: "Remote Server",
      submenu: [
        {
          label: remoteServerUrl ? `Connected: ${remoteServerUrl}` : "Using local embedded server",
          enabled: false,
        },
        { type: "separator" },
        { label: "Connect to Remote Server…", click: () => showRemoteServerPrompt() },
        {
          label: "Disconnect (use Local Server)",
          enabled: Boolean(remoteServerUrl),
          click: () => setRemoteServerUrl(null),
        },
      ],
    },
    {
      label: "When Dashboard Closes",
      submenu: [
        {
          label: "Keep Loaded (Faster Reopen)",
          type: "radio",
          checked: closeBehavior === CLOSE_BEHAVIOR_KEEP_LOADED,
          click: () => setCloseBehavior(CLOSE_BEHAVIOR_KEEP_LOADED),
        },
        {
          label: "Unload Renderer (Lower Memory)",
          type: "radio",
          checked: closeBehavior === CLOSE_BEHAVIOR_UNLOAD,
          click: () => setCloseBehavior(CLOSE_BEHAVIOR_UNLOAD),
        },
      ],
    },
    { type: "separator" },
    {
      label: "Check for Updates",
      click: () => checkForUpdates(false),
    },
    { type: "separator" },
    {
      label: "Quit",
      click: () => {
        app.isQuitting = true;
        app.quit();
      },
    },
  ]);

  tray.setToolTip("OmniRoute");
  tray.setContextMenu(contextMenu);

  tray.on("double-click", () => showMainWindow());
}

// ── Change Port (#3: now restarts server) ──────────────────
async function changePort(newPort) {
  if (newPort === serverPort) return;

  const oldPort = serverPort;
  serverPort = newPort;

  sendToRenderer("server-status", { status: "restarting", port: newPort });

  // Stop current server and wait for exit
  const serverToStop = nextServer;
  stopNextServer();
  await waitForServerExit(serverToStop);

  // Start server on new port
  startNextServer();
  await waitForServer(getServerReadinessUrl());

  // Reload window and update tray
  lastRendererUrl = getServerUrl();
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.loadURL(getServerUrl());
  }
  createTray();

  sendToRenderer("port-changed", serverPort);
  sendToRenderer("server-status", { status: "running", port: serverPort });
  console.log(`[Electron] Port changed: ${oldPort} → ${serverPort}`);
}

// ── Remote Server Mode: prompt window ──────────────────────
function showRemoteServerPrompt() {
  if (remoteServerPromptWindow && !remoteServerPromptWindow.isDestroyed()) {
    remoteServerPromptWindow.show();
    remoteServerPromptWindow.focus();
    return;
  }

  remoteServerPromptWindow = new BrowserWindow({
    width: 480,
    height: 210,
    resizable: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    title: "Connect to Remote Server",
    parent: mainWindow || undefined,
    modal: Boolean(mainWindow),
    webPreferences: {
      preload: path.join(__dirname, "remoteServerPromptPreload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  remoteServerPromptWindow.setMenuBarVisibility(false);
  remoteServerPromptWindow.loadFile(path.join(__dirname, "assets", "remoteServerPrompt.html"));

  remoteServerPromptWindow.on("closed", () => {
    remoteServerPromptWindow = null;
  });
}

// ── Remote Server Mode: apply a new URL (or clear it) ──────
async function setRemoteServerUrl(nextUrl) {
  const normalized = (nextUrl || "").trim() || null;
  if (normalized === remoteServerUrl) return;

  // Reject invalid URLs — only http:// and https:// are accepted.
  if (normalized !== null && !isValidHttpUrl(normalized)) {
    console.warn("[Electron] Rejected invalid remote server URL:", normalized);
    return;
  }

  sendToRenderer("server-status", { status: "restarting", port: serverPort });

  // Stop any locally-spawned server before switching modes in either direction.
  const serverToStop = nextServer;
  stopNextServer();
  await waitForServerExit(serverToStop);

  remoteServerUrl = normalized;
  if (idleInstaller) publishIdleUpdate(idleInstaller.snapshot());
  writeRemoteServerUrl(REMOTE_SERVER_PREFS_PATH, remoteServerUrl);
  lastRendererUrl = getServerUrl();

  startNextServer();
  try {
    await waitForServer(getServerReadinessUrl());
  } catch (err) {
    console.warn("[Electron] Server did not become ready after remote-server change:", err.message);
  }

  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.loadURL(getServerUrl());
  }
  createTray();

  sendToRenderer("server-status", {
    status: "running",
    port: serverPort,
    remoteUrl: remoteServerUrl,
  });
  console.log(
    remoteServerUrl
      ? `[Electron] Now connected to remote server: ${remoteServerUrl}`
      : "[Electron] Disconnected from remote server — spawning local server again"
  );
}

// ── Server Lifecycle (#1, #5, #10) ─────────────────────────
function startNextServer() {
  const isInitialStart = initialStartPending;
  initialStartPending = false;

  if (remoteServerUrl) {
    console.log("[Electron] Remote server mode — connecting to", remoteServerUrl);
    sendToRenderer("server-status", {
      status: "running",
      port: serverPort,
      remoteUrl: remoteServerUrl,
    });
    return;
  }

  if (isDev) {
    console.log("[Electron] Dev mode — connect to existing Next.js server");
    sendToRenderer("server-status", { status: "running", port: serverPort });
    return;
  }

  // Prefer server-ws.mjs (peer-stamp wrapper) when present; fall back to server.js.
  // Without server-ws.mjs every LOCAL_ONLY route (AgentBridge, MCP, services, …) returns
  // 403 because the authz middleware can't verify the trusted loopback peer-stamp. (#3386)
  const serverEntryName = resolveServerEntry(NEXT_SERVER_PATH, fs.existsSync.bind(fs));
  const serverScript = path.join(NEXT_SERVER_PATH, serverEntryName);
  if (!fs.existsSync(serverScript)) {
    console.error("[Electron] Server script not found:", serverScript);
    sendToRenderer("server-status", { status: "error", port: serverPort });
    return;
  }

  // ── Zero-config bootstrap: auto-generate required secrets ─────────────────
  // Electron uses CJS — cannot dynamically import ESM bootstrap-env.mjs.
  // This mirrors bootstrap-env.mjs logic synchronously:
  //   1. Read persisted secrets from the resolved DATA_DIR/server.env
  //   2. Generate missing secrets with crypto.randomBytes()
  //   3. Persist back to DATA_DIR/server.env for future restarts
  const crypto = require("crypto");

  // Parse a simple KEY=VALUE file
  function parseEnvFile(filePath) {
    if (!fs.existsSync(filePath)) return {};
    const env = {};
    for (const line of fs.readFileSync(filePath, "utf8").split(/\r?\n/)) {
      const t = line.trim();
      if (!t || t.startsWith("#")) continue;
      const eq = t.indexOf("=");
      if (eq < 1) continue;
      env[t.slice(0, eq).trim()] = t.slice(eq + 1).trim();
    }
    return env;
  }

  const preferredEnvPath = getPreferredEnvFilePath(process.env);
  const preferredEnv = preferredEnvPath ? parseEnvFile(preferredEnvPath) : {};
  const dataDir = resolveDataDir(null, { ...preferredEnv, ...process.env });
  embeddedDataDir = dataDir;
  const serverEnvPath = path.join(dataDir, "server.env");
  // GHSA-mh4f-3xj9-4gc4: server.env holds JWT_SECRET / STORAGE_ENCRYPTION_KEY /
  // API_KEY_SECRET. Repair a file an earlier version wrote world-readable (and the
  // data dir's "other" bits) on every start — the write below only runs when a secret
  // is missing. Best-effort: never block the app on a chmod failure.
  tightenServerEnv(dataDir, serverEnvPath);
  const persisted = parseEnvFile(serverEnvPath);
  const serverEnv = { ...persisted, ...preferredEnv, ...process.env };
  // Only the main process selects the child's edition. Windows env keys are case-insensitive.
  for (const key of Object.keys(serverEnv)) {
    if (key.toUpperCase() === "OMNIROUTE_STORE_EDITION") delete serverEnv[key];
  }
  let changed = false;

  if (!serverEnv.JWT_SECRET) {
    serverEnv.JWT_SECRET = persisted.JWT_SECRET = crypto.randomBytes(64).toString("hex");
    changed = true;
    console.log("[Electron] ✨ JWT_SECRET auto-generated");
  }
  if (!serverEnv.STORAGE_ENCRYPTION_KEY) {
    if (hasEncryptedCredentials(path.join(dataDir, "storage.sqlite"))) {
      console.error(
        `[Electron] Refusing to auto-generate STORAGE_ENCRYPTION_KEY: encrypted credentials already exist in ${path.join(
          dataDir,
          "storage.sqlite"
        )}. Restore the key via ${preferredEnvPath || "an appropriate .env file"}, ${serverEnvPath}, or process.env.`
      );
      sendToRenderer("server-status", { status: "error", port: serverPort });
      return;
    }
    serverEnv.STORAGE_ENCRYPTION_KEY = persisted.STORAGE_ENCRYPTION_KEY = crypto
      .randomBytes(32)
      .toString("hex");
    serverEnv.STORAGE_ENCRYPTION_KEY_VERSION = persisted.STORAGE_ENCRYPTION_KEY_VERSION = "v1";
    changed = true;
    console.log("[Electron] ✨ STORAGE_ENCRYPTION_KEY auto-generated");
  }
  if (!serverEnv.API_KEY_SECRET) {
    serverEnv.API_KEY_SECRET = persisted.API_KEY_SECRET = crypto.randomBytes(32).toString("hex");
    changed = true;
    console.log("[Electron] ✨ API_KEY_SECRET auto-generated");
  }
  if (changed) {
    serverEnv.OMNIROUTE_BOOTSTRAPPED = "true";
    try {
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true, mode: 0o700 });
        chmodQuietly(dataDir, 0o700);
      }
      const lines = [
        "# Auto-generated by OmniRoute bootstrap",
        "",
        ...Object.entries(persisted).map(([k, v]) => `${k}=${v}`),
        "",
      ];
      fs.writeFileSync(serverEnvPath, lines.join("\n"), { encoding: "utf8", mode: 0o600 });
      chmodQuietly(serverEnvPath, 0o600);
      console.log("[Electron] 📁 Secrets persisted to:", serverEnvPath);
    } catch (e) {
      console.warn("[Electron] Could not persist secrets:", e.message);
    }
  }

  const nodeExecutable = resolveNodeExecutable(serverEnv);

  // #5172/#5160/#5152: the Electron-spawned server inherited the runtime's low
  // default V8 heap (~512MB) and OOM-crashed on RAM-rich boxes under load
  // (65 providers / 2600 models → "Ineffective mark-compacts near heap limit").
  // Default the heap to ~35% of physical RAM (clamped [512, 4096]); an explicit
  // OMNIROUTE_MEMORY_MB or a pre-set --max-old-space-size still wins. Mirrors
  // scripts/build/runtime-env.mjs (CJS can't import the ESM helper).
  const serverNodeOptions = (() => {
    const existing = serverEnv.NODE_OPTIONS || "";
    if (existing.includes("--max-old-space-size")) return existing;
    const explicit = parseInt(serverEnv.OMNIROUTE_MEMORY_MB, 10);
    let heapMb;
    if (Number.isFinite(explicit) && explicit >= 64 && explicit <= 16384) {
      heapMb = explicit;
    } else {
      const totalMb = require("os").totalmem() / (1024 * 1024);
      heapMb =
        Number.isFinite(totalMb) && totalMb > 0
          ? Math.min(4096, Math.max(512, Math.floor(totalMb * 0.35)))
          : 512;
    }
    return `${existing} --max-old-space-size=${heapMb}`.trim();
  })();

  // Env for one spawn. PORT is always the port this spawn must bind; OMNIROUTE_PORT (read by the
  // server's own port helpers) follows it only once the port search is in play, so the default
  // startup environment stays exactly what it was.
  const buildChildEnv = (port) => ({
    ...serverEnv,
    // Always explicit, so an env file the server loads by itself cannot flip the edition.
    OMNIROUTE_STORE_EDITION: storeEdition ? "1" : "0",
    DATA_DIR: dataDir,
    PORT: String(port),
    ...(portDiscoveryEngaged ? { OMNIROUTE_PORT: String(port) } : {}),
    // Pin the embedded server to loopback. Next.js standalone binds to
    // `process.env.HOSTNAME || '0.0.0.0'`, and Windows always exports
    // HOSTNAME as the machine name — which resolves to the LAN address, so
    // the server listens only there and 127.0.0.1 stays closed. The renderer
    // then fails to load `http://localhost:<port>`, "ready-to-show" never
    // fires, and the window (created with `show: false`) is never shown.
    // Mirrors scripts/dev/run-next-playwright.mjs, which already pins this.
    HOSTNAME: "127.0.0.1",
    NODE_ENV: "production",
    ELECTRON_RUN_AS_NODE: "1",
    NODE_PATH: resolveServerNodePath(serverEnv, resolvePackNodePaths(dataDir)),
    NODE_OPTIONS: serverNodeOptions,
  });

  const fallbackPolicy = isInitialStart
    ? resolveFallbackPolicy({
        env: serverEnv,
        requestedPort: serverPort,
        remoteServerUrl,
        isDev,
        isHeadless: isHeadlessMode(),
        bundleReportsBind: () => bundleReportsBind(readTextQuietly(serverScript)),
      })
    : { enabled: false, reason: "not-initial-start" };
  if (fallbackPolicy.enabled) {
    startEmbeddedWithPortSearch({ nodeExecutable, serverScript, buildChildEnv });
    return;
  }

  console.log("[Electron] Starting Next.js server on port", serverPort);
  console.log("[Electron] Using Node executable:", nodeExecutable);
  console.log("[Electron] Server NODE_OPTIONS:", serverNodeOptions);
  sendToRenderer("server-status", { status: "starting", port: serverPort });

  // Fix #10: Use pipe instead of inherit for logging & readiness detection
  // windowsHide prevents a visible console window from spawning alongside the GUI app.
  // shell: false avoids launching via a shell wrapper which can flash a terminal on macOS.
  const child = spawn(nodeExecutable, [serverScript], {
    cwd: NEXT_SERVER_PATH,
    env: idleSupported()
      ? { ...buildChildEnv(serverPort), [ATTEMPT_TOKEN_ENV]: crypto.randomUUID() }
      : buildChildEnv(serverPort),
    stdio: idleSupported() ? ["pipe", "pipe", "pipe", "ipc"] : "pipe",
    windowsHide: true,
    shell: false,
  });
  nextServer = child;

  // Decode complete UTF-8 sequences even when a multi-byte character crosses chunks.
  child.stdout?.setEncoding("utf8");
  child.stderr?.setEncoding("utf8");
  // Capture server output for logging
  child.stdout?.on("data", (data) => {
    const text = data.toString();
    process.stdout.write(`[Server] ${text}`);

    // Detect server ready
    if (text.includes("Ready") || text.includes("started") || text.includes("listening")) {
      sendToRenderer("server-status", { status: "running", port: serverPort });
      const isHeadless = isHeadlessMode();
      if (isHeadless && !global.loggedHeadlessReady) {
        global.loggedHeadlessReady = true;
        console.log("\n\x1b[32m✔ OmniRoute Headless CLI Server is ready and listening!\x1b[0m");
        console.log(`  \x1b[1mPort:\x1b[0m       http://localhost:${serverPort}`);
        console.log(`  \x1b[1mAPI Base:\x1b[0m   http://localhost:${serverPort}/v1`);
        console.log("  \x1b[2mPress Ctrl+C to terminate the process.\x1b[0m\n");
      }
    }
  });

  child.stderr?.on("data", (data) => {
    process.stderr.write(`[Server:err] ${data}`);
  });

  child.on("error", (err) => {
    console.error("[Electron] Failed to start server:", err);
    sendToRenderer("server-status", { status: "error", port: serverPort });
  });

  child.on("exit", (code) => {
    console.log("[Electron] Server exited with code:", code);
    sendToRenderer("server-status", { status: "stopped", port: serverPort });
    // A restart may already have replaced nextServer; never clear the new child's handle.
    if (nextServer === child) nextServer = null;
  });
}

function readTextQuietly(filePath) {
  try {
    return fs.readFileSync(filePath, "utf8");
  } catch {
    return "";
  }
}

// ── Port search: start on the next free port, trust only the child's own bind ──────────
// The child reports `listening` / `EADDRINUSE` over a private IPC channel. Nothing below
// adopts a port, opens a window, builds a tray or answers get-app-info until that child's bind
// is confirmed AND its health check passes; a foreign service answering 200 proves nothing.
function startEmbeddedWithPortSearch({ nodeExecutable, serverScript, buildChildEnv }) {
  portDiscoveryEngaged = true;
  const controller = new AbortController();
  const startup = { controller, promise: null };
  embeddedStartup = startup;

  console.log(
    `[Electron] Port search enabled — trying ${serverPort} and up to ${PORT_FALLBACK_SPAN} more`
  );
  console.log("[Electron] Using Node executable:", nodeExecutable);

  startup.promise = startLocalEmbeddedServer({
    requestedPort: serverPort,
    allowFallback: true,
    signal: controller.signal,
    spawnChild: (port, token) => {
      const child = spawn(nodeExecutable, [serverScript], {
        cwd: NEXT_SERVER_PATH,
        env: { ...buildChildEnv(port), [ATTEMPT_TOKEN_ENV]: token },
        stdio: ["pipe", "pipe", "pipe", "ipc"],
        windowsHide: true,
        shell: false,
      });
      nextServer = child;
      child.stdout?.setEncoding("utf8");
      child.stderr?.setEncoding("utf8");
      child.stdout?.on("data", (data) => process.stdout.write(`[Server] ${data.toString()}`));
      child.stderr?.on("data", (data) => process.stderr.write(`[Server:err] ${data}`));
      child.on("error", (err) => console.error("[Electron] Failed to start server:", err));
      child.on("exit", (code) => {
        console.log(`[Electron] Server (port ${port}) exited with code:`, code);
        if (nextServer === child) {
          nextServer = null;
          // Only the confirmed child is the active server; a failed search attempt is silent.
          if (embeddedPortConfirmed) sendToRenderer("server-status", { status: "stopped", port });
        }
      });
      return child;
    },
    stopChild: (child, signal = "SIGTERM") => {
      try {
        killProcessTree(child, { signal });
      } catch {
        /* already dead */
      }
    },
    waitUntilReady: (port, timeoutMs) =>
      waitForServer(buildReadinessUrl(`http://localhost:${port}`), timeoutMs),
    publish: (port) => {
      const previousPort = serverPort;
      serverPort = port;
      embeddedPortConfirmed = true;
      lastRendererUrl = getServerUrl();
      if (!isHeadlessMode()) createTray();
      if (port !== previousPort) sendToRenderer("port-changed", port);
      sendToRenderer("server-status", { status: "running", port });
      console.log(`[Electron] Embedded server confirmed on port ${port}`);
    },
  }).then((result) => {
    if (embeddedStartup === startup) embeddedStartup = null;
    return result;
  });
}

function stopNextServer() {
  // A close or restart during the port search cancels it and stops its child.
  if (embeddedStartup) {
    embeddedStartup.controller.abort();
    embeddedStartup = null;
  }
  if (nextServer) {
    // #3347: kill the whole tree, not just the direct child. On Windows the server
    // (omniroute.exe-as-node) spawns grandchildren that a bare SIGTERM leaves alive,
    // holding a lock on omniroute.exe and blocking updates.
    killProcessTree(nextServer, { signal: "SIGTERM" });
    nextServer = null;
  }
}

// ── Health Watchdog ─────────────────────────────────────────
// The embedded server can die on its own (OOM kill, user SIGTERM, port stolen by a
// stale process) and never come back — the tray keeps running with a dead backend
// and every dashboard call fails. Probe the cheap /api/health/ping on a LOW frequency
// (5 min — not a hot loop) and restart the server only after N consecutive misses,
// so one slow/loaded response can never trigger a restart. Remote mode and dev are
// skipped: the server isn't ours to respawn.
const HEALTH_WATCHDOG_INTERVAL_MS = 5 * 60 * 1000;
let healthWatchdogTimer = null;
let healthWatchdogFailures = 0;
let lastHealthRestartAt = 0;

async function runHealthWatchdogTick() {
  if (app.isQuitting || isServerStopped || isDev || remoteServerUrl) return;

  if (await probeServer(getServerReadinessUrl())) {
    healthWatchdogFailures = 0;
    return;
  }

  healthWatchdogFailures += 1;
  if (
    !shouldRestartHealthCheck(
      { consecutiveFailures: healthWatchdogFailures, lastRestartAt: lastHealthRestartAt },
      { now: Date.now() }
    )
  ) {
    return;
  }
  healthWatchdogFailures = 0;
  lastHealthRestartAt = Date.now();

  console.warn("[Electron] Health check failed — restarting embedded server");
  sendToRenderer("server-status", { status: "restarting", port: serverPort });

  const serverToStop = nextServer;
  stopNextServer();
  await waitForServerExit(serverToStop);
  startNextServer();

  const ready = await waitForServer(getServerReadinessUrl());
  sendToRenderer("server-status", {
    status: ready ? "running" : "error",
    port: serverPort,
  });
  if (ready && mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.reload();
  }
}

function startHealthWatchdog() {
  if (healthWatchdogTimer) return;
  healthWatchdogTimer = setInterval(() => {
    void runHealthWatchdogTick();
  }, HEALTH_WATCHDOG_INTERVAL_MS);
}

function reportStoreAutostartUnavailable() {
  console.info("[Electron] Autostart is unavailable in the Microsoft Store edition.");
  return false;
}

// Linux-specific autostart helpers using standard .desktop entry placement
function enableLinuxDesktopAutostart() {
  try {
    const os = require("os");
    const fs = require("fs");
    const path = require("path");
    const autostartDir = path.join(os.homedir(), ".config", "autostart");
    fs.mkdirSync(autostartDir, { recursive: true });

    const execPath = app.getPath("exe");
    const desktopFileContent =
      [
        "[Desktop Entry]",
        "Type=Application",
        "Name=OmniRoute",
        "Comment=OmniRoute Desktop Client",
        `Exec="${execPath}" --hidden`,
        "Terminal=false",
        "Hidden=false",
        "X-GNOME-Autostart-enabled=true",
      ].join("\n") + "\n";

    fs.writeFileSync(path.join(autostartDir, "omniroute-desktop.desktop"), desktopFileContent, {
      mode: 0o644,
    });
    return true;
  } catch (err) {
    console.error("[Electron] Failed to enable Linux autostart:", err);
    return false;
  }
}

function disableLinuxDesktopAutostart() {
  try {
    const os = require("os");
    const fs = require("fs");
    const path = require("path");
    const desktopPath = path.join(
      os.homedir(),
      ".config",
      "autostart",
      "omniroute-desktop.desktop"
    );
    if (fs.existsSync(desktopPath)) {
      fs.unlinkSync(desktopPath);
    }
    return true;
  } catch (err) {
    console.error("[Electron] Failed to disable Linux autostart:", err);
    return false;
  }
}

function isLinuxDesktopAutostartEnabled() {
  try {
    const os = require("os");
    const fs = require("fs");
    const path = require("path");
    return fs.existsSync(
      path.join(os.homedir(), ".config", "autostart", "omniroute-desktop.desktop")
    );
  } catch {
    return false;
  }
}

// ── IPC Handlers ───────────────────────────────────────────
function setupIpcHandlers() {
  ipcMain.handle("get-app-info", () => ({
    name: app.getName(),
    version: app.getVersion(),
    platform: process.platform,
    isDev,
    port: serverPort,
    remoteServerUrl,
  }));

  // ── Remote Server Mode: prompt window IPC (main-process-only trust
  // boundary — this window never loads remote/untrusted content) ──
  ipcMain.handle("remote-server-prompt:get-initial-url", () => remoteServerUrl || "");

  ipcMain.on("remote-server-prompt:submit", (_event, url) => {
    remoteServerPromptWindow?.close();
    void setRemoteServerUrl(url);
  });

  ipcMain.on("remote-server-prompt:cancel", () => {
    remoteServerPromptWindow?.close();
  });

  ipcMain.handle("open-external", (_event, url) => {
    try {
      const parsedUrl = new URL(url);
      if (["http:", "https:"].includes(parsedUrl.protocol)) {
        shell.openExternal(url);
      }
    } catch {
      console.error("[Electron] Blocked invalid URL:", url);
    }
  });

  ipcMain.handle("get-data-dir", () => app.getPath("userData"));

  // Fix #2: Add timeout to restart
  ipcMain.handle("restart-server", async () => {
    const serverToStop = nextServer;
    stopNextServer();
    await waitForServerExit(serverToStop);
    startNextServer();
    await waitForServer(getServerReadinessUrl());
    return { success: true };
  });

  // Window controls
  ipcMain.on("window-minimize", () => mainWindow?.minimize());

  ipcMain.on("window-maximize", () => {
    if (mainWindow) {
      mainWindow.isMaximized() ? mainWindow.unmaximize() : mainWindow.maximize();
    }
  });

  ipcMain.on("window-close", () => mainWindow?.close());

  // Auto-update IPC handlers
  ipcMain.handle("get-idle-update", (event) => {
    if (!localDashboard(event)) return null;
    const window = mainWindow;
    const status = idleInstaller.snapshot();
    if (status.recovery && !status.installing) {
      if (window.webContents.isLoadingMainFrame()) {
        window.webContents.once("did-finish-load", () => void verifyRestart(window));
      } else {
        void verifyRestart(window);
      }
    }
    return { ...status, available: availableVersion, downloading };
  });
  ipcMain.handle("configure-idle-update", (event, settings) => {
    if (!localDashboard(event)) return null;
    return idleInstaller.configure(settings);
  });
  ipcMain.handle("defer-idle-update", (event) => {
    if (!localDashboard(event)) return null;
    return idleInstaller.later();
  });
  ipcMain.handle("check-for-updates", async (event) => {
    if (!updateDashboard(event)) return { success: false };
    await checkForUpdates(false);
    return { success: true };
  });
  ipcMain.handle("download-update", async (event) => {
    if (!updateDashboard(event)) return { success: false };
    try {
      await downloadUpdate();
      return { success: true };
    } catch {
      updateLog("ERROR", "Could not download the update.");
      sendToRenderer("update-status", { status: "error" });
      return { success: false };
    }
  });
  ipcMain.handle("install-update", (event) => {
    if (updateDashboard(event)) return installUpdate();
  });

  ipcMain.handle("get-app-version", () => app.getVersion());

  // Autostart management handlers
  ipcMain.handle("get-autostart-status", () => {
    if (storeEdition) return reportStoreAutostartUnavailable();
    if (process.platform === "linux") {
      return isLinuxDesktopAutostartEnabled();
    }
    return app.getLoginItemSettings().openAtLogin;
  });

  ipcMain.handle("enable-autostart", () => {
    if (storeEdition) return reportStoreAutostartUnavailable();
    if (process.platform === "linux") {
      return enableLinuxDesktopAutostart();
    }
    try {
      app.setLoginItemSettings({
        openAtLogin: true,
        args: ["--hidden"],
      });
      return true;
    } catch (err) {
      console.error("[Electron] Enable autostart failed:", err);
      return false;
    }
  });

  ipcMain.handle("disable-autostart", () => {
    if (storeEdition) return reportStoreAutostartUnavailable();
    if (process.platform === "linux") {
      return disableLinuxDesktopAutostart();
    }
    try {
      app.setLoginItemSettings({
        openAtLogin: false,
      });
      return true;
    } catch (err) {
      console.error("[Electron] Disable autostart failed:", err);
      return false;
    }
  });
}

// ── App Lifecycle ──────────────────────────────────────────
app.whenReady().then(async () => {
  // Fix #15: Set up CSP before any content loads
  setupContentSecurityPolicy();

  // Creator credit in the native About panel ("About OmniRoute" in the macOS app menu).
  // `credits` is read on macOS/Windows, `authors` on Linux.
  app.setAboutPanelOptions({
    credits: "Created by Diego Souza (https://github.com/diegosouzapw)",
    authors: ["Diego Souza (https://github.com/diegosouzapw)"],
  });

  // Headless mode check: supports running without any UI windows or tray icons
  const isHeadless =
    process.argv.includes("--headless") ||
    process.argv.includes("--cli") ||
    process.env.OMNIROUTE_HEADLESS === "true";
  const startHidden =
    !isHeadless &&
    shouldStartHidden({
      argv: process.argv,
    });
  keepAliveWithoutWindows = startHidden;

  // Fix #1: Start server and WAIT for readiness before showing window
  startNextServer();
  if (!isHeadless) {
    createTray();
  }
  // The preferred environment file can select a profile at server startup.
  idleInstaller = createDesktopInstaller();

  // Port search: wait for the child's own confirmed bind. The tray was built (and the port
  // adopted) by its publish callback; on failure nothing may open a window on a foreign service.
  if (embeddedStartup) {
    const outcome = await embeddedStartup.promise;
    const embeddedStartupFailed = outcome.kind !== "ready";
    if (embeddedStartupFailed) {
      if (!app.isQuitting) {
        console.error("[Electron] Embedded server did not start:", JSON.stringify(outcome));
        const failure = describeStartupFailure(outcome, serverPort);
        dialog.showErrorBox(failure.title, failure.message);
        app.isQuitting = true;
        app.quit();
      }
      return;
    }
  }

  // A second launch that arrived during the port search is served now that the port is known;
  // the normal path below already shows the window unless this launch is hidden.
  const showForDeferredSecondInstance = secondInstanceDeferred && !isHeadless && startHidden;
  secondInstanceDeferred = false;

  let serverReady = true;
  if (!isDev) {
    // Probe the lightweight auth-exempt endpoint instead of aggregating full monitoring state.
    serverReady = await waitForServer(getServerReadinessUrl());
  }

  if (isHeadless) {
    console.log("[Electron] Headless mode active — UI window and tray icon skipped");
  } else if (startHidden && showForDeferredSecondInstance) {
    console.log("[Electron] Showing the window a second launch asked for during the port search");
    showMainWindow();
  } else if (startHidden) {
    console.log("[Electron] Launched hidden in background tray without a renderer");
  } else {
    showMainWindow();
  }

  setupIpcHandlers();
  setupAutoUpdater();
  startHealthWatchdog();

  // If readiness timed out (e.g. very long first-launch migrations), don't leave the
  // window stuck on a hanging connection — keep polling and reload once it responds (#2460).
  if (!isDev && !serverReady && !isHeadless && !startHidden) {
    void waitForServer(getServerReadinessUrl(), 300000).then((ready) => {
      if (ready && mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.loadURL(getServerUrl()).catch(() => {
          updateLog("WARNING", "The dashboard failed to reload.");
        });
      }
    });
  }

  // Check for updates after a short delay (don't block startup)
  if (!isDev && !storeEdition) {
    setTimeout(() => {
      checkForUpdates(true);
    }, 3000);
  }

  // macOS: recreate window when dock icon clicked
  app.on("activate", () => {
    if (isHeadless) return;
    showMainWindow();
  });
});

// Quit when all windows closed (except macOS)
app.on("window-all-closed", () => {
  const isHeadless =
    process.argv.includes("--headless") ||
    process.argv.includes("--cli") ||
    process.env.OMNIROUTE_HEADLESS === "true";
  if (
    process.platform !== "darwin" &&
    !isHeadless &&
    !keepAliveWithoutWindows &&
    closeBehavior !== CLOSE_BEHAVIOR_UNLOAD
  ) {
    app.quit();
  }
});

// Clean up before quit
app.on("before-quit", async (event) => {
  // Keep the native install-on-quit flag aligned with the final preference.
  if (autoUpdater && idleInstaller) {
    autoUpdater.autoInstallOnAppQuit = !usesIdleUpdatePolicy(idleInstaller.snapshot());
  }
  if (updateTimer) clearInterval(updateTimer);
  app.isQuitting = true;
  if (healthWatchdogTimer) {
    clearInterval(healthWatchdogTimer);
    healthWatchdogTimer = null;
  }

  if (nextServer && !isServerStopped) {
    event.preventDefault(); // Stop immediate quit
    app.isQuitting = true;

    // Stop server and wait up to 5s for graceful WAL checkpoint
    const serverToStop = nextServer;
    stopNextServer();
    await waitForServerExit(serverToStop, 5000);

    isServerStopped = true;
    app.quit(); // Resume quit safely
  } else {
    app.isQuitting = true;
  }
});

// Global error handlers
process.on("uncaughtException", (error) => {
  console.error("[Electron] Uncaught Exception:", error);
});

process.on("unhandledRejection", (reason) => {
  console.error("[Electron] Unhandled Rejection:", reason);
});
