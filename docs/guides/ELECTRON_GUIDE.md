---
title: "Electron Desktop Guide"
version: 3.8.40
lastUpdated: 2026-06-28
---

# Electron Desktop Guide

> **Source of truth:** `electron/` workspace

OmniRoute ships a cross-platform desktop app (Windows / macOS / Linux) built on
**Electron 45** + **electron-builder 26.18**. The desktop app spawns the Next.js
standalone server as a child process, points a `BrowserWindow` at it, and adds a
system tray, auto-updater, IPC bridge, and zero-config secret bootstrap.

## Architecture

```
┌──────────────────────────────────────────────┐
│ Electron main process (electron/main.js)     │
│ ├─ Single-instance lock                       │
│ ├─ Child process: Next.js standalone server  │
│ │   (spawned with Electron's Node runtime)   │
│ ├─ BrowserWindow → http://localhost:PORT     │
│ ├─ System tray + context menu                │
│ ├─ Auto-update via electron-updater          │
│ ├─ Content Security Policy (session headers) │
│ └─ Secret bootstrap (JWT / API_KEY_SECRET)   │
└──────────────────────────────────────────────┘
            ↕ IPC bridge (electron/preload.js)
┌──────────────────────────────────────────────┐
│ Renderer (Next.js dashboard)                  │
│   window.electronAPI.* (contextIsolation)     │
└──────────────────────────────────────────────┘
```

## Versions

Confirmed from `electron/package.json`:

| Package            | Version                                                   |
| ------------------ | --------------------------------------------------------- |
| `electron`         | `^45.7.0`                                                 |
| `electron-builder` | `^26.18.0`                                                |
| `electron-updater` | `^6.8.11`                                                 |
| `better-sqlite3`   | root `^13.0.3` (Node-API prebuilds — no Electron rebuild) |
| App version        | `3.8.56`                                                  |
| App id             | `online.omniroute.desktop`                                |
| Product name       | `OmniRoute`                                               |

## Scripts (root `package.json`)

| Script                            | Purpose                                                                    |
| --------------------------------- | -------------------------------------------------------------------------- |
| `npm run electron:dev`            | Starts `npm run dev` + waits for `localhost:20128` + launches Electron     |
| `npm run electron:build`          | Builds Next.js then runs `electron-builder` for the current OS             |
| `npm run electron:build:win`      | Builds Windows NSIS installer + portable (x64)                             |
| `npm run electron:build:mac`      | Builds macOS DMG (Intel + Apple Silicon)                                   |
| `npm run electron:build:linux`    | Builds Linux AppImage + DEB (x64 + arm64)                                  |
| `npm run electron:smoke:packaged` | Launches packaged binary and probes `/login` for HTTP 200, then shuts down |

The `electron/` workspace also exposes:

- `npm run prepare:bundle` — runs `scripts/build/prepare-electron-standalone.mjs`
- `npm run build:mac-x64` / `build:mac-arm64` — single-arch macOS builds
- `npm run pack` — directory-only build for local testing (no installer)

## Optional runtime packs

Desktop builds can publish optional runtime archives alongside their installers.
The installed server payload contains `optional-packs.index.json` (under
`resources/app` on Windows and Linux). For the `browser-runtime` entry, read
`packs[].tarball` and download **that exact filename from the same release**.
Archive names include a SHA-256 digest; different builds can require different
archives. Keep the downloaded filename unchanged.

Copy the installed app's index and the selected archive into one directory, then
use the CLI from the same release:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` displays installation and verification state, not the archive
filename. The bundled index selects the archive. Installation verifies its
archive checksum before extraction and its package checksums before replacing
an installed pack. It reads local files; it does not download missing archives.
Restart the application after installation. If the release has no matching
asset, the optional pack is not available through that release's assets.

## Directory Layout

```
electron/
├── package.json              # Electron deps + electron-builder config
├── main.js                   # Main process (24 KB — see annotations below)
├── preload.js                # contextBridge IPC bridge
├── types.d.ts                # AppInfo / ServerStatus / ElectronAPI types
├── README.md                 # In-workspace notes
├── assets/                   # icon.png, icon.ico, icon.icns, tray-icon.png
└── dist-electron/            # electron-builder output (gitignored)

scripts/
├── build/
│   └── prepare-electron-standalone.mjs   # Stages .next/electron-standalone bundle
└── dev/
    └── smoke-electron-packaged.mjs       # Post-build smoke test
```

Both `main.js` and `preload.js` are **CommonJS `.js` files**, not TypeScript. The
renderer-side typings live in `electron/types.d.ts`.

## IPC Bridge (`preload.js`)

The preload exposes a whitelisted API on `window.electronAPI` using `contextBridge`
with `contextIsolation: true` and `nodeIntegration: false`.

```javascript
const VALID_CHANNELS = {
  invoke: [
    "get-app-info",
    "open-external",
    "get-data-dir",
    "restart-server",
    "check-for-updates",
    "download-update",
    "install-update",
    "get-idle-update",
    "configure-idle-update",
    "defer-idle-update",
    "get-app-version",
  ],
  send: ["window-minimize", "window-maximize", "window-close", "idle-report"],
  receive: ["server-status", "port-changed", "update-status", "idle-update", "idle-check"],
};
```

Exposed methods:

| Renderer call                                                     | Type                       |
| ----------------------------------------------------------------- | -------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | invoke                     |
| `openExternal(url)`                                               | invoke                     |
| `getDataDir()`                                                    | invoke                     |
| `restartServer()`                                                 | invoke                     |
| `getAppVersion()`                                                 | invoke                     |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | invoke                     |
| `getIdleUpdate()` / `configureIdleUpdate(settings)`               | invoke                     |
| `deferIdleUpdate()`                                               | invoke                     |
| `idle-update` / `idle-check`                                      | receive (returns disposer) |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | send                       |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | receive (returns disposer) |

The receive helpers return a **disposer function** rather than relying on
`removeAllListeners` — this prevents listener accumulation when React components
remount.

## Server Lifecycle

`main.js` spawns the Next.js standalone bundle directly with the Electron Node
runtime to avoid native-module ABI mismatch with system Node:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: idleSupported() ? ["pipe", "pipe", "pipe", "ipc"] : "pipe",
});
```

Highlights:

- `waitForServer()` polls the URL up to 30 s before showing the window (no blank screen on cold start).
- `stdio: "pipe"` captures stdout/stderr; ready phrases (`Ready` / `listening`) emit `server-status: running` over IPC.
- `before-quit` waits up to 5 s for graceful SIGTERM (WAL checkpoint) then sends SIGKILL. Installation still waits up to five more seconds for the process to exit.
- Port switcher in the tray (`20128`, `3000`, `8080`) stops and restarts the server, then reloads the BrowserWindow.

### Next free port (opt-in)

By default the embedded server asks for port `20128` and stops there. With
`ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (a restart-required feature flag, default off), a busy
`20128` makes the app try `20129` to `20133`, one at a time, and use the first one it can bind.

- **Where the flag is read.** The Electron main process is CommonJS and starts the server before
  any database or dashboard exists, so it reads the flag from its environment: the process
  environment, `<DATA_DIR>/.env`, or `<DATA_DIR>/server.env`. A dashboard override of the flag is
  not read by the main process; set the environment variable and restart the app. The packaged app
  has no zod dependency, so the flag value and the IPC events are validated by hand in
  `electron/lib/localServerStartup.js` (strict type, port range, bounded code, matching token).
- **Only a confirmed bind counts.** The server wrapper (`server-ws.mjs`) reports `listening` or the
  listen error to the shell over a private IPC channel, tagged with a per-attempt token that the
  shell passes through the environment (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). The shell moves to the next
  port only after an `EADDRINUSE` reported by the active child and that child's exit. Another
  program answering `200` on `20128` never authorizes anything: the window URL, tray, `port-changed`,
  `server-status`, `get-app-info` and the server's `PORT`/`OMNIROUTE_PORT` all follow the port the
  active child confirmed (and passed its health check on).
- **Scope.** Local graphical mode with the default port only. An explicit `PORT` or `OMNIROUTE_PORT`,
  a split `API_PORT`/`DASHBOARD_PORT`, a remote server, dev mode and headless mode keep the
  single-port startup. Restarts and the tray port switcher keep using the confirmed port and never
  search again. There is no random-port fallback.
- **When every port is busy** (or the bind fails for another reason such as `EACCES`) the app shows
  an error box and quits instead of opening a window.
- **Legacy bundles.** A bundle whose `server-ws.mjs` does not report its bind (older builds, or a
  bare `server.js`) cannot confirm a port, so the search stays off and the startup is the legacy one.

## Zero-config Secret Bootstrap

On first launch, the main process auto-generates and persists missing secrets:

| Secret                   | Source                                                                              |
| ------------------------ | ----------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                            |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (refuses if encrypted creds already exist) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                            |

Persisted to `<DATA_DIR>/server.env`. `DATA_DIR` resolves to:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` or `~/.omniroute`
- macOS: `~/.omniroute`

## Environment file lookup

Before spawning the server, the main process (`getPreferredEnvFilePath()` in
`electron/main.js`) picks **one** `.env` file: the first of these that exists.

1. `$DATA_DIR/.env`, when `DATA_DIR` is set in the environment the app was launched with.
2. `<resolved DATA_DIR>/.env`, using the same defaults as above: `%APPDATA%\omniroute\.env` on
   Windows, `$XDG_CONFIG_HOME/omniroute/.env` or `~/.omniroute/.env` on Linux and macOS.
3. `.env` in the process working directory.

The main process reads only that file; later candidates are not merged in. The server
environment is then built with this precedence (highest first):

1. The Electron process environment (variables inherited from whatever launched the app).
2. The selected `.env` file.
3. `<DATA_DIR>/server.env` (the bootstrap secrets above).

The process environment is captured when the app starts, so a system or user environment
variable set while the app is running (including while it sits in the tray after its window is
closed) does not reach the server until the app is fully quit and relaunched. For runtime knobs
such as `CONTEXT_LENGTH_<PROVIDER>` (see
[Environment Variables: Per-provider context length](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider)),
prefer the `.env` file, then fully quit (tray, **Quit**) and relaunch.

## Window & Tray

- `BrowserWindow`: 1400×900 (min 1024×700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, traffic-light at `{ x: 16, y: 16 }`.
- Windows/Linux: native title bar.
- Close button minimizes to tray; the tray menu has **Open OmniRoute**, **Open Dashboard** (external browser), **Server Port** submenu, **Check for Updates**, **Quit**.

## Content Security Policy

Set via `session.defaultSession.webRequest.onHeadersReceived`. Notable directives:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Dev mode adds `'unsafe-eval'` to `script-src` only

## Auto-update

The desktop app uses `electron-updater` with the GitHub provider (`cheaper-inference/OmniRoute`).
The `update-status` channel reports `checking`, `available`, `not-available`,
`downloading` (with `percent`), `downloaded` and `error`. The `idle-update` channel
reports the quiet period, pending version, countdown and restart verification.

Install the packaged desktop release for your platform. Use the Windows NSIS installer,
the macOS application or the Linux AppImage with in-app updates. The Microsoft Store
manages its own updates. Remote-server, portable Windows, headless and development
sessions do not offer idle installation.

1. Use **Check for Updates** in the tray and open **Settings → Appearance**. Download
   the offered version explicitly. OmniRoute never downloads it just because idle
   installation is enabled.
2. Turn on **Install when idle** and select a quiet period. The default is five minutes.
   The dashboard shows the downloaded version and a 30-second restart countdown.
   New activity interrupts the countdown. Choose **Later** to postpone that version
   until you choose **Restart and install now**.
3. Turn the setting off to restore the usual manual and install-on-quit behavior.
   A version postponed with **Later** stays postponed. The dashboard must remain
   loaded for automatic installation. A missing response postpones the update.
4. After relaunch, check **Settings → Appearance**. Verification requires the expected
   desktop version, a loaded dashboard, server readiness and a reply from the embedded
   child on the correct port. If verification fails, automatic installation pauses. Check the installed
   version and use the installer manually if needed.

The shell checks operating-system idle time, active HTTP requests, uploads, streams,
upstream fetches, tool processes, open dialogs, edited fields and views marked
`data-desktop-busy="true"`.

Local launchers publish work under `DATA_DIR/desktop-activity/` before admission.
A scheduled occurrence stays busy through cleanup, pending delivery and unresolved
approval, even when its dialog is closed or its worker exits. The scheduler clears
its own record after reconciliation. A pending tool and media staging hold the
restart independently. When work clears, a fresh quiet period must pass.

The desktop can ignore a validated worktree, delegation, admission or media record
only after the operating system confirms the owner has exited. Unknown or unreadable
entries pause installation for review. Check file permissions and the owning job
before moving an obsolete marker aside. The desktop never deletes a producer’s
records. Immediately before the final check, it reserves a unique restart marker in
`DATA_DIR/desktop-restart/`. A local producer checks for that marker after publishing
its own activity and waits for the restart to finish before starting work. A remote
router is never stopped.

Settings and any pending restart record are in `DATA_DIR/desktop-updates.json`.
To reset the feature, quit the desktop app and move that file aside. Keep a copy
when investigating a failed restart. Uninstalling the desktop app uses the normal
operating-system removal process. Leave the profile directory intact to retain
settings. Use the original Windows drive path on Windows and the original Linux
path in WSL. The desktop app rejects foreign absolute paths instead of creating
another profile under the working directory.

## Build Pipeline

1. `npm run build` → Next.js standalone in `.next/standalone`.
2. `prepare-electron-standalone.mjs` → re-stages into `.next/electron-standalone` and rewrites absolute paths inside `server.js` + `required-server-files.json` so the bundle is relocatable.
3. `electron-builder` packages `main.js`, `preload.js`, `node_modules`, and `extraResources: { ../.next/electron-standalone → app }`.

### Install with lifecycle scripts disabled

Run `npm ci --ignore-scripts` in `electron/`. The desktop lockfile has no approved install hooks. The release workflow uses the same script-free root install for the shared standalone and the per-runner fallback, then hydrates platform optionals before packaging.

`prepare:bundle` requires the staged `better-sqlite3` package and the Node-API prebuild for the host. For cross-packaging, set `ELECTRON_TARGET_PLATFORM` and `ELECTRON_TARGET_ARCHS` to match the installer targets. The Linux release uses `linux` and `x64,arm64` to check both glibc prebuilds.

### Build targets

| OS      | Targets                                   |
| ------- | ----------------------------------------- |
| Windows | NSIS installer + portable (x64)           |
| macOS   | DMG (Intel + arm64, drag-to-Applications) |
| Linux   | AppImage + DEB (x64 + arm64)              |

NSIS settings: `oneClick: false`, lets the user choose the install directory, creates Desktop and Start-Menu shortcuts.

### Microsoft Store edition

Build the x64 MSIX on Windows. After reserving the app in Partner Center, copy the package
identity name, publisher distinguished name, and publisher display name from the app's identity
details. With the root and Electron dependencies installed, run these commands from the repo root
in PowerShell.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

The Store build stages the standalone bundle and writes the `.msix` to `.build/electron-store/`.
The Store signs the submitted package when no signing certificate was supplied. Regenerate the
tile images after changing the app icon with `node scripts/build/generate-appx-tiles.mjs`.

Store packages enable this edition automatically. To exercise Store restrictions in a regular
desktop build, set `OMNIROUTE_STORE_EDITION=1` or `true` in the Electron main process environment
before launch. The main process sets the edition for its embedded server. Use `.env` or
`server.env` for this flag only when running the server on its own.

The Store edition disables desktop autostart, MITM and traffic interception controls, the
managed cloudflared tunnel (binary download and launch), and the Tailscale installer. ngrok and
a Tailscale client that is already installed stay available. It blocks all
requests to embedded service handlers under `/api/services`, skips embedded service autostart,
and marks their stored models unavailable. It also blocks mutations under `/api/local`
(local service launchers), `/api/vnc-session`, and `/api/system/version`.

The Store edition blocks plugin marketplace installs via `POST /api/plugins/marketplace/install`
and blocks the CLIProxyAPI update lookup at `/api/version-manager/check-update` for every HTTP
method handled by the management policy, including `GET`. Installed plugins and plugins from
local folders remain available. Local status reads for cloudflared and AgentBridge remain
available. The built-in skills `eval_code` and `execute_command` reject requests before
starting a sandbox container.

The Microsoft Store delivers app updates. The dashboard skips release lookups and hides
its update banner and download link. [Microsoft Store policies](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

The dashboard also hides the partner cards on the home page (Kimi, Cheaper Inference and
OmniCopilot) and the Kimi Coding preset on the Combos page.

In the Store edition, automatic version lookups for Claude Code, GitHub Copilot CLI, and Codex CLI
require an active connection for the corresponding provider. OpenRouter provider statistics refresh
on demand, and startup model-catalog warmup skips the live AI Horde refresh. The dashboard and
documentation language selectors use packaged flags, and npm global-prefix detection disables npm's
update notifier.

#### Building the .msix

Once the workflow is on the repository's default branch, open **Actions → Build Microsoft Store MSIX → Run workflow**.
Copy the values from your app's **Product management → Product identity** page in Partner Center.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

After the run succeeds, download `omniroute-store-msix` from **Artifacts**. It contains the unsigned
x64 `.msix` and is retained for three days.

## Smoke Testing Packaged Build

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Auto-discovers the packaged binary in `electron/dist-electron/` for the current platform.
- Launches with isolated `HOME`/`APPDATA`/`XDG_*` directories so it doesn't touch developer data.
- Polls `http://127.0.0.1:20128/login` for HTTP 200 within 45 s.
- Watches stderr/stdout for fatal patterns (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server`, etc.).
- Waits 2 s of stable runtime after readiness, then issues SIGTERM and waits for the port to free.
- In CI, automatically passes `--no-sandbox --disable-gpu` (and `--disable-dev-shm-usage` on Linux).

Env overrides: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Code Signing

`electron/package.json` does **not** wire signing credentials directly. Pass them via env vars to `electron-builder`:

### macOS

```bash
export APPLE_ID=<email>
export APPLE_APP_SPECIFIC_PASSWORD=<password>
export APPLE_TEAM_ID=<id>
export CSC_LINK=path/to/cert.p12
export CSC_KEY_PASSWORD=<cert-password>
npm run electron:build:mac
```

### Windows

```bash
export CSC_LINK=path/to/cert.pfx
export CSC_KEY_PASSWORD=<cert-password>
npm run electron:build:win
```

### Linux

AppImage signing is optional — set `LINUX_GPG_KEY` if signing.

## Distribution

Artifacts land in `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

Releases are published to GitHub Releases (`cheaper-inference/OmniRoute`), which is also where `electron-updater` checks for new versions.

## Troubleshooting

| Symptom                                                         | Fix                                                                                                                                                     |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` after Electron major bump | better-sqlite3 v13 ships Node-API prebuilds — re-run `npm install` at the root and `prepare:bundle` (it verifies the prebuild for the current platform) |
| `ERR_DLOPEN_FAILED` for native module                           | Re-run `prepare:bundle` — it fails fast when the Node-API prebuild for the current platform is missing                                                  |
| Window appears blank on Linux                                   | Confirm Next.js server actually bound to PORT (check `[Server]` logs)                                                                                   |
| macOS notarization stalls                                       | Ensure `APPLE_*` vars are exported, not just in `.env`                                                                                                  |
| Windows SmartScreen warning                                     | Sign with EV cert, or users right-click → "Run anyway"                                                                                                  |
| Smoke test fails with port-in-use                               | Stop any local dev server on 20128 before running `electron:smoke:packaged`                                                                             |

## See Also

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- Source: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Helpers: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
