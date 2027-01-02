# 📖 Setup Guide — OmniRoute (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Fullstendig oppsettsreferanse for OmniRoute. For hurtigversjonen, se [Hurtigstart i README](../README.md#-quick-start).

## Innholdsfortegnelse

- [Installasjonsmetoder](#install-methods)
- [CLI Verktøykonfigurasjon](#cli-tool-configuration)
- [Protokolloppsett (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Tidsavbruddskonfigurasjon](#timeout-configuration)
- [Split-Port-modus](#split-port-mode)
- [Ugyldig Linux (xbps-src)](#void-linux-xbps-src-template)
- [Oppdaterer](#updating)
- [Avinstallerer](#uninstalling)

---

<a id="install-methods"></a>

## Installasjonsmetoder

### npm (anbefalt)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Dashboard åpnes ved `http://localhost:20128` og API base URL er `http://localhost:20128/v1`.

> **npm-brukere:** Kommandoen hopper over pakkeinstallasjonsskript med vilje. Pakkene har allerede de forhåndsbygde native filene. For hvordan du sjekker dem, se [npm install-scripts blocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm-brukere:** `--allow-build` flagget kreves for å aktivere native build-skript for `better-sqlite3` og `@swc/core`. `pnpm approve-builds -g` kommandoen støttes ikke for globale installasjoner på pnpm v11.

### Arch Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[AUR pakken](https://aur.archlinux.org/packages/omniroute-bin) installerer OmniRoute og tilbyr en systemd brukertjeneste.

### Fra Kilde

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows merknad:** Som standard bruker OmniRoute `%APPDATA%\omniroute` når den eldre `%USERPROFILE%\.omniroute` katalogen ikke er til stede. Sett `DATA_DIR` til å velge en annen datakatalogplassering.

<!-- -->

> **Note:** `npm install` genererer automatisk `.env` fra `.env.example` ved første kjøring. Etterfølgende installasjoner vil ikke overskrive en eksisterende `.env`, så tilpasninger er bevart. For å re-seed, slett `.env` før du kjører på nytt.

### Docker

Se [Docker veiledningen](./DOCKER_GUIDE.md) for fullstendig Docker oppsett inkludert Compose-profiler og Caddy HTTPS.

### Desktop-app (Electron)

OmniRoute sender en desktop wrapper bygget på Electron 41 + elektronbygger 26.10. Tilgjengelige skript (arbeidsområderot):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Utgivelser av skrivebordsinstallasjonsprogrammer er knyttet til GitHub Releases. For hele Electron dypdykket (signering, IPC bridge, distros), se [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Hodeløs server (CI/automation)

For uovervåket oppsett (Docker, Kubernetes, CI), bruk:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

Kombinert med env vars (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET`, etc.), lar dette deg spinne opp en OmniRoute instans som er fullt skriptbar.

### CLI alternativer

| Kommando                | Beskrivelse                                                                  |
| ----------------------- | ---------------------------------------------------------------------------- |
| `omniroute`             | Start server (`PORT=20128`, API og dashbord på samme port)                   |
| `omniroute setup`       | Veiledet CLI-onboarding for passord og første leverandør                     |
| `omniroute doctor`      | Kjør lokale helsesjekker uten å starte serveren                              |
| `omniroute providers`   | Oppdag, liste opp, valider og test leverandører fra CLI                      |
| `omniroute config`      | CLI-verktøykonfigurasjon — liste, hent, sett, valider konfigurasjoner        |
| `omniroute status`      | Frakoblet statusdashbord —-versjon, DB, verktøy, konfig                      |
| `omniroute logs`        | Strøm brukslogger fra API (støtter `--follow`)                               |
| `omniroute update`      | Se etter eller bruk OmniRoute-oppdateringer                                  |
| `omniroute provider`    | Administrer leverandørtilkoblinger — legge til, liste, fjern, test, standard |
| `omniroute --port 3000` | Sett canonical/API porten til 3000                                           |
| `omniroute --mcp`       | Start MCP server (stdio transport)                                           |
| `omniroute --no-open`   | Ikke åpne nettleseren automatisk                                             |
| `omniroute --help`      | Vis hjelp                                                                    |

Hodeløst oppsett kan skrives med flagg eller miljøvariabler:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Kjør lokal diagnostikk uten å åpne dashbordet:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Administrer leverandører fra SSH eller skript uten å åpne dashbordet:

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

## CLI Verktøykonfigurasjon

### 1) Koble til leverandører og opprett API nøkkel

1. Åpne Dashboard → `Providers` og koble til minst én leverandør (OAuth eller API key).
2. Åpne Dashboard → `Endpoints` og lag en API nøkkel.
3. (Valgfritt) Åpne Dashboard → `Combos` og sett reservekjeden.

### 2) Pek på kodeverktøyet ditt

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Hvis redaktøren din ikke kan sende `Authorization: Bearer ...`, bruk den tokeniserte kompatibilitetsbasen i stedet:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Forespørselsloggen og brukshistorikken lagrer disse banene med `[redacted]` i stedet for nøkkelen. En omvendt proxy eller en tilgangslogg foran OmniRoute ser fortsatt hele URL, så foretrekk `Authorization` overskriften når redaktøren kan sende den.

Fungerer med Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode og OpenAI-kompatibel SDKs.

#### Automatisk konfigurering med `setup-*`

I stedet for å lime inn basen URL og nøkkel for hånd, la OmniRoute skrive hvert verktøys egen konfigurasjon fra live-modellkatalogen. Én kommando per verktøy:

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

Hver godtar `--remote <url> --api-key <key>` for å konfigurere et lokalt verktøy mot en** fjernkontroll** OmniRoute, pluss `--dry-run` for å forhåndsvise. For å starte en CLI med riktig env injisert og ingen konfig skrevet i det hele tatt, bruk den generiske lanseringen `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); de eldre lanseringene per verktøy `omniroute launch` (Claude Code) og `omniroute launch-codex` (Codex) forblir tilgjengelige.

For den fullstendige tabellen (hva hver kommando skriver, hvert flagg, lokal kontra ekstern, base-URL `/v1` konvensjoner), se** [CLI-integrasjoner](./CLI-INTEGRATIONS.md)** .

For detaljert konfigurasjon per verktøy (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot, og mer), se dedikerte** [CLI Verktøyveiledning](../reference/CLI-TOOLS.md)** .

---

## Protokolloppsett (MCP + A2A)

### MCP-oppsett (modellkontekstprotokoll)

Start MCP-transport i stdio-modus:

```bash
omniroute --mcp
```

Anbefalt valideringsflyt:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP klientkonfigurasjon

**Claude Code:**

Claude Code kobles til over HTTP, som `omniroute --mcp` (stdio) ikke starter. HTTP transporten er av som standard: aktiver den på den kjørende serveren først. Når dashboard-pålogging er aktivert, får en forespørsel uten legitimasjon `401`, så send en API nøkkel som inneholder `mcp:connect` (eller `manage`); en nøkkel uten `manage`/`admin` trenger også hvert verktøys omfang (se [MCP Server → MCP tool scopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Legg til i MCP innstillingene (stdio, med nøkkelen slik at den som ringer har en hovedperson):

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

Eller, når `mcpTransport` er `streamable-http` (sett den på `/dashboard/mcp` eller med `omniroute mcp enable --transport streamable-http`), pek klientens eksterne MCP serveroppføring mot `http://localhost:20128/api/mcp/stream`.

Nøkkelen går som `Authorization: Bearer <api-key>` (se [MCP Server → Fjerntilgang](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) for eksterne verter; en ekstern nøkkel trenger `mcp:connect` pluss read/write omfanget).

**Full MCP-dokumentasjon:** [MCP Server README](../../open-sse/mcp-server/README.md) — verktøy, IDE-konfigurasjoner, Python/TS/Go klienter. Operatørreferanse for kompresjons- CCR/dedup verktøyene (markører, forutsetninger, omfang per verktøy, paginering for gjenfinning, diagnostikk): [Kompresjonsmotorer → Forutsetninger / operatørveiledning](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A-oppsett (Agent-to-Agent Protocol)

Bekreft agentkortet:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Send en oppgave:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Full A2A-dokumentasjon:** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, ferdigheter, streaming, oppgavelivssyklus.

---

## Tidsavbruddskonfigurasjon

### Grunnleggende tidsavbrudd

For de fleste distribusjoner trenger du bare disse to variablene:

| Variabel                 | Misligholde                | Hensikt                                                                                                                                                     |
| ------------------------ | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                   | Delt grunnlinje for tidsavbrudd for oppstrøms respons-start, skjulte Undici-tidsavbrudd, TLS fingeravtrykkforespørsler og API-bro request/proxy tidsavbrudd |
| `STREAM_IDLE_TIMEOUT_MS` | arver `REQUEST_TIMEOUT_MS` | Maksimalt gap mellom streaming-biter før OmniRoute avbryter SSE strømmen                                                                                    |

Bakoverkompatibilitet er bevart: eksisterende `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` og andre tidsavbrudd per lag fungerer fortsatt og overstyrer den delte grunnlinjen.

### Leverandørspesifikke merknader

For Claude Code-kompatible oppstrømmer (`anthropic-compatible-cc-*`), utleder OmniRoute den utgående `X-Stainless-Timeout` headeren fra den løste hentetidsavbruddet slik at lesetidsavbrudd på leverandørsiden forblir på linje med env-konfigurasjonen.

For tredjeparts Claude Code-kompatible omvendte proxyer, beholder OmniRoute standard `anthropic-beta` settet konservativt og, når `Client Cache Control` er igjen på `Auto`, videresender kun klientleverte `cache_control` markører. Aktiver per-tilkobling "Aktiver redact-thinking beta" kun når oppstrøms spesifikt krever redigerte Claude tenkestrømmer.

### Avanserte tidsavbruddsoverstyringer

| Variabel                                 | Misligholde                                | Hensikt                                                                     |
| ---------------------------------------- | ------------------------------------------ | --------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | arver `REQUEST_TIMEOUT_MS`                 | Tidsavbrudd for oppstrøms svar-start brukes til svarhodene kommer           |
| `FETCH_HEADERS_TIMEOUT_MS`               | arver `FETCH_TIMEOUT_MS`                   | Undici tidsbegrensning for mottak av oppstrøms svarhoder                    |
| `FETCH_BODY_TIMEOUT_MS`                  | arver `FETCH_TIMEOUT_MS`                   | Undici tidsbegrensning mellom oppstrøms kroppsdeler (`0` deaktiverer det)   |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Undici TCP koble tidsavbrudd                                                |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Tidsavbrudd for inaktiv hold-alive-kontakt                                  |
| `TLS_CLIENT_TIMEOUT_MS`                  | arver `FETCH_TIMEOUT_MS`                   | Tidsavbrudd for TLS-fingeravtrykksforespørsler gjort gjennom `wreq-js`      |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | arver `REQUEST_TIMEOUT_MS` eller `600000`  | Tidsavbrudd for `/v1` proxy-videresending fra API port til dashbordport     |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | Tidsavbrudd for innkommende forespørsel på API-broserveren                  |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | Tidsavbrudd for innkommende overskrift på API-broserveren                   |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | Hold-alive-tidsavbrudd på API-broserveren                                   |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | Tidsavbrudd for socket-inaktivitet på API-broserveren (`0` deaktiverer den) |

> **Note:** For streamingforespørsler dekker `FETCH_TIMEOUT_MS` kun tilkoblingsoppsett / venting på første oppstrømssvar. Når strømmen er aktiv, vil OmniRoute bare avbryte på en faktisk stall (`STREAM_IDLE_TIMEOUT_MS`) eller Undici-kroppsinaktivitet (`FETCH_BODY_TIMEOUT_MS`).

### Omvendt proxy-kompatibilitet

Hvis du kjører OmniRoute bak Nginx, Caddy, Cloudflare eller en annen omvendt proxy, sørg for at proxy-tidsavbruddene også er høyere enn dine OmniRoute stream/fetch-tidsavbrudd.

En proxy kutter også en tilkobling som forblir stille for lenge. Hvor lenge et svar forblir stille, avhenger av typen:

- EN** strøm** er ikke stille. OmniRoute sender et hjerteslag hver 15. sekund (`SSE_HEARTBEAT_INTERVAL_MS`, `0` slår den av). Det er en Anthropic `ping`, en OpenAI del uten valg (en tom del på Gemini ruten), eller en Responses `response.in_progress`-hendelse. For andre strømformater er hjerteslag en `:` kommentarlinje, og den sendes bare når `OMNIROUTE_SSE_COMMENTS=on`.
- EN** ikke-streaming** svaret er stille til det er klart. OmniRoute sender ingenting i løpet av den tiden med mindre du setter `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Det gjelder for `/v1/messages`, `/v1/responses` og `/v1/chat/completions`.

Disse signalene legges ikke til når en Bifrost sidevogn, eller en leverandør satt i `OMNIROUTE_SELF_HOSTED_PROVIDERS`, svarer `/v1/chat/completions`, eller når Bifrost streamer `/v1/messages`. Der setter du proxy-grensen over den lengste stillheten i oppstrøms.

| Begrense                                   | Hva det kutter                                                     | Hva du skal gjøre                                                                                                                                                                                                                                         |
| ------------------------------------------ | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (standard 60 s) | En forbindelse uten byte fra OmniRoute så lenge                    | Strømmer forblir åpne på grunn av hjerteslag. For ikke-streamende svar, sett det over det tregeste svaret ditt, eller sett `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [VM guiden](../ops/VM_DEPLOYMENT_GUIDE.md) bruker `600s`.                                  |
| Cloudflare (feil 524)                      | En tilkobling uten byte fra OmniRoute i 125 sekunder               | Sett `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Etter den tiden sender OmniRoute `200` først. En sen feil kommer så som en JSON feiltekst under den `200`. Bare Enterprise-soner kan heve grensen, opptil 6000 sekunder.                                   |
| `requestTimeout` til hovedserveren         | En forespørsel som klienten ikke er ferdig med å sende etter 300 s | Ikke noe. Det er node-standard, og OmniRoute setter det ikke på hovedserveren. Den kutter ikke en forespørsel som er fullstendig og venter på et tregt svar. I delt port-modus bruker API porten `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (tabell ovenfor). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` er av som standard. Se [ENVIRONMENT.md](../reference/ENVIRONMENT.md) for hele teksten.

---

## Modus med delte porter

Kjør API-et og dashbordet på separate porter for avanserte scenarioer (omvendt proxy, containernettverk):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:        http://localhost:20128/v1
# Dashbord:   http://localhost:20129
```

---

## Ugyldig Linux (xbps-src) mal

For Void Linux-brukere kan du bygge en innebygd pakke ved å bruke `xbps-src`. Lagre denne blokken som `srcpkgs/omniroute/template`:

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

## Oppdaterer

Disse trinnene oppdaterer en global npm install (`npm install -g omniroute`). `omniroute update` kommandoen kjører `npm install -g`.

1. **Sikkerhetskopier dataene dine.** Oppdateringen lager kun en kopi av CLI-programfilene. Den kopierer ikke databasen din.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Se etter en ny versjon.**

   ```bash
   omniroute update --check
   ```

   Utgangskoden er `0` når du er oppdatert. Den er `1` når en nyere versjon eksisterer, eller når den nyeste versjonen ikke kan leses.

3. **Bruk oppdateringen.**

   ```bash
   omniroute update --apply
   ```

   `--apply` ber ikke om bekreftelse. Legg til `--dry-run` i stedet for å se installeringskommandoen uten å kjøre den. For å oppdatere for hånd, kjør den samme kommandoen som oppdateringsprogrammet kjører:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Start serveren på nytt.** En kjørende server beholder den gamle versjonen til den starter på nytt.

   ```bash
   omniroute restart
   ```

   Hvis du startet serveren med `--port`, gi samme `--port` her. Hvis systemd eller pm2 kjører serveren, start den på nytt med det verktøyet.

For å få automatisk gjenoppretting, legg til flagget i selve oppdateringen: `omniroute update --apply --rollback-on-failure`. Hvis den nye versjonen ikke starter, setter oppdateringsprogrammet den forrige versjonen og dens data tilbake. Flagget reparerer ikke en oppdatering som allerede mislyktes uten den. Det fungerer for en global npm install på Linux med en daemon-tjeneste. Se [Gjenopprette fra en mislykket oppdatering](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

For å gjenopprette en sikkerhetskopi av data, stopp serveren først. `omniroute restore` nekter å kjøre mens serveren er oppe.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Avinstallering

| Kommando                 | Handling                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `npm run uninstall`      | Fjerner systemappen, men **beholder databasen og konfigurasjonene dine** i `~/.omniroute`. |
| `npm run uninstall:full` | Fjerner appen OG **sletter alle konfigurasjoner, nøkler og databaser permanent**.          |

> Du finner detaljerte avinstalleringsinstruksjoner for alle metodene i [UNINSTALL.md](./UNINSTALL.md).
