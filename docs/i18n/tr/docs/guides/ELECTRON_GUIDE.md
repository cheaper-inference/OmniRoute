# Electron Desktop Guide (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **Gerçeğin kaynağı:** `electron/` çalışma alanı

OmniRoute platformlar arası bir masaüstü uygulamasını (Windows / macOS / Linux) temel alarak sunuyor**Electron 45** +** elektron oluşturucu 26.18** . Masaüstü uygulaması Next.js bağımsız sunucusunu bir alt süreç olarak oluşturur, ona bir `BrowserWindow` işaret eder ve bir sistem tepsisi, otomatik güncelleyici, IPC köprüsü ve sıfır yapılandırmalı gizli önyükleme ekler.

## Mimarlık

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

## Sürümler

`electron/package.json` onaylandı:

| Paket              | Sürüm                                                                        |
| ------------------ | ---------------------------------------------------------------------------- |
| `electron`         | `^45.8.2`                                                                    |
| `electron-builder` | `^26.18.0`                                                                   |
| `electron-updater` | `^6.8.11`                                                                    |
| `better-sqlite3`   | root `^13.0.3` (Node-API — önceden oluşturur, Electron yeniden oluşturulmaz) |
| Uygulama sürümü    | `3.8.56`                                                                     |
| Uygulama kimliği   | `online.omniroute.desktop`                                                   |
| Ürün adı           | `OmniRoute`                                                                  |

## Komut dosyaları (kök `package.json`)

| Senaryo                           | Amaç                                                                                      |
| --------------------------------- | ----------------------------------------------------------------------------------------- |
| `npm run electron:dev`            | `npm run dev` başlatır + bekler `localhost:20128` + Electron                              |
| `npm run electron:build`          | Next.js oluşturur ve ardından mevcut OS için `electron-builder` çalıştırır                |
| `npm run electron:build:win`      | Windows NSIS yükleyicisini oluşturur + taşınabilir (x64)                                  |
| `npm run electron:build:mac`      | macOS DMG (Intel + Apple Silicon) oluşturur                                               |
| `npm run electron:build:linux`    | Linux AppImage + DEB (x64 + arm64) oluşturur                                              |
| `npm run electron:smoke:packaged` | Paketlenmiş ikili programı başlatır ve HTTP 200 için `/login` araştırır, ardından kapanır |

`electron/` çalışma alanı ayrıca şunları da ortaya çıkarır:

- `npm run prepare:bundle` — `scripts/build/prepare-electron-standalone.mjs` çalıştırır
- `npm run build:mac-x64` / `build:mac-arm64` — tek kemerli macOS yapıları
- `npm run pack` — yerel test için yalnızca dizin yapısı (yükleyici yok)

## İsteğe bağlı çalışma zamanı paketleri

Masaüstü yapıları, yükleyicileriyle birlikte isteğe bağlı çalışma zamanı arşivleri yayınlayabilir. Kurulu sunucu verisi `optional-packs.index.json` içerir ( Windows ve Linux `resources/app` altında). `browser-runtime` girişi için `packs[].tarball` okuyun ve indirin** aynı sürümdeki tam dosya adı** . Arşiv adları bir SHA-256 özeti içerir; farklı yapılar farklı arşivler gerektirebilir. İndirilen dosya adını değiştirmeden bırakın.

Yüklü uygulamanın dizinini ve seçilen arşivi tek bir dizine kopyalayın, ardından aynı sürümdeki CLI kullanın:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` arşiv dosya adını değil, kurulum ve doğrulama durumunu görüntüler. Paketlenmiş dizin arşivi seçer. Kurulum, çıkarmadan önce arşiv sağlama toplamını ve kurulu paketi değiştirmeden önce paket sağlama toplamlarını doğrular. Yerel dosyaları okur; eksik arşivleri indirmez. Kurulumdan sonra uygulamayı yeniden başlatın. Sürümün eşleşen bir varlığı yoksa isteğe bağlı paket, o sürümün varlıkları aracılığıyla kullanılamaz.

## Dizin Düzeni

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

Hem `main.js` hem de `preload.js`**CommonJS `.js` dosyaları** , TypeScript değil. Oluşturucu tarafı yazmaları `electron/types.d.ts` bulunur.

## IPC Köprüsü (`preload.js`)

Ön yükleme, `contextIsolation: true` ve `nodeIntegration: false` ile `contextBridge` kullanarak `window.electronAPI` üzerinde beyaz listeye alınmış bir API ortaya çıkarır.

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

Maruz kalan yöntemler:

| Oluşturucu çağrısı                                                | Tip                             |
| ----------------------------------------------------------------- | ------------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | çağırmak                        |
| `openExternal(url)`                                               | çağırmak                        |
| `getDataDir()`                                                    | çağırmak                        |
| `restartServer()`                                                 | çağırmak                        |
| `getAppVersion()`                                                 | çağırmak                        |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | çağırmak                        |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | Göndermek                       |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | almak (atıklayıcıyı iade etmek) |

Alma yardımcıları bir** öğütücü işlevi** `removeAllListeners` — güvenmek yerine bu, React bileşenleri yeniden bağlandığında dinleyici birikimini önler.

## Sunucu Yaşam Döngüsü

`main.js` yerel modül ABI sistem Düğümü ile eşleşmemesini önlemek için Next.js bağımsız paketini doğrudan Electron Düğümü çalışma zamanı ile oluşturur:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

Öne çıkanlar:

- `waitForServer()` pencereyi göstermeden önce 30 saniyeye kadar URL yoklar (soğuk başlatmada boş ekran yoktur).
- `stdio: "pipe"` stdout/stderr yakalar; hazır ifadeler (`Ready` / `listening`) IPC üzerinden `server-status: running` yayar.
- `before-quit` zarif SIGTERM (WAL kontrol noktası) için 5 saniyeye kadar bekler ve ardından SIGKILL gönderir.
- Tepsideki bağlantı noktası değiştirici (`20128`, `3000`, `8080`) sunucuyu durdurup yeniden başlatır ve ardından BrowserWindow yeniden yükler.

### Sonraki ücretsiz bağlantı noktası (katılma)

Varsayılan olarak katıştırılmış sunucu `20128` bağlantı noktasını sorar ve orada durur. `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (yeniden başlatma gerektiren bir özellik işareti, varsayılan olarak kapalı) ile meşgul bir `20128`, uygulamanın teker teker `20129` ile `20133` arasında denemesini ve bağlayabildiği ilkini kullanmasını sağlar.

- **Bayrağın okunduğu yer.** Electron ana işlemi CommonJS ve herhangi bir veritabanı veya kontrol paneli mevcut olmadan önce sunucuyu başlatır, dolayısıyla kendi ortamından bayrağı okur: işlem ortamından, `<DATA_DIR>/.env` veya `<DATA_DIR>/server.env`. Bayrağın kontrol panelinde geçersiz kılınması ana işlem tarafından okunmaz; ortam değişkenini ayarlayın ve uygulamayı yeniden başlatın. Paketlenmiş uygulamanın zod bağımlılığı yoktur, dolayısıyla bayrak değeri ve IPC olayları `electron/lib/localServerStartup.js` (katı tür, bağlantı noktası aralığı, sınırlı kod, eşleşen belirteç) elle doğrulanır.
- **Yalnızca onaylanmış bir bağlama sayılır.** Sunucu sarmalayıcısı (`server-ws.mjs`), `listening` veya dinleme hatasını, kabuğun ortamdan (`OMNIROUTE_EMBEDDED_BIND_TOKEN`) geçtiği deneme başına bir belirteçle etiketlenen özel bir IPC kanalı üzerinden kabuğa bildirir. Kabuk, yalnızca aktif çocuk tarafından bildirilen bir `EADDRINUSE` ve o çocuğun çıkışından sonra bir sonraki bağlantı noktasına geçer. `20128` üzerinde `200` yanıtını veren başka bir program hiçbir zaman hiçbir şeyi yetkilendirmez: URL penceresi, tepsi, `port-changed`, `server-status`, `get-app-info` ve sunucunun `PORT`/`OMNIROUTE_PORT` tümü, etkin çocuğun onayladığı (ve sağlık kontrolünden geçtiği) bağlantı noktasını takip eder.
- **Kapsam.** Yalnızca varsayılan bağlantı noktasıyla yerel grafik modu. Açık bir `PORT` veya `OMNIROUTE_PORT`, bölünmüş bir `API_PORT`/`DASHBOARD_PORT`, uzak bir sunucu, geliştirme modu ve başsız mod, tek bağlantı noktalı başlatmayı korur. Yeniden başlatır ve tepsi bağlantı noktası değiştirici, onaylanmış bağlantı noktasını kullanmaya devam eder ve bir daha asla arama yapmaz. Rastgele bağlantı noktası geri dönüşü yoktur.
- **Her bağlantı noktası meşgul olduğunda** (veya bağlama `EACCES` gibi başka bir nedenden dolayı başarısız olursa) uygulama bir pencere açmak yerine bir hata kutusu görüntüler ve çıkar.
- **Eski paketler.** `server-ws.mjs` bağlamasını rapor etmeyen bir paket (eski yapılar veya çıplak `server.js`) bir bağlantı noktasını onaylayamaz, dolayısıyla arama kapalı kalır ve başlangıç eski olandır.

## Sıfır Yapılandırmalı Gizli Önyükleme

İlk başlatmada ana süreç, eksik sırları otomatik olarak oluşturur ve devam ettirir:

| Gizli                    | Kaynak                                                                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                        |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (şifrelenmiş kimlik bilgileri zaten mevcutsa reddeder) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                        |

`<DATA_DIR>/server.env` ısrar etti. `DATA_DIR` şu şekilde çözülür:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` veya `~/.omniroute`
- macOS: `~/.omniroute`

## Ortam dosyası arama

Sunucuyu oluşturmadan önce ana süreç ( `electron/lib/envFileRules.js` `readEnvFile()` ) seçimleri yapar.** bir** `.env` dosyası: bunlardan ilki.

1. `$DATA_DIR/.env`, uygulamanın başlatıldığı ortamda `DATA_DIR` ayarlandığında.
2. `<resolved DATA_DIR>/.env`, yukarıdakiyle aynı varsayılanları kullanarak: Windows üzerinde `%APPDATA%\omniroute\.env`, `$XDG_CONFIG_HOME/omniroute/.env` veya `~/.omniroute/.env` ve Linux üzerinde macOS.
3. süreç çalışma dizinindeki `.env`, uygulamanın açıldığı klasör.

İlk ikisi her değişkeni ayarlayabilir. Üçüncüsü komut satırıyla aynı kuralı izler: yalnızca `REQUIRE_API_KEY` (açmak için), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` ve `FORCE_COLOR` ayarlayabilir. Başka satırlar olduğunda, bir mesaj onları adlandırır ve taşınacak dosyayı gösterir. Başsız modda adlar yalnızca günlüğe gider. Satırlardan biri `DATA_DIR` ise, o klasörün tam yolunu yeni dosyaya yazın.

Ana işlem yalnızca seçtiği dosyayı okur; daha sonraki adaylar birleştirilmez. Sunucu ortamı daha sonra şu öncelik ile oluşturulur (önce en yüksek):

1. Electron süreç ortamı (uygulamayı başlatan şeyden miras alınan değişkenler).
2. Seçilen `.env` dosyası.
3. `<DATA_DIR>/server.env` (yukarıdaki önyükleme sırları).

Boş bir değer hiçbir zaman daha düşük düzeydeki bir değerin yerini almaz, dolayısıyla `.env.example` bir kopyasındaki `JWT_SECRET=` kaydedilen sırrı kullanımda bırakır.

İşlem ortamı, uygulama başlatıldığında yakalanır; dolayısıyla, uygulama çalışırken (pencere kapatıldıktan sonra tepside durduğu süre dahil) ayarlanan bir sistem veya kullanıcı ortamı değişkeni, uygulamadan tamamen çıkılıp yeniden başlatılana kadar sunucuya ulaşmaz. `CONTEXT_LENGTH_<PROVIDER>` gibi çalışma zamanı düğmeleri için (bkz. [Ortam Değişkenleri: Sağlayıcı başına bağlam uzunluğu](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), `.env` dosyasını tercih edin ve ardından tamamen çıkın (tepsi,** Çıkış yapmak** ) ve yeniden başlatın.

## Pencere ve Tepsi

- `BrowserWindow`: 1400 × 900 (en az 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, `{ x: 16, y: 16 }` trafik ışığı.
- Windows/Linux: yerel başlık çubuğu.
- Kapatma düğmesi tepsiye küçülür; tepsi menüsü var** OmniRoute aç** ,** Kontrol Panelini Aç** (harici tarayıcı),** Sunucu Bağlantı Noktası** alt menü,** Güncellemeleri Kontrol Et** ,** Çıkış yapmak** .

### Penceresiz koşmak

Sunucusunu penceresiz ve tepsi simgesi olmadan çalıştırmak için uygulamayı `--headless` ile başlatın. Sizin için bir tarayıcı açmaz: `http://127.0.0.1:20128` adresindeki kontrol panelini açın. `OMNIROUTE_HEADLESS=true` aynı zamanda kontrol panelini de kapatır (bkz. [Başsız Mod](./HEADLESS.md) ).

- **Tam olarak `true` yazın.** Sunucu ve CLI ayrıca `1`, `yes` ve `on` de kabul eder. Uygulamada, bu değerler `{"error":"dashboard disabled (headless)"}`( `404` üzerinde pencereyi açar.
- **Uygulamanın başlatıldığı ortama göre ayarlayın.** Bir `.env` dosyası sunucuya ulaşır ancak pencereye ulaşmaz, bu nedenle `true` ile bile aynı hata görünür.
- **Çalıştığını kontrol etmek için,** `http://127.0.0.1:20128/api/monitoring/health` açın. Uygulamayı yeniden başlatmak hiçbir şey göstermiyor.
- **Bunu durdurmak için** uygulamayı başlatan terminali kullanın. Tepsi olmadan olmaz** Çıkış yapmak** menüsü açılır ve uygulama, sunucusu hazır olduğunda `Press Ctrl+C to terminate the process.` buraya yazdırır.

## İçerik Güvenliği Politikası

`session.defaultSession.webRequest.onHeadersReceived` aracılığıyla ayarlayın. Önemli direktifler:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Geliştirme modu `'unsafe-eval'` yalnızca `script-src` ekler

## Otomatik güncelleme

`electron-updater` GitHub sağlayıcısıyla (`cheaper-inference/OmniRoute`) kullanır.

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- Oluşturucuya `update-status` IPC aracılığıyla iletilen olaylar: `checking`, `available`, `not-available`, `downloading` ( `percent` ile), `downloaded`, `error`
- `installUpdate()` sunucuyu öldürür ve ardından `autoUpdater.quitAndInstall()` çağırır
- Geliştirme modunda atlandı (`!app.isPackaged`)

## Boru Hattı Oluşturun

1. `npm run build` → Next.js `.next/standalone` bağımsız.
2. `prepare-electron-standalone.mjs` → `.next/electron-standalone` olarak yeniden aşamalandırılır ve `server.js` + `required-server-files.json` içindeki mutlak yolları yeniden yazar, böylece paket yeniden konumlandırılabilir olur.
3. `electron-builder` paketleri `main.js`, `preload.js`, `node_modules` ve `extraResources: { ../.next/electron-standalone → app }`.

### Yaşam döngüsü komut dosyaları devre dışı bırakılarak yükleme

`electron/` `npm ci --ignore-scripts` çalıştırın. Masaüstü kilit dosyasında onaylanmış kurulum kancası yok. Sürüm iş akışı, paylaşılan bağımsız ve her çalıştırıcı için geri dönüş için aynı kodsuz kök kurulumunu kullanır ve ardından paketlemeden önce platform seçeneklerini nemlendirir.

`prepare:bundle` ana makine için aşamalı `better-sqlite3` paketini ve Node-API ön yapısını gerektirir. Çapraz paketleme için `ELECTRON_TARGET_PLATFORM` ve `ELECTRON_TARGET_ARCHS` yükleyici hedefleriyle eşleşecek şekilde ayarlayın. Linux sürümü, her iki glibc ön yapısını kontrol etmek için `linux` ve `x64,arm64` kullanır.

### Hedefler oluşturun

| OS      | Hedefler                                  |
| ------- | ----------------------------------------- |
| Windows | NSIS yükleyici + taşınabilir (x64)        |
| macOS   | DMG (Intel + arm64, Uygulamalara sürükle) |
| Linux   | AppImage + DEB (x64 + arm64)              |

NSIS ayarları: `oneClick: false`, kullanıcının kurulum dizinini seçmesine olanak tanır, Masaüstü ve Başlat Menüsü kısayolları oluşturur.

### Microsoft Mağaza sürümü

x64 MSIX Windows üzerinde oluşturun. Uygulamayı İş Ortağı Merkezi'nde ayırdıktan sonra, uygulamanın kimlik ayrıntılarından paket kimlik adını, yayıncı ayırt edici adını ve yayıncı görünen adını kopyalayın. Kök ve Electron bağımlılıkları yüklüyken, bu komutları PowerShell içindeki repo kökünden çalıştırın.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

Mağaza derlemesi bağımsız paketi aşamalandırır ve `.msix` `.build/electron-store/` yazar. Mağaza, imzalama sertifikası sağlanmadığında gönderilen paketi imzalar. Uygulama simgesini `node scripts/build/generate-appx-tiles.mjs` ile değiştirdikten sonra döşeme görüntülerini yeniden oluşturun.

Mağaza paketleri bu sürümü otomatik olarak etkinleştirir. Mağaza kısıtlamalarını normal bir masaüstü yapısında uygulamak için başlatmadan önce Electron ana işlem ortamında `OMNIROUTE_STORE_EDITION=1` veya `true` ayarlayın. Ana süreç, yerleşik sunucusunun sürümünü belirler. Bu bayrak için `.env` veya `server.env` yalnızca sunucuyu kendi başına çalıştırırken kullanın.

Store sürümü, masaüstü otomatik başlatmayı, MITM ve trafik engelleme kontrollerini, yönetilen bulut tabanlı tüneli (ikili indirme ve başlatma) ve Tailscale yükleyicisini devre dışı bırakır. ngrok ve halihazırda kurulu olan bir Tailscale istemcisi kullanılabilir durumda kalır. `/api/services` altındaki yerleşik hizmet işleyicilerine yapılan tüm istekleri engeller, yerleşik hizmetin otomatik başlatılmasını atlar ve depolanan modellerini kullanılamaz olarak işaretler. Ayrıca `/api/local` (yerel hizmet başlatıcıları), `/api/vnc-session` ve `/api/system/version` altındaki mutasyonları da engeller.

Store sürümü, eklenti pazar yerinin `POST /api/plugins/marketplace/install` aracılığıyla yüklenmesini engeller ve `GET` dahil olmak üzere yönetim politikası tarafından işlenen her HTTP yöntemi için `/api/version-manager/check-update` CLIProxyAPI güncelleme aramasını engeller. Yüklü eklentiler ve yerel klasörlerdeki eklentiler kullanılabilir durumda kalır. Cloudflared ve AgentBridge için yerel durum okumaları kullanılabilir durumda kalır. Yerleşik `eval_code` ve `execute_command` becerileri, bir korumalı alan kapsayıcısını başlatmadan önce istekleri reddeder.

Bir kontrolün devre dışı bırakıldığı durumlarda kontrol panelinde " Microsoft Store sürümünde mevcut değil" ifadesi gösterilir. eylemin başarısız olmasına izin vermek yerine. Bildirim Antigravity MITM kartında, Cloudflare tüneli ve Tailscale yükleme eylemlerinde, Agent Bridge, Traffic Inspector ve yerleşik hizmetler sayfalarında ve beceriler sanal alanında görünür.

Microsoft Mağazası uygulama güncellemeleri sunar. Kontrol paneli, sürüm aramalarını atlar ve güncelleme başlığını ve indirme bağlantısını gizler. [Microsoft Mağaza politikaları](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

Kontrol paneli ayrıca ana sayfadaki ortak kartlarını (Kimi, Daha Ucuz Çıkarım ve OmniCopilot) ve Kombinasyonlar sayfasındaki Kimi Kodlama ön ayarını da gizler.

Store sürümünde Claude Code, GitHub Copilot CLI ve Codex CLI için otomatik sürüm aramaları, ilgili sağlayıcı için etkin bir bağlantı gerektirir. OpenRouter sağlayıcı istatistikleri talep üzerine yenilenir ve başlangıç modeli-katalog ısınması, canlı AI Horde yenilemesini atlar. Kontrol paneli ve dokümantasyon dili seçicileri paketlenmiş bayrakları kullanır ve npm genel önek tespiti, npm'nin güncelleme bildirimini devre dışı bırakır.

#### .msix'i oluşturma

İş akışı havuzun varsayılan şubesine geçtiğinde, açın** Eylemler → Oluştur Microsoft Mağaza MSIX → İş akışını çalıştır** . Değerleri uygulamanızdan kopyalayın** Ürün yönetimi → Ürün kimliği** İş Ortağı Merkezi'ndeki sayfa.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

Çalıştırma başarılı olduktan sonra `omniroute-store-msix` şuradan indirin:** eserler** . İmzasız x64 `.msix` içerir ve üç gün boyunca saklanır.

## Duman Testi Paketlenmiş Yapı

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Geçerli platform için `electron/dist-electron/` paketlenmiş ikili dosyayı otomatik olarak keşfeder.
- Geliştirici verilerine dokunmaması için yalıtılmış `HOME`/`APPDATA`/`XDG_*` dizinleriyle başlatılır.
- 45 saniye içinde HTTP 200 için `http://127.0.0.1:20128/login` anketleri.
- Ölümcül kalıplar için stderr/stdout izler (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server`, vb.).
- Hazır olduktan sonra 2 saniyelik kararlı çalışma süresini bekler, ardından SIGTERM verir ve bağlantı noktasının serbest kalmasını bekler.
- CI `--no-sandbox --disable-gpu` (ve Linux `--disable-dev-shm-usage` ) otomatik olarak geçirir.

Zarf geçersiz kılmaları: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Kod İmzalama

`electron/package.json` yapar** Olumsuz** imzalama kimlik bilgilerini doğrudan iletin. Bunları env vars aracılığıyla `electron-builder` iletin:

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

AppImage imzalama isteğe bağlıdır — imzalama durumunda `LINUX_GPG_KEY` ayarlayın.

## Dağıtım

Eserler `electron/dist-electron/` iniyor:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

Sürümler, aynı zamanda `electron-updater` yeni sürümleri kontrol ettiği GitHub Sürümlerine (`cheaper-inference/OmniRoute`) yayınlanır.

## Sorun giderme

| Belirti                                                             | Düzeltmek                                                                                                                                                                |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Electron büyük darbeden sonra `Cannot find module 'better-sqlite3'` | better-sqlite3 v13, Node-API'yi gönderir, — önceden oluşturulmuş `npm install` kökte yeniden çalıştırır ve `prepare:bundle` (mevcut platform için ön derlemeyi doğrular) |
| yerel modül için `ERR_DLOPEN_FAILED`                                | Mevcut platform için Node-API ön yapısı eksik olduğunda `prepare:bundle` — yeniden çalıştırın, hızlı bir şekilde başarısız olur                                          |
| Linux pencere boş görünüyor                                         | Next.js sunucusunun gerçekten PORT bağlandığını doğrulayın ( `[Server]` günlüklerini kontrol edin)                                                                       |
| macOS noter onay tezgahları                                         | `APPLE_*` değişkenlerinin yalnızca `.env` değil, dışa aktarıldığından emin olun                                                                                          |
| Windows SmartScreen uyarısı                                         | EV sertifikasıyla imzalayın veya kullanıcılar → "Yine de çalıştır"ı sağ tıklayın                                                                                         |
| Kullanımdaki portta duman testi başarısız oluyor                    | `electron:smoke:packaged` çalıştırmadan önce 20128'de herhangi bir yerel dev sunucusunu durdurun                                                                         |

## Ayrıca Bakınız

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- Kaynak: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Yardımcılar: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
