# 📖 Setup Guide — OmniRoute (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Kompletní referenční příručka k nastavení OmniRoute. Stručnou verzi najdete v části [Rychlý start v README](../README.md#-quick-start).

## Obsah

- [Metody instalace](#install-methods)
- [Konfigurace nástroje CLI](#cli-tool-configuration)
- [Nastavení protokolu (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Konfigurace časového limitu](#timeout-configuration)
- [Režim Split-Port](#split-port-mode)
- [Void Linux (xbps-src)](#void-linux-xbps-src-template)
- [Aktualizace](#updating)
- [Odinstalování](#uninstalling)

---

<a id="install-methods"></a>

## Metody instalace

### npm (doporučeno)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Dashboard se otevře v `http://localhost:20128` a základ API URL je `http://localhost:20128/v1`.

> **Uživatelé npm:** Příkaz záměrně přeskočí instalační skripty balíčku. Balíčky již obsahují předem sestavené nativní soubory. Jak je zkontrolovat, viz [npm install-scripts blocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **Uživatelé pnpm:** příznak `--allow-build` je vyžadován k povolení nativních skriptů sestavení pro `better-sqlite3` a `@swc/core`. Příkaz `pnpm approve-builds -g` není podporován pro globální instalace na pnpm v11.

### oblouk Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[Balíček AUR](https://aur.archlinux.org/packages/omniroute-bin) nainstaluje OmniRoute a poskytuje uživatelskou službu systemd.

### Ze Zdroje

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows poznámka:** Ve výchozím nastavení používá OmniRoute `%APPDATA%\omniroute`, když není přítomen starší adresář `%USERPROFILE%\.omniroute`. Nastavte `DATA_DIR` pro výběr jiného umístění datového adresáře.

<!-- -->

> **Poznámka:** `npm install` automaticky generuje `.env` ze `.env.example` při prvním spuštění. Následné instalace nepřepíší existující `.env`, takže přizpůsobení jsou zachována. Chcete-li znovu nasadit, před opětovným spuštěním smažte `.env`.

### Docker

Kompletní nastavení Docker včetně profilů Compose a Caddy HTTPS naleznete [v průvodci Docker](./DOCKER_GUIDE.md).

### Desktopová aplikace (Electron)

OmniRoute dodává desktop wrapper postavený na Electron 41 + electron-builder 26.10. Dostupné skripty (kořen pracovního prostoru):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Vydání desktopových instalačních programů jsou připojena k vydáním GitHub. Úplné znění Electron deep-dive (podpis, IPC bridge, distribuce) viz [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Bezhlavý server (CI/automation)

Pro bezobslužná nastavení (Docker, Kubernetes, CI) použijte:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

V kombinaci s proměnnými env (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET` atd.) vám to umožní vytvořit instanci OmniRoute plně skriptovatelnou.

### Možnosti CLI

| Příkaz                  | Popis                                                                        |
| ----------------------- | ---------------------------------------------------------------------------- |
| `omniroute`             | Spustit server (`PORT=20128`, API a řídicí panel na stejném portu)           |
| `omniroute setup`       | Řízený CLI onboarding pro heslo a prvního poskytovatele                      |
| `omniroute doctor`      | Spusťte místní kontroly stavu bez spuštění serveru                           |
| `omniroute providers`   | Objevujte, seznamujte, ověřujte a testujte poskytovatele ze CLI              |
| `omniroute config`      | Konfigurace nástroje CLI — seznam, získání, nastavení, ověření konfigurací   |
| `omniroute status`      | Řídicí panel stavu offline verze —, DB, nástroje, konfigurace                |
| `omniroute logs`        | Streamujte protokoly využití ze API (podporuje `--follow`)                   |
| `omniroute update`      | Zkontrolujte nebo použijte aktualizace OmniRoute                             |
| `omniroute provider`    | Správa připojení poskytovatelů — přidat, vypsat, odebrat, otestovat, výchozí |
| `omniroute --port 3000` | Nastavte port canonical/API na 3000                                          |
| `omniroute --mcp`       | Spustit MCP server (stdio transport)                                         |
| `omniroute --no-open`   | Neotevírejte automaticky prohlížeč                                           |
| `omniroute --help`      | Zobrazit nápovědu                                                            |

Bezhlavé nastavení lze naskriptovat pomocí příznaků nebo proměnných prostředí:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Spusťte místní diagnostiku bez otevření řídicího panelu:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Spravujte poskytovatele ze SSH nebo skriptů bez otevření řídicího panelu:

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

## Konfigurace nástroje CLI

### 1) Připojte poskytovatele a vytvořte klíč API

1. Otevřete Dashboard → `Providers` a připojte alespoň jednoho poskytovatele (klíč OAuth nebo API ).
2. Otevřete Dashboard → `Endpoints` a vytvořte klíč API.
3. (Volitelné) Otevřete Dashboard → `Combos` a nastavte svůj záložní řetězec.

### 2) Nasměrujte svůj kódovací nástroj

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Pokud váš editor nemůže odeslat `Authorization: Bearer ...`, použijte místo toho tokenizovanou základnu kompatibility:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Protokol požadavků a historie použití ukládají tyto cesty s `[redacted]` místo klíče. Reverzní proxy nebo přístupový protokol před OmniRoute stále vidí úplné URL, takže upřednostňujte záhlaví `Authorization` kdykoli je může editor odeslat.

Funguje s Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode a SDKs kompatibilní s OpenAI.

#### Automatická konfigurace pomocí `setup-*`

Místo ručního vkládání základního URL a klíče nechte OmniRoute napsat vlastní konfiguraci každého nástroje z katalogu živých modelů. Jeden příkaz na nástroj:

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

Každý přijímá `--remote <url> --api-key <key>` pro konfiguraci místního nástroje proti a** vzdálený** OmniRoute plus `--dry-run` pro náhled. Chcete-li spustit CLI s vloženým správným env a bez napsané konfigurace, použijte obecný spouštěč `omniroute run <target>` (claude, codex, aider, husa, opencode, qwen, gemini); starší spouštěče jednotlivých nástrojů `omniroute launch` (Claude Code) a `omniroute launch-codex` (Codex) zůstávají k dispozici.

Úplnou tabulku (co zapisuje každý příkaz, každý příznak, místní vs. vzdálený, konvence base-URL `/v1` ), viz** [Integrace CLI](./CLI-INTEGRATIONS.md)** .

Podrobnou konfiguraci pro jednotlivé nástroje (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot a další) najdete ve vyhrazeném** [CLI Průvodce nástroji](../reference/CLI-TOOLS.md)** .

---

## Nastavení protokolu (MCP + A2A)

### MCP Setup (Model Context Protocol)

Spusťte transport MCP v režimu stdio:

```bash
omniroute --mcp
```

Doporučený postup ověření:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### Konfigurace klienta MCP

**Claude Code:**

Claude Code se připojí přes HTTP, které `omniroute --mcp` (stdio) nespustí. Transport HTTP je standardně vypnutý: nejprve jej povolte na běžícím serveru. Když je povoleno přihlášení k řídicímu panelu, požadavek bez pověření získá `401`, takže předejte klíč API, který obsahuje `mcp:connect` (nebo `manage`); klíč bez `manage`/`admin` také potřebuje rozsah každého nástroje (viz [rozsahy nástrojů MCP Server → MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Přidejte do nastavení MCP (stdio, s klíčem, aby měl volající hlavní):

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

Nebo, když je `mcpTransport` `streamable-http` (nastavte jej na `/dashboard/mcp` nebo pomocí `omniroute mcp enable --transport streamable-http`), nasměrujte položku vzdáleného serveru MCP klienta na `http://localhost:20128/api/mcp/stream`.

Klíč se pohybuje jako `Authorization: Bearer <api-key>` (viz [MCP Server → Vzdálený přístup](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) pro vzdálené hostitele; vzdálený klíč potřebuje `mcp:connect` plus jeho rozsahy read/write ).

**Kompletní dokumentace MCP :** [MCP Server nástroje README](../../open-sse/mcp-server/README.md) —, konfigurace IDE, klienti Python/TS/Go. Reference operátora pro nástroje komprese CCR/dedup (značky, předpoklady, rozsahy jednotlivých nástrojů, stránkování vyhledávání, diagnostika): [Compression Engines → Předpoklady / příručka operátora](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A Setup (Protokol Agent-to-Agent)

Ověřte kartu agenta:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Odeslat úkol:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Kompletní dokumentace A2A :** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, dovednosti, streamování, životní cyklus úkolů.

---

## Konfigurace časového limitu

### Základní časové limity

Pro většinu nasazení potřebujete pouze tyto dvě proměnné:

| Variabilní               | Výchozí                    | Účel                                                                                                                                                              |
| ------------------------ | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                   | Sdílená základní linie pro časový limit spuštění odezvy upstream, skryté časové limity Undici, požadavky otisků prstů TLS a časové limity request/proxy mostu API |
| `STREAM_IDLE_TIMEOUT_MS` | zdědí `REQUEST_TIMEOUT_MS` | Maximální mezera mezi streamovanými bloky, než OmniRoute přeruší stream SSE                                                                                       |

Zpětná kompatibilita je zachována: stávající `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` a další proměnná časového limitu pro jednotlivé vrstvy stále fungují a přepisují sdílený směrný plán.

### Poznámky specifické pro poskytovatele

Pro upstreamy kompatibilní se Claude Code(`anthropic-compatible-cc-*`) odvozuje OmniRoute odchozí záhlaví `X-Stainless-Timeout` z vyřešeného časového limitu načítání, takže časové limity čtení na straně poskytovatele zůstávají v souladu s vaší konfigurací env.

U reverzních proxy Claude Code kompatibilních s třetí stranou OmniRoute zachovává výchozí nastavení `anthropic-beta` konzervativní, a když je `Client Cache Control` ponecháno na `Auto`, předává pouze klientem poskytnuté značky `cache_control`. Povolte přepínač „Povolit beta verzi redact-thinking“ pro jednotlivá připojení pouze v případě, že upstream konkrétně vyžaduje redigované proudy myšlení Claude.

### Pokročilé přepisy časového limitu

| Variabilní                               | Výchozí                                    | Účel                                                                                   |
| ---------------------------------------- | ------------------------------------------ | -------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | zdědí `REQUEST_TIMEOUT_MS`                 | Časový limit spuštění odezvy proti proudu se používá, dokud nedorazí hlavičky odpovědi |
| `FETCH_HEADERS_TIMEOUT_MS`               | zdědí `FETCH_TIMEOUT_MS`                   | Undici časový limit pro příjem hlaviček odezvy proti proudu                            |
| `FETCH_BODY_TIMEOUT_MS`                  | zdědí `FETCH_TIMEOUT_MS`                   | Undici časový limit mezi upstream body těla (`0` to zakáže)                            |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Undici TCP vypršel časový limit připojení                                              |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Vypršel časový limit nečinného soketu Undici                                           |
| `TLS_CLIENT_TIMEOUT_MS`                  | zdědí `FETCH_TIMEOUT_MS`                   | Časový limit pro požadavky otisků prstů TLS provedené prostřednictvím `wreq-js`        |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | zdědí `REQUEST_TIMEOUT_MS` nebo `600000`   | Časový limit pro předávání `/v1` proxy z portu API do portu řídicího panelu            |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | Časový limit příchozího požadavku na serveru mostu API                                 |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | Časový limit příchozí hlavičky na serveru mostu API                                    |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | Udržovací časový limit na serveru mostu API                                            |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | Časový limit nečinnosti soketu na serveru mostu API (`0` jej zakáže)                   |

> **Poznámka:** U požadavků na streamování `FETCH_TIMEOUT_MS` pokrývá pouze nastavení připojení / čekání na první odezvu proti proudu. Jakmile je stream aktivní, OmniRoute se přeruší pouze při skutečném zastavení (`STREAM_IDLE_TIMEOUT_MS`) nebo nečinnosti těla Undici (`FETCH_BODY_TIMEOUT_MS`).

### Reverzní kompatibilita proxy

Pokud spouštíte OmniRoute za Nginx, Caddy, Cloudflare nebo jiným reverzním proxy, ujistěte se, že časové limity proxy jsou také vyšší než vaše časové limity OmniRoute stream/fetch.

Proxy také přeruší připojení, které zůstává příliš dlouho tiché. Jak dlouho odpověď mlčí, závisí na jejím druhu:

- A** proud** nemlčí. OmniRoute odešle srdeční tep každých 15 s (`SSE_HEARTBEAT_INTERVAL_MS`, `0` jej vypne). Je to Anthropic `ping`, OpenAI chunk bez volby (prázdný chunk na Gemini trase) nebo událost Responses `response.in_progress`. U ostatních formátů streamu je prezenční signál řádek komentáře `:` a je odeslán pouze tehdy, když `OMNIROUTE_SSE_COMMENTS=on`.
- A** non-streaming** odpověď mlčí, dokud není připravena. OmniRoute za tu dobu nic nepošle, pokud nenastavíte `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Platí pro `/v1/messages`, `/v1/responses` a `/v1/chat/completions`.

Tyto signály se nepřidávají, když postranní vozík Bifrost nebo poskytovatel nastavený na `OMNIROUTE_SELF_HOSTED_PROVIDERS` odpoví `/v1/chat/completions` nebo když Bifrost streamuje `/v1/messages`. Tam nastavte limit proxy nad nejdelší ticho upstreamu.

| Omezit                                    | Co to řeže                                           | co dělat                                                                                                                                                                                                                                      |
| ----------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (výchozí 60 s) | Spojení bez bajtu ze OmniRoute po tak dlouhou dobu   | Streamy zůstávají otevřené kvůli tlukotu srdce. U odpovědí bez streamování jej nastavte nad svou nejpomalejší odpověď nebo nastavte `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [Průvodce VM](../ops/VM_DEPLOYMENT_GUIDE.md) používá `600s`.          |
| Cloudflare (chyba 524)                    | Připojení bez bajtu od OmniRoute po dobu 125 sekund  | Nastavit `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Po této době OmniRoute odešle `200` jako první. Pozdní chyba pak dorazí jako tělo chyby JSON pod tímto `200`. Pouze zóny Enterprise mohou zvýšit limit až na 6 000 sekund.                 |
| `requestTimeout` hlavního serveru         | Požadavek, který klient nedokončil odeslání po 300 s | Nic. Je to výchozí uzel a OmniRoute jej nenastavuje na hlavním serveru. Neodřízne požadavek, který je kompletní a čeká na pomalou odpověď. V režimu rozděleného portu port API používá `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (tabulka výše). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` je ve výchozím nastavení vypnuto. Celý text viz [ENVIRONMENT.md](../reference/ENVIRONMENT.md).

---

## Režim oddělených portů

Pro pokročilé scénáře (reverzní proxy, kontejnerové sítě) spusťte API a Dashboard na samostatných portech:

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:       http://localhost:20128/v1
# Dashboard: http://localhost:20129
```

---

## Void Linux (xbps-src) šablona

Pro uživatele Void Linux můžete vytvořit nativní balíček pomocí `xbps-src`. Uložte tento blok jako `srcpkgs/omniroute/template`:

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

## Aktualizace

Tyto kroky aktualizují globální npm install (`npm install -g omniroute`). Příkaz `omniroute update` spustí `npm install -g`.

1. **Zálohujte svá data.** Aktualizace vytvoří pouze kopii souborů programu CLI. Nekopíruje vaši databázi.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Zkontrolujte novou verzi.**

   ```bash
   omniroute update --check
   ```

   Když jste aktuální, výstupní kód je `0`. Je to `1`, když existuje novější verze nebo když nejnovější verzi nelze přečíst.

3. **Použít aktualizaci.**

   ```bash
   omniroute update --apply
   ```

   `--apply` nepožaduje potvrzení. Místo toho přidejte `--dry-run`, abyste viděli instalační příkaz bez jeho spuštění. Chcete-li aktualizovat ručně, spusťte stejný příkaz, který spouští aktualizátor:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Restartujte server.** Běžící server uchovává starou verzi, dokud se nerestartuje.

   ```bash
   omniroute restart
   ```

   Pokud jste spustili server s `--port`, zadejte stejné `--port` zde. Pokud systemd nebo pm2 spouští server, restartujte jej tímto nástrojem.

Chcete-li získat automatické obnovení, přidejte do samotné aktualizace příznak: `omniroute update --apply --rollback-on-failure`. Pokud se nová verze nespustí, aktualizátor vrátí předchozí verzi a její data zpět. Příznak neopraví aktualizaci, která bez něj již selhala. Funguje pro globální npm install na Linux se službou démona. Viz [Obnova po neúspěšné aktualizaci](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Chcete-li obnovit zálohu dat, nejprve zastavte server. `omniroute restore` odmítne spustit, když je server v provozu.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Odinstalace

| Příkaz                   | Akce                                                                                        |
| ------------------------ | ------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Odstraní systémovou aplikaci, ale **zachová vaši databázi a konfigurace** v `~/.omniroute`. |
| `npm run uninstall:full` | Odstraní aplikaci A ZÁROVEŇ trvale **vymaže všechny konfigurace, klíče a databáze**.        |

> Podrobné pokyny k odinstalaci pro všechny metody naleznete v souboru [UNINSTALL.md](./UNINSTALL.md).
