# 📖 Setup Guide — OmniRoute (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Komplet opsætningsreference til OmniRoute. Se [Hurtig start i README](../README.md#-quick-start) for den korte version.

## Indholdsfortegnelse

- [Installationsmetoder](#install-methods)
- [CLI Værktøjskonfiguration](#cli-tool-configuration)
- [Protokolopsætning (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Timeout-konfiguration](#timeout-configuration)
- [Split-Port-tilstand](#split-port-mode)
- [Ugyldig Linux (xbps-src)](#void-linux-xbps-src-template)
- [Opdaterer](#updating)
- [Afinstallerer](#uninstalling)

---

<a id="install-methods"></a>

## Installationsmetoder

### npm (anbefales)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Dashboard åbner ved `http://localhost:20128` og API base URL er `http://localhost:20128/v1`.

> **npm brugere:** Kommandoen springer pakkeinstallationsscripts over med vilje. Pakkerne indeholder allerede de forudbyggede native filer. For hvordan du tjekker dem, se [npm install-scripts blocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm-brugere:** `--allow-build` flaget er påkrævet for at aktivere native build-scripts til `better-sqlite3` og `@swc/core`. `pnpm approve-builds -g` kommandoen understøttes ikke for globale installationer på pnpm v11.

### Arch Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[AUR pakken](https://aur.archlinux.org/packages/omniroute-bin) installerer OmniRoute og giver en systemd brugerservice.

### Fra Kilde

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows bemærk:** Som standard bruger OmniRoute `%APPDATA%\omniroute`, når det gamle `%USERPROFILE%\.omniroute` bibliotek ikke er til stede. Indstil `DATA_DIR` til at vælge en anden datamappeplacering.

<!-- -->

> **Note:** `npm install` genererer automatisk `.env` fra `.env.example` ved første kørsel. Efterfølgende installationer vil ikke overskrive en eksisterende `.env`, så tilpasninger bevares. For at genseed skal du slette `.env` før du kører igen.

### Docker

Se [Docker vejledningen](./DOCKER_GUIDE.md) for komplet Docker opsætning inklusive Compose-profiler og Caddy HTTPS.

### Desktop-app (Electron)

OmniRoute sender en desktop wrapper bygget på Electron 41 + electron-builder 26.10. Tilgængelige scripts (arbejdsområderod):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Udgivelser af desktop-installationsprogrammerne er knyttet til GitHub Releases. Se [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_ for hele Electron-dybdedykket (signering, IPC bro, distros).

### Hovedløs server (CI/automation)

Til uovervågede opsætninger (Docker, Kubernetes, CI) skal du bruge:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

Kombineret med env vars (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET`, etc.) lader dette dig spinne en OmniRoute instans op, der er fuldt scriptbar.

### CLI indstillinger

| Kommando                | Beskrivelse                                                               |
| ----------------------- | ------------------------------------------------------------------------- |
| `omniroute`             | Start server (`PORT=20128`, API og dashboard på samme port)               |
| `omniroute setup`       | Guidet CLI-onboarding for adgangskode og første udbyder                   |
| `omniroute doctor`      | Kør lokale sundhedstjek uden at starte serveren                           |
| `omniroute providers`   | Opdag, liste, valider og test udbydere fra CLI                            |
| `omniroute config`      | CLI-værktøjskonfiguration — liste, hent, sæt, valider konfigurationer     |
| `omniroute status`      | Offline status dashboard — version, DB, værktøjer, config                 |
| `omniroute logs`        | Stream brugslogfiler fra API (understøtter `--follow`)                    |
| `omniroute update`      | Se efter eller anvend OmniRoute opdateringer                              |
| `omniroute provider`    | Administrer udbyderforbindelser — tilføje, liste, fjerne, teste, standard |
| `omniroute --port 3000` | Indstil canonical/API porten til 3000                                     |
| `omniroute --mcp`       | Start MCP server (stdio transport)                                        |
| `omniroute --no-open`   | Åbn ikke browseren automatisk                                             |
| `omniroute --help`      | Vis hjælp                                                                 |

Headless setup kan scriptes med flag eller miljøvariabler:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Kør lokal diagnostik uden at åbne dashboardet:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Administrer udbydere fra SSH eller scripts uden at åbne dashboardet:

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

## CLI Værktøjskonfiguration

### 1) Tilslut udbydere og opret API nøgle

1. Åbn Dashboard → `Providers` og tilslut mindst én udbyder (OAuth eller API key).
2. Åbn Dashboard → `Endpoints` og opret en API nøgle.
3. (Valgfrit) Åbn Dashboard → `Combos`, og sæt din reservekæde.

### 2) Peg dit kodningsværktøj

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Hvis din editor ikke kan sende `Authorization: Bearer ...`, skal du bruge den tokeniserede kompatibilitetsbase i stedet:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Anmodningsloggen og brugshistorikken gemmer disse stier med `[redacted]` i stedet for nøglen. En omvendt proxy eller en adgangslog foran OmniRoute ser stadig den fulde URL, så foretræk `Authorization` headeren, når editoren kan sende den.

Virker med Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode og OpenAI-kompatibel SDKs.

#### Auto-konfigurer med `setup-*`

I stedet for at indsætte basen URL og nøgle i hånden, lad OmniRoute skrive hvert værktøjs egen konfiguration fra live-modelkataloget. En kommando pr. værktøj:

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

Hver accepterer `--remote <url> --api-key <key>` for at konfigurere et lokalt værktøj mod en** fjern** OmniRoute, plus `--dry-run` for at få vist. For at starte en CLI med den rigtige env injiceret og slet ingen konfiguration skrevet, skal du bruge den generiske launcher `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); de ældre per-værktøj launchers `omniroute launch` (Claude Code) og `omniroute launch-codex` (Codex) forbliver tilgængelige.

For den fulde tabel (hvad hver kommando skriver, hvert flag, lokal kontra fjern, base-URL `/v1` konventioner), se** [CLI integrationer](./CLI-INTEGRATIONS.md)** .

For detaljeret konfiguration per værktøj (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot og mere), se** [CLI Værktøjsvejledning](../reference/CLI-TOOLS.md)** .

---

## Protokolopsætning (MCP + A2A)

### MCP-opsætning (modelkontekstprotokol)

Start MCP-transport i stdio-tilstand:

```bash
omniroute --mcp
```

Anbefalet valideringsflow:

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

Claude Code forbinder over HTTP, som `omniroute --mcp` (stdio) ikke starter. HTTP transporten er slået fra som standard: aktiver den på den kørende server først. Når dashboard-login er aktiveret, får en anmodning uden legitimationsoplysninger `401`, så send en API nøgle, der holder `mcp:connect` (eller `manage`); en nøgle uden `manage`/`admin` har også brug for hvert værktøjs omfang (se [MCP Server → MCP tool scopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Tilføj til dine MCP-indstillinger (stdio, med tasten, så den, der ringer op) har en hovedperson):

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

Eller, når `mcpTransport` er `streamable-http` (indstil den på `/dashboard/mcp` eller med `omniroute mcp enable --transport streamable-http`), peg klientens eksterne MCP serverindgang mod `http://localhost:20128/api/mcp/stream`.

Nøglen kører som `Authorization: Bearer <api-key>` (se [MCP Server → Fjernadgang](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) for fjernværter; en fjernnøgle har brug for `mcp:connect` plus dens read/write-omfang).

**Fuld MCP dokumentation:** [MCP Server README](../../open-sse/mcp-server/README.md) — værktøjer, IDE configs, Python/TS/Go klienter. Operatørreference for kompressions- CCR/dedup-værktøjerne (markører, forudsætninger, omfang pr. værktøj, paginering til hentning, diagnostik): [Kompressionsmotorer → Forudsætninger / operatørvejledning](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A opsætning (agent-til-agent-protokol)

Bekræft agentkortet:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Send en opgave:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Fuld A2A dokumentation:** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, færdigheder, streaming, opgavelivscyklus.

---

## Timeout-konfiguration

### Grundlæggende timeouts

Til de fleste implementeringer har du kun brug for disse to variabler:

| Variabel                 | Misligholdelse             | Formål                                                                                                                                       |
| ------------------------ | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                   | Delt baseline for upstream respons-start timeout, skjulte Undici timeouts, TLS fingeraftryk anmodninger og API bridge request/proxy timeouts |
| `STREAM_IDLE_TIMEOUT_MS` | arver `REQUEST_TIMEOUT_MS` | Maksimalt mellemrum mellem streaming chunks før OmniRoute afbryder SSE streamen                                                              |

Bagudkompatibilitet er bevaret: eksisterende `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` og andre timeoutvarianter pr. lag fungerer stadig og tilsidesætter den delte basislinje.

### Udbyder-specifikke noter

For Claude Code-kompatible upstreams (`anthropic-compatible-cc-*`), udleder OmniRoute den udgående `X-Stainless-Timeout` header fra den løste hente-timeout, så læsetimeouts på udbydersiden forbliver på linje med din env-konfiguration.

For tredjeparts Claude Code-kompatible omvendte proxyer, beholder OmniRoute standard `anthropic-beta` sættet konservativt, og når `Client Cache Control` efterlades på `Auto`, videresender den kun klient-leverede `cache_control` markører. Aktiver kun per-forbindelse "Aktiver redact-thinking beta" til/fra, når upstream specifikt kræver redigerede Claude tænkestrømme.

### Avanceret timeout-tilsidesættelse

| Variabel                                 | Misligholdelse                             | Formål                                                                 |
| ---------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | arver `REQUEST_TIMEOUT_MS`                 | Opstrøms svar-start timeout bruges, indtil svaroverskrifter ankommer   |
| `FETCH_HEADERS_TIMEOUT_MS`               | arver `FETCH_TIMEOUT_MS`                   | Undici tidsgrænse for modtagelse af upstream-svar-headers              |
| `FETCH_BODY_TIMEOUT_MS`                  | arver `FETCH_TIMEOUT_MS`                   | Undici tidsgrænse mellem opstrøms kropsstykker (`0` deaktiverer det)   |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Undici TCP connect timeout                                             |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Undici inaktiv keep-alive-stik-timeout                                 |
| `TLS_CLIENT_TIMEOUT_MS`                  | arver `FETCH_TIMEOUT_MS`                   | Timeout for TLS-fingeraftryksanmodninger foretaget via `wreq-js`       |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | arver `REQUEST_TIMEOUT_MS` eller `600000`  | Timeout for `/v1` proxy-videresendelse fra API-port til dashboard-port |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | Timeout for indgående anmodning på API-broserveren                     |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | Timeout for indgående header på API-broserveren                        |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | Keep-alive timeout på API-broserveren                                  |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | Socket inaktivitet timeout på API-broserveren (`0` deaktiverer den)    |

> **Note:** For streamingforespørgsler dækker `FETCH_TIMEOUT_MS` kun forbindelsesopsætning / venter på det første upstream-svar. Når streamen er aktiv, vil OmniRoute kun afbryde ved en faktisk stall (`STREAM_IDLE_TIMEOUT_MS`) eller Undici body inaktivitet (`FETCH_BODY_TIMEOUT_MS`).

### Omvendt proxykompatibilitet

Hvis du kører OmniRoute bag Nginx, Caddy, Cloudflare eller en anden omvendt proxy, skal du sørge for, at proxy-timeouts også er højere end dine OmniRoute stream/fetch-timeouts.

En proxy afbryder også en forbindelse, der forbliver tavs for længe. Hvor længe et svar forbliver tavst afhænger af dets art:

- EN** strøm** er ikke tavs. OmniRoute sender et hjerteslag hvert 15. sekund (`SSE_HEARTBEAT_INTERVAL_MS`, `0` slår det fra). Det er en Anthropic `ping`, en OpenAI chunk uden valg (en tom chunk på Gemini ruten) eller en Responses `response.in_progress` begivenhed. For andre stream-formater er hjerteslaget en `:` kommentarlinje, og det sendes kun, når `OMNIROUTE_SSE_COMMENTS=on`.
- EN** ikke-streaming** svaret er stille, indtil det er klar. OmniRoute sender intet i den tid, medmindre du indstiller `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Det gælder for `/v1/messages`, `/v1/responses` og `/v1/chat/completions`.

Disse signaler tilføjes ikke, når en Bifrost-sidevogn eller en udbyder indstillet i `OMNIROUTE_SELF_HOSTED_PROVIDERS`, svarer `/v1/chat/completions`, eller når Bifrost streamer `/v1/messages`. Der skal du sætte proxygrænsen over den længste stilhed i upstream.

| Begrænse                                   | Hvad det skærer                                                    | Hvad skal man gøre                                                                                                                                                                                                                                             |
| ------------------------------------------ | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (standard 60 s) | En forbindelse uden byte fra OmniRoute så længe                    | Vandløb forbliver åbne på grund af hjerteslag. For ikke-streamingsvar skal du indstille det over dit langsomste svar eller indstille `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [VM guiden](../ops/VM_DEPLOYMENT_GUIDE.md) bruger `600s`.                             |
| Cloudflare (fejl 524)                      | En forbindelse uden byte fra OmniRoute i 125 sekunder              | Indstil `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Efter det tidspunkt sender OmniRoute først `200`. En sen fejl ankommer derefter som en JSON fejltekst under den `200`. Kun Enterprise-zoner kan hæve grænsen, op til 6.000 sekunder.                         |
| `requestTimeout` på hovedserveren          | En anmodning, som klienten ikke er færdig med at sende efter 300 s | Intet. Det er node-standarden, og OmniRoute indstiller det ikke på hovedserveren. Det skærer ikke en anmodning, der er komplet, og venter på et langsomt svar. I split-port-tilstand bruger API porten `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (tabel ovenfor). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` er slået fra som standard. Se [ENVIRONMENT.md](../reference/ENVIRONMENT.md) for den fulde tekst.

---

## Tilstand med separate porte

Kør API og Dashboard på separate porte til avancerede scenarier (reverse proxy, container-netværk):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:       http://localhost:20128/v1
# Dashboard: http://localhost:20129
```

---

## Ugyldig Linux (xbps-src) skabelon

For Void Linux-brugere kan du bygge en indbygget pakke ved hjælp af `xbps-src`. Gem denne blok som `srcpkgs/omniroute/template`:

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

## Opdaterer

Disse trin opdaterer en global npm install (`npm install -g omniroute`). `omniroute update` kommandoen kører `npm install -g`.

1. **Sikkerhedskopier dine data.** Opdateringen laver kun en kopi af CLI-programfilerne. Det kopierer ikke din database.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Se efter en ny version.**

   ```bash
   omniroute update --check
   ```

   Udgangskoden er `0` når du er opdateret. Det er `1`, når der findes en nyere version, eller når den seneste version ikke kan læses.

3. **Anvend opdateringen.**

   ```bash
   omniroute update --apply
   ```

   `--apply` beder ikke om bekræftelse. Tilføj `--dry-run` i stedet for at se installationskommandoen uden at køre den. For at opdatere manuelt skal du køre den samme kommando, som opdateringsprogrammet kører:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Genstart serveren.** En kørende server beholder den gamle version, indtil den genstarter.

   ```bash
   omniroute restart
   ```

   Hvis du startede serveren med `--port`, giv den samme `--port` her. Hvis systemd eller pm2 kører serveren, genstart den med det værktøj.

For at få automatisk gendannelse skal du tilføje flaget til selve opdateringen: `omniroute update --apply --rollback-on-failure`. Hvis den nye version ikke starter, sætter opdateringsprogrammet den tidligere version og dens data tilbage. Flaget reparerer ikke en opdatering, der allerede mislykkedes uden det. Det virker for en global npm install på Linux med en dæmontjeneste. Se [Gendannelse fra en mislykket opdatering](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

For at gendanne en sikkerhedskopi af data skal du først stoppe serveren. `omniroute restore` nægter at køre, mens serveren er oppe.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Afinstallation

| Kommando                 | Handling                                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Fjerner systemappen, men **bevarer din database og dine konfigurationer** i `~/.omniroute`. |
| `npm run uninstall:full` | Fjerner appen OG **sletter alle konfigurationer, nøgler og databaser permanent**.           |

> Se [UNINSTALL.md](./UNINSTALL.md) for detaljerede afinstallationsinstruktioner for alle metoder.
