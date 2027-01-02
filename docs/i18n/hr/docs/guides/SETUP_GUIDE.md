# 📖 Setup Guide — OmniRoute (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Potpuna referenca za postavljanje OmniRoutea. Za brzu verziju pogledajte [Brzi početak u README-u](../README.md#-quick-start).

## Sadržaj

- [Instalirajte metode](#install-methods)
- [CLI konfiguracija alata](#cli-tool-configuration)
- [Postavljanje protokola (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Konfiguracija vremenskog ograničenja](#timeout-configuration)
- [Način Split-Port](#split-port-mode)
- [Poništiti Linux (xbps-src)](#void-linux-xbps-src-template)
- [Ažuriranje](#updating)
- [Deinstaliranje](#uninstalling)

---

<a id="install-methods"></a>

## Instalirajte metode

### npm (preporučeno)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Nadzorna ploča otvara se na `http://localhost:20128`, a API baza URL je `http://localhost:20128/v1`.

> **npm korisnici:** Naredba namjerno preskače skripte za instalaciju paketa. Paketi već sadrže unaprijed izgrađene izvorne datoteke. Kako ih provjeriti, pogledajte [npm install-scripts blocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm korisnici:** zastavica `--allow-build` potrebna je za omogućavanje izvornih skripti za izgradnju za `better-sqlite3` i `@swc/core`. Naredba `pnpm approve-builds -g` nije podržana za globalne instalacije na pnpm v11.

### Luk Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[Paket AUR](https://aur.archlinux.org/packages/omniroute-bin) instalira OmniRoute i pruža korisničku uslugu systemd.

### Iz izvora

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows napomena:** Prema zadanim postavkama, OmniRoute koristi `%APPDATA%\omniroute` kada naslijeđeni `%USERPROFILE%\.omniroute` direktorij nije prisutan. Postavite `DATA_DIR` da odabere drugu lokaciju direktorija podataka.

<!-- -->

> **Bilješka:** `npm install` automatski generira `.env` iz `.env.example` pri prvom pokretanju. Naknadne instalacije neće prebrisati postojeći `.env`, tako da su prilagodbe sačuvane. Za ponovno postavljanje, izbrišite `.env` prije ponovnog pokretanja.

### Docker

Pogledajte [Vodič Docker](./DOCKER_GUIDE.md) za kompletno postavljanje Docker uključujući Compose profile i Caddy HTTPS.

### Aplikacija za stolna računala (Electron)

OmniRoute isporučuje desktop wrapper izgrađen na Electron 41 + electron-builder 26.10. Dostupne skripte (korijen radnog prostora):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Izdanja instalacijskih programa za stolna računala priložena su GitHub izdanjima. Za potpuni detalj Electron-u (potpisivanje, IPC most, distribucije), pogledajte [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Bezglavi poslužitelj (CI/automation)

Za nenadzirane postavke (Docker, Kubernetes, CI), koristite:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

U kombinaciji s env vars (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET`, itd.), ovo vam omogućuje da pokrenete OmniRoute instancu koja se u potpunosti može skriptirati.

### CLI opcije

| Naredba                 | Opis                                                                             |
| ----------------------- | -------------------------------------------------------------------------------- |
| `omniroute`             | Pokretanje poslužitelja (`PORT=20128`, API i nadzorna ploča na istom priključku) |
| `omniroute setup`       | Vođena CLI integracija za lozinku i prvog pružatelja usluga                      |
| `omniroute doctor`      | Pokrenite lokalne provjere zdravlja bez pokretanja poslužitelja                  |
| `omniroute providers`   | Otkrijte, navedite, potvrdite i testirajte pružatelje usluga iz CLI              |
| `omniroute config`      | CLI konfiguracija alata — popis, dohvati, postavi, potvrdi konfiguracije         |
| `omniroute status`      | Nadzorna ploča izvanmrežnog statusa — verzija, DB, alati, konfig                 |
| `omniroute logs`        | Streaming zapise korištenja sa API (podržava `--follow`)                         |
| `omniroute update`      | Provjerite postoje li ažuriranja OmniRoute ili ih primijenite                    |
| `omniroute provider`    | Upravljanje vezama pružatelja — dodavanje, popis, uklanjanje, testiranje, zadano |
| `omniroute --port 3000` | Postavite canonical/API port na 3000                                             |
| `omniroute --mcp`       | Pokrenite MCP poslužitelj (stdio transport)                                      |
| `omniroute --no-open`   | Nemojte automatski otvarati preglednik                                           |
| `omniroute --help`      | Prikaži pomoć                                                                    |

Bezglavo postavljanje može se skriptirati zastavicama ili varijablama okruženja:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Pokrenite lokalnu dijagnostiku bez otvaranja nadzorne ploče:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Upravljajte pružateljima iz SSH ili skripti bez otvaranja nadzorne ploče:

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

## CLI konfiguracija alata

### 1) Povežite pružatelje i stvorite API ključ

1. Otvorite Nadzornu ploču → `Providers` i povežite barem jednog pružatelja (ključ OAuth ili API ).
2. Otvorite nadzornu ploču → `Endpoints` i izradite API ključ.
3. (Izborno) Otvorite nadzornu ploču → `Combos` i postavite rezervni lanac.

### 2) Usmjerite svoj alat za kodiranje

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Ako vaš urednik ne može poslati `Authorization: Bearer ...`, umjesto toga upotrijebite tokeniziranu bazu kompatibilnosti:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Dnevnik zahtjeva i povijest korištenja pohranjuju ove staze sa `[redacted]` umjesto ključa. Obrnuti proxy ili zapisnik pristupa ispred OmniRoute i dalje vidi puni URL, stoga dajte prednost `Authorization` zaglavlju kad god ga urednik može poslati.

Radi sa Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode i SDKs kompatibilnim s OpenAI-jem.

#### Auto-konfiguriraj sa `setup-*`

Umjesto ručnog lijepljenja osnovnog URL i ključa, neka OmniRoute napiše vlastitu konfiguraciju svakog alata iz kataloga živih modela. Jedna naredba po alatu:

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

Svaki prihvaća `--remote <url> --api-key <key>` za konfiguraciju lokalnog alata protiv a** daljinski** OmniRoute, plus `--dry-run` za pregled. Za pokretanje CLI s umetnutim pravim env-om i bez ikakve napisane konfiguracije, koristite generički pokretač `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); naslijeđeni pokretači po alatima `omniroute launch` (Claude Code) i `omniroute launch-codex` (Codex) ostaju dostupni.

Za potpunu tablicu (što svaka naredba piše, svaku zastavu, lokalno u odnosu na udaljeno, `/v1` konvencije osnovnog URL-a), pogledajte** [CLI integracije](./CLI-INTEGRATIONS.md)** .

Za detaljnu konfiguraciju po alatu (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot i više), pogledajte namjenski** [Vodič za alate CLI](../reference/CLI-TOOLS.md)** .

---

## Postavljanje protokola (MCP + A2A)

### Postavljanje MCP (Model Context Protocol)

Pokrenite MCP prijenos u stdio načinu rada:

```bash
omniroute --mcp
```

Preporučeni tok provjere valjanosti:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP konfiguracija klijenta

**Claude Code:**

Claude Code se povezuje preko HTTP, koji `omniroute --mcp` (stdio) ne pokreće. Prijenos HTTP isključen je prema zadanim postavkama: prvo ga omogućite na poslužitelju koji radi. Kada je prijava na kontrolnu ploču omogućena, zahtjev bez vjerodajnice dobiva `401`, pa proslijedite ključ API koji sadrži `mcp:connect` (ili `manage`); ključ bez `manage`/`admin` također treba svaki opseg alata (pogledajte [MCP poslužitelj → MCP opseg alata](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Dodajte svojim MCP postavkama (stdio, s ključem tako da pozivatelj ima glavnog):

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

Ili, kada je `mcpTransport` `streamable-http` (postavite ga na `/dashboard/mcp` ili sa `omniroute mcp enable --transport streamable-http`), usmjerite klijentov udaljeni unos MCP poslužitelja na `http://localhost:20128/api/mcp/stream`.

Ključ putuje kao `Authorization: Bearer <api-key>` (pogledajte [MCP poslužitelj → daljinski pristup](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) za udaljena računala; udaljeni ključ treba `mcp:connect` plus njegove read/write opsege).

**Kompletna MCP dokumentacija:** [MCP poslužitelj README](../../open-sse/mcp-server/README.md) —, IDE konfiguracije, Python/TS/Go klijenti. Referenca operatera za kompresijske CCR/dedup alate (markeri, preduvjeti, opseg po alatu, paginacija za dohvaćanje, dijagnostika): [Kompresijski motori → Preduvjeti / vodič za operatera](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### Postavljanje A2A (protokol između agenta)

Potvrdite agentsku karticu:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Pošalji zadatak:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Kompletna A2A dokumentacija:** [A2A poslužitelj README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, vještine, strujanje, životni ciklus zadatka.

---

## Konfiguracija vremenskog ograničenja

### Osnovna vremena čekanja

Za većinu implementacija potrebne su vam samo ove dvije varijable:

| Varijabilna              | Zadano                          | Svrha                                                                                                                                                                     |
| ------------------------ | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                        | Dijeljena osnovna linija za uzvodno vrijeme čekanja za početak odgovora, skrivena Undici vremena čekanja, TLS zahtjeve za otiskom prsta i API mosta request/proxy čekanja |
| `STREAM_IDLE_TIMEOUT_MS` | nasljeđuje `REQUEST_TIMEOUT_MS` | Maksimalni razmak između strujanja dijelova prije nego što OmniRoute prekine SSE tok                                                                                      |

Kompatibilnost sa prethodnim verzijama je sačuvana: postojeće `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` i druge varijante vremenskog ograničenja po sloju i dalje rade i nadjačavaju zajedničku osnovnu liniju.

### Napomene specifične za pružatelja usluga

Za Claude Code-kompatibilne upstreamove (`anthropic-compatible-cc-*`), OmniRoute izvodi izlazno `X-Stainless-Timeout` zaglavlje iz razriješenog vremenskog ograničenja dohvaćanja tako da čekanja čitanja na strani pružatelja ostaju usklađena s vašom env konfiguracijom.

Za obrnute proxy-je kompatibilne Claude Code treće strane, OmniRoute održava zadani `anthropic-beta` postavljen konzervativnim i, kada je `Client Cache Control` ostavljen na `Auto`, prosljeđuje samo `cache_control` markere koje pruža klijent. Omogućite preklopnik "Omogući redact-thinking beta" za svaku vezu samo kada uzvodno izričito zahtijeva redigirane Claude streamove razmišljanja.

### Napredna nadjačavanja vremenskog ograničenja

| Varijabilna                              | Zadano                                       | Svrha                                                                                       |
| ---------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | nasljeđuje `REQUEST_TIMEOUT_MS`              | Istek vremena za početak odgovora uzvodnog toka koristi se dok ne stignu zaglavlja odgovora |
| `FETCH_HEADERS_TIMEOUT_MS`               | nasljeđuje `FETCH_TIMEOUT_MS`                | Undici vremensko ograničenje za primanje uzvodnih zaglavlja odgovora                        |
| `FETCH_BODY_TIMEOUT_MS`                  | nasljeđuje `FETCH_TIMEOUT_MS`                | Undici vremensko ograničenje između uzvodnih dijelova tijela (`0` ga onemogućuje)           |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                      | Undici TCP vrijeme isteka veze                                                              |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                       | Undici istek vremena čekanja utičnice za održavanje u stanju mirovanja                      |
| `TLS_CLIENT_TIMEOUT_MS`                  | nasljeđuje `FETCH_TIMEOUT_MS`                | Istek vremena za zahtjeve za TLS otiske prsta putem `wreq-js`                               |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | nasljeđuje `REQUEST_TIMEOUT_MS` ili `600000` | Istek vremena za `/v1` proxy prosljeđivanje sa API priključka na priključak nadzorne ploče  |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)`   | Vremensko ograničenje dolaznog zahtjeva na API bridge poslužitelju                          |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                      | Vremensko ograničenje dolaznog zaglavlja na API bridge poslužitelju                         |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                       | Keep-alive timeout na API bridge poslužitelju                                               |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                          | Istek vremena neaktivnosti utičnice na API bridge poslužitelju (`0` ga onemogućuje)         |

> **Bilješka:** Za zahtjeve za strujanje, `FETCH_TIMEOUT_MS` pokriva samo postavljanje veze / čekanje na prvi uzvodni odgovor. Nakon što je stream aktivan, OmniRoute će prekinuti samo pri stvarnom zaustavljanju (`STREAM_IDLE_TIMEOUT_MS`) ili neaktivnosti Undici tijela (`FETCH_BODY_TIMEOUT_MS`).

### Kompatibilnost obrnutog proxyja

Ako pokrenete OmniRoute iza Nginxa, Caddyja, Cloudflare ili nekog drugog obrnutog proxyja, provjerite jesu li vremena čekanja proxyja također veća od vremena čekanja OmniRoute stream/fetch.

Proxy također prekida vezu koja je predugo tiha. Koliko dugo odgovor ostaje tih ovisi o njegovoj vrsti:

- A** potok** nije tiho. OmniRoute šalje otkucaj srca svakih 15 s (`SSE_HEARTBEAT_INTERVAL_MS`, `0` ga isključuje). To je Anthropic `ping`, OpenAI komad bez izbora (prazan komad na Gemini ruti) ili `response.in_progress` događaj Responses. Za druge formate toka otkucaj je `:` redak komentara i šalje se samo kada `OMNIROUTE_SSE_COMMENTS=on`.
- A** ne-streaming** odgovor je tih dok nije spreman. OmniRoute ne šalje ništa u to vrijeme osim ako ne postavite `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Odnosi se na `/v1/messages`, `/v1/responses` i `/v1/chat/completions`.

Ovi se signali ne dodaju kada Bifrost sidecar, ili pružatelj postavljen u `OMNIROUTE_SELF_HOSTED_PROVIDERS`, odgovori `/v1/chat/completions`, ili kada Bifrost struji `/v1/messages`. Tamo postavite ograničenje proxyja iznad najduže tišine uzvodnog toka.

| Ograničiti                               | Što reže                                                 | Što učiniti                                                                                                                                                                                                                                       |
| ---------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (zadano 60 s) | Veza bez bajta od OmniRoute toliko dugo                  | Potoci ostaju otvoreni zbog otkucaja srca. Za odgovore bez strujanja postavite ga iznad najsporijeg odgovora ili postavite `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [Vodič VM](../ops/VM_DEPLOYMENT_GUIDE.md) koristi `600s`.                          |
| Cloudflare (pogreška 524)                | Veza bez bajta od OmniRoute 125 sekundi                  | Postavite `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Nakon tog vremena OmniRoute prvi šalje `200`. Kasna pogreška zatim stiže kao JSON tijelo pogreške ispod tog `200`. Samo Enterprise zone mogu podići ograničenje, do 6000 sekundi.             |
| `requestTimeout` glavnog poslužitelja    | Zahtjev koji klijent nije završio sa slanjem nakon 300 s | Ništa. To je zadana vrijednost čvora, a OmniRoute je ne postavlja na glavni poslužitelj. Ne reže zahtjev koji je potpun i čeka spor odgovor. U načinu podijeljenog porta API port koristi `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (tablica iznad). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` je isključen prema zadanim postavkama. Pogledajte [ENVIRONMENT.md](../reference/ENVIRONMENT.md) za cijeli tekst.

---

## Način rada s odvojenim portovima

Pokrenite API i nadzornu ploču na zasebnim portovima za napredne scenarije (obrnuti proxy, mrežno povezivanje spremnika):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:             http://localhost:20128/v1
# Nadzorna ploča:  http://localhost:20129
```

---

## Predložak void Linux (xbps-src).

Za korisnike Void Linux, možete izgraditi izvorni paket koristeći `xbps-src`. Spremite ovaj blok kao `srcpkgs/omniroute/template`:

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

## Ažuriranje

Ovi koraci ažuriraju globalni npm install (`npm install -g omniroute`). Naredba `omniroute update` pokreće `npm install -g`.

1. **Sigurnosno kopirajte svoje podatke.** Ažuriranje čini kopiju samo CLI programskih datoteka. Ne kopira vašu bazu podataka.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Provjerite novu verziju.**

   ```bash
   omniroute update --check
   ```

   Izlazni kod je `0` kada ste ažurirani. `1` je kada postoji novija verzija ili kada se najnovija verzija ne može pročitati.

3. **Primijenite ažuriranje.**

   ```bash
   omniroute update --apply
   ```

   `--apply` ne traži potvrdu. Umjesto toga dodajte `--dry-run` da biste vidjeli instalacijsku naredbu bez pokretanja. Za ručno ažuriranje, pokrenite istu naredbu koju pokreće ažuriranje:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Ponovno pokrenite poslužitelj.** Poslužitelj koji radi čuva staru verziju dok se ponovno ne pokrene.

   ```bash
   omniroute restart
   ```

   Ako ste pokrenuli poslužitelj sa `--port`, dajte isti `--port` ovdje. Ako systemd ili pm2 pokreće poslužitelj, ponovno ga pokrenite tim alatom.

Da biste dobili automatski oporavak, dodajte oznaku samom ažuriranju: `omniroute update --apply --rollback-on-failure`. Ako se nova verzija ne pokrene, program za ažuriranje vraća prethodnu verziju i njezine podatke. Oznaka ne popravlja ažuriranje koje je bez nje već uspjelo. Radi za globalni npm install na Linux s uslugom demona. Pogledajte [Oporavak od neuspješnog ažuriranja](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Za vraćanje sigurnosne kopije podataka prvo zaustavite poslužitelj. `omniroute restore` odbija pokrenuti dok poslužitelj radi.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Deinstalacija

| Naredba                  | Radnja                                                                                               |
| ------------------------ | ---------------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Uklanja aplikaciju iz sustava, ali **zadržava vašu bazu podataka i konfiguracije** u `~/.omniroute`. |
| `npm run uninstall:full` | Uklanja aplikaciju I trajno **briše sve konfiguracije, ključeve i baze podataka**.                   |

> Detaljne upute za deinstalaciju svim metodama potražite u dokumentu [UNINSTALL.md](./UNINSTALL.md).
