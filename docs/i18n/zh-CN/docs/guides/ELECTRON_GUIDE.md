# Electron Desktop Guide (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **事实来源：** `electron/`工作区

OmniRoute提供了一个跨平台桌面应用程序 (Windows / macOS / Linux)**Electron 45** +**电子构建器 26.18** 。桌面应用程序将Next.js独立服务器作为子进程生成，将`BrowserWindow`指向它，并添加系统托盘、自动更新程序、 IPC桥和零配置秘密引导程序。

## 建筑学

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

## 版本

经`electron/package.json`确认：

| 包裹               | 版本                                              |
| ------------------ | ------------------------------------------------- |
| `electron`         | `^45.8.2`                                         |
| `electron-builder` | `^26.18.0`                                        |
| `electron-updater` | `^6.8.11`                                         |
| `better-sqlite3`   | root `^13.0.3` （Node-API 预构建—无Electron重建） |
| 应用程序版本       | `3.8.56`                                          |
| 应用程序编号       | `online.omniroute.desktop`                        |
| 产品名称           | `OmniRoute`                                       |

## 脚本（根`package.json`）

| 脚本                              | 目的                                                      |
| --------------------------------- | --------------------------------------------------------- |
| `npm run electron:dev`            | 启动`npm run dev` +等待`localhost:20128` +启动Electron    |
| `npm run electron:build`          | 构建Next.js然后为当前OS运行`electron-builder`             |
| `npm run electron:build:win`      | 构建Windows NSIS安装程序+便携式 (x64)                     |
| `npm run electron:build:mac`      | 构建macOS DMG （Intel + Apple Silicon）                   |
| `npm run electron:build:linux`    | 构建Linux AppImage + DEB (x64 + arm64)                    |
| `npm run electron:smoke:packaged` | 启动打包的二进制文件并探测`/login` for HTTP 200，然后关闭 |

`electron/`工作区还公开：

- `npm run prepare:bundle` —运行`scripts/build/prepare-electron-standalone.mjs`
- `npm run build:mac-x64` / `build:mac-arm64` —单架构macOS构建
- `npm run pack` —仅目录构建用于本地测试（无安装程序）

## 可选的运行时包

桌面版本可以与安装程序一起发布可选的运行时存档。安装的服务器负载包含`optional-packs.index.json` （在Windows和Linux上的`resources/app`下）。对于`browser-runtime`条目，请阅读`packs[].tarball`并下载**来自同一版本的确切文件名**。存档名称包含SHA-256摘要；不同的构建可能需要不同的档案。保持下载的文件名不变。

将已安装应用程序的索引和选定的存档复制到一个目录中，然后使用同一版本中的CLI ：

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list`显示安装和验证状态，而不是存档文件名。捆绑索引选择存档。安装会在提取之前验证其存档校验和，并在替换已安装的包之前验证其包校验和。它读取本地文件；它不会下载丢失的档案。安装后重新启动应用程序。如果该版本没有匹配的资产，则无法通过该版本的资产使用可选包。

## 目录布局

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

`main.js`和`preload.js`都是**CommonJS `.js`文件**，不是TypeScript。渲染器端类型位于`electron/types.d.ts`中。

## IPC桥（`preload.js`）

预加载使用`contextBridge`以及`contextIsolation: true`和`nodeIntegration: false`在`window.electronAPI`上公开列入白名单的API 。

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
    "get-app-version",
  ],
  send: ["window-minimize", "window-maximize", "window-close"],
  receive: ["server-status", "port-changed", "update-status"],
};
```

暴露方法：

| 渲染器调用                                                        | 类型               |
| ----------------------------------------------------------------- | ------------------ |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | 调用               |
| `openExternal(url)`                                               | 调用               |
| `getDataDir()`                                                    | 调用               |
| `restartServer()`                                                 | 调用               |
| `getAppVersion()`                                                 | 调用               |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | 调用               |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | 发送               |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | 接收（返回处理器） |

接收助手返回一个**处理器功能**这可以防止React组件重新安装时监听器累积，而不是依赖`removeAllListeners` — 。

## 服务器生命周期

`main.js`直接与Electron Node 运行时生成Next.js独立包，以避免本机模块ABI与系统 Node 不匹配：

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

亮点：

- `waitForServer()`在显示窗口之前轮询URL长达 30 秒（冷启动时不会出现空白屏幕）。
- `stdio: "pipe"`捕获stdout/stderr；就绪短语（`Ready` / `listening`）通过IPC发出`server-status: running` 。
- `before-quit`等待最多 5 秒以获取正常的SIGTERM （WAL检查点），然后发送SIGKILL。
- 托盘中的端口切换器（`20128`、 `3000`、 `8080`）停止并重新启动服务器，然后重新加载BrowserWindow。

### 下一个免费端口（选择加入）

默认情况下，嵌入式服务器请求端口`20128`并停止在那里。使用`ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` （需要重新启动的功能标志，默认关闭），繁忙的`20128`使应用程序尝试`20129`到`20133`，一次一个，并使用它可以绑定的第一个。

- **读取标志的地方。** Electron主进程是CommonJS并在任何数据库或仪表板存在之前启动服务器，因此它从其环境中读取标志：进程环境`<DATA_DIR>/.env`或`<DATA_DIR>/server.env`。主进程不会读取仪表板覆盖的标志；设置环境变量并重新启动应用程序。打包的应用程序没有 zod 依赖项，因此标志值和IPC事件在`electron/lib/localServerStartup.js`中手动验证（严格类型、端口范围、有界代码、匹配令牌）。
- **只有确认的绑定才算数。**服务器包装器 (`server-ws.mjs`) 通过专用IPC通道向 shell 报告`listening`或侦听错误，并使用 shell 通过环境 (`OMNIROUTE_EMBEDDED_BIND_TOKEN`) 传递的每次尝试令牌进行标记。只有在活动子进程报告`EADDRINUSE`并且该子进程退出后，shell 才会移动到下一个端口。另一个在`20128`上回答`200`程序从不授权任何东西：窗口URL、托盘、 `port-changed`、 `server-status`、 `get-app-info`和服务器的`PORT`/`OMNIROUTE_PORT`都遵循活动子进程确认的端口（并通过了其健康检查）。
- **范围。**仅具有默认端口的本地图形模式。显式`PORT`或`OMNIROUTE_PORT`、拆分`API_PORT`/`DASHBOARD_PORT`、远程服务器、开发模式和无头模式保持单端口启动。重新启动，托盘端口切换器将继续使用已确认的端口，不再搜索。没有随机端口回退。
- **当每个港口都繁忙时**（或者绑定因其他原因（例如`EACCES`）失败）应用程序显示错误框并退出而不是打开窗口。
- **旧版捆绑包。** `server-ws.mjs`不报告其绑定的包（较旧的版本或裸`server.js`）无法确认端口，因此搜索保持关闭状态，并且启动是旧版本。

## 零配置秘密引导程序

首次启动时，主进程会自动生成并保留丢失的秘密：

| 秘密                     | 来源                                                                  |
| ------------------------ | --------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                              |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` （如果加密信用已存在则拒绝） |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                              |

坚持`<DATA_DIR>/server.env`。 `DATA_DIR`决定：

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute`或`~/.omniroute`
- macOS: `~/.omniroute`

## 环境文件查找

在生成服务器之前，主进程（ `electron/lib/envFileRules.js`中的`readEnvFile()` ）选择**一**`.env`文件：第一个存在的文件。

1. `$DATA_DIR/.env`，当`DATA_DIR`在应用程序启动的环境中设置时。
2. `<resolved DATA_DIR>/.env`，使用与上面相同的默认值： `%APPDATA%\omniroute\.env` on Windows， `$XDG_CONFIG_HOME/omniroute/.env`或`~/.omniroute/.env` on Linux和macOS。
3. `.env`位于进程工作目录中，即打开应用程序的文件夹。

前两个可以设置每个变量。第三个遵循与命令行相同的规则：它只能设置`REQUIRE_API_KEY` （将其打开）、 `LANG`、 `LANGUAGE`、 `LC_ALL`、 `LC_MESSAGES`、 `TZ`、 `NO_COLOR`和`FORCE_COLOR`。当它有其他行时，一条消息会为它们命名并显示要将它们移动到的文件。在无头模式下，名称仅记录到日志中。如果其中一行是`DATA_DIR`，请在新文件中写入该文件夹的完整路径。

主进程只读取它选择的文件；后来的候选者不会被合并。然后按照以下优先级构建服务器环境（最高的优先）：

1. Electron进程环境（从启动应用程序的任何环境继承的变量）。
2. 选定的`.env`文件。
3. `<DATA_DIR>/server.env` （上面的引导程序秘密）。

空值永远不会替换较低级别的值，因此`.env.example`副本中的`JWT_SECRET=`会保留正在使用的已保存秘密。

应用程序启动时会捕获进程环境，因此应用程序运行时（包括窗口关闭后位于托盘中时）设置的系统或用户环境变量在应用程序完全退出并重新启动之前不会到达服务器。对于诸如`CONTEXT_LENGTH_<PROVIDER>`之类的运行时旋钮（请参阅[环境变量：每个提供程序上下文长度](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider)），更喜欢`.env`文件，然后完全退出（托盘，**辞职**）并重新启动。

## 窗口和托盘

- `BrowserWindow`：1400 × 900（最少 1024 × 700）， `backgroundColor: "#0a0a0a"`。
- macOS: `titleBarStyle: "hiddenInset"`，红绿灯位于`{ x: 16, y: 16 }`。
- Windows/Linux：原生标题栏。
- 关闭按钮最小化到托盘；托盘菜单有**打开OmniRoute** ,**打开仪表板**（外部浏览器），**服务器端口**子菜单，**检查更新**,**辞职**。

### 没有窗户的情况下运行

使用`--headless`启动应用程序以运行其服务器，没有窗口，也没有托盘图标。它不会为您打开浏览器：在`http://127.0.0.1:20128`打开仪表板。 `OMNIROUTE_HEADLESS=true`还会关闭仪表板（请参阅[无头模式](./HEADLESS.md)）。

- **准确地写成`true`。**服务器和CLI也接受`1`、 `yes`和`on`。在应用程序中，这些值会打开`{"error":"dashboard disabled (headless)"}`和`404`上的窗口。
- **将其设置在应用程序启动的环境中。** `.env`文件到达服务器但未到达窗口，因此即使使用`true`也会出现相同的错误。
- **要检查它是否正在运行，**打开`http://127.0.0.1:20128/api/monitoring/health`.再次启动应用程序没有显示任何内容。
- **为了阻止它，**使用启动应用程序的终端。没有托盘就没有**辞职**菜单，当服务器准备就绪时，应用程序会在那里打印`Press Ctrl+C to terminate the process.`。

## 内容安全政策

通过`session.defaultSession.webRequest.onHeadersReceived`设置。值得注意的指令：

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Dev模式仅将`'unsafe-eval'`添加到`script-src`

## 自动更新

`electron-updater`与GitHub提供程序 (`cheaper-inference/OmniRoute`) 结合使用。

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- 通过`update-status` IPC转发到渲染器的事件： `checking`、 `available`、 `not-available`、 `downloading` （使用`percent`）、 `downloaded`、 `error`
- `installUpdate()`杀死服务器然后调用`autoUpdater.quitAndInstall()`
- 在开发模式下跳过 (`!app.isPackaged`)

## 建设管道

1. `npm run build` → Next.js独立于`.next/standalone`中。
2. `prepare-electron-standalone.mjs` →重新进入`.next/electron-standalone`并重写`server.js` + `required-server-files.json`内的绝对路径，以便捆绑包可重新定位。
3. `electron-builder`包`main.js`、 `preload.js`、 `node_modules`和`extraResources: { ../.next/electron-standalone → app }`。

### 在禁用生命周期脚本的情况下安装

在`electron/`中运行`npm ci --ignore-scripts` 。桌面锁定文件没有批准的安装挂钩。发布工作流程使用相同的无脚本根安装来进行共享独立和每个运行程序的回退，然后在打包之前水化平台选项。

`prepare:bundle`需要暂存的`better-sqlite3`包和主机的 Node-API 预构建。对于交叉打包，设置`ELECTRON_TARGET_PLATFORM`和`ELECTRON_TARGET_ARCHS`以匹配安装程序目标。 Linux版本使用`linux`和`x64,arm64`来检查 glibc 预构建。

### 建立目标

| OS      | 目标                                |
| ------- | ----------------------------------- |
| Windows | NSIS安装程序+便携式 (x64)           |
| macOS   | DMG （Intel + arm64，拖至应用程序） |
| Linux   | AppImage + DEB （x64 + arm64）      |

NSIS设置： `oneClick: false`，让用户选择安装目录，创建桌面和开始菜单快捷方式。

### Microsoft商店版

在Windows上构建 x64 MSIX 。在合作伙伴中心预留应用程序后，从应用程序的身份详细信息中复制程序包身份名称、发布者可分辨名称和发布者显示名称。安装 root 和Electron依赖项后，从PowerShell中的存储库根运行这些命令。

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

Store 构建暂存独立包并将`.msix`写入`.build/electron-store/`。当未提供签名证书时，商店对提交的包进行签名。使用`node scripts/build/generate-appx-tiles.mjs`更改应用程序图标后重新生成图块图像。

商店包自动启用此版本。要在常规桌面构建中行使存储限制，请在启动前在Electron主进程环境中设置`OMNIROUTE_STORE_EDITION=1`或`true` 。主进程为其嵌入式服务器设置版本。仅当服务器单独运行时，才使用`.env`或`server.env`作为此标志。

商店版本禁用桌面自动启动、 MITM和流量拦截控制、托管 cloudflared 隧道（二进制下载和启动）以及Tailscale安装程序。已安装的ngrok和Tailscale客户端保持可用。它阻止对`/api/services`下的嵌入式服务处理程序的所有请求，跳过嵌入式服务自动启动，并将其存储的模型标记为不可用。它还阻止`/api/local` （本地服务启动器）、 `/api/vnc-session`和`/api/system/version`下的突变。

Store 版本阻止插件市场通过`POST /api/plugins/marketplace/install`安装，并阻止管理策略处理的每个HTTP方法（包括`GET`在`/api/version-manager/check-update`上进行CLIProxyAPI更新查找。已安装的插件和本地文件夹中的插件仍然可用。 cloudflared 和AgentBridge的本地状态读取仍然可用。内置技能`eval_code`和`execute_command`在启动沙箱容器之前拒绝请求。

如果控件被禁用，仪表板将显示“在Microsoft Store 版本中不可用”。而不是让行动失败。该通知显示在Antigravity MITM卡、 Cloudflare隧道和Tailscale安装操作、代理桥、流量检查器和嵌入式服务页面以及技能沙箱上。

Microsoft商店提供应用程序更新。仪表板跳过版本查找并隐藏其更新横幅和下载链接。 [Microsoft店铺政策](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

仪表板还隐藏了主页上的合作伙伴卡（Kimi、 Cheaper Inference 和OmniCopilot）以及组合页面上的Kimi编码预设。

在 Store 版本中， Claude Code、 GitHub Copilot CLI和Codex CLI的自动版本查找需要相应提供者的活动连接。 OpenRouter提供程序统计数据按需刷新，启动模型目录预热会跳过实时AI Horde 刷新。仪表板和文档语言选择器使用打包标志，并且 npm 全局前缀检测禁用 npm 的更新通知程序。

#### 构建 .msix

一旦工作流程位于存储库的默认分支上，请打开**操作→构建Microsoft存储MSIX →运行工作流程**。从您的应用程序复制值**产品管理→产品标识**合作伙伴中心页面。

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

运行成功后，从以下地址下载`omniroute-store-msix`**文物**。它包含未签名的 x64 `.msix`并保留三天。

## 烟雾测试打包构建

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- 自动发现当前平台的`electron/dist-electron/`中打包的二进制文件。
- 使用隔离的`HOME`/`APPDATA`/`XDG_*`目录启动，因此不会触及开发人员数据。
- 在 45 秒内轮询`http://127.0.0.1:20128/login`以获得HTTP 200。
- 监视stderr/stdout的致命模式（`Cannot find module`、 `MODULE_NOT_FOUND`、 `ERR_DLOPEN_FAILED`、 `Failed to start server`等）。
- 准备就绪后等待 2 秒的稳定运行时间，然后发出SIGTERM并等待端口释放。
- 在CI中，自动传递`--no-sandbox --disable-gpu` （以及`--disable-dev-shm-usage`上的Linux）。

环境覆盖： `ELECTRON_SMOKE_APP_EXECUTABLE`、 `ELECTRON_SMOKE_URL`、 `ELECTRON_SMOKE_TIMEOUT_MS`、 `ELECTRON_SMOKE_SETTLE_MS`、 `ELECTRON_SMOKE_DATA_DIR`、 `ELECTRON_SMOKE_KEEP_DATA`、 `ELECTRON_SMOKE_STREAM_LOGS`。

## 代码签名

`electron/package.json`确实**不是**直接电汇签名凭据。通过环境变量将它们传递给`electron-builder`：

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

AppImage签名是可选的—如果签名则设置`LINUX_GPG_KEY`。

## 分配

文物登陆`electron/dist-electron/`：

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

版本发布到GitHub版本 (`cheaper-inference/OmniRoute`)，这也是`electron-updater`检查新版本的地方。

## 故障排除

| 症状                                                      | 使固定                                                                                                         |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Electron重大碰撞后的`Cannot find module 'better-sqlite3'` | better-sqlite3 v13 附带 Node-API 预构建—在根和`prepare:bundle`重新运行`npm install` （它验证当前平台的预构建） |
| `ERR_DLOPEN_FAILED`用于本机模块                           | 重新运行`prepare:bundle` —当当前平台的 Node-API 预构建丢失时，它会快速失败                                     |
| Linux上的窗口显示为空白                                   | 确认Next.js服务器实际绑定到PORT （检查`[Server]`日志）                                                         |
| macOS公证停滞                                             | 确保`APPLE_*`变量被导出，而不仅仅是在`.env`中                                                                  |
| Windows SmartScreen警告                                   | 使用EV证书签名，或者用户右键单击→ “仍然运行”                                                                   |
| 端口使用中烟雾测试失败                                    | 在运行`electron:smoke:packaged`之前停止 20128 上的任何本地开发服务器                                           |

## 参见

- [SETUP_GUIDE](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST](../ops/RELEASE_CHECKLIST.md)
- 资料来源： `electron/main.js`、 `electron/preload.js`、 `electron/package.json`
- 帮助者： `scripts/build/prepare-electron-standalone.mjs`、 `scripts/dev/smoke-electron-packaged.mjs`
