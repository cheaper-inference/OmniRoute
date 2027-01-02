# 📖 Setup Guide — OmniRoute (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> OmniRoute’i täielik seadistusjuhend. Kiirversiooni leiate [README kiirjuhendist](../README.md#-quick-start).

## Sisukord

- [Installimeetodid](#install-methods)
- [CLI tööriista konfiguratsioon](#cli-tool-configuration)
- [Protokolli seadistamine (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Timeout Configuration](#timeout-configuration)
- [Jagatud pordi režiim](#split-port-mode)
- [Kehtetu Linux (xbps-src)](#void-linux-xbps-src-template)
- [Värskendamine](#updating)
- [Desinstallimine](#uninstalling)

---

<a id="install-methods"></a>

## Installimeetodid

### npm (soovitatav)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Armatuurlaud avaneb `http://localhost:20128` juures ja API baasi URL on `http://localhost:20128/v1`.

> **npm kasutajad:** Käsk jätab paketi installiskriptid tahtlikult vahele. Paketid sisaldavad juba eelehitatud algfaile. Nende kontrollimise kohta vaadake jaotist [npm install-scripts blocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm kasutajad:** `--allow-build` lipp on vajalik `better-sqlite3` ja `@swc/core` loomulike ehitusskriptide lubamiseks. `pnpm approve-builds -g` käsku ei toetata pnpm v11 globaalsete installide korral.

### Arch Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[AUR pakett](https://aur.archlinux.org/packages/omniroute-bin) installib OmniRoute ja pakub süsteemset kasutajateenust.

### Allikast

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows märkus:** Vaikimisi kasutab OmniRoute `%APPDATA%\omniroute`, kui `%USERPROFILE%\.omniroute` pärandkataloogi pole. Määrake `DATA_DIR`, et valida muu andmekataloogi asukoht.

<!-- -->

> **Märkus.** `npm install` genereerib `.env`-st automaatselt `.env.example` esimesel käivitamisel. Järgmised installid ei kirjuta üle olemasolevat `.env`, seega säilivad kohandused. Uuesti külvamiseks kustutage `.env` enne uuesti käivitamist.

### Docker

Vaadake [Docker juhendist](./DOCKER_GUIDE.md) Docker täielikku seadistamist, sealhulgas koostamisprofiile ja Caddy HTTPS.

### Töölauarakendus (Electron)

OmniRoute tarnib töölaua ümbrist, mis on ehitatud Electron 41 + electron-builderile 26.10. Saadaolevad skriptid (tööruumi juur):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Töölaua installiprogrammide versioonid on lisatud GitHub väljaannetele. Täieliku Electron-sügavsukeldumise (allkirjastamine, IPC-sild, distributsioonid) kohta vt [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Peata server (CI/automation)

Järelevalveta seadistuste jaoks (Docker, Kubernetes, CI) kasutage:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

Koos env vars-idega (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET` jne) võimaldab see teil keerutada OmniRoute eksemplari, mis on täielikult skriptitav.

### CLI Valikud

| Käsk                    | Kirjeldus                                                                            |
| ----------------------- | ------------------------------------------------------------------------------------ |
| `omniroute`             | Käivitage server (`PORT=20128`, API ja armatuurlaud samas pordis)                    |
| `omniroute setup`       | Juhendatud CLI kasutuselevõtt parooli ja esimese pakkuja jaoks                       |
| `omniroute doctor`      | Käivitage kohalik tervisekontroll ilma serverit käivitamata                          |
| `omniroute providers`   | Avastage, loendage, kinnitage ja testige CLI teenusepakkujaid                        |
| `omniroute config`      | CLI tööriista konfiguratsioon — loend, hankige, määrake, kinnitage konfiguratsioonid |
| `omniroute status`      | Võrguühenduseta oleku armatuurlaud — versioon, DB, tööriistad, konfiguratsioon       |
| `omniroute logs`        | Voogesitage API kasutusloge (toetab `--follow`)                                      |
| `omniroute update`      | Kontrollige OmniRoute värskendusi või rakendage neid                                 |
| `omniroute provider`    | Halda teenusepakkuja ühendusi — lisada, loetleda, eemaldada, testida, vaikimisi      |
| `omniroute --port 3000` | Seadke canonical/API port väärtuseks 3000                                            |
| `omniroute --mcp`       | Käivita MCP server (stdio transport)                                                 |
| `omniroute --no-open`   | Ärge avage brauserit automaatselt                                                    |
| `omniroute --help`      | Näita abi                                                                            |

Peata seadistust saab skriptida lippude või keskkonnamuutujatega:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Käivitage kohalik diagnostika ilma armatuurlauda avamata:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Pakkujate haldamine SSH või skriptide kaudu armatuurlauda avamata.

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

## CLI tööriista konfiguratsioon

### 1) Ühendage pakkujad ja looge API võti

1. Avage armatuurlaud → `Providers` ja ühendage vähemalt üks pakkuja (klahv OAuth või API ).
2. Avage armatuurlaud → `Endpoints` ja looge API-võti.
3. (Valikuline) Avage armatuurlaud → `Combos` ja määrake varukett.

### 2) Osutage oma kodeerimistööriista

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Kui teie redaktor ei saa `Authorization: Bearer ...` saata, kasutage selle asemel tokeniseeritud ühilduvusbaasi:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Taotluste logi ja kasutusajalugu salvestavad need teed võtme asemel `[redacted]`. Pöördpuhverserver või OmniRoute ees olev juurdepääsulogi näeb endiselt täielikku URL, seega eelistage `Authorization` päist alati, kui redaktor saab selle saata.

Töötab Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode ja OpenAI-ga ühilduva SDKs.

#### Automaatne konfigureerimine `setup-*`

Selle asemel, et kleepida põhi- URL ja võti käsitsi, laske OmniRoute kirjutada iga tööriista konfiguratsioon reaalajas mudelikataloogist. Üks käsk tööriista kohta:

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

Igaüks aktsepteerib `--remote <url> --api-key <key>`, et konfigureerida kohalik tööriist a vastu** kaugjuhtimispult** OmniRoute, pluss `--dry-run` eelvaateks. Et käivitada CLI millesse on sisestatud õige env ja konfiguratsiooni pole üldse kirjutatud, kasutage üldist käivitusprogrammi `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); pärand tööriistapõhised kanderaketid `omniroute launch` (Claude Code) ja `omniroute launch-codex` (Codex) jäävad kättesaadavaks.

Täieliku tabeli (mida iga käsk kirjutab, iga lipp, kohalik vs kaugjuhtimisseade, põhi-URL-i `/v1` kokkulepped) leiate siit** [CLI integratsioonid](./CLI-INTEGRATIONS.md)** .

Üksikasjaliku tööriista konfiguratsiooni (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, kilokood, Copilot ja palju muud) leiate spetsiaalsest** [CLI tööriistade juhend](../reference/CLI-TOOLS.md)** .

---

## Protokolli seadistamine (MCP + A2A)

### MCP seadistamine (mudeli kontekstiprotokoll)

Käivitage MCP transport stdio režiimis:

```bash
omniroute --mcp
```

Soovitatav valideerimisvoog:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP kliendi konfiguratsioon

**Claude Code:**

Claude Code ühendab HTTP kaudu, mida `omniroute --mcp` (stdio) ei käivitu. HTTP transport on vaikimisi välja lülitatud: esmalt lubage see töötavas serveris. Kui armatuurlauale sisselogimine on lubatud, saab päring ilma mandaadita `401`, seega edastage API klahv, mis sisaldab `mcp:connect` (või `manage`); võti ilma `manage`/`admin` vajab samuti iga tööriista ulatust (vt [MCP Server → MCP tööriista ulatused](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Lisage oma MCP seadetesse (stdio, klahviga, et helistajal oleks põhiline):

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

Või kui `mcpTransport` on `streamable-http` (seadke see `/dashboard/mcp` või `omniroute mcp enable --transport streamable-http`-le), suunake kliendi kaug- MCP serveri kirje `http://localhost:20128/api/mcp/stream`.

Võti liigub `Authorization: Bearer <api-key>` (vt [MCP Server → Kaughostide kaugjuurdepääs](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) ; kaugvõti vajab `mcp:connect` ja selle read/write ulatuseid).

**Täielik MCP dokumentatsioon:** [MCP server README](../../open-sse/mcp-server/README.md) — tööriistad, IDE konfiguratsioonid, Python/TS/Go kliendid. Operaatori viide CCR/dedup tihendustööriistadele (markerid, eeltingimused, tööriistapõhised ulatused, otsingu leheküljed, diagnostika): [Compression Engines → Eeltingimused / kasutaja juhend](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A seadistamine (agent-agendi protokoll)

Kinnitage agendikaart:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Saada ülesanne:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Täielik A2A dokumentatsioon:** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, oskused, voogesitus, ülesannete elutsükkel.

---

## Timeout Configuration

### Põhilised ajalõpud

Enamiku juurutuste jaoks vajate ainult neid kahte muutujat.

| Muutuv                   | Vaikimisi                  | Eesmärk                                                                                                                                              |
| ------------------------ | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                   | Jagatud lähtejoon ülesvoolu reageerimise alustamise ajalõpu, peidetud Undici ajalõpu, TLS sõrmejäljepäringu ja API silla request/proxy ajalõpu jaoks |
| `STREAM_IDLE_TIMEOUT_MS` | pärib `REQUEST_TIMEOUT_MS` | Maksimaalne vahe voogesituse tükkide vahel, enne kui OmniRoute SSE voo katkestab                                                                     |

Tagasiühilduvus on säilinud: olemasolevad `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` ja muud kihipõhised ajalõpu variatsioonid töötavad endiselt ja alistavad jagatud baasjoone.

### Pakkujapõhised märkused

Claude Code ühilduvate ülesvoolude (`anthropic-compatible-cc-*`) puhul tuletab OmniRoute väljamineva `X-Stainless-Timeout` päise lahendatud toomise ajalõpu põhjal, nii et pakkujapoolsed lugemise ajalõpud jäävad teie env-i konfiguratsiooniga vastavusse.

Kolmanda osapoole Claude Code ühilduvate pöördpuhverserverite puhul hoiab OmniRoute `anthropic-beta` vaikekomplekti konservatiivsena ja kui `Client Cache Control` jäetakse valikule `Auto`, edastab see ainult kliendi pakutavad `cache_control` markerid. Lülitage ühendusepõhine lüliti "Luba redigeerimismõtlemise beetaversioon" ainult siis, kui ülesvool nõuab konkreetselt redigeeritud Claude mõtlemisvooge.

### Täpsemad ajalõpu alistamised

| Muutuv                                   | Vaikimisi                                  | Eesmärk                                                                |
| ---------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | pärib `REQUEST_TIMEOUT_MS`                 | Vastuse päise saabumiseni kasutatakse ülesvoolu vastuse algusaja lõppu |
| `FETCH_HEADERS_TIMEOUT_MS`               | pärib `FETCH_TIMEOUT_MS`                   | Undici ajapiirang ülesvoolu vastuse päiste vastuvõtmiseks              |
| `FETCH_BODY_TIMEOUT_MS`                  | pärib `FETCH_TIMEOUT_MS`                   | Undici ajapiirang ülesvoolu keretükkide vahel (`0` keelab selle)       |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Undici TCP ühenduse ajalõpp                                            |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Undici jõudeoleku hoidmise pistikupesa ajalõpp                         |
| `TLS_CLIENT_TIMEOUT_MS`                  | pärib `FETCH_TIMEOUT_MS`                   | `wreq-js` kaudu tehtud TLS sõrmejäljepäringu ajalõpp                   |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | pärib `REQUEST_TIMEOUT_MS` või `600000`    | `/v1` puhverserveri API pordist armatuurlaua porti edastamise ajalõpp  |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | Sissetuleva päringu ajalõpp API sillaserveris                          |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | Sissetuleva päise ajalõpp API sillaserveris                            |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | Elus hoidmise ajalõpp API sillaserveris                                |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | Pistikupesa passiivsuse ajalõpp API sillaserveris (`0` keelab selle)   |

> **Märkus.** Voogesituse päringute puhul hõlmab `FETCH_TIMEOUT_MS` ainult ühenduse seadistamist / esimese ülesvoolu vastuse ootamist. Kui voog on aktiivne, katkestab OmniRoute ainult tegeliku seiskumise (`STREAM_IDLE_TIMEOUT_MS`) või Undici keha passiivsuse (`FETCH_BODY_TIMEOUT_MS`).

### Pöördpuhverserveri ühilduvus

Kui käivitate OmniRoute Nginxi, Caddy, Cloudflare või mõne muu vastupidise puhverserveri taga, veenduge, et puhverserveri ajalõpud oleksid samuti suuremad kui teie OmniRoute stream/fetch ajalõpud.

Puhverserver katkestab ka ühenduse, mis jääb liiga kauaks vaikima. Kui kaua vastust vaikitakse, sõltub selle liigist:

- A** oja** ei vaiki. OmniRoute saadab südamelöögi iga 15 sekundi järel (`SSE_HEARTBEAT_INTERVAL_MS`, `0` lülitab selle välja). See on Anthropic `ping`, valikuvaba OpenAI jupp (tühi jupp Gemini marsruudil) või sündmus Responses `response.in_progress`. Muude voovormingute puhul on südamelöögiks `:` kommentaaririda ja see saadetakse ainult siis, kui `OMNIROUTE_SSE_COMMENTS=on`.
- A** mittevoogedastus** vastus vaikib, kuni see on valmis. OmniRoute ei saada selle aja jooksul midagi, kui te ei määra `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. See kehtib `/v1/messages`, `/v1/responses` ja `/v1/chat/completions` kohta.

Neid signaale ei lisata, kui Bifrosti külgkorv või teenusepakkuja, mis on seatud väärtusele `OMNIROUTE_SELF_HOSTED_PROVIDERS`, vastab `/v1/chat/completions` või kui Bifrost edastab `/v1/messages`. Seal määrake puhverserveri limiit ülesvoolu pikimast vaikusest kõrgemale.

| Piirang                                     | Mida see lõikab                                         | Mida teha                                                                                                                                                                                                                                       |
| ------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (vaikimisi 60 s) | Ühendus, millel pole nii kaua baiti OmniRoute           | Vood jäävad südamelöökide tõttu avatuks. Mittevoogesituse vastuste puhul määrake see aeglaseima vastuse kohale või määrake `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [VM juhend](../ops/VM_DEPLOYMENT_GUIDE.md) kasutab `600s`.                       |
| Cloudflare (viga 524)                       | Ühendus ilma baitita OmniRoute st 125 sekundi jooksul   | Määra `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Pärast seda saadab OmniRoute kõigepealt `200`. Hilinenud viga saabub siis selle `200` all oleva JSON vea kehana. Ainult ettevõtte tsoonid saavad limiiti tõsta kuni 6000 sekundini.             |
| peaserveri `requestTimeout`                 | Taotlus, et klient ei ole saatmist 300 s pärast saatnud | Mitte midagi. See on sõlme vaikeseade ja OmniRoute ei määra seda põhiserveris. See ei katkesta taotlust, mis on täidetud ja ootab aeglast vastust. Jagatud pordi režiimis kasutab API port `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (tabel ülal). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` on vaikimisi välja lülitatud. Vaadake täisteksti [ENVIRONMENT.md](../reference/ENVIRONMENT.md).

---

## Eraldi portide režiim

Käivitage API ja töölaud eraldi portides täiustatud kasutusjuhtude jaoks (pöördpuhverserver, konteinerivõrk):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:       http://localhost:20128/v1
# Töölaud:   http://localhost:20129
```

---

## Kehtetu Linux (xbps-src) mall

Void Linux kasutajad saavad luua natiivse paketi `xbps-src` abil. Salvestage see plokk `srcpkgs/omniroute/template`:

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

## Värskendamine

Need sammud värskendavad globaalset npm install (`npm install -g omniroute`). Käsk `omniroute update` käivitab `npm install -g`.

1. **Varundage oma andmed.** Värskendus teeb koopiad ainult CLI programmifailidest. See ei kopeeri teie andmebaasi.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Otsige uut versiooni.**

   ```bash
   omniroute update --check
   ```

   Väljumiskood on `0`, kui olete kursis. See on `1`, kui on olemas uuem versioon või kui uusimat versiooni ei saa lugeda.

3. **Rakendage värskendus.**

   ```bash
   omniroute update --apply
   ```

   `--apply` ei küsi kinnitust. Lisage selle asemel `--dry-run`, et näha installikäsku ilma seda käivitamata. Käsitsi värskendamiseks käivitage sama käsk, mida värskendaja käivitab:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Taaskäivitage server.** Töötav server säilitab vana versiooni kuni taaskäivitamiseni.

   ```bash
   omniroute restart
   ```

   Kui käivitasite serveri `--port`-ga, sisestage sama `--port` siia. Kui systemd või pm2 käitab serverit, taaskäivitage see selle tööriistaga.

Automaatse taastamise saamiseks lisage värskendusele endale lipp: `omniroute update --apply --rollback-on-failure`. Kui uus versioon ei käivitu, paneb uuendaja eelmise versiooni ja selle andmed tagasi. Lipp ei paranda värskendust, mis ilma selleta juba ebaõnnestus. See töötab globaalse npm install jaoks Linux koos deemoniteenusega. Vt [Ebaõnnestunud värskendusest taastamine](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Andmete varukoopia taastamiseks peatage esmalt server. `omniroute restore` keeldub töötamast, kui server on üleval.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Desinstallimine

| Käsk                     | Toiming                                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Eemaldab süsteemirakenduse, kuid **säilitab teie andmebaasi ja seadistused** kataloogis `~/.omniroute`. |
| `npm run uninstall:full` | Eemaldab rakenduse JA **kustutab jäädavalt kõik seadistused, võtmed ja andmebaasid**.                   |

> Kõigi meetodite üksikasjalikud desinstallimisjuhised leiate failist [UNINSTALL.md](./UNINSTALL.md).
