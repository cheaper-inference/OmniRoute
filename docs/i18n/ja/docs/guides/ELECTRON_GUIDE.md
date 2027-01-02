# Electron Desktop Guide (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **真実の情報源:** `electron/`ワークスペース

OmniRoute 、上に構築されたクロスプラットフォーム デスクトップ アプリ (Windows / macOS / Linux) を出荷します。**Electron 45** +**電子ビルダー 26.18** 。デスクトップ アプリは、 Next.jsスタンドアロン サーバーを子プロセスとして生成し、それに`BrowserWindow`を指定し、システム トレイ、自動アップデータ、 IPCブリッジ、およびゼロ構成のシークレット ブートストラップを追加します。

## 建築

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

## バージョン

`electron/package.json`から確認:

| パッケージ         | バージョン                                                                   |
| ------------------ | ---------------------------------------------------------------------------- |
| `electron`         | `^45.8.2`                                                                    |
| `electron-builder` | `^26.18.0`                                                                   |
| `electron-updater` | `^6.8.11`                                                                    |
| `better-sqlite3`   | root `^13.0.3` (ノード API は—事前ビルドしますが、 Electron再構築されません) |
| アプリのバージョン | `3.8.56`                                                                     |
| アプリID           | `online.omniroute.desktop`                                                   |
| 製品名             | `OmniRoute`                                                                  |

## スクリプト (ルート`package.json`)

| スクリプト                        | 目的                                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------ |
| `npm run electron:dev`            | Starts `npm run dev` + waits for `localhost:20128` + launches Electron                     |
| `npm run electron:build`          | Next.jsをビルドしてから、現在のOSに対して`electron-builder`を実行します。                  |
| `npm run electron:build:win`      | Windows NSISインストーラー+ポータブル (x64) をビルドします。                               |
| `npm run electron:build:mac`      | macOS DMG (インテル+ Apple Silicon) をビルドします                                         |
| `npm run electron:build:linux`    | Linux AppImage + DEB (x64 + arm64) をビルドします                                          |
| `npm run electron:smoke:packaged` | パッケージ化されたバイナリを起動し、 `/login`でHTTP 200 を調べてからシャットダウンします。 |

`electron/`ワークスペースでは、以下も公開されます。

- `npm run prepare:bundle` —は`scripts/build/prepare-electron-standalone.mjs`を実行します
- `npm run build:mac-x64` / `build:mac-arm64` —シングルアーチmacOSビルド
- `npm run pack` —ローカル テスト用のディレクトリのみのビルド (インストーラーなし)

## オプションのランタイム パック

デスクトップ ビルドでは、インストーラーと一緒にオプションのランタイム アーカイブを公開できます。インストールされたサーバー ペイロードには`optional-packs.index.json` ( WindowsおよびLinuxの`resources/app`の下) が含まれています。 `browser-runtime`エントリについては、 `packs[].tarball`読んでダウンロードします。**同じリリースのその正確なファイル名**。アーカイブ名にはSHA-256ダイジェストが含まれます。異なるビルドには異なるアーカイブが必要になる場合があります。ダウンロードしたファイル名は変更しないでください。

インストールされたアプリのインデックスと選択したアーカイブを 1 つのディレクトリにコピーし、同じリリースのCLI使用します。

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list`アーカイブ ファイル名ではなく、インストールと検証の状態を表示します。バンドルされたインデックスによってアーカイブが選択されます。インストールでは、抽出前にアーカイブ チェックサムを検証し、インストールされたパックを置き換える前にパッケージ チェックサムを検証します。ローカルファイルを読み取ります。不足しているアーカイブはダウンロードされません。インストール後にアプリケーションを再起動します。リリースに一致するアセットがない場合、そのリリースのアセットからオプション パックを利用することはできません。

## ディレクトリのレイアウト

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

`main.js`と`preload.js`はどちらも**CommonJS `.js`ファイル**、 TypeScriptはありません。レンダラ側の型指定は`electron/types.d.ts`にあります。

## IPCブリッジ (`preload.js`)

プリロードは、 `contextBridge`と`contextIsolation: true`および`nodeIntegration: false`を使用して、 `window.electronAPI`上のホワイトリストに登録されたAPIを公開します。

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

公開されたメソッド:

| レンダラ呼び出し                                                  | タイプ                         |
| ----------------------------------------------------------------- | ------------------------------ |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | 呼び出す                       |
| `openExternal(url)`                                               | 呼び出す                       |
| `getDataDir()`                                                    | 呼び出す                       |
| `restartServer()`                                                 | 呼び出す                       |
| `getAppVersion()`                                                 | 呼び出す                       |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | 呼び出す                       |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | 送信                           |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | 受け取る（ディスポーザを返す） |

受信ヘルパーは、**ディスポーザー機能**`removeAllListeners` —に依存するのではなく、 Reactコンポーネントが再マウントされるときのリスナーの蓄積を防ぎます。

## サーバーのライフサイクル

`main.js`ネイティブ モジュールのABIとシステム ノードの不一致を避けるために、 Electronノード ランタイムを使用してNext.jsスタンドアロン バンドルを直接生成します。

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

ハイライト:

- `waitForServer()`ウィンドウを表示する前に最大 30 秒間URLをポーリングします (コールド スタートでは空白の画面は表示されません)。
- `stdio: "pipe"` stdout/stderrをキャプチャします。準備完了フレーズ (`Ready` / `listening`) は、 IPCを介して`server-status: running`発行します。
- `before-quit`正常なSIGTERM (WALチェックポイント) を最大 5 秒待機してから、 SIGKILLを送信します。
- トレイのポート スイッチャー (`20128`、 `3000`、 `8080`) はサーバーを停止して再起動し、その後BrowserWindowをリロードします。

### 次の空きポート (オプトイン)

デフォルトでは、組み込みサーバーはポート`20128`を要求し、そこで停止します。 `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (再起動が必要な機能フラグ、デフォルトはオフ) を使用すると、ビジー状態の`20128`により、アプリは`20129`から`20133`を一度に 1 つずつ試行し、最初にバインドできるものを使用します。

- **フラグが読み取られる場所。** Electronメイン プロセスはCommonJSで、データベースまたはダッシュボードが存在する前にサーバーを起動するため、その環境 (プロセス環境`<DATA_DIR>/.env`または`<DATA_DIR>/server.env`からフラグを読み取ります。ダッシュボードのフラグのオーバーライドは、メイン プロセスによって読み取られません。環境変数を設定し、アプリを再起動します。パッケージ化されたアプリには zod 依存関係がないため、フラグ値とIPCイベントは`electron/lib/localServerStartup.js`で手動で検証されます (厳密な型、ポート範囲、制限されたコード、一致するトークン)。
- **確認されたバインドのみがカウントされます。**サーバー ラッパー (`server-ws.mjs`) は、プライベートIPCチャネル経由で`listening`または listen エラーをシェルに報告し、シェルが環境 (`OMNIROUTE_EMBEDDED_BIND_TOKEN`) を通過する試行ごとのトークンでタグ付けされます。シェルは、アクティブな子によって`EADDRINUSE`が報告され、その子の終了後にのみ次のポートに移動します。 `20128`で`200`に応答する別のプログラムは何も許可しません。ウィンドウURL、トレイ、 `port-changed`、 `server-status`、 `get-app-info` 、およびサーバーの`PORT`/`OMNIROUTE_PORT`はすべて、アクティブな子が確認した (ヘルス チェックに合格した) ポートに従います。
- **範囲。**デフォルトのポートのみを使用するローカル グラフィカル モード。明示的な`PORT`または`OMNIROUTE_PORT`、分割`API_PORT`/`DASHBOARD_PORT`、リモート サーバー、dev モード、およびヘッドレス モードでは、単一ポートの起動が維持されます。再起動すると、トレイ ポート スイッチャーは確認されたポートを使用し続け、再度検索することはありません。ランダムポートのフォールバックはありません。
- **すべてのポートがビジー状態の場合**(または`EACCES`などの別の理由でバインドが失敗した場合)、アプリはエラー ボックスを表示し、ウィンドウを開く代わりに終了します。
- **レガシーバンドル。** `server-ws.mjs`がそのバインドを報告しないバンドル (古いビルド、または裸の`server.js`) はポートを確認できないため、検索はオフのままで、起動はレガシーなものになります。

## ゼロ構成のシークレットブートストラップ

最初の起動時に、メイン プロセスが不足しているシークレットを自動生成して保持します。

| 秘密                     | ソース                                                                                    |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                  |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (暗号化された認証情報がすでに存在する場合は拒否) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                  |

`<DATA_DIR>/server.env`に固執しました。 `DATA_DIR`次のように解決されます。

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute`または`~/.omniroute`
- macOS: `~/.omniroute`

## 環境ファイルの検索

サーバーを生成する前に、メインプロセス (`readEnvFile()`の`electron/lib/envFileRules.js`) は**1つ**`.env`ファイル: 最初に存在するファイル。

1. `$DATA_DIR/.env`、アプリが起動された環境で`DATA_DIR`が設定されている場合。
2. `<resolved DATA_DIR>/.env`。上記と同じデフォルトを使用します。 Windowsでは`%APPDATA%\omniroute\.env`、 `$XDG_CONFIG_HOME/omniroute/.env`およびLinuxでは`~/.omniroute/.env`またはmacOS。
3. プロセス作業ディレクトリ内の`.env` (アプリを開いたフォルダー)。

最初の 2 つはすべての変数を設定できます。 3 番目はコマンド ラインと同じルールに従います。設定できるのは、 `REQUIRE_API_KEY` (オンにする)、 `LANG`、 `LANGUAGE`、 `LC_ALL`、 `LC_MESSAGES`、 `TZ`、 `NO_COLOR`、および`FORCE_COLOR`のみです。他の行がある場合は、メッセージに行の名前が表示され、移動先のファイルが表示されます。ヘッドレス モードでは、名前はログにのみ記録されます。行の 1 つが`DATA_DIR`である場合は、そのフォルダーのフル パスを新しいファイルに書き込みます。

メインプロセスは、選択したファイルのみを読み取ります。後の候補はマージされません。その後、サーバー環境は次の優先順位 (最も高いものから順) で構築されます。

1. Electronプロセス環境 (アプリを起動したものから継承された変数)。
2. 選択した`.env`ファイル。
3. `<DATA_DIR>/server.env` (上記のブートストラップ シークレット)。

空の値が下位レベルの値に置き換わることはありません。そのため、 `.env.example`のコピー内の`JWT_SECRET=`、保存されたシークレットを使用したままにします。

プロセス環境はアプリの起動時にキャプチャされるため、アプリの実行中 (ウィンドウを閉じた後にトレイにある間を含む) に設定されたシステム環境変数またはユーザー環境変数は、アプリが完全に終了して再起動されるまでサーバーに到達しません。 `CONTEXT_LENGTH_<PROVIDER>`などのランタイム ノブの場合 ( [「環境変数: プロバイダーごとのコンテキストの長さ](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider)」を参照)、 `.env`ファイルを優先し、完全に終了します (トレイ、**やめる**)して再起動します。

## ウィンドウ＆トレイ

- `BrowserWindow`: 1400 × 900 (最小 1024 × 700)、 `backgroundColor: "#0a0a0a"`。
- macOS: `titleBarStyle: "hiddenInset"`、 `{ x: 16, y: 16 }`の信号機。
- Windows/Linux: ネイティブのタイトルバー。
- 閉じるボタンはトレイに最小化します。トレイメニューには**OmniRouteを開く**、**ダッシュボードを開く**(外部ブラウザ)、**サーバーポート**サブメニュー、**アップデートをチェックする**、**やめる**。

### 窓なしで走る

`--headless`を使用してアプリを起動し、ウィンドウやトレイ アイコンなしでサーバーを実行します。ブラウザーは開きません。 `http://127.0.0.1:20128`でダッシュボードを開きます。 `OMNIROUTE_HEADLESS=true`ダッシュボードもオフにします ( [「ヘッドレス モード](./HEADLESS.md)」を参照)。

- **正確に`true`書きます。**サーバーとCLI、 `1`、 `yes`および`on`も受け入れます。アプリでは、これらの値により`{"error":"dashboard disabled (headless)"}`、 `404`のウィンドウが開きます。
- **アプリを起動する環境に設定します。** `.env`ファイルはサーバーには到達しますが、ウィンドウには到達しないため、 `true`使用した場合でも同じエラーが表示されます。
- **動作していることを確認するには、** `http://127.0.0.1:20128/api/monitoring/health`を開きます。アプリを再度起動しても何も表示されません。
- **それを止めるには、**アプリを起動した端末を使用します。トレイがなければ何もありません**やめる**メニューにアクセスすると、サーバーの準備ができたら、アプリはそこに`Press Ctrl+C to terminate the process.`を出力します。

## コンテンツセキュリティポリシー

`session.defaultSession.webRequest.onHeadersReceived`経由で設定します。注目すべきディレクティブ:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- 開発モードでは`'unsafe-eval'` `script-src`にのみ追加されます

## 自動更新

`electron-updater` GitHubプロバイダー (`cheaper-inference/OmniRoute`) とともに使用します。

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- `update-status` IPC経由でレンダラーに転送されるイベント: `checking`、 `available`、 `not-available`、 `downloading` ( `percent`を使用)、 `downloaded`、 `error`
- `installUpdate()`サーバーを強制終了してから`autoUpdater.quitAndInstall()`を呼び出します
- 開発モード (`!app.isPackaged`) ではスキップされます

## パイプラインの構築

1. `npm run build` → Next.js `.next/standalone`内のスタンドアロン。
2. `prepare-electron-standalone.mjs` → `.next/electron-standalone`に再ステージングされ、バンドルが再配置可能になるように`server.js` + `required-server-files.json`内の絶対パスを書き換えます。
3. `electron-builder`パッケージ`main.js`、 `preload.js`、 `node_modules`、および`extraResources: { ../.next/electron-standalone → app }`。

### ライフサイクル スクリプトを無効にしてインストールする

`electron/`で`npm ci --ignore-scripts`実行します。デスクトップ ロックファイルには承認されたインストール フックがありません。リリース ワークフローでは、共有スタンドアロンとランナーごとのフォールバックに同じスクリプト不要のルート インストールを使用し、パッケージ化する前にプラットフォーム オプションをハイドレートします。

`prepare:bundle`ステージングされた`better-sqlite3`パッケージとホスト用の Node-API プリビルドが必要です。クロスパッケージの場合は、インストーラーのターゲットと一致するように`ELECTRON_TARGET_PLATFORM`と`ELECTRON_TARGET_ARCHS`を設定します。 Linuxリリースでは、 `linux`と`x64,arm64`を使用して両方の glibc プリビルドをチェックします。

### ビルドターゲット

| OS      | ターゲット                                          |
| ------- | --------------------------------------------------- |
| Windows | NSISインストーラー+ポータブル (x64)                 |
| macOS   | DMG (インテル+ arm64、アプリケーションへのドラッグ) |
| Linux   | AppImage + DEB (x64 + arm64)                        |

NSIS設定: `oneClick: false`、ユーザーがインストール ディレクトリを選択し、デスクトップとスタート メニューのショートカットを作成できるようにします。

### Microsoftストア版

Windows上に x64 MSIXをビルドします。パートナー センターでアプリを予約した後、アプリの ID の詳細からパッケージ ID 名、発行者の識別名、および発行者の表示名をコピーします。 root とElectron依存関係がインストールされている状態で、 PowerShellのリポジトリ ルートからこれらのコマンドを実行します。

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

Store ビルドはスタンドアロン バンドルをステージングし、 `.msix`を`.build/electron-store/`に書き込みます。署名証明書が提供されなかった場合、ストアは送信されたパッケージに署名します。 `node scripts/build/generate-appx-tiles.mjs`でアプリアイコンを変更した後、タイル画像を再生成します。

ストア パッケージにより、このエディションは自動的に有効になります。通常のデスクトップ ビルドでストア制限を適用するには、起動前にElectronメイン プロセス環境で`OMNIROUTE_STORE_EDITION=1`または`true`を設定します。メインプロセスは、組み込みサーバーのエディションを設定します。サーバーを単独で実行する場合にのみ、このフラグに`.env`または`server.env`使用してください。

Store エディションでは、デスクトップの自動起動、 MITMおよびトラフィック傍受制御、管理された Cloudflared トンネル (バイナリのダウンロードと起動)、およびTailscaleインストーラーが無効になります。 ngrokおよびすでにインストールされているTailscaleクライアントは引き続き使用できます。これは、 `/api/services`の下にある組み込みサービス ハンドラーへのすべてのリクエストをブロックし、組み込みサービスの自動起動をスキップし、格納されているモデルを使用不可としてマークします。また、 `/api/local` (ローカル サービス ランチャー)、 `/api/vnc-session`、および`/api/system/version`での突然変異もブロックします。

Store エディションは、 `POST /api/plugins/marketplace/install`を介したプラグイン マーケットプレイスのインストールをブロックし、 `GET`を含む管理ポリシーによって処理されるすべてのHTTPメソッドの`/api/version-manager/check-update`でのCLIProxyAPI更新ルックアップをブロックします。インストールされたプラグインとローカル フォルダーからのプラグインは引き続き使用できます。 Cloudflared およびAgentBridgeのローカル ステータス読み取りは引き続き利用可能です。組み込みスキル`eval_code`および`execute_command`サンドボックス コンテナーを開始する前にリクエストを拒否します。

コントロールが無効になっている場合、ダッシュボードには「 Microsoft Store エディションでは使用できません」と表示されます。アクションを失敗させる代わりに。この通知は、 Antigravity MITMカード、 CloudflareトンネルおよびTailscaleインストール アクション、Agent Bridge、Traffic Inspector および組み込みサービスのページ、およびスキル サンドボックスに表示されます。

Microsoftストアはアプリのアップデートを配信します。ダッシュボードはリリースの検索をスキップし、更新バナーとダウンロード リンクを非表示にします。 [Microsoftストアポリシー](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

ダッシュボードでは、ホームページのパートナー カード (Kimi、安価な推論、およびOmniCopilot) とコンボ ページのKimiコーディング プリセットも非表示になります。

Store エディションでは、 Claudeコード、 GitHub Copilot CLI、およびCodex CLIの自動バージョン検索には、対応するプロバイダーへのアクティブな接続が必要です。 OpenRouterプロバイダー統計はオンデマンドで更新され、スタートアップ モデル カタログ ウォームアップはライブAI Horde 更新をスキップします。ダッシュボードとドキュメントの言語セレクターはパッケージ化されたフラグを使用し、npm グローバル プレフィックス検出により npm の更新通知機能が無効になります。

#### .msix のビルド

ワークフローがリポジトリのデフォルト ブランチに配置されたら、**アクション→ビルドMicrosoftストアMSIX →ワークフローの実行**。アプリの値をコピーします。**製品管理→プロダクトアイデンティティ**パートナー センターのページ。

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

実行が成功したら、次から`omniroute-store-msix`をダウンロードします。**アーティファクト**。これには署名されていない x64 `.msix`が含まれており、3 日間保持されます。

## 煙テストのパッケージ化されたビルド

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- 現在のプラットフォーム用の`electron/dist-electron/`にパッケージ化されたバイナリを自動検出します。
- 分離された`HOME`/`APPDATA`/`XDG_*`ディレクトリで起動するため、開発者のデータには影響しません。
- 45 秒以内に`http://127.0.0.1:20128/login`でHTTP 200 をポーリングします。
- stderr/stdoutで致命的なパターン (`Cannot find module`、 `MODULE_NOT_FOUND`、 `ERR_DLOPEN_FAILED`、 `Failed to start server`など) を監視します。
- 準備が整った後、安定したランタイムを 2 秒待機してから、 SIGTERMを発行してポートが解放されるのを待ちます。
- CIでは、 `--no-sandbox --disable-gpu` (およびLinux上の`--disable-dev-shm-usage` ) を自動的に渡します。

環境オーバーライド: `ELECTRON_SMOKE_APP_EXECUTABLE`、 `ELECTRON_SMOKE_URL`、 `ELECTRON_SMOKE_TIMEOUT_MS`、 `ELECTRON_SMOKE_SETTLE_MS`、 `ELECTRON_SMOKE_DATA_DIR`、 `ELECTRON_SMOKE_KEEP_DATA`、 `ELECTRON_SMOKE_STREAM_LOGS`。

## コードサイニング

`electron/package.json`行います**ない**署名資格情報を直接送信します。これらを env vars 経由で`electron-builder`に渡します。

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

AppImage署名はオプションです。署名する場合は—設定し、 `LINUX_GPG_KEY`を設定します。

## 分布

アーティファクトが`electron/dist-electron/`に着陸します:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

リリースはGitHubリリース (`cheaper-inference/OmniRoute`) に公開され、 `electron-updater`新しいバージョンをチェックする場所でもあります。

## トラブルシューティング

| 症状                                                            | 修理                                                                                                                                                                          |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Electronメジャーバンプ後の`Cannot find module 'better-sqlite3'` | better-sqlite3 v13 には Node-API プレビルドが同梱されています。 —ルートおよび`prepare:bundle`で`npm install`を再実行します (現在のプラットフォームのプレビルドを検証します)。 |
| ネイティブモジュールの`ERR_DLOPEN_FAILED`                       | `prepare:bundle` —を再実行すると、現在のプラットフォーム用の Node-API プリビルドが見つからない場合、すぐに失敗します。                                                        |
| Linuxでウィンドウが空白で表示される                             | Next.jsサーバーが実際にPORTにバインドされていることを確認します ( `[Server]`ログを確認します)。                                                                               |
| macOS公証が停滞                                                 | `.env`だけでなく、 `APPLE_*`変数もエクスポートされるようにする                                                                                                                |
| Windows SmartScreen警告                                         | EV cert で署名するか、ユーザーが→右クリックして「とにかく実行」                                                                                                               |
| 使用中のポートでスモーク テストが失敗する                       | `electron:smoke:packaged`を実行する前に、20128 上のローカル開発サーバーを停止します。                                                                                         |

## 関連項目

- [SETUP_GUIDE](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST](../ops/RELEASE_CHECKLIST.md)
- ソース: `electron/main.js`、 `electron/preload.js`、 `electron/package.json`
- ヘルパー: `scripts/build/prepare-electron-standalone.mjs`、 `scripts/dev/smoke-electron-packaged.mjs`
