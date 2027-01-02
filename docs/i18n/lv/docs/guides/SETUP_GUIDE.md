# 📖 Setup Guide — OmniRoute (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Pilnīga OmniRoute iestatīšanas uzziņa. Īsajai versijai skatiet [ātro sākšanu README failā](../README.md#-quick-start).

## Satura rādītājs

- [Instalēšanas metodes](#install-methods)
- [CLI rīka konfigurācija](#cli-tool-configuration)
- [Protokola iestatīšana (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Taimauta konfigurācija](#timeout-configuration)
- [Sadalītā porta režīms](#split-port-mode)
- [Nederīgs Linux (xbps-src)](#void-linux-xbps-src-template)
- [Notiek atjaunināšana](#updating)
- [Notiek atinstalēšana](#uninstalling)

---

<a id="install-methods"></a>

## Instalēšanas metodes

### npm (ieteicams)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Informācijas panelis tiek atvērts pie `http://localhost:20128`, un API bāzes URL ir `http://localhost:20128/v1`.

> **npm lietotāji:** Komanda apzināti izlaiž pakotnes instalēšanas skriptus. Pakotnēs jau ir sākotnēji izveidotie vietējie faili. Lai tos pārbaudītu, skatiet [sadaļu npm instalēšanas skripti bloķēti](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm lietotāji:** `--allow-build` karodziņš ir nepieciešams, lai iespējotu `better-sqlite3` un `@swc/core` vietējos veidošanas skriptus. Komanda `pnpm approve-builds -g` netiek atbalstīta globālajām instalācijām pnpm v11.

### Arch Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[AUR pakotne](https://aur.archlinux.org/packages/omniroute-bin) instalē OmniRoute un nodrošina sistēmas lietotāja pakalpojumu.

### No avota

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows piezīme:** Pēc noklusējuma OmniRoute izmanto `%APPDATA%\omniroute`, ja nav mantotā `%USERPROFILE%\.omniroute` direktorija. Iestatiet `DATA_DIR`, lai izvēlētos citu datu direktorija atrašanās vietu.

<!-- -->

> **Piezīme:** `npm install` automātiski ģenerē `.env` no `.env.example` pirmajā palaišanas reizē. Turpmākās instalēšanas nepārrakstīs esošu `.env`, tāpēc pielāgojumi tiek saglabāti. Lai atkārtoti iesētu, pirms atkārtotas palaišanas izdzēsiet `.env`.

### Docker

Skatiet [Docker rokasgrāmatu](./DOCKER_GUIDE.md), lai iegūtu pilnīgu Docker iestatīšanu, tostarp Compose profilus un Caddy HTTPS.

### Darbvirsmas lietotne (Electron)

OmniRoute piegādā darbvirsmas iesaiņojumu, kas balstīts uz Electron 41 + elektronu veidotāju 26.10. Pieejamie skripti (darbvietas sakne):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Darbvirsmas instalētāju laidieni ir pievienoti GitHub laidieniem. Lai iegūtu pilnu Electron dziļo niršanu (parakstīšana, IPC tilts, izplatīšana), skatiet [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Serveris bez galvas (CI/automation)

Neuzraudzītiem iestatījumiem (Docker, Kubernetes, CI) izmantojiet:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

Apvienojumā ar env vars (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET` u.c.), tas ļauj izveidot pilnībā skriptējamu OmniRoute gadījumu.

### CLI opcijas

| Pavēli                  | Apraksts                                                                                  |
| ----------------------- | ----------------------------------------------------------------------------------------- |
| `omniroute`             | Sākt serveri (`PORT=20128`, API un informācijas panelis vienā portā)                      |
| `omniroute setup`       | Vadīta CLI ieviešana parolei un pirmajam nodrošinātājam                                   |
| `omniroute doctor`      | Palaidiet vietējās veselības pārbaudes, nepalaižot serveri                                |
| `omniroute providers`   | Atklājiet, uzskaitiet, apstipriniet un pārbaudiet pakalpojumu sniedzējus no CLI           |
| `omniroute config`      | CLI rīku konfigurācija — saraksts, iegūt, iestatīt, apstiprināt konfigurācijas            |
| `omniroute status`      | Bezsaistes statusa informācijas paneļa — versija, DB, rīki, konfigurācija                 |
| `omniroute logs`        | Straumējiet lietojuma žurnālus no API (atbalsta `--follow`)                               |
| `omniroute update`      | Pārbaudiet vai lietojiet OmniRoute atjauninājumus                                         |
| `omniroute provider`    | Pārvaldīt pakalpojumu sniedzēja savienojumus —, uzskaitīt, noņemt, pārbaudīt, noklusējuma |
| `omniroute --port 3000` | Iestatiet canonical/API portu uz 3000                                                     |
| `omniroute --mcp`       | Sākt MCP serveri (stdio transport)                                                        |
| `omniroute --no-open`   | Neatveriet pārlūkprogrammu automātiski                                                    |
| `omniroute --help`      | Parādiet palīdzību                                                                        |

Iestatījumu bez galvas var skriptēt ar karodziņiem vai vides mainīgajiem:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Palaidiet vietējo diagnostiku, neatverot informācijas paneli:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Pārvaldiet pakalpojumu sniedzējus no SSH vai skriptiem, neatverot informācijas paneli:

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

## CLI rīka konfigurācija

### 1) Savienojiet pakalpojumu sniedzējus un izveidojiet API atslēgu

1. Atveriet informācijas paneli → `Providers` un pievienojiet vismaz vienu pakalpojumu sniedzēju (taustiņu OAuth vai API ).
2. Atveriet informācijas paneli → `Endpoints` un izveidojiet API atslēgu.
3. (Neobligāti) Atveriet informācijas paneli → `Combos` un iestatiet rezerves ķēdi.

### 2) Norādiet savu kodēšanas rīku

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Ja jūsu redaktors nevar nosūtīt `Authorization: Bearer ...`, izmantojiet tokenizēto saderības bāzi:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Pieprasījumu žurnālā un lietošanas vēsturē šie ceļi tiek glabāti ar `[redacted]` atslēgas vietā. Reversais starpniekserveris vai piekļuves žurnāls OmniRoute priekšā joprojām redz pilnu URL, tāpēc dodiet priekšroku `Authorization` galvenei ikreiz, kad redaktors var to nosūtīt.

Darbojas ar Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode un ar OpenAI saderīgu SDKs.

#### Automātiska konfigurēšana ar `setup-*`

Tā vietā, lai ar roku ielīmētu pamata URL un atslēgu, ļaujiet OmniRoute ierakstīt katra rīka konfigurāciju no tiešsaistes modeļu kataloga. Viena komanda katram rīkam:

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

Katrs pieņem `--remote <url> --api-key <key>`, lai konfigurētu vietējo rīku pret a** tālvadības pults** OmniRoute un `--dry-run`, lai priekšskatītu. Lai palaistu CLI ar ievadītu pareizo env un vispār bez konfigurācijas, izmantojiet vispārīgo palaišanas programmu `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); mantotās katra rīka palaišanas ierīces `omniroute launch` (Claude Code) un `omniroute launch-codex` (Codex) joprojām ir pieejamas.

Pilnu tabulu (ko raksta katra komanda, katru karogu, vietējo un attālo, bāzes URL `/v1` konvencijas) skatiet** [CLI integrācijas](./CLI-INTEGRATIONS.md)** .

Detalizētu katra rīka konfigurāciju (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code , Copilot u.c.) skatiet speciālajā** [CLI rīku rokasgrāmata](../reference/CLI-TOOLS.md)** .

---

## Protokola iestatīšana (MCP + A2A)

### MCP iestatīšana (modeļa konteksta protokols)

Sākt MCP transportēšanu stdio režīmā:

```bash
omniroute --mcp
```

Ieteicamā validācijas plūsma:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP klienta konfigurācija

**Claude Code:**

Claude Code savienojas pa HTTP, kas `omniroute --mcp` (stdio) nesākas. HTTP transportēšana pēc noklusējuma ir izslēgta: vispirms iespējojiet to darbošajā serverī. Kad ir iespējota pieteikšanās informācijas panelī, pieprasījums bez akreditācijas datiem saņem `401`, tāpēc nododiet API taustiņu, kurā ir `mcp:connect` (vai `manage`); arī atslēgai bez `manage`/`admin` ir nepieciešams katra rīka tvērums (skatiet [MCP Server → MCP rīku tvērumi](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Pievienojiet saviem MCP iestatījumiem (stdio, ar taustiņu, lai zvanītājam būtu galvenais):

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

Vai arī, ja `mcpTransport` ir `streamable-http` (iestatiet to uz `/dashboard/mcp` vai ar `omniroute mcp enable --transport streamable-http`), norādiet klienta attālā MCP servera ierakstu uz `http://localhost:20128/api/mcp/stream`.

Atslēga pārvietojas kā `Authorization: Bearer <api-key>` (skatiet [sadaļu MCP Server → Attālā piekļuve](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) attāliem saimniekiem; attālajai atslēgai ir nepieciešams `mcp:connect` un tā read/write tvērumi).

**Pilna MCP dokumentācija:** [MCP serveris README](../../open-sse/mcp-server/README.md) — rīki, IDE konfigurācijas, Python/TS/Go klienti. Operatora atsauce uz saspiešanas CCR/dedup rīkiem (marķieri, priekšnosacījumi, katra rīka tvērumi, izguves lappušu šķirošana, diagnostika): [Compression Engines → Priekšnosacījumi / operatora rokasgrāmata](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A iestatīšana (aģenta-aģenta protokols)

Pārbaudi aģenta karti:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Nosūtīt uzdevumu:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Pilna A2A dokumentācija:** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, prasmes, straumēšana, uzdevumu dzīves cikls.

---

## Taimauta konfigurācija

### Pamata noildzes

Lielākajai daļai izvietošanas gadījumu ir nepieciešami tikai šie divi mainīgie:

| Mainīgs                  | Noklusējums                | Mērķis                                                                                                                                                                  |
| ------------------------ | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                   | Koplietota bāzlīnija augšpus atbildes sākuma noildzei, slēptiem Undici noildzes gadījumiem, TLS pirkstu nospiedumu pieprasījumiem un API tilta request/proxy taimautiem |
| `STREAM_IDLE_TIMEOUT_MS` | manto `REQUEST_TIMEOUT_MS` | Maksimālā atstarpe starp straumēšanas daļām, pirms OmniRoute pārtrauc SSE straumi                                                                                       |

Atgriezeniskā saderība ir saglabāta: esošie `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` un citi slāņa noildzes varianti joprojām darbojas un ignorē koplietoto bāzes līniju.

### Piezīmes par pakalpojumu sniedzēju

Ar Claude Code saderīgām augšupējām straumēm (`anthropic-compatible-cc-*`) OmniRoute atvasina izejošo `X-Stainless-Timeout` galveni no atrisinātā ielādes taimauta, lai pakalpojumu sniedzēja puses lasīšanas noildzes būtu saskaņotas ar jūsu env konfigurāciju.

Trešās puses Claude Code saderīgiem reversajiem starpniekserveriem OmniRoute saglabā konservatīvu noklusējuma `anthropic-beta` kopu un, ja `Client Cache Control` ir atstāta uz `Auto`, pārsūta tikai klienta nodrošinātos `cache_control` marķierus. Iespējojiet katram savienojumam paredzēto slēdzi “Iespējot rediģēšanas domāšanas beta versiju” tikai tad, ja augšpusei īpaši nepieciešamas rediģētas Claude domāšanas straumes.

### Papildu noildzes ignorēšana

| Mainīgs                                  | Noklusējums                                | Mērķis                                                                                  |
| ---------------------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | manto `REQUEST_TIMEOUT_MS`                 | Augšējais atbildes sākuma taimauts tiek izmantots, līdz tiek saņemtas atbildes galvenes |
| `FETCH_HEADERS_TIMEOUT_MS`               | manto `FETCH_TIMEOUT_MS`                   | Undici laika ierobežojums augšpus atbilžu galveņu saņemšanai                            |
| `FETCH_BODY_TIMEOUT_MS`                  | manto `FETCH_TIMEOUT_MS`                   | Undici laika ierobežojums starp augšpus ķermeņa daļām (`0` to atspējo)                  |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Undici TCP savienojuma taimauts                                                         |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Undici dīkstāves uzturēšanas dzīvības ligzdas taimauts                                  |
| `TLS_CLIENT_TIMEOUT_MS`                  | manto `FETCH_TIMEOUT_MS`                   | Noildze TLS pirkstu nospiedumu pieprasījumiem, kas veikti, izmantojot `wreq-js`         |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | manto `REQUEST_TIMEOUT_MS` vai `600000`    | Taimauts `/v1` starpniekservera pārsūtīšanai no API porta uz informācijas paneļa portu  |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | Ienākošā pieprasījuma taimauts API tilta serverī                                        |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | Ienākošās galvenes taimauts API tilta serverī                                           |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | Uzturēšanas taimauts API tilta serverī                                                  |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | Socket neaktivitātes taimauts API tilta serverī (`0` to atspējo)                        |

> **Piezīme:** Straumēšanas pieprasījumiem `FETCH_TIMEOUT_MS` attiecas tikai uz savienojuma iestatīšanu/gaidīšanu uz pirmo augšupējo atbildi. Kad straume ir aktīva, OmniRoute tiks pārtraukta tikai faktiskā apstāšanās (`STREAM_IDLE_TIMEOUT_MS`) vai Undici ķermeņa neaktivitātes (`FETCH_BODY_TIMEOUT_MS`) gadījumā.

### Reversā starpniekservera saderība

Ja palaižat OmniRoute aiz Nginx, Caddy, Cloudflare vai cita apgrieztā starpniekservera, pārliecinieties, vai starpniekservera noildzes ir lielākas nekā jūsu OmniRoute stream/fetch noildzes.

Starpniekserveris arī pārtrauc savienojumu, kas pārāk ilgi klusē. Cik ilgi atbilde tiek klusēta, ir atkarīgs no tās veida:

- A** straume** nav kluss. OmniRoute nosūta sirdspukstus ik pēc 15 s (`SSE_HEARTBEAT_INTERVAL_MS`, `0` to izslēdz). Tas ir Anthropic `ping`, OpenAI gabals bez izvēles (tukšs gabals Gemini maršrutā) vai atbildes `response.in_progress` notikums. Citiem straumes formātiem sirdsdarbība ir `:` komentāra rindiņa, un tā tiek nosūtīta tikai tad, kad `OMNIROUTE_SSE_COMMENTS=on`.
- A** nestraumēšana** atbilde klusē, līdz tā ir gatava. OmniRoute šajā laikā neko nesūta, ja vien neesat iestatījis `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Tas attiecas uz `/v1/messages`, `/v1/responses` un `/v1/chat/completions`.

Šie signāli netiek pievienoti, ja Bifrost blakusvāģis vai pakalpojumu sniedzējs, kas iestatīts uz `OMNIROUTE_SELF_HOSTED_PROVIDERS`, atbild `/v1/chat/completions` vai kad Bifrost straumē `/v1/messages`. Šeit iestatiet starpniekservera ierobežojumu virs garākā augšteces klusuma.

| Ierobežot                                     | Ko tas sagriež                                            | Ko darīt                                                                                                                                                                                                                                                        |
| --------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (noklusējuma 60 s) | Savienojums bez baita no OmniRoute tik ilgi               | Straumes paliek atvērtas sirdsdarbības dēļ. Ja atbildes nav straumētas, iestatiet to virs lēnākās atbildes vai iestatiet `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [VM ceļvedis](../ops/VM_DEPLOYMENT_GUIDE.md) izmanto `600s`.                                       |
| Cloudflare (kļūda 524)                        | Savienojums bez baita no OmniRoute 125 sekundes           | Iestatiet `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Pēc šī laika OmniRoute vispirms nosūta `200`. Novēlota kļūda tiek parādīta kā JSON kļūdas pamatteksts zem šī `200`. Tikai uzņēmuma zonas var palielināt ierobežojumu līdz 6000 sekundēm.                    |
| galvenā servera `requestTimeout`              | Pieprasījums, ka klients nav pabeidzis sūtīšanu pēc 300 s | Nekas. Tas ir Node noklusējuma iestatījums, un OmniRoute to neiestata galvenajā serverī. Tas nepārtrauc pieprasījumu, kas ir pabeigts, un gaida lēnu atbildi. Sadalītā porta režīmā API ports izmanto `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (tabula iepriekš). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` pēc noklusējuma ir izslēgts. Pilnu tekstu skatiet [ENVIRONMENT.md](../reference/ENVIRONMENT.md).

---

## Dalīto portu režīms

Palaidiet API un informācijas paneli atsevišķos portos sarežģītākiem scenārijiem (reversais starpniekserveris, konteineru tīklošana):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:                 http://localhost:20128/v1
# Informācijas panelis: http://localhost:20129
```

---

## Nederīga Linux (xbps-src) veidne

Void Linux lietotāji var izveidot vietējo pakotni, izmantojot `xbps-src`. Saglabājiet šo bloku kā `srcpkgs/omniroute/template`:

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

## Notiek atjaunināšana

Šīs darbības atjaunina globālo npm install (`npm install -g omniroute`). Komanda `omniroute update` palaiž `npm install -g`.

1. **Dublējiet savus datus.** Atjauninājums veido tikai CLI programmas failu kopijas. Tas nekopē jūsu datu bāzi.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Pārbaudiet, vai nav jauna versija.**

   ```bash
   omniroute update --check
   ```

   Izejas kods ir `0`, kad esat informēts par jaunāko informāciju. Tas ir `1`, ja pastāv jaunāka versija vai ja jaunāko versiju nevar nolasīt.

3. **Lietojiet atjauninājumu.**

   ```bash
   omniroute update --apply
   ```

   `--apply` neprasa apstiprinājumu. Tā vietā pievienojiet `--dry-run`, lai redzētu instalēšanas komandu, to nepalaižot. Lai atjauninātu manuāli, palaidiet to pašu komandu, ko palaiž atjauninātājs:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Restartējiet serveri.** Darbojošs serveris saglabā veco versiju līdz tā restartēšanai.

   ```bash
   omniroute restart
   ```

   Ja sākāt serveri ar `--port`, norādiet to pašu `--port` šeit. Ja systemd vai pm2 palaiž serveri, restartējiet to ar šo rīku.

Lai iegūtu automātisku atkopšanu, pievienojiet karogu pašam atjauninājumam: `omniroute update --apply --rollback-on-failure`. Ja jaunā versija netiek startēta, atjauninātājs atgriež iepriekšējo versiju un tās datus. Karogs nelabo atjauninājumu, kas jau neizdevās bez tā. Tas darbojas globālā npm install uz Linux ar dēmona pakalpojumu. Skatiet [sadaļu Atkopšana no neveiksmīga atjauninājuma](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Lai atjaunotu datu dublējumu, vispirms apturiet serveri. `omniroute restore` atsakās palaist, kamēr serveris darbojas.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Atinstalēšana

| Komanda                  | Darbība                                                                                       |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Noņem sistēmas lietotni, bet **saglabā jūsu datubāzi un konfigurācijas** mapē `~/.omniroute`. |
| `npm run uninstall:full` | Noņem lietotni UN neatgriezeniski **izdzēš visas konfigurācijas, atslēgas un datubāzes**.     |

> Detalizētus norādījumus par atinstalēšanu ar visām metodēm skatiet failā [UNINSTALL.md](./UNINSTALL.md).
