# 📖 Setup Guide — OmniRoute (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Celoten priročnik za nastavitev OmniRoute. Za hitro različico si oglejte [Hitri začetek v README](../README.md#-quick-start).

## Kazalo

- [Metode namestitve](#install-methods)
- [Konfiguracija orodja CLI](#cli-tool-configuration)
- [Nastavitev protokola (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Konfiguracija časovne omejitve](#timeout-configuration)
- [Način razdeljenih vrat](#split-port-mode)
- [Prazen Linux (xbps-src)](#void-linux-xbps-src-template)
- [Posodabljanje](#updating)
- [Odstranjevanje](#uninstalling)

---

<a id="install-methods"></a>

## Metode namestitve

### npm (priporočeno)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Nadzorna plošča se odpre na `http://localhost:20128` in osnova API URL je `http://localhost:20128/v1`.

> **uporabniki npm:** Ukaz namenoma preskoči namestitvene skripte paketa. Paketi že vsebujejo vnaprej zgrajene izvorne datoteke. Če želite izvedeti, kako jih preverite, glejte [npm install-scripts blocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm uporabniki:** zastavica `--allow-build` je potrebna za omogočanje izvornih gradbenih skriptov za `better-sqlite3` in `@swc/core`. Ukaz `pnpm approve-builds -g` ni podprt za globalne namestitve na pnpm v11.

### Arch Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[Paket AUR](https://aur.archlinux.org/packages/omniroute-bin) namesti OmniRoute in nudi uporabniško storitev systemd.

### Iz vira

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows opomba:** OmniRoute privzeto uporablja `%APPDATA%\omniroute`, ko podedovani imenik `%USERPROFILE%\.omniroute` ni prisoten. Nastavite `DATA_DIR`, da izbere drugo lokacijo podatkovnega imenika.

<!-- -->

> **Opomba:** `npm install` samodejno ustvari `.env` iz `.env.example` ob prvem zagonu. Naslednje namestitve ne bodo prepisale obstoječega `.env`, zato se prilagoditve ohranijo. Za ponovno sejanje izbrišite `.env` pred ponovnim zagonom.

### Docker

Za celotno nastavitev Docker, vključno s profili Compose in Caddy HTTPS, si oglejte [vodnik Docker](./DOCKER_GUIDE.md).

### Namizna aplikacija (Electron)

OmniRoute pošilja ovoj za namizje, zgrajen na Electron 41 + electron-builder 26.10. Razpoložljivi skripti (koren delovnega prostora):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Izdaje namiznih namestitvenih programov so priložene izdajam GitHub. Za celoten potop Electron (podpisovanje, most IPC, distribucije) glejte [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Brezglavi strežnik (CI/automation)

Za nenadzorovane nastavitve (Docker, Kubernetes, CI) uporabite:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

V kombinaciji s spremenljivkami env (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET` itd.) vam to omogoča, da zavrtite primerek OmniRoute ki ga je mogoče v celoti skriptirati.

### Možnosti CLI

| Ukaz                    | Opis                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------- |
| `omniroute`             | Zagon strežnika (`PORT=20128`, API in nadzorna plošča na istih vratih)                |
| `omniroute setup`       | Vodeno uvajanje CLI za geslo in prvega ponudnika                                      |
| `omniroute doctor`      | Zaženite lokalne zdravstvene preglede brez zagona strežnika                           |
| `omniroute providers`   | Odkrijte, naštejte, preverite in preizkusite ponudnike iz CLI                         |
| `omniroute config`      | konfiguracija orodja CLI seznam —, pridobivanje, nastavitev, preverjanje konfiguracij |
| `omniroute status`      | Nadzorna plošča stanja brez povezave različica —, DB, orodja, konfiguracija           |
| `omniroute logs`        | Pretakanje dnevnikov uporabe iz API (podpira `--follow`)                              |
| `omniroute update`      | Preverite ali uporabite posodobitve OmniRoute                                         |
| `omniroute provider`    | Upravljanje povezav ponudnika — dodaj, seznam, odstrani, preizkusi, privzeto          |
| `omniroute --port 3000` | Nastavite vrata canonical/API na 3000                                                 |
| `omniroute --mcp`       | Zaženi strežnik MCP (stdio transport)                                                 |
| `omniroute --no-open`   | Ne odpiraj samodejno brskalnika                                                       |
| `omniroute --help`      | Pokaži pomoč                                                                          |

Nastavitev brez glave je mogoče skriptirati z zastavicami ali spremenljivkami okolja:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Zaženite lokalno diagnostiko brez odpiranja nadzorne plošče:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Upravljajte ponudnike iz SSH ali skriptov brez odpiranja nadzorne plošče:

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

## Konfiguracija orodja CLI

### 1) Povežite ponudnike in ustvarite ključ API

1. Odprite nadzorno ploščo → `Providers` in povežite vsaj enega ponudnika (ključ OAuth ali API ).
2. Odprite nadzorno ploščo → `Endpoints` in ustvarite ključ API.
3. (Izbirno) Odprite nadzorno ploščo → `Combos` in nastavite rezervno verigo.

### 2) Usmerite svoje orodje za kodiranje

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Če vaš urejevalnik ne more poslati `Authorization: Bearer ...`, namesto tega uporabite tokenizirano osnovo združljivosti:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Dnevnik zahtev in zgodovina uporabe shranita te poti z `[redacted]` namesto ključa. Obratni proxy ali dnevnik dostopa pred OmniRoute še vedno vidi celoten URL, zato raje uporabite glavo `Authorization` kadar koli jo urednik lahko pošlje.

Deluje z Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode in z OpenAI združljivim SDKs.

#### Samodejna konfiguracija z `setup-*`

Namesto ročnega lepljenja osnovnega URL in ključa naj OmniRoute napiše lastno konfiguracijo vsakega orodja iz kataloga modelov v živo. En ukaz na orodje:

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

Vsak sprejme `--remote <url> --api-key <key>` za konfiguracijo lokalnega orodja proti a** na daljavo** OmniRoute, plus `--dry-run` za predogled. Za zagon CLI z vstavljenim pravim env in brez napisane konfiguracije uporabite generični zaganjalnik `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); podedovana zaganjalnika za vsako orodje `omniroute launch` (Claude Code) in `omniroute launch-codex` (Codex) ostajata na voljo.

Za celotno tabelo (kaj zapiše vsak ukaz, vsaka zastavica, lokalno proti oddaljenemu, konvencije `/v1` za osnovni URL) glejte** [CLI integracije](./CLI-INTEGRATIONS.md)** .

Za podrobno konfiguracijo posameznega orodja (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot in drugo) glejte namensko** [Vodnik po orodjih CLI](../reference/CLI-TOOLS.md)** .

---

## Nastavitev protokola (MCP + A2A)

### Nastavitev MCP (Model Context Protocol)

Zaženite transport MCP v načinu stdio:

```bash
omniroute --mcp
```

Priporočen potek preverjanja:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### Konfiguracija odjemalca MCP

**Claude Code:**

Claude Code se poveže prek HTTP, ki pa `omniroute --mcp` (stdio) ne zažene. Prenos HTTP je privzeto izklopljen: najprej ga omogočite na delujočem strežniku. Ko je omogočena prijava na nadzorno ploščo, zahteva brez poverilnice dobi `401`, zato posredujte ključ API, ki vsebuje `mcp:connect` (ali `manage`); ključ brez `manage`/`admin` potrebuje tudi obseg vsakega orodja (glejte [obseg orodja MCP Server → MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Dodajte svojim nastavitvam MCP (stdio, s ključem, da ima klicatelj glavnega):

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

Ali pa, ko je `mcpTransport` `streamable-http` (nastavite ga na `/dashboard/mcp` ali z `omniroute mcp enable --transport streamable-http`), usmerite vnos odjemalčevega oddaljenega strežnika MCP na `http://localhost:20128/api/mcp/stream`.

Ključ potuje kot `Authorization: Bearer <api-key>` (glejte [oddaljeni dostop MCP →](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) za oddaljene gostitelje; oddaljeni ključ potrebuje `mcp:connect` in njegove obsege read/write ).

**Celotna dokumentacija MCP :** [MCP strežnik README](../../open-sse/mcp-server/README.md) — orodja, IDE konfiguracije, Python/TS/Go odjemalci. Referenca operaterja za orodja za stiskanje CCR/dedup (označevalci, predpogoji, obsegi po orodjih, paginacija pri iskanju, diagnostika): [Predpogoji za kompresijske motorje → / vodnik za uporabnika](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### Nastavitev A2A (protokol agent-agent)

Preverite agentsko kartico:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Pošlji nalogo:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Celotna dokumentacija A2A :** [A2A strežnik README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, spretnosti, pretakanje, življenjski cikel nalog.

---

## Konfiguracija časovne omejitve

### Osnovne časovne omejitve

Za večino uvedb potrebujete le ti dve spremenljivki:

| Spremenljivka            | Privzeto                      | Namen                                                                                                                                                                           |
| ------------------------ | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                      | Skupna osnovna linija za časovno omejitev za začetek odziva navzgor, skrite časovne omejitve Undici, zahteve za prstne odtise TLS in časovne omejitve request/proxy za most API |
| `STREAM_IDLE_TIMEOUT_MS` | podeduje `REQUEST_TIMEOUT_MS` | Največja vrzel med pretočnimi kosi, preden OmniRoute prekine tok SSE                                                                                                            |

Združljivost za nazaj je ohranjena: obstoječe spremenljivke `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` in druge časovne omejitve na sloj še vedno delujejo in preglasijo skupno osnovno linijo.

### Opombe, specifične za ponudnika

Za navzgornje prenose, združljive Claude Code(`anthropic-compatible-cc-*`), OmniRoute izpelje izhodno glavo `X-Stainless-Timeout` iz razrešene časovne omejitve pridobivanja, tako da časovne omejitve branja na strani ponudnika ostanejo usklajene z vašo konfiguracijo env.

Za povratne proxyje tretjih oseb, ki so združljivi Claude Code, OmniRoute ohranja privzeto nastavljeno `anthropic-beta` konzervativno in, ko `Client Cache Control` ostane na `Auto`, posreduje le oznake `cache_control`, ki jih zagotovi odjemalec. Omogočite preklop za posamezno povezavo »Omogoči redact-thinking beta« samo, če navzgor posebej zahteva redigirane tokove razmišljanja Claude.

### Napredne preglasitve časovne omejitve

| Spremenljivka                            | Privzeto                                   | Namen                                                                                       |
| ---------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | podeduje `REQUEST_TIMEOUT_MS`              | Časovna omejitev za začetek odziva navzgor se uporablja, dokler ne prispejo glave odgovorov |
| `FETCH_HEADERS_TIMEOUT_MS`               | podeduje `FETCH_TIMEOUT_MS`                | Časovna omejitev Undici za prejem glav odziva navzgor                                       |
| `FETCH_BODY_TIMEOUT_MS`                  | podeduje `FETCH_TIMEOUT_MS`                | Časovna omejitev Undici med zgornjimi kosi telesa (`0` jo onemogoči)                        |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Časovna omejitev povezave Undici TCP                                                        |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Časovna omejitev vtičnice za ohranjanje neaktivnosti Undici                                 |
| `TLS_CLIENT_TIMEOUT_MS`                  | podeduje `FETCH_TIMEOUT_MS`                | Časovna omejitev za zahteve prstnih odtisov TLS prek `wreq-js`                              |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | podeduje `REQUEST_TIMEOUT_MS` ali `600000` | Časovna omejitev za posredovanje proxyja `/v1` iz vrat API v vrata nadzorne plošče          |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | Časovna omejitev dohodne zahteve na mostnem strežniku API                                   |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | Časovna omejitev dohodne glave na mostnem strežniku API                                     |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | Časovna omejitev Keep-alive na mostnem strežniku API                                        |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | Časovna omejitev nedejavnosti vtičnice na mostnem strežniku API (`0` ga onemogoči)          |

> **Opomba:** Za zahteve za pretakanje `FETCH_TIMEOUT_MS` pokriva samo nastavitev povezave/čakanje na prvi odgovor navzgor. Ko je tok aktiven, bo OmniRoute prekinil samo ob dejanski zaustavitvi (`STREAM_IDLE_TIMEOUT_MS`) ali nedejavnosti telesa Undici (`FETCH_BODY_TIMEOUT_MS`).

### Združljivost z obratnim posrednikom

Če izvajate OmniRoute za Nginx, Caddy, Cloudflare ali drugim obratnim proxyjem, se prepričajte, da so tudi časovne omejitve proxyja višje od časovnih omejitev OmniRoute stream/fetch.

Proxy tudi prekine povezavo, ki je predolgo tiha. Kako dolgo je odgovor tih, je odvisno od njegove vrste:

- A** tok** ni tiho. OmniRoute pošlje srčni utrip vsakih 15 s (`SSE_HEARTBEAT_INTERVAL_MS`, `0` ga izklopi). Je Anthropic `ping`, kos OpenAI brez izbir (prazen kos na poti Gemini ) ali dogodek `response.in_progress` Responses. Za druge formate toka je srčni utrip vrstica komentarja `:` in se pošlje le, ko je `OMNIROUTE_SSE_COMMENTS=on`.
- A** brez pretakanja** odgovor je tih, dokler ni pripravljen. OmniRoute v tem času ne pošlje ničesar, razen če nastavite `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Velja za `/v1/messages`, `/v1/responses` in `/v1/chat/completions`.

Ti signali niso dodani, ko Bifrost sidecar ali ponudnik, nastavljen v `OMNIROUTE_SELF_HOSTED_PROVIDERS`, odgovori `/v1/chat/completions` ali ko Bifrost pretaka `/v1/messages`. Tam nastavite mejo posrednika nad najdaljšo tišino navzgor.

| Omejitev                                   | Kaj reže                                                     | Kaj narediti                                                                                                                                                                                                                                                  |
| ------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (privzeto 60 s) | Povezava brez bajta od OmniRoute tako dolgo                  | Tokovi ostanejo odprti zaradi srčnega utripa. Za nepretočne odgovore ga nastavite nad vaš najpočasnejši odgovor ali nastavite `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [Vodnik VM](../ops/VM_DEPLOYMENT_GUIDE.md) uporablja `600s`.                                |
| Cloudflare (napaka 524)                    | Povezava brez bajta z OmniRoute 125 sekund                   | Nastavite `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Po tem času OmniRoute najprej pošlje `200`. Pozna napaka nato prispe kot telo napake JSON pod tem `200`. Samo območja Enterprise lahko zvišajo omejitev, do 6000 sekund.                                  |
| `requestTimeout` glavnega strežnika        | Zahtevek, ki ga stranka ni zaključila s pošiljanjem po 300 s | nič. To je privzeta nastavitev za vozlišče in OmniRoute je ne nastavi na glavnem strežniku. Ne odreže zahteve, ki je popolna in čaka na počasen odgovor. V načinu deljenih vrat vrata API uporabljajo `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (tabela zgoraj). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` je privzeto izklopljen. Glej [ENVIRONMENT.md](../reference/ENVIRONMENT.md) za celotno besedilo.

---

## Način z ločenimi vrati

Za napredne scenarije (povratni posredniški strežnik, omrežje vsebnikov) zaženite API in nadzorno ploščo na ločenih vratih:

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:             http://localhost:20128/v1
# Nadzorna plošča: http://localhost:20129
```

---

## Predloga Void Linux (xbps-src).

Za uporabnike Void Linux lahko ustvarite izvorni paket z uporabo `xbps-src`. Shranite ta blok kot `srcpkgs/omniroute/template`:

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

## Posodabljanje

Ti koraki posodobijo globalni npm install (`npm install -g omniroute`). Ukaz `omniroute update` zažene `npm install -g`.

1. **Varnostno kopirajte podatke.** Posodobitev naredi samo kopijo programskih datotek CLI. Ne kopira vaše baze podatkov.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Preverite novo različico.**

   ```bash
   omniroute update --check
   ```

   Ko ste na tekočem, je izhodna koda `0`. `1` je, če obstaja novejša različica ali če najnovejše različice ni mogoče prebrati.

3. **Uporabite posodobitev.**

   ```bash
   omniroute update --apply
   ```

   `--apply` ne zahteva potrditve. Namesto tega dodajte `--dry-run` če želite videti ukaz za namestitev, ne da bi ga zagnali. Če želite posodobiti ročno, zaženite isti ukaz, kot ga zažene program za posodobitev:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Ponovno zaženite strežnik.** Delujoč strežnik obdrži staro različico do ponovnega zagona.

   ```bash
   omniroute restart
   ```

   Če ste strežnik zagnali z `--port`, podajte isti `--port` tukaj. Če systemd ali pm2 poganja strežnik, ga znova zaženite s tem orodjem.

Za samodejno obnovitev dodajte zastavico sami posodobitvi: `omniroute update --apply --rollback-on-failure`. Če se nova različica ne zažene, posodabljalnik vrne prejšnjo različico in njene podatke. Zastavica ne popravi posodobitve, ki že brez nje ni uspela. Deluje za globalni npm install na Linux s storitvijo daemon. Glejte [Obnovitev po neuspeli posodobitvi](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Če želite obnoviti varnostno kopijo podatkov, najprej zaustavite strežnik. `omniroute restore` se noče zagnati, ko strežnik deluje.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Odstranitev

| Ukaz                     | Dejanje                                                                                               |
| ------------------------ | ----------------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Odstrani sistemsko aplikacijo, vendar **ohrani vašo zbirko podatkov in nastavitve** v `~/.omniroute`. |
| `npm run uninstall:full` | Odstrani aplikacijo IN trajno **izbriše vse nastavitve, ključe in zbirke podatkov**.                  |

> Za podrobna navodila za odstranitev pri vseh načinih namestitve glejte [UNINSTALL.md](./UNINSTALL.md).
