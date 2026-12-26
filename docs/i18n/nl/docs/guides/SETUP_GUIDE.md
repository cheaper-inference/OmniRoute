# 📖 Setup Guide — OmniRoute (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Volledige installatiehandleiding voor OmniRoute. Zie voor de snelle versie de [Snelstart in de README](../README.md#-quick-start).

## Inhoudsopgave

- [Installatiemethoden](#install-methods)
- [Configuratie van CLI-tools](#cli-tool-configuration)
- [Protocolconfiguratie (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Time-outconfiguratie](#timeout-configuration)
- [Modus met gesplitste poorten](#split-port-mode)
- [Void Linux (xbps-src)](#void-linux-xbps-src-template)
- [De-installatie](#uninstalling)

---

<a id="install-methods"></a>

## Installatiemethoden

### npm (aanbevolen)

```bash
npm install -g omniroute
omniroute
```

Dashboard wordt geopend op `http://localhost:20128` en API basis URL is `http://localhost:20128/v1`.

> **npm-gebruikers:** Als npm waarschuwt dat installatiescripts zijn geblokkeerd (bijvoorbeeld `omniroute`, `better-sqlite3`), zie [Problemen oplossen met — npm install-scripts geblokkeerd](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm-gebruikers:** de `--allow-build` vlag is vereist om native build-scripts voor `better-sqlite3` en `@swc/core` in te schakelen. De opdracht `pnpm approve-builds -g` wordt niet ondersteund voor globale installaties op pnpm v11.

### Boog Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

Het [AUR pakket](https://aur.archlinux.org/packages/omniroute-bin) installeert OmniRoute en biedt een systemd-gebruikersservice.

### Van Bron

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows opmerking:** Standaard gebruikt OmniRoute `%APPDATA%\omniroute` wanneer de oude `%USERPROFILE%\.omniroute` map niet aanwezig is. Stel `DATA_DIR` in om een andere gegevensmaplocatie te kiezen.

> **Opmerking:** `npm install` genereert automatisch `.env` uit `.env.example` bij de eerste keer uitvoeren. Volgende installaties zullen een bestaande `.env` niet overschrijven, dus aanpassingen blijven behouden. Om opnieuw te seeden, verwijdert u `.env` voordat u het opnieuw uitvoert.

### Docker

Zie de [Docker handleiding](./DOCKER_GUIDE.md) voor de volledige Docker installatie, inclusief Compose-profielen en Caddy HTTPS.

### Desktop-app (Electron)

OmniRoute levert een desktop-wrapper gebouwd op Electron 41 + elektronen-builder 26.10. Beschikbare scripts (hoofdmap van de werkruimte):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Releases van de desktopinstallatieprogramma's zijn bijgevoegd bij GitHub Releases. Voor de volledige Electron deep-dive (signing, IPC bridge, distros), zie [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Headless server (CI/automation)

Gebruik voor installaties zonder toezicht (Docker, Kubernetes, CI):

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

Gecombineerd met env vars (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET`, etc.), kunt u hiermee een OmniRoute instantie draaien die volledig scriptbaar is.

### CLI -opties

| Commando                | Beschrijving                                                                       |
| ----------------------- | ---------------------------------------------------------------------------------- |
| `omniroute`             | Start server (`PORT=20128`, API en dashboard op dezelfde poort)                    |
| `omniroute setup`       | Begeleide CLI -onboarding voor wachtwoord en eerste provider                       |
| `omniroute doctor`      | Voer lokale gezondheidscontroles uit zonder de server te starten                   |
| `omniroute providers`   | Ontdek, vermeld, valideer en test aanbieders van CLI                               |
| `omniroute config`      | CLI toolconfiguratie — lijst, configuraties ophalen, instellen, valideren          |
| `omniroute status`      | Offline statusdashboard — -versie, DB, tools, config                               |
| `omniroute logs`        | Stream gebruikslogboeken van de API (ondersteunt `--follow`)                       |
| `omniroute update`      | Controleer op OmniRoute updates of pas deze toe                                    |
| `omniroute provider`    | Beheer providerverbindingen — toevoegen, vermelden, verwijderen, testen, standaard |
| `omniroute --port 3000` | Stel canonical/API poort in op 3000                                                |
| `omniroute --mcp`       | Start MCP server (stdio-transport)                                                 |
| `omniroute --no-open`   | Browser niet automatisch openen                                                    |
| `omniroute --help`      | Hulp tonen                                                                         |

Headless-installatie kan worden gescript met vlaggen of omgevingsvariabelen:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Voer lokale diagnostiek uit zonder het dashboard te openen:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Beheer providers vanuit SSH of scripts zonder het dashboard te openen:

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

## CLI Tool-configuratie

### 1) Verbind providers en maak API sleutel

1. Open Dashboard → `Providers` en verbind minimaal één provider (OAuth of API sleutel).
2. Open Dashboard → `Endpoints` en maak een API sleutel.
3. (Optioneel) Open Dashboard → `Combos` en stel uw fallback-keten in.

### 2) Richt uw codeertool

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Als uw editor `Authorization: Bearer ...` niet kan verzenden, gebruik dan in plaats daarvan de tokenized compatibiliteitsbasis:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Het verzoeklogboek en de gebruiksgeschiedenis slaan deze paden op met `[redacted]` in plaats van de sleutel. Een reverse proxy of een toegangslogboek vóór OmniRoute ziet nog steeds de volledige URL, dus geef de voorkeur aan de `Authorization` header wanneer de editor deze kan verzenden.

Werkt met Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode en OpenAI-compatibele SDKs.

#### Automatisch configureren met `setup-*`

In plaats van de basis URL en sleutel met de hand te plakken, kunt u OmniRoute de eigen configuratie van elke tool uit de live-modellencatalogus laten schrijven. Eén opdracht per gereedschap:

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

Iedereen accepteert `--remote <url> --api-key <key>` om een lokale tool te configureren tegen a** op afstand** OmniRoute, plus `--dry-run` om een voorbeeld te bekijken. Om een CLI te starten met de juiste env geïnjecteerd en helemaal geen configuratie geschreven, gebruik je de generieke launcher `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); de oudere per-tool-launchers `omniroute launch` (Claude Code) en `omniroute launch-codex` (Codex) blijven beschikbaar.

Voor de volledige tabel (wat elke opdracht schrijft, elke vlag, lokaal versus extern, basis-URL `/v1` conventies), zie** [CLI integraties](./CLI-INTEGRATIONS.md)** .

Voor gedetailleerde configuratie per tool (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot en meer), zie de speciale** [CLI Tools-gids](../reference/CLI-TOOLS.md)** .

---

## Protocol instellen (MCP + A2A)

### MCP -installatie (Model Context Protocol)

Start MCP -transport in stdio-modus:

```bash
omniroute --mcp
```

Aanbevolen validatiestroom:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP -clientconfiguratie

**Claude -code:**

Claude Code maakt verbinding via HTTP, waarbij `omniroute --mcp` (stdio) niet start. Het HTTP transport is standaard uitgeschakeld: schakel het eerst in op de actieve server. Wanneer inloggen op het dashboard is ingeschakeld, krijgt een verzoek zonder inloggegevens `401`, dus geef een API sleutel door die `mcp:connect` (of `manage`) bevat; een sleutel zonder `manage`/`admin` heeft ook de reikwijdte van elke tool nodig (zie [MCP Server → MCP tool scopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Voeg toe aan je MCP -instellingen (stdio, met de sleutel zodat de beller een opdrachtgever heeft):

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

Of, wanneer `mcpTransport` `streamable-http` is (stel het in op `/dashboard/mcp` of met `omniroute mcp enable --transport streamable-http`), wijs de externe MCP -serveringang van de client naar `http://localhost:20128/api/mcp/stream`.

De sleutel reist als `Authorization: Bearer <api-key>` (zie [MCP Server → Externe toegang](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) voor externe hosts; een externe sleutel heeft `mcp:connect` nodig plus zijn read/write scopes).

**Volledige MCP -documentatie:** [MCP Server README](../../open-sse/mcp-server/README.md) — 110 tools, IDE -configuraties, Python/TS/Go clients. Operatorreferentie voor de compressie- CCR/dedup tools (markeringen, vereisten, scopes per tool, ophaalpaginering, diagnostiek): [Compressie-engines → Vereisten / operatorhandleiding](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A installatie (agent-naar-agent-protocol)

Controleer de agentkaart:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Stuur een taak:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Volledige A2A -documentatie:** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, vaardigheden, streaming, taaklevenscyclus.

---

## Time-outconfiguratie

### Basistime-outs

Voor de meeste implementaties hebt u alleen deze twee variabelen nodig:

| Variabele                | Standaardwaarde                 | Doel                                                                                                                                                                          |
| ------------------------ | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                        | Gedeelde basiswaarde voor de time-out bij het starten van upstreamreacties, verborgen Undici-time-outs, TLS-fingerprintverzoeken en request-/proxytime-outs van de API-bridge |
| `STREAM_IDLE_TIMEOUT_MS` | neemt `REQUEST_TIMEOUT_MS` over | Maximale tijd tussen streamingchunks voordat OmniRoute de SSE-stream afbreekt                                                                                                 |

Achterwaartse compatibiliteit blijft behouden: bestaande variabelen zoals `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` en andere time-outvariabelen per laag blijven werken en overschrijven de gedeelde basiswaarde.

### Providerspecifieke opmerkingen

Voor Claude Code-compatibele upstreams (`anthropic-compatible-cc-*`) leidt OmniRoute de uitgaande header `X-Stainless-Timeout` af van de bepaalde fetch-time-out, zodat leestime-outs aan de providerzijde afgestemd blijven op uw omgevingsconfiguratie.

Voor Claude Code-compatibele reverse proxy's van derden houdt OmniRoute de standaardset `anthropic-beta` conservatief en stuurt het, wanneer `Client Cache Control` op `Auto` blijft staan, alleen door de client aangeleverde `cache_control`-markeringen door. Schakel de verbindingsspecifieke optie "Enable redact-thinking beta" alleen in wanneer de upstream specifiek geredigeerde Claude-thinkingstreams vereist.

### Geavanceerde time-outoverschrijvingen

| Variabele                                | Standaardwaarde                             | Doel                                                                                    |
| ---------------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | neemt `REQUEST_TIMEOUT_MS` over             | Time-out voor de start van de upstreamreactie, totdat de responseheaders zijn ontvangen |
| `FETCH_HEADERS_TIMEOUT_MS`               | neemt `FETCH_TIMEOUT_MS` over               | Undici-tijdslimiet voor het ontvangen van upstreamresponseheaders                       |
| `FETCH_BODY_TIMEOUT_MS`                  | neemt `FETCH_TIMEOUT_MS` over               | Undici-tijdslimiet tussen upstreambodychunks (`0` schakelt deze uit)                    |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                     | Undici-time-out voor het opzetten van een TCP-verbinding                                |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                      | Undici-time-out voor inactieve keep-alive-sockets                                       |
| `TLS_CLIENT_TIMEOUT_MS`                  | neemt `FETCH_TIMEOUT_MS` over               | Time-out voor TLS-fingerprintverzoeken die via `wreq-js` worden uitgevoerd              |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | neemt `REQUEST_TIMEOUT_MS` of `600000` over | Time-out voor het doorsturen van de `/v1`-proxy van de API-poort naar de dashboardpoort |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)`  | Time-out voor inkomende verzoeken op de API-bridgeserver                                |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                     | Time-out voor inkomende headers op de API-bridgeserver                                  |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                      | Keep-alive-time-out op de API-bridgeserver                                              |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                         | Time-out voor socketinactiviteit op de API-bridgeserver (`0` schakelt deze uit)         |

> **Opmerking:** Voor streamingverzoeken heeft `FETCH_TIMEOUT_MS` alleen betrekking op het opzetten van de verbinding en het wachten op de eerste upstreamreactie. Zodra de stream actief is, breekt OmniRoute deze alleen af bij een daadwerkelijke onderbreking (`STREAM_IDLE_TIMEOUT_MS`) of inactiviteit van de Undici-body (`FETCH_BODY_TIMEOUT_MS`).

### Compatibiliteit met reverse proxy's

Als u OmniRoute achter Nginx, Caddy, Cloudflare of een andere reverse proxy uitvoert, zorg er dan voor dat de proxytime-outs ook hoger zijn dan de stream-/fetch-time-outs van OmniRoute.

---

## Modus met gescheiden poorten

Voer de API en het dashboard uit op afzonderlijke poorten voor geavanceerde scenario's (reverse proxy, containernetwerken):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:       http://localhost:20128/v1
# Dashboard: http://localhost:20129
```

---

## Ongeldige Linux (xbps-src).

Voor Void Linux gebruikers kunt u een native pakket bouwen met `xbps-src`. Sla dit blok op als `srcpkgs/omniroute/template`:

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

## Verwijderen

| Opdracht                 | Actie                                                                                      |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `npm run uninstall`      | Verwijdert de systeemapp, maar **behoudt uw database en configuraties** in `~/.omniroute`. |
| `npm run uninstall:full` | Verwijdert de app EN **wist alle configuraties, sleutels en databases permanent**.         |

> Zie [UNINSTALL.md](./UNINSTALL.md) voor gedetailleerde verwijderingsinstructies voor alle methoden.
