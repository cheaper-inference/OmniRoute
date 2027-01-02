# 📖 Setup Guide — OmniRoute (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> OmniRoute için eksiksiz kurulum başvurusu. Hızlı sürüm için [README'deki Hızlı Başlangıç](../README.md#-quick-start) bölümüne bakın.

## İçindekiler

- [Yükleme Yöntemleri](#install-methods)
- [CLI Araç Yapılandırması](#cli-tool-configuration)
- [Protokol Kurulumu (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Zaman Aşımı Yapılandırması](#timeout-configuration)
- [Bölünmüş Bağlantı Noktası Modu](#split-port-mode)
- [Geçersiz Linux (xbps-src)](#void-linux-xbps-src-template)
- [Güncelleniyor](#updating)
- [Kaldırma](#uninstalling)

---

<a id="install-methods"></a>

## Yükleme Yöntemleri

### npm (önerilen)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Kontrol paneli `http://localhost:20128` açılır ve API tabanı URL `http://localhost:20128/v1`.

> **npm kullanıcıları:** Komut, paket yükleme komut dosyalarını bilerek atlar. Paketler zaten önceden oluşturulmuş yerel dosyaları taşıyor. Bunların nasıl kontrol edileceğini öğrenmek için bkz. [npm install-scriptsblocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### ppmpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm kullanıcıları:** `better-sqlite3` ve `@swc/core` için yerel derleme komut dosyalarını etkinleştirmek için `--allow-build` bayrağı gereklidir. pnpm v11'deki genel kurulumlar için `pnpm approve-builds -g` komutu desteklenmez.

### Kemer Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[AUR paketi](https://aur.archlinux.org/packages/omniroute-bin) OmniRoute yükler ve bir systemd kullanıcı hizmeti sağlar.

### Kaynaktan

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows notu:** Varsayılan olarak OmniRoute, eski `%USERPROFILE%\.omniroute` dizini mevcut olmadığında `%APPDATA%\omniroute` kullanır. Farklı bir veri dizini konumu seçmek için `DATA_DIR` ayarlayın.

<!-- -->

> **Not:** `npm install` ilk çalıştırmada `.env.example` `.env` otomatik olarak oluşturur. Sonraki kurulumlar mevcut `.env` üzerine yazılmayacak, dolayısıyla özelleştirmeler korunacaktır. Yeniden tohumlamak için yeniden çalıştırmadan önce `.env` silin.

### Docker

Compose profilleri ve Caddy HTTPS dahil Docker kurulumunun tamamı için [Docker Kılavuzuna](./DOCKER_GUIDE.md) bakın.

### Masaüstü Uygulaması (Electron)

OmniRoute Electron 41 + elektron oluşturucu 26.10 üzerine kurulu bir masaüstü ambalajlayıcı gönderir. Kullanılabilir komut dosyaları (çalışma alanı kökü):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Masaüstü yükleyicilerin sürümleri GitHub Sürümlerine eklenmiştir. Tam Electron ayrıntılı incelemesi için (imzalama, IPC köprüsü, dağıtımlar), bkz. [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Başsız sunucu (CI/automation)

Katılımsız kurulumlar için (Docker, Kubernetes, CI) şunu kullanın:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

Env vars (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET` vb.) ile birleştirildiğinde bu, tamamen komut dosyası oluşturulabilir bir OmniRoute örneğini döndürmenize olanak tanır.

### CLI Seçenekleri

| Emretmek                | Tanım                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------- |
| `omniroute`             | Sunucuyu başlatın (`PORT=20128`, API ve gösterge tablosu aynı bağlantı noktasında)    |
| `omniroute setup`       | Şifre ve ilk sağlayıcı için rehberli CLI katılımı                                     |
| `omniroute doctor`      | Sunucuyu başlatmadan yerel durum denetimlerini çalıştırın                             |
| `omniroute providers`   | CLI sağlayıcılarını keşfedin, listeleyin, doğrulayın ve test edin                     |
| `omniroute config`      | CLI aracı yapılandırması — listesi, yapılandırmaları alma, ayarlama, doğrulama        |
| `omniroute status`      | Çevrimdışı durum kontrol paneli — sürümü, DB, araçlar, yapılandırma                   |
| `omniroute logs`        | Kullanım günlüklerini API yayınlayın ( `--follow` destekler)                          |
| `omniroute update`      | OmniRoute güncellemelerini kontrol edin veya uygulayın                                |
| `omniroute provider`    | Sağlayıcı bağlantılarını yönetin — ekleme, listeleme, kaldırma, test etme, varsayılan |
| `omniroute --port 3000` | canonical/API bağlantı noktasını 3000 olarak ayarlayın                                |
| `omniroute --mcp`       | MCP sunucusunu başlatın (stdio aktarımı)                                              |
| `omniroute --no-open`   | Tarayıcıyı otomatik olarak açma                                                       |
| `omniroute --help`      | Yardımı göster                                                                        |

Başsız kurulum, bayraklar veya ortam değişkenleriyle kodlanabilir:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Kontrol panelini açmadan yerel tanılamayı çalıştırın:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Kontrol panelini açmadan sağlayıcıları SSH veya komut dosyalarından yönetin:

```bash
omniroute providers available
omniroute providers available --search openai
omniroute providers available --category api-key
omniroute providers list
omniroute providers test <id-or-name>
omniroute providers test-all
omniroute providers validate
```

---

## CLI Araç Yapılandırması

### 1) Sağlayıcıları Bağlayın ve API Anahtarı Oluşturun

1. Kontrol Paneli → `Providers` açın ve en az bir sağlayıcıya (OAuth veya API anahtarı) bağlanın.
2. Dashboard → `Endpoints` açın ve bir API anahtarı oluşturun.
3. (İsteğe bağlı) Kontrol Paneli → `Combos` açın ve yedek zincirinizi ayarlayın.

### 2) Kodlama Aracınızı İşaretleyin

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Düzenleyiciniz `Authorization: Bearer ...` gönderemezse bunun yerine simgeleştirilmiş uyumluluk tabanını kullanın:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

İstek günlüğü ve kullanım geçmişi, bu yolları anahtarın yerine `[redacted]` ile saklar. OmniRoute önündeki bir ters proxy veya erişim günlüğü hala URL tamamını görüyor, bu nedenle düzenleyicinin gönderebildiği her durumda `Authorization` başlığını tercih edin.

Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode ve OpenAI uyumlu SDKs ile çalışır.

#### `setup-*` ile otomatik yapılandırma

Taban URL ve anahtarı elle yapıştırmak yerine, OmniRoute her aracın kendi yapılandırmasını canlı model kataloğundan yazmasına izin verin. Araç başına bir komut:

```bash
omniroute setup-codex        # ~/.codex/<name>.config.toml profiles
omniroute setup-claude       # ~/.claude/profiles/<name>/settings.json
omniroute setup-opencode     # ~/.config/opencode/opencode.json (openai-compatible)
omniroute setup-cline        # Cline CLI + VS Code extension settings
omniroute setup-kilo         # Kilo Code
omniroute setup-continue     # ~/.continue/config.yaml (Continue / cn)
omniroute setup-cursor       # prints Cursor's in-app steps
omniroute setup-roo          # Roo Code import + autoImport pointer
omniroute setup-crush        # ~/.config/crush/crush.json
omniroute setup-zed          # ~/.config/zed/settings.json (openai_compatible)
omniroute setup-goose        # ~/.config/goose/config.yaml
omniroute setup-aider        # ~/.aider.conf.yml
omniroute setup-qwen         # ~/.qwen/settings.json + ~/.qwen/.env
```

Her biri `--remote <url> --api-key <key>` yerel bir aracı yapılandırmak için kabul eder.** uzak** OmniRoute ve önizleme için `--dry-run` artı. Doğru env enjekte edilmiş ve hiçbir yapılandırma yazılmamış bir CLI başlatmak için genel başlatıcı `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini) kullanın; eski araç başına başlatıcılar `omniroute launch` (Claude Code) ve `omniroute launch-codex` (Codex) kullanılabilir olmaya devam ediyor.

Tablonun tamamı için (her komutun yazdıkları, her bayrak, yerel ve uzak, temel URL `/v1` kuralları), bkz.** [CLI Entegrasyonları](./CLI-INTEGRATIONS.md)** .

Alet bazında ayrıntılı yapılandırma (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot ve daha fazlası) için özel** [CLI Araçlar Kılavuzu](../reference/CLI-TOOLS.md)** .

---

## Protokol Kurulumu (MCP + A2A)

### MCP Kurulumu (Model Bağlam Protokolü)

MCP aktarımını stdio modunda başlatın:

```bash
omniroute --mcp
```

Önerilen doğrulama akışı:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP İstemci Yapılandırması

**Claude Code:**

Claude Code, `omniroute --mcp` (stdio)'nun başlamadığı HTTP üzerinden bağlanır. HTTP aktarımı varsayılan olarak kapalıdır: önce onu çalışan sunucuda etkinleştirin. Kontrol panelinde oturum açma etkinleştirildiğinde, kimlik bilgisi olmayan bir istek `401` alır, bu nedenle `mcp:connect` (veya `manage`) içeren bir API anahtarı iletin; `manage`/`admin` bir anahtar aynı zamanda her aracın kapsamına da ihtiyaç duyar (bkz [MCP Sunucusu → MCP araç kapsamları](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

MCP ayarlarınıza ekleyin (stdio, arayanın bir anaparaya sahip olması için anahtarla birlikte):

```json
{
  "mcpServers": {
    "omniroute": {
      "command": "omniroute",
      "args": ["--mcp"],
      "env": {
        "OMNIROUTE_API_KEY": "your-key",
        "OMNIROUTE_BASE_URL": "http://localhost:20128"
      }
    }
  }
}
```

Veya `mcpTransport`, `streamable-http` olduğunda ( `/dashboard/mcp` veya `omniroute mcp enable --transport streamable-http` ile ayarlayın), istemcinin uzak MCP sunucusu girişini `http://localhost:20128/api/mcp/stream` yönlendirin.

Anahtar `Authorization: Bearer <api-key>` olarak hareket eder (bkz. [MCP Sunucusu → Uzak ana bilgisayarlar için uzaktan erişim](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) ; uzak anahtarın `mcp:connect` artı read/write kapsamlarına ihtiyacı vardır).

**Tam MCP belgeleri:** [MCP Sunucusu README](../../open-sse/mcp-server/README.md) — araçları, IDE yapılandırmaları, Python/TS/Go istemcileri. Sıkıştırma CCR/dedup araçları için operatör referansı (işaretçiler, önkoşullar, araç başına kapsamlar, erişim sayfalandırması, tanılama): [Sıkıştırma Motorları → Önkoşullar / operatör kılavuzu](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A Kurulumu (Ajan-Ajan Protokolü)

Temsilci Kartını Doğrulayın:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Bir görev gönder:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Tam A2A belgeleri:** [A2A Sunucusu README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, beceriler, akış, görev yaşam döngüsü.

---

## Zaman Aşımı Yapılandırması

### Temel Zaman Aşımları

Çoğu dağıtım için yalnızca şu iki değişkene ihtiyacınız vardır:

| Değişken                 | Varsayılan                      | Amaç                                                                                                                                                                     |
| ------------------------ | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `REQUEST_TIMEOUT_MS`     | `600000`                        | Yukarı akış yanıtı başlatma zaman aşımı, gizli Undici zaman aşımları, TLS parmak izi istekleri ve API köprüsü request/proxy zaman aşımları için paylaşılan taban çizgisi |
| `STREAM_IDLE_TIMEOUT_MS` | `REQUEST_TIMEOUT_MS` miras alır | OmniRoute SSE akışını iptal etmeden önce akış parçaları arasındaki maksimum boşluk                                                                                       |

Geriye dönük uyumluluk korunur: mevcut `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` ve diğer katman başına zaman aşımı değişkenleri çalışmaya devam eder ve paylaşılan temel çizgiyi geçersiz kılar.

### Sağlayıcıya Özel Notlar

Claude Code uyumlu yukarı akışlar (`anthropic-compatible-cc-*`) için OmniRoute, giden `X-Stainless-Timeout` üstbilgisini çözümlenmiş getirme zaman aşımından türetir, böylece sağlayıcı tarafı okuma zaman aşımları env yapılandırmanızla aynı hizada kalır.

Üçüncü taraf Claude Code uyumlu ters proxy'ler için OmniRoute, varsayılan `anthropic-beta` ayarını muhafazakar tutar ve `Client Cache Control`, `Auto` üzerinde bırakıldığında yalnızca istemci tarafından sağlanan `cache_control` işaretleyicilerini iletir. Bağlantı başına "Redact-thinking beta'yı etkinleştir" geçişini yalnızca yukarı akış özellikle redakte edilmiş Claude düşünme akışları gerektirdiğinde etkinleştirin.

### Gelişmiş Zaman Aşımı Geçersiz Kılmaları

| Değişken                                 | Varsayılan                                    | Amaç                                                                                            |
| ---------------------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | `REQUEST_TIMEOUT_MS` miras alır               | Yanıt başlıkları gelene kadar yukarı akış yanıtı-başlatma zaman aşımı kullanıldı                |
| `FETCH_HEADERS_TIMEOUT_MS`               | `FETCH_TIMEOUT_MS` miras alır                 | Yukarı akış yanıt başlıklarını almak için undici zaman sınırı                                   |
| `FETCH_BODY_TIMEOUT_MS`                  | `FETCH_TIMEOUT_MS` miras alır                 | Yukarı akışlı gövde parçaları arasındaki Undici zaman sınırı (`0` bunu devre dışı bırakır)      |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                       | Undici TCP bağlantı zaman aşımı                                                                 |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                        | Undici boşta canlı tutma soketi zaman aşımı                                                     |
| `TLS_CLIENT_TIMEOUT_MS`                  | `FETCH_TIMEOUT_MS` miras alır                 | `wreq-js` aracılığıyla yapılan TLS parmak izi istekleri için zaman aşımı                        |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | `REQUEST_TIMEOUT_MS` veya `600000` miras alır | API bağlantı noktasından kontrol paneli bağlantı noktasına `/v1` proxy iletimi için zaman aşımı |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)`    | API köprü sunucusunda gelen istek zaman aşımı                                                   |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                       | API köprü sunucusunda gelen başlık zaman aşımı                                                  |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                        | API köprü sunucusunda canlı tutma zaman aşımı                                                   |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                           | API köprü sunucusunda soket hareketsizliği zaman aşımı (`0` bunu devre dışı bırakır)            |

> **Not:** Akış istekleri için `FETCH_TIMEOUT_MS` yalnızca bağlantı kurulumunu/ilk yukarı akış yanıtını beklemeyi kapsar. Akış aktif hale geldiğinde, OmniRoute yalnızca gerçek bir duraklama (`STREAM_IDLE_TIMEOUT_MS`) veya Undici gövdesinin hareketsizliği (`FETCH_BODY_TIMEOUT_MS`) durumunda iptal edilir.

### Ters Proxy Uyumluluğu

OmniRoute Nginx, Caddy, Cloudflare veya başka bir ters proxy'nin arkasında çalıştırıyorsanız proxy zaman aşımlarının da OmniRoute stream/fetch zaman aşımlarınızdan daha yüksek olduğundan emin olun.

Proxy ayrıca çok uzun süre sessiz kalan bağlantıyı da keser. Bir cevabın ne kadar süre sessiz kalacağı, türüne bağlıdır:

- A** aktarım** sessiz değil. OmniRoute her 15 saniyede bir kalp atışı gönderir (`SSE_HEARTBEAT_INTERVAL_MS`, `0` bunu kapatır). Bu bir Anthropic `ping`, seçeneği olmayan bir OpenAI öbeği ( Gemini yolundaki boş bir öbek) veya bir Responses `response.in_progress` olayıdır. Diğer akış formatları için kalp atışı bir `:` yorum satırıdır ve yalnızca `OMNIROUTE_SSE_COMMENTS=on` olduğunda gönderilir.
- A** akış dışı** cevap hazır olana kadar sessizdir. `OMNIROUTE_NONSTREAM_KEEPALIVE_MS` ayarını yapmadığınız sürece OmniRoute bu süre içinde hiçbir şey göndermez. `/v1/messages`, `/v1/responses` ve `/v1/chat/completions` için geçerlidir.

Bir Bifrost sepeti veya `OMNIROUTE_SELF_HOSTED_PROVIDERS` ayarlanan bir sağlayıcı `/v1/chat/completions` yanıt verdiğinde veya Bifrost `/v1/messages` akışını yaptığında bu sinyaller eklenmez. Burada, proxy sınırını yukarı akışın en uzun sessizliğinin üzerine ayarlayın.

| Sınır                                         | Neyi keser                                                   | Ne yapalım                                                                                                                                                                                                                                                     |
| --------------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (varsayılan 60 sn) | Bu kadar uzun süre OmniRoute bayt olmayan bir bağlantı       | Kalp atışı nedeniyle yayınlar açık kalır. Akışsız yanıtlar için bunu en yavaş yanıtınızın üstüne ayarlayın veya `OMNIROUTE_NONSTREAM_KEEPALIVE_MS` ayarlayın. [VM kılavuzu](../ops/VM_DEPLOYMENT_GUIDE.md) `600s` kullanır.                                    |
| Cloudflare (hata 524)                         | 125 saniye boyunca OmniRoute bayt olmayan bağlantı           | `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000` ayarlayın. Bu süreden sonra OmniRoute önce `200` gönderir. Daha sonra geç bir hata, bu `200` altında bir JSON hata gövdesi olarak gelir. Yalnızca Kurumsal bölgeler sınırı 6.000 saniyeye kadar artırabilir.          |
| ana sunucunun `requestTimeout`                | İstemcinin 300 saniye sonra göndermeyi bitirmediği bir istek | Hiç bir şey. Bu, Düğüm varsayılanıdır ve OmniRoute bunu ana sunucuda ayarlamaz. Tamamlanan bir isteği kesmez ve yavaş yanıt bekler. Bölünmüş bağlantı noktası modunda API bağlantı noktası `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` kullanır (yukarıdaki tablo). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` varsayılan olarak kapalıdır. Tam metin için [ENVIRONMENT.md](../reference/ENVIRONMENT.md) bakınız.

---

## Ayrı Port Modu

Gelişmiş senaryolar (ters proxy, konteyner ağları) için API'yi ve Dashboard'u ayrı portlarda çalıştırın:

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:       http://localhost:20128/v1
# Dashboard: http://localhost:20129
```

---

## Geçersiz Linux (xbps-src) Şablonu

Void Linux kullanıcıları için `xbps-src` kullanarak yerel bir paket oluşturabilirsiniz. Bu bloğu `srcpkgs/omniroute/template` olarak kaydedin:

```bash
# Template file for 'omniroute'
pkgname=omniroute
version=3.8.0
revision=1
hostmakedepends="nodejs python3 make"
depends="openssl"
short_desc="Universal AI gateway with smart routing for multiple LLM providers"
maintainer="zenobit <zenobit@disroot.org>"
license="MIT"
homepage="https://github.com/cheaper-inference/OmniRoute"
distfiles="https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz"
# Regenerate the checksum for each release with:
#   curl -L -o /tmp/omniroute.tar.gz "https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz" && sha256sum /tmp/omniroute.tar.gz
checksum=PLACEHOLDER_REGENERATE_PER_RELEASE
system_accounts="_omniroute"
omniroute_homedir="/var/lib/omniroute"
export NODE_ENV=production
export npm_config_engine_strict=false
export npm_config_loglevel=error
export npm_config_fund=false
export npm_config_audit=false

do_build() {
  local _gyp_arch
  case "$XBPS_TARGET_MACHINE" in
    aarch64*) _gyp_arch=arm64 ;;
    armv7*|armv6*) _gyp_arch=arm ;;
    i686*) _gyp_arch=ia32 ;;
    *) _gyp_arch=x64 ;;
  esac

  NODE_ENV=development npm ci --ignore-scripts
  npm run build
  cp -r .next/static .next/standalone/.next/static
  [ -d public ] && cp -r public .next/standalone/public || true

  local _node_gyp=/usr/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js
  (cd node_modules/better-sqlite3 && node "$_node_gyp" rebuild --arch="$_gyp_arch")

  local _bs3_release=.next/standalone/node_modules/better-sqlite3/build/Release
  mkdir -p "$_bs3_release"
  cp node_modules/better-sqlite3/build/Release/better_sqlite3.node "$_bs3_release/"

  rm -rf .next/standalone/node_modules/@img

  for _mod in pino-abstract-transport split2 process-warning; do
    cp -r "node_modules/$_mod" .next/standalone/node_modules/
  done
}

do_check() {
  npm run test:unit
}

do_install() {
  vmkdir usr/lib/omniroute/.next
  vcopy .next/standalone/. usr/lib/omniroute/.next/standalone

  for _d in \
    .next/standalone/.next/server/app/dashboard \
    .next/standalone/.next/server/app/dashboard/settings \
    .next/standalone/.next/server/app/dashboard/providers; do
    touch "${DESTDIR}/usr/lib/omniroute/${_d}/.keep"
  done

  cat > "${WRKDIR}/omniroute" <<'EOF'
#!/bin/sh
export PORT="${PORT:-20128}"
export DATA_DIR="${DATA_DIR:-${XDG_DATA_HOME:-${HOME}/.local/share}/omniroute}"
export APP_LOG_TO_FILE="${APP_LOG_TO_FILE:-false}"
mkdir -p "${DATA_DIR}"
exec node /usr/lib/omniroute/.next/standalone/server.js "$@"
EOF
  vbin "${WRKDIR}/omniroute"
}

post_install() {
  vlicense LICENSE
}
```

---

## Güncelleniyor

Bu adımlar global npm install (`npm install -g omniroute`) günceller. `omniroute update` komutu `npm install -g` çalıştırır.

1. **Verilerinizi yedekleyin.** Güncelleme yalnızca CLI program dosyalarının bir kopyasını oluşturur. Veritabanınızı kopyalamaz.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Yeni bir sürüm olup olmadığını kontrol edin.**

   ```bash
   omniroute update --check
   ```

   Güncel olduğunuzda çıkış kodu `0`. Daha yeni bir sürüm mevcut olduğunda veya en son sürüm okunamadığında `1` olur.

3. **Güncellemeyi uygulayın.**

   ```bash
   omniroute update --apply
   ```

   `--apply` onay istemez. Kurulum komutunu çalıştırmadan görmek için `--dry-run` ekleyin. Elle güncellemek için güncelleyicinin çalıştırdığı komutun aynısını çalıştırın:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Sunucuyu yeniden başlatın.** Çalışan bir sunucu, yeniden başlatılana kadar eski sürümü korur.

   ```bash
   omniroute restart
   ```

   Eğer sunucuyu `--port` ile başlattıysanız aynı `--port` buraya da verin. Sunucuyu systemd veya pm2 çalıştırıyorsa, bu araçla yeniden başlatın.

Otomatik kurtarmayı elde etmek için güncellemenin kendisine bayrağı ekleyin: `omniroute update --apply --rollback-on-failure`. Yeni sürüm başlamazsa güncelleyici önceki sürümü ve verilerini geri yükler. Bayrak, zaten başarısız olan bir güncellemeyi onarmaz. Bir daemon hizmetiyle Linux üzerinde global bir npm install için çalışır. Bkz. [Başarısız bir güncellemeden kurtarma](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Bir veri yedeklemesini geri yüklemek için önce sunucuyu durdurun. `omniroute restore` sunucu açıkken çalışmayı reddediyor.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Kaldırma

| Komut                    | İşlem                                                                                                        |
| ------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `npm run uninstall`      | Sistem uygulamasını kaldırır ancak `~/.omniroute` içindeki **veritabanınızı ve yapılandırmalarınızı korur**. |
| `npm run uninstall:full` | Uygulamayı kaldırır VE **tüm yapılandırmaları, anahtarları ve veritabanlarını kalıcı olarak siler**.         |

> Tüm yöntemlere ilişkin ayrıntılı kaldırma talimatları için [UNINSTALL.md](./UNINSTALL.md) dosyasına bakın.
