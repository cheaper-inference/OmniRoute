# 📖 Setup Guide — OmniRoute (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Fullständig installationsreferens för OmniRoute. För snabbversionen, se [Snabbstart i README](../README.md#-quick-start).

## Innehållsförteckning

- [Installationsmetoder](#install-methods)
- [CLI Verktygskonfiguration](#cli-tool-configuration)
- [Protokollinställningar (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Timeout-konfiguration](#timeout-configuration)
- [Split-Port-läge](#split-port-mode)
- [Void Linux (xbps-src)](#void-linux-xbps-src-template)
- [Uppdaterar](#updating)
- [Avinstallerar](#uninstalling)

---

<a id="install-methods"></a>

## Installationsmetoder

### npm (rekommenderas)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Instrumentpanelen öppnas vid `http://localhost:20128` och API basen URL är `http://localhost:20128/v1`.

> **npm användare:** Kommandot hoppar över paketinstallationsskript med avsikt. Paketen innehåller redan de förbyggda inbyggda filerna. För hur du kontrollerar dem, se [npm-installationsskript blockerade](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm-användare:** `--allow-build` flaggan krävs för att aktivera inbyggda byggskript för `better-sqlite3` och `@swc/core`. Kommandot `pnpm approve-builds -g` stöds inte för globala installationer på pnpm v11.

### Arch Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[AUR paketet](https://aur.archlinux.org/packages/omniroute-bin) installerar OmniRoute och tillhandahåller en systemd användartjänst.

### Från Källa

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows notera:** Som standard använder OmniRoute `%APPDATA%\omniroute` när den äldre `%USERPROFILE%\.omniroute` katalogen inte finns. Ställ in `DATA_DIR` för att välja en annan datakatalogplats.

<!-- -->

> **Notera:** `npm install` genererar automatiskt `.env` från `.env.example` vid första körningen. Efterföljande installationer kommer inte att skriva över en befintlig `.env`, så anpassningar bevaras. För att seed igen, ta bort `.env` innan du kör igen.

### Docker

Se [Docker guiden](./DOCKER_GUIDE.md) för fullständig Docker installation inklusive Compose-profiler och Caddy HTTPS.

### Desktop-app (Electron)

OmniRoute skickar ett skrivbordspaket byggt på Electron 41 + elektronbyggare 26.10. Tillgängliga skript (workspace root):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Utgåvor av skrivbordsinstallationsprogram är bifogade till GitHub Releases. För hela Electron djupdykningen (signering, IPC bridge, distros), se [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Huvudlös server (CI/automation)

För obevakade inställningar (Docker, Kubernetes, CI), använd:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

I kombination med env vars (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET`, etc.) låter detta dig snurra upp en OmniRoute instans som är helt skriptbar.

### CLI Alternativ

| Kommando                | Beskrivning                                                                   |
| ----------------------- | ----------------------------------------------------------------------------- |
| `omniroute`             | Starta server (`PORT=20128`, API och instrumentpanel på samma port)           |
| `omniroute setup`       | Guidad CLI-introduktion för lösenord och första leverantör                    |
| `omniroute doctor`      | Kör lokala hälsokontroller utan att starta servern                            |
| `omniroute providers`   | Upptäck, lista, validera och testa leverantörer från CLI                      |
| `omniroute config`      | CLI verktygskonfiguration — lista, hämta, ställ in, validera konfigurationer  |
| `omniroute status`      | Offline status instrumentpanel — version, DB, verktyg, config                 |
| `omniroute logs`        | Streama användningsloggar från API (stöder `--follow`)                        |
| `omniroute update`      | Sök efter eller tillämpa OmniRoute uppdateringar                              |
| `omniroute provider`    | Hantera leverantörsanslutningar — lägga till, lista, ta bort, testa, standard |
| `omniroute --port 3000` | Ställ in canonical/API porten till 3000                                       |
| `omniroute --mcp`       | Starta MCP server (stdio transport)                                           |
| `omniroute --no-open`   | Öppna inte webbläsaren automatiskt                                            |
| `omniroute --help`      | Visa hjälp                                                                    |

Headless setup kan skriptas med flaggor eller miljövariabler:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Kör lokal diagnostik utan att öppna instrumentpanelen:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Hantera leverantörer från SSH eller skript utan att öppna instrumentpanelen:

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

## CLI Verktygskonfiguration

### 1) Anslut leverantörer och skapa API Key

1. Öppna Dashboard → `Providers` och anslut minst en leverantör (OAuth eller API key).
2. Öppna Dashboard → `Endpoints` och skapa en API-nyckel.
3. (Valfritt) Öppna Dashboard → `Combos` och ställ in din reservkedja.

### 2) Peka på ditt kodningsverktyg

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Om din editor inte kan skicka `Authorization: Bearer ...`, använd den tokeniserade kompatibilitetsbasen istället:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Förfrågningsloggen och användningshistoriken lagrar dessa sökvägar med `[redacted]` i stället för nyckeln. En omvänd proxy eller en åtkomstlogg framför OmniRoute ser fortfarande hela URL, så föredrar `Authorization` huvudet närhelst redaktören kan skicka den.

Fungerar med Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode och OpenAI-kompatibla SDKs.

#### Autokonfigurera med `setup-*`

Istället för att klistra in basen URL och nyckel för hand, låt OmniRoute skriva varje verktygs egen konfiguration från live-modellkatalogen. Ett kommando per verktyg:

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

Var och en accepterar `--remote <url> --api-key <key>` för att konfigurera ett lokalt verktyg mot en** avlägsen** OmniRoute, plus `--dry-run` för att förhandsgranska. För att starta en CLI med rätt env injicerad och ingen konfiguration skriven alls, använd den generiska startprogrammet `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); de äldre per-tool launchers `omniroute launch` (Claude Code) och `omniroute launch-codex` (Codex) förblir tillgängliga.

För den fullständiga tabellen (vad varje kommando skriver, varje flagga, lokal kontra fjärr, bas-URL `/v1` konventioner), se** [CLI integrationer](./CLI-INTEGRATIONS.md)** .

För detaljerad konfiguration per verktyg (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot, och mer), se dedikerade** [CLI Verktygsguide](../reference/CLI-TOOLS.md)** .

---

## Protokollinställningar (MCP + A2A)

### MCP Setup (Model Context Protocol)

Starta MCP transport i stdio-läge:

```bash
omniroute --mcp
```

Rekommenderat valideringsflöde:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP klientkonfiguration

**Claude Code:**

Claude Code ansluter över HTTP, vilket `omniroute --mcp` (stdio) inte startar. HTTP transporten är avstängd som standard: aktivera den på den körande servern först. När inloggning på instrumentpanelen är aktiverad får en begäran utan autentiseringsuppgifter `401`, så skicka en API nyckel som innehåller `mcp:connect` (eller `manage`); en nyckel utan `manage`/`admin` behöver också varje verktygs scopes (se [MCP Server → MCP tool scopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Lägg till i dina MCP inställningar (stdio, med nyckeln så att den som ringer har en huvudman):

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

Eller, när `mcpTransport` är `streamable-http` (ställ den på `/dashboard/mcp` eller med `omniroute mcp enable --transport streamable-http`), peka klientens fjärranslutna MCP server mot `http://localhost:20128/api/mcp/stream`.

Nyckeln går som `Authorization: Bearer <api-key>` (se [MCP Server → Fjärråtkomst](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) för fjärrvärdar; en fjärrnyckel behöver `mcp:connect` plus dess read/write omfång).

**Fullständig MCP-dokumentation:** [MCP Server README](../../open-sse/mcp-server/README.md) — verktyg, IDE configs, Python/TS/Go klienter. Operatörsreferens för komprimeringsverktygen CCR/dedup (markörer, förutsättningar, omfattningar per verktyg, paginering för hämtning, diagnostik): [Kompressionsmotorer → Förutsättningar / operatörsguide](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A inställningar (Agent-to-Agent-protokoll)

Verifiera agentkortet:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Skicka en uppgift:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Fullständig A2A-dokumentation:** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, färdigheter, streaming, uppgiftens livscykel.

---

## Timeout-konfiguration

### Grundläggande tidsgränser

För de flesta distributioner behöver du bara dessa två variabler:

| Variabel                 | Standard                   | Ändamål                                                                                                                                    |
| ------------------------ | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `REQUEST_TIMEOUT_MS`     | `600000`                   | Delad baslinje för uppströms svar-start timeout, dolda Undici timeouts, TLS fingeravtrycksbegäranden och API bridge request/proxy timeouts |
| `STREAM_IDLE_TIMEOUT_MS` | ärver `REQUEST_TIMEOUT_MS` | Maximalt gap mellan strömmande bitar innan OmniRoute avbryter SSE-strömmen                                                                 |

Bakåtkompatibilitet bevaras: befintliga `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS`, och andra tidsgränser per lager fungerar fortfarande och åsidosätter den delade baslinjen.

### Leverantörsspecifika anmärkningar

För Claude Code-kompatibla uppströms (`anthropic-compatible-cc-*`), härleder OmniRoute den utgående `X-Stainless-Timeout` huvudet från den lösta hämtningstimeouten så att lästimeouterna på leverantörssidan förblir i linje med din env-konfiguration.

För tredje parts Claude Code kompatibla omvända proxyservrar, behåller OmniRoute standardinställningen för `anthropic-beta` konservativ och, när `Client Cache Control` lämnas på `Auto`, vidarebefordrar endast klienttillförda `cache_control` markörer. Aktivera per-anslutning "Enable redact-thinking beta"-växling endast när uppströms specifikt kräver redigerade Claude tänkeströmmar.

### Avancerade tidsgränsöverskridanden

| Variabel                                 | Standard                                   | Ändamål                                                                        |
| ---------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------ |
| `FETCH_TIMEOUT_MS`                       | ärver `REQUEST_TIMEOUT_MS`                 | Uppströms svar-start timeout används tills svarsrubriker anländer              |
| `FETCH_HEADERS_TIMEOUT_MS`               | ärver `FETCH_TIMEOUT_MS`                   | Undici tidsgräns för att ta emot uppströms svarsrubriker                       |
| `FETCH_BODY_TIMEOUT_MS`                  | ärver `FETCH_TIMEOUT_MS`                   | Undici tidsgräns mellan uppströms kroppsdelar (`0` inaktiverar det)            |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Undici TCP connect timeout                                                     |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Undici idle keep-alive socket timeout                                          |
| `TLS_CLIENT_TIMEOUT_MS`                  | ärver `FETCH_TIMEOUT_MS`                   | Timeout för TLS-fingeravtrycksbegäranden gjorda via `wreq-js`                  |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | ärver `REQUEST_TIMEOUT_MS` eller `600000`  | Timeout för `/v1` proxy-vidarebefordran från API port till instrumentpanelport |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | Timeout för inkommande begäran på API-bryggservern                             |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | Timeout för inkommande header på API-bryggservern                              |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | Keep-alive timeout på API-bryggservern                                         |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | Socket inaktivitet timeout på API-bryggservern (`0` inaktiverar den)           |

> **Notera:** För strömningsförfrågningar täcker `FETCH_TIMEOUT_MS` endast anslutningskonfiguration / väntan på det första uppströmssvaret. När strömmen är aktiv kommer OmniRoute endast att avbryta vid ett verkligt stall (`STREAM_IDLE_TIMEOUT_MS`) eller Undici-kroppsinaktivitet (`FETCH_BODY_TIMEOUT_MS`).

### Omvänd proxykompatibilitet

Om du kör OmniRoute bakom Nginx, Caddy, Cloudflare eller annan omvänd proxy, se till att proxy-timeouterna också är högre än dina OmniRoute stream/fetch-timeouts.

En proxy avbryter också en anslutning som förblir tyst för länge. Hur länge ett svar förblir tyst beror på dess typ:

- A** strömma** är inte tyst. OmniRoute skickar ett hjärtslag var 15:e s (`SSE_HEARTBEAT_INTERVAL_MS`, `0` stänger av det). Det är en Anthropic `ping`, en OpenAI-bit utan val (en tom bit på Gemini-rutten), eller en Responses `response.in_progress` händelse. För andra stream-format är hjärtslaget en `:` kommentarrad, och den skickas endast när `OMNIROUTE_SSE_COMMENTS=on`.
- A** icke-strömmande** svaret är tyst tills det är klart. OmniRoute skickar ingenting under den tiden om du inte ställer in `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Det gäller för `/v1/messages`, `/v1/responses` och `/v1/chat/completions`.

Dessa signaler läggs inte till när en Bifrost sidovagn, eller en leverantör inställd i `OMNIROUTE_SELF_HOSTED_PROVIDERS`, svarar `/v1/chat/completions`, eller när Bifrost streamar `/v1/messages`. Där ställer du in proxygränsen över den längsta tystnaden i uppströms.

| Begränsa                                   | Vad det skär                                               | Vad ska man göra                                                                                                                                                                                                                                                 |
| ------------------------------------------ | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (standard 60 s) | En anslutning utan byte från OmniRoute så länge            | Strömmar förblir öppna på grund av hjärtslag. För icke-strömmande svar, ställ in det ovanför ditt långsammaste svar, eller ställ in `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [VM guiden](../ops/VM_DEPLOYMENT_GUIDE.md) använder `600s`.                              |
| Cloudflare (fel 524)                       | En anslutning utan byte från OmniRoute under 125 sekunder  | Ställ in `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Efter den tiden skickar OmniRoute `200` först. Ett sent fel kommer sedan som en JSON felkropp under den `200`. Endast Enterprise-zoner kan höja gränsen, upp till 6 000 sekunder.                             |
| `requestTimeout` för huvudservern          | En begäran som klienten inte har skickat klart efter 300 s | Ingenting. Det är nodens standard, och OmniRoute ställer inte in det på huvudservern. Den klipper inte en förfrågan som är komplett och väntar på ett långsamt svar. I delad port-läge använder API porten `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (tabell ovan). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` är avstängt som standard. Se [ENVIRONMENT.md](../reference/ENVIRONMENT.md) för hela texten.

---

## Läge med separata portar

Kör API och instrumentpanelen på separata portar för avancerade scenarier (omvänd proxy, containernätverk):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:              http://localhost:20128/v1
# Instrumentpanel:  http://localhost:20129
```

---

## Void Linux (xbps-src) mall

För Void Linux användare kan du bygga ett inbyggt paket med `xbps-src`. Spara detta block som `srcpkgs/omniroute/template`:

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

## Uppdaterar

Dessa steg uppdaterar en global npm install (`npm install -g omniroute`). Kommandot `omniroute update` kör `npm install -g`.

1. **Säkerhetskopiera dina data.** Uppdateringen gör endast en kopia av CLI-programfilerna. Den kopierar inte din databas.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Sök efter en ny version.**

   ```bash
   omniroute update --check
   ```

   Utgångskoden är `0` när du är uppdaterad. Det är `1` när en nyare version finns, eller när den senaste versionen inte kan läsas.

3. **Tillämpa uppdateringen.**

   ```bash
   omniroute update --apply
   ```

   `--apply` ber inte om bekräftelse. Lägg till `--dry-run` istället för att se installationskommandot utan att köra det. För att uppdatera för hand, kör samma kommando som uppdateringsprogrammet kör:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Starta om servern.** En körande server behåller den gamla versionen tills den startar om.

   ```bash
   omniroute restart
   ```

   Om du startade servern med `--port`, ge samma `--port` här. Om systemd eller pm2 kör servern, starta om den med det verktyget.

För att få automatisk återställning, lägg till flaggan i själva uppdateringen: `omniroute update --apply --rollback-on-failure`. Om den nya versionen inte startar, återställer uppdateringsprogrammet den tidigare versionen och dess data. Flaggan reparerar inte en uppdatering som redan misslyckades utan den. Det fungerar för en global npm install på Linux med en demontjänst. Se [Återställa från en misslyckad uppdatering](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

För att återställa en säkerhetskopia, stoppa servern först. `omniroute restore` vägrar att köra medan servern är uppe.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Avinstallation

| Kommando                 | Åtgärd                                                                                       |
| ------------------------ | -------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Tar bort systemappen men **behåller din databas och dina konfigurationer** i `~/.omniroute`. |
| `npm run uninstall:full` | Tar bort appen OCH **raderar permanent alla konfigurationer, nycklar och databaser**.        |

> Detaljerade avinstallationsanvisningar för alla metoder finns i [UNINSTALL.md](./UNINSTALL.md).
