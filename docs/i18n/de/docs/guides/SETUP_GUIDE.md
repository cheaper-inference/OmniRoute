# 📖 Setup Guide — OmniRoute (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Vollständige Einrichtungsreferenz für OmniRoute. Eine Kurzfassung finden Sie im [Schnellstart in der README](../README.md#-quick-start).

## Inhaltsverzeichnis

- [Methoden installieren](#install-methods)
- [CLI Tool-Konfiguration](#cli-tool-configuration)
- [Protokoll-Setup (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Timeout-Konfiguration](#timeout-configuration)
- [Split-Port-Modus](#split-port-mode)
- [Void Linux (xbps-src)](#void-linux-xbps-src-template)
- [Aktualisierung](#updating)
- [Deinstallation](#uninstalling)

---

<a id="install-methods"></a>

## Methoden installieren

### npm (empfohlen)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Das Dashboard wird bei `http://localhost:20128` und API geöffnet. Basis URL ist `http://localhost:20128/v1`.

> **npm-Benutzer:** Der Befehl überspringt absichtlich Paketinstallationsskripte. Die Pakete enthalten bereits die vorgefertigten nativen Dateien. Informationen zur Überprüfung finden Sie unter [npm install-scripts blockiert](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm-Benutzer:** Das `--allow-build` Flag ist erforderlich, um native Build-Skripte für `better-sqlite3` und `@swc/core` zu aktivieren. Der Befehl `pnpm approve-builds -g` wird für globale Installationen auf pnpm v11 nicht unterstützt.

### Arch Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

Das [AUR Paket](https://aur.archlinux.org/packages/omniroute-bin) installiert OmniRoute und stellt einen systemd-Benutzerdienst bereit.

### Von der Quelle

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows-Hinweis:** Standardmäßig verwendet OmniRoute `%APPDATA%\omniroute`, wenn das alte `%USERPROFILE%\.omniroute` Verzeichnis nicht vorhanden ist. Stellen Sie `DATA_DIR` so ein, dass ein anderer Speicherort für das Datenverzeichnis ausgewählt wird.

<!-- -->

> **Notiz:** `npm install` generiert bei der ersten Ausführung automatisch `.env` aus `.env.example`. Bei späteren Installationen wird ein vorhandener `.env` nicht überschrieben, sodass Anpassungen erhalten bleiben. Um ein erneutes Seeding durchzuführen, löschen Sie `.env` vor der erneuten Ausführung.

### Docker

Die vollständige Docker Einrichtung einschließlich Compose-Profilen und Caddy HTTPS finden Sie im [Docker Handbuch](./DOCKER_GUIDE.md).

### Desktop-App (Electron)

OmniRoute liefert einen Desktop-Wrapper, der auf Electron 41 + Electron-Builder 26.10 basiert. Verfügbare Skripte (Arbeitsbereich-Root):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Versionen der Desktop-Installationsprogramme sind an GitHub Releases angehängt. Den vollständigen ausführlichen Einblick Electron (Signierung, IPC Bridge, Distributionen) finden Sie unter [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Headless-Server (CI/automation)

Für unbeaufsichtigte Setups (Docker, Kubernetes, CI) verwenden Sie:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

In Kombination mit Umgebungsvariablen (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET` usw.) können Sie so eine vollständig skriptfähige OmniRoute Instanz erstellen.

### CLI Optionen

| Befehl                  | Beschreibung                                                                               |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| `omniroute`             | Server starten (`PORT=20128`, API und Dashboard auf demselben Port)                        |
| `omniroute setup`       | Geführtes CLI-Onboarding für Passwort und ersten Anbieter                                  |
| `omniroute doctor`      | Führen Sie lokale Integritätsprüfungen durch, ohne den Server zu starten                   |
| `omniroute providers`   | Entdecken, listen, validieren und testen Sie Anbieter von CLI                              |
| `omniroute config`      | CLI Tool-Konfiguration — Konfigurationen auflisten, abrufen, festlegen und validieren      |
| `omniroute status`      | Offline-Status-Dashboard — Version, DB, Tools, Konfiguration                               |
| `omniroute logs`        | Streamen Sie Nutzungsprotokolle vom API (unterstützt `--follow`)                           |
| `omniroute update`      | Suchen Sie nach OmniRoute Updates oder wenden Sie diese an                                 |
| `omniroute provider`    | Verwalten Sie Anbieterverbindungen — Hinzufügen, Auflisten, Entfernen, Testen und Standard |
| `omniroute --port 3000` | Setzen Sie den canonical/API Port auf 3000                                                 |
| `omniroute --mcp`       | MCP Server starten (STDIO-Transport)                                                       |
| `omniroute --no-open`   | Browser nicht automatisch öffnen                                                           |
| `omniroute --help`      | Hilfe anzeigen                                                                             |

Das Headless-Setup kann mit Flags oder Umgebungsvariablen per Skript ausgeführt werden:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Führen Sie eine lokale Diagnose aus, ohne das Dashboard zu öffnen:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Verwalten Sie Anbieter über SSH oder Skripte, ohne das Dashboard zu öffnen:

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

## CLI Tool-Konfiguration

### 1) Anbieter verbinden und API-Schlüssel erstellen

1. Öffnen Sie das Dashboard → `Providers` und verbinden Sie mindestens einen Anbieter (OAuth oder API-Schlüssel).
2. Öffnen Sie das Dashboard → `Endpoints` und erstellen Sie einen API-Schlüssel.
3. (Optional) Öffnen Sie das Dashboard → `Combos` und legen Sie Ihre Fallback-Kette fest.

### 2) Zeigen Sie auf Ihr Codierungstool

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Wenn Ihr Editor `Authorization: Bearer ...` nicht senden kann, verwenden Sie stattdessen die tokenisierte Kompatibilitätsbasis:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Das Anforderungsprotokoll und der Nutzungsverlauf speichern diese Pfade mit `[redacted]` anstelle des Schlüssels. Ein Reverse-Proxy oder ein Zugriffsprotokoll vor OmniRoute sieht immer noch den vollständigen URL, also bevorzugen Sie den `Authorization` Header, wann immer der Editor ihn senden kann.

Funktioniert mit Claude Code, Codex, CLI, Cursor, Cline, OpenClaw, OpenCode und OpenAI-kompatiblem SDKs.

#### Automatische Konfiguration mit `setup-*`

Anstatt die Basis- URL und den Schlüssel von Hand einzufügen, lassen Sie OmniRoute die eigene Konfiguration jedes Tools aus dem Live-Modellkatalog schreiben. Ein Befehl pro Werkzeug:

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

Jeder akzeptiert `--remote <url> --api-key <key>`, um ein lokales Tool gegen a zu konfigurieren** Fernbedienung** OmniRoute, plus `--dry-run` zur Vorschau. Um einen CLI mit der richtigen eingefügten Umgebung und ohne geschriebene Konfiguration zu starten, verwenden Sie den generischen Launcher `omniroute run <target>` (Claude, Codex, Aider, Goose, Opencode, Qwen, Gemini). Die alten pro-tool-basierten Launcher `omniroute launch` (Claude Code) und `omniroute launch-codex` (Codex) bleiben verfügbar.

Die vollständige Tabelle (was jeder Befehl schreibt, jedes Flag, lokal vs. remote, Basis-URL- `/v1` Konventionen) finden Sie unter** [CLI Integrationen](./CLI-INTEGRATIONS.md)** .

Ausführliche Informationen zur Konfiguration pro Werkzeug (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot und mehr) finden Sie im entsprechenden** [CLI Tools-Handbuch](../reference/CLI-TOOLS.md)** .

---

## Protokoll-Setup (MCP + A2A)

### MCP Setup (Modellkontextprotokoll)

Starten Sie MCP-Transport im Standardmodus:

```bash
omniroute --mcp
```

Empfohlener Validierungsablauf:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP Client-Konfiguration

**Claude Code:**

Claude Code verbindet sich über HTTP, was `omniroute --mcp` (stdio) nicht startet. Der HTTP Transport ist standardmäßig deaktiviert: Aktivieren Sie ihn zuerst auf dem laufenden Server. Wenn die Dashboard-Anmeldung aktiviert ist, erhält eine Anfrage ohne Anmeldeinformationen `401`. Übergeben Sie also einen API-Schlüssel, der `mcp:connect` (oder `manage`) enthält. Ein Schlüssel ohne `manage`/`admin` benötigt auch den Gültigkeitsbereich jedes Tools (siehe [MCP Server → MCP Tool Scopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Fügen Sie zu Ihren MCP Einstellungen hinzu (stdio, mit der Taste, damit der Anrufer einen Prinzipal hat):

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

Oder, wenn `mcpTransport` `streamable-http` ist (setzen Sie es auf `/dashboard/mcp` oder mit `omniroute mcp enable --transport streamable-http`), verweisen Sie auf den Remote MCP Servereintrag des Clients auf `http://localhost:20128/api/mcp/stream`.

Der Schlüssel wird als `Authorization: Bearer <api-key>` übertragen (siehe [MCP Server → Remotezugriff](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) für Remote-Hosts; ein Remote-Schlüssel benötigt `mcp:connect` plus seine read/write Bereiche).

**Vollständige MCP-Dokumentation:** [MCP Server, README,](../../open-sse/mcp-server/README.md) — Tools, IDE-Konfigurationen, Python/TS/Go Clients. Bedienerreferenz für die Komprimierungs- CCR/dedup Tools (Markierungen, Voraussetzungen, Bereiche pro Tool, Abrufpaginierung, Diagnose): [Komprimierungs-Engines →-Voraussetzungen/Bedienerhandbuch](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A Setup (Agent-zu-Agent-Protokoll)

Überprüfen Sie die Agentenkarte:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Senden Sie eine Aufgabe:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Vollständige A2A-Dokumentation:** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, Fähigkeiten, Streaming, Aufgabenlebenszyklus.

---

## Timeout-Konfiguration

### Grundlegende Auszeiten

Für die meisten Bereitstellungen benötigen Sie nur diese beiden Variablen:

| Variable                 | Standard                  | Zweck                                                                                                                                               |
| ------------------------ | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                  | Gemeinsame Baseline für Upstream-Antwortstart-Timeouts, versteckte Undici-Timeouts, TLS Fingerabdruckanfragen und API-Bridge request/proxy Timeouts |
| `STREAM_IDLE_TIMEOUT_MS` | erbt `REQUEST_TIMEOUT_MS` | Maximale Lücke zwischen Streaming-Blöcken, bevor OmniRoute den SSE-Stream abbricht                                                                  |

Die Abwärtskompatibilität bleibt erhalten: vorhandene `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` und andere Timeout-Variablen pro Ebene funktionieren weiterhin und überschreiben die gemeinsame Baseline.

### Anbieterspezifische Hinweise

Für Claude Code-kompatible Upstreams (`anthropic-compatible-cc-*`) leitet OmniRoute den ausgehenden `X-Stainless-Timeout` Header aus dem aufgelösten Abruf-Timeout ab, sodass die Lese-Timeouts auf Anbieterseite mit Ihrer Umgebungskonfiguration übereinstimmen.

Für Claude Code-kompatible Reverse-Proxys von Drittanbietern behält OmniRoute den standardmäßigen `anthropic-beta` Satz konservativ bei und leitet, wenn `Client Cache Control` auf `Auto` belassen wird, nur vom Client bereitgestellte `cache_control` Marker weiter. Aktivieren Sie den verbindungsspezifischen Schalter „Redact-Thinking Beta aktivieren“ nur, wenn der Upstream ausdrücklich redigierte Claude Thinking-Streams erfordert.

### Erweiterte Timeout-Überschreibungen

| Variable                                 | Standard                                   | Zweck                                                                                     |
| ---------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | erbt `REQUEST_TIMEOUT_MS`                  | Upstream-Antwortstart-Timeout, das verwendet wird, bis Antwortheader eintreffen           |
| `FETCH_HEADERS_TIMEOUT_MS`               | erbt `FETCH_TIMEOUT_MS`                    | Zeitlimit für den Empfang von Upstream-Antwortheadern                                     |
| `FETCH_BODY_TIMEOUT_MS`                  | erbt `FETCH_TIMEOUT_MS`                    | Undici-Zeitlimit zwischen Upstream-Body-Chunks (`0` deaktiviert es)                       |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Dies TCP zu einer Zeitüberschreitung bei der Verbindung                                   |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Undici Leerlauf-Keep-Alive-Socket-Timeout                                                 |
| `TLS_CLIENT_TIMEOUT_MS`                  | erbt `FETCH_TIMEOUT_MS`                    | Zeitüberschreitung für TLS-Fingerabdruckanfragen über `wreq-js`                           |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | erbt `REQUEST_TIMEOUT_MS` oder `600000`    | Zeitüberschreitung für `/v1` Proxy-Weiterleitung vom API-Port zum Dashboard-Port          |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | Zeitüberschreitung bei eingehenden Anfragen auf dem API-Bridge-Server                     |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | Zeitüberschreitung beim eingehenden Header auf dem API-Bridge-Server                      |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | Keep-Alive-Timeout auf dem API-Bridge-Server                                              |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | Zeitüberschreitung bei Socket-Inaktivität auf dem API Bridge-Server (`0` deaktiviert ihn) |

> **Notiz:** Bei Streaming-Anfragen deckt `FETCH_TIMEOUT_MS` nur den Verbindungsaufbau/das Warten auf die erste Upstream-Antwort ab. Sobald der Stream aktiv ist, wird OmniRoute nur bei tatsächlichem Stillstand (`STREAM_IDLE_TIMEOUT_MS`) oder Inaktivität des Undici-Körpers (`FETCH_BODY_TIMEOUT_MS`) abgebrochen.

### Reverse-Proxy-Kompatibilität

Wenn Sie OmniRoute hinter Nginx, Caddy, Cloudflare oder einem anderen Reverse-Proxy ausführen, stellen Sie sicher, dass die Proxy-Timeouts ebenfalls höher sind als Ihre OmniRoute stream/fetch Timeouts.

Ein Proxy unterbricht auch eine Verbindung, die zu lange stumm bleibt. Wie lange eine Antwort schweigt, hängt von ihrer Art ab:

- A** Strom** schweigt nicht. OmniRoute sendet alle 15 s einen Heartbeat (`SSE_HEARTBEAT_INTERVAL_MS`, `0` schaltet es aus). Es ist ein Anthropic `ping`, ein OpenAI Block ohne Auswahlmöglichkeiten (ein leerer Block auf der Gemini Route) oder ein Responses- `response.in_progress` Ereignis. Bei anderen Stream-Formaten ist der Heartbeat eine `:` Kommentarzeile und wird nur gesendet, wenn `OMNIROUTE_SSE_COMMENTS=on`.
- A** Nicht-Streaming** Die Antwort schweigt, bis sie fertig ist. OmniRoute sendet in dieser Zeit nichts, es sei denn, Sie legen `OMNIROUTE_NONSTREAM_KEEPALIVE_MS` fest. Dies gilt für `/v1/messages`, `/v1/responses` und `/v1/chat/completions`.

Diese Signale werden nicht hinzugefügt, wenn ein Bifrost-Sidecar oder ein in `OMNIROUTE_SELF_HOSTED_PROVIDERS` eingestellter Anbieter `/v1/chat/completions` antwortet oder wenn Bifrost `/v1/messages` streamt. Stellen Sie dort das Proxy-Limit über der längsten Stille des Upstreams ein.

| Limit                                      | Was es schneidet                                                              | Was zu tun                                                                                                                                                                                                                                                                                     |
| ------------------------------------------ | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (Standard 60 s) | Eine Verbindung ohne so langes Byte von OmniRoute                             | Aufgrund des Herzschlags bleiben Streams geöffnet. Legen Sie für Nicht-Streaming-Antworten den Wert über Ihrer langsamsten Antwort fest oder legen Sie `OMNIROUTE_NONSTREAM_KEEPALIVE_MS` fest. Der [VM Leitfaden](../ops/VM_DEPLOYMENT_GUIDE.md) verwendet `600s`.                            |
| Cloudflare (Fehler 524)                    | Eine Verbindung ohne Byte von OmniRoute für 125 Sekunden                      | Stellen Sie `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Nach dieser Zeit sendet OmniRoute zuerst `200`. Ein später Fehler kommt dann als JSON Fehlertext unter diesem `200` an. Nur Enterprise-Zonen können das Limit auf bis zu 6.000 Sekunden erhöhen.                                         |
| `requestTimeout` des Hauptservers          | Eine Anfrage, deren Senden der Client nach 300 s noch nicht abgeschlossen hat | Nichts. Dies ist die Node-Standardeinstellung und wird OmniRoute nicht auf dem Hauptserver festgelegt. Es schneidet eine vollständige Anfrage nicht ab und wartet auf eine langsame Antwort. Im Split-Port-Modus verwendet der API Port `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (Tabelle oben). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` ist standardmäßig deaktiviert. Den vollständigen Text finden Sie unter [ENVIRONMENT.md](../reference/ENVIRONMENT.md).

---

## Modus mit getrennten Ports

Führen Sie API und Dashboard für erweiterte Szenarien (Reverse-Proxy, Container-Netzwerke) auf getrennten Ports aus:

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:       http://localhost:20128/v1
# Dashboard: http://localhost:20129
```

---

## Ungültige Linux (xbps-src).

Für Void Linux Benutzer können Sie mit `xbps-src` ein natives Paket erstellen. Speichern Sie diesen Block als `srcpkgs/omniroute/template`:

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

## Aktualisierung

These steps update a global npm install (`npm install -g omniroute`). The `omniroute update` command runs `npm install -g`.

1. **Sichern Sie Ihre Daten.** Das Update erstellt nur eine Kopie der CLI-Programmdateien. Ihre Datenbank wird nicht kopiert.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Suchen Sie nach einer neuen Version.**

   ```bash
   omniroute update --check
   ```

   Der Exit-Code lautet `0`, wenn Sie auf dem neuesten Stand sind. Es ist `1`, wenn eine neuere Version vorhanden ist oder wenn die neueste Version nicht gelesen werden kann.

3. **Wenden Sie das Update an.**

   ```bash
   omniroute update --apply
   ```

   `--apply` fragt nicht nach einer Bestätigung. Fügen Sie stattdessen `--dry-run` hinzu, um den Installationsbefehl anzuzeigen, ohne ihn auszuführen. Um manuell zu aktualisieren, führen Sie denselben Befehl aus, den der Updater ausführt:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Starten Sie den Server neu.** Ein laufender Server behält die alte Version bis zum Neustart.

   ```bash
   omniroute restart
   ```

   Wenn Sie den Server mit `--port` gestartet haben, geben Sie hier dasselbe `--port` ein. Wenn systemd oder pm2 den Server ausführt, starten Sie ihn mit diesem Tool neu.

Um eine automatische Wiederherstellung zu erhalten, fügen Sie das Flag zum Update selbst hinzu: `omniroute update --apply --rollback-on-failure`. Wenn die neue Version nicht startet, stellt der Updater die vorherige Version und ihre Daten wieder her. Das Flag repariert kein Update, das ohne es bereits fehlgeschlagen ist. Es funktioniert für ein globales npm install auf Linux mit einem Daemon-Dienst. Siehe [Wiederherstellung nach einem fehlgeschlagenen Update](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Um eine Datensicherung wiederherzustellen, stoppen Sie zunächst den Server. `omniroute restore` weigert sich, ausgeführt zu werden, während der Server aktiv ist.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Deinstallation

| Befehl                   | Aktion                                                                                                |
| ------------------------ | ----------------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Entfernt die Systemanwendung, **behält jedoch Ihre Datenbank und Konfigurationen** in `~/.omniroute`. |
| `npm run uninstall:full` | Entfernt die Anwendung UND **löscht dauerhaft alle Konfigurationen, Schlüssel und Datenbanken**.      |

> Ausführliche Anweisungen zur Deinstallation für alle Methoden finden Sie unter [UNINSTALL.md](./UNINSTALL.md).
