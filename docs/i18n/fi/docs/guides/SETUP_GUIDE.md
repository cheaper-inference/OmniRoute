# 📖 Setup Guide — OmniRoute (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Täydellinen OmniRouten asennusopas. Lyhyt versio löytyy [README-tiedoston pikaoppaasta](../README.md#-quick-start).

## Sisällysluettelo

- [Asennusmenetelmät](#install-methods)
- [CLI työkalun asetukset](#cli-tool-configuration)
- [Protokollan asetukset (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Timeout Configuration](#timeout-configuration)
- [Split-Port Mode](#split-port-mode)
- [Void Linux (xbps-src)](#void-linux-xbps-src-template)
- [Päivitetään](#updating)
- [Poistetaan](#uninstalling)

---

<a id="install-methods"></a>

## Asennusmenetelmät

### npm (suositus)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Kojelauta avautuu kohdassa `http://localhost:20128` ja API base URL on `http://localhost:20128/v1`.

> **npm käyttäjät:** Komento ohittaa paketin asennuskomentosarjat tarkoituksella. Paketit sisältävät jo valmiiksi rakennetut alkuperäiset tiedostot. Katso ohjeet niiden tarkistamiseen kohdasta [npm install-scripts blocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm käyttäjät:** `--allow-build` lippu vaaditaan, jotta `better-sqlite3` ja `@swc/core` alkuperäiset koontiskriptit voidaan ottaa käyttöön. `pnpm approve-builds -g` -komentoa ei tueta globaaleissa asennuksissa pnpm v11:ssä.

### Arch Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[AUR-paketti](https://aur.archlinux.org/packages/omniroute-bin) asentaa OmniRoute ja tarjoaa järjestelmällisen käyttäjäpalvelun.

### Lähteestä

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows huomautus:** Oletusarvoisesti OmniRoute käyttää `%APPDATA%\omniroute`, kun vanhaa `%USERPROFILE%\.omniroute`-hakemistoa ei ole. Aseta `DATA_DIR` valitaksesi eri tietohakemiston sijainnin.

<!-- -->

> **Huomautus:** `npm install` luo automaattisesti `.env` n `.env.example` ensimmäisellä kerralla. Myöhemmät asennukset eivät korvaa olemassa olevaa `.env`-tiedostoa, joten mukautukset säilyvät. Jos haluat kylvää uudelleen, poista `.env` ennen uudelleen suorittamista.

### Docker

Katso [Docker oppaasta](./DOCKER_GUIDE.md) täydelliset Docker asetukset, mukaan lukien Compose-profiilit ja Caddy HTTPS.

### Työpöytäsovellus (Electron)

OmniRoute toimittaa pöytätietokoneen kääreen, joka on rakennettu Electron 41 +-elektronin rakentajalle 26.10. Käytettävissä olevat komentosarjat (työtilan juuri):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Työpöytäasennusohjelmien julkaisut on liitetty GitHub julkaisuihin. Katso täydellinen Electron-syväsukellus (allekirjoitus, IPC silta, distrot) [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Päätön palvelin (CI/automation)

Käytä valvomattomissa asetuksissa (Docker, Kubernetes, CI):

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

Yhdessä env varsin (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET`, jne.) kanssa tämä mahdollistaa OmniRoute ilmentymän, joka on täysin komentosarjakelpoinen.

### CLI Vaihtoehdot

| Komento                 | Kuvaus                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------- |
| `omniroute`             | Käynnistä palvelin (`PORT=20128`, API ja kojelauta samassa portissa)                  |
| `omniroute setup`       | Ohjattu CLI-aloitus salasanalle ja ensimmäiselle tarjoajalle                          |
| `omniroute doctor`      | Suorita paikalliset kuntotarkastukset käynnistämättä palvelinta                       |
| `omniroute providers`   | Löydä, luetteloi, vahvista ja testaa CLI tarjoajia                                    |
| `omniroute config`      | CLI-työkalun määritys —-luettelo, hanki, aseta, tarkista asetukset                    |
| `omniroute status`      | Offline-tilan kojelauta — versio, DB, työkalut, konfigurointi                         |
| `omniroute logs`        | Suoratoista käyttölokeja API (tukee `--follow`)                                       |
| `omniroute update`      | Tarkista OmniRoute päivitykset tai ota ne käyttöön                                    |
| `omniroute provider`    | Hallinnoi palveluntarjoajan yhteyksiä — lisätä, luetteloida, poistaa, testata, oletus |
| `omniroute --port 3000` | Aseta canonical/API-portiksi 3000                                                     |
| `omniroute --mcp`       | Käynnistä MCP-palvelin (stdio-siirto)                                                 |
| `omniroute --no-open`   | Älä avaa selainta automaattisesti                                                     |
| `omniroute --help`      | Näytä apua                                                                            |

Päättömät asetukset voidaan komentoida lippujen tai ympäristömuuttujien avulla:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Suorita paikallinen diagnostiikka avaamatta kojelautaa:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Hallinnoi palveluntarjoajia SSH tai skripteistä avaamatta kojelautaa:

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

## CLI työkalun asetukset

### 1) Yhdistä palveluntarjoajat ja luo API-avain

1. Avaa Dashboard → `Providers` ja yhdistä vähintään yksi palveluntarjoaja (OAuth tai API avain).
2. Avaa Dashboard → `Endpoints` ja luo API-avain.
3. (Valinnainen) Avaa Dashboard → `Combos` ja aseta varaketju.

### 2) Osoita koodaustyökaluasi

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Jos editori ei voi lähettää `Authorization: Bearer ...`, käytä sen sijaan tokenoitua yhteensopivuuspohjaa:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Pyyntöloki ja käyttöhistoria tallentavat nämä polut `[redacted]` lla avaimen tilalle. Käänteinen välityspalvelin tai pääsyloki OmniRoute edessä näkee silti koko URL, joten valitse `Authorization` otsikko aina, kun editori voi lähettää sen.

Toimii Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode ja OpenAI-yhteensopivan SDKs kanssa.

#### Määritä automaattisesti `setup-*`

Sen sijaan, että liität perus URL ja avaimen käsin, anna OmniRoute kirjoittaa kunkin työkalun omat asetukset live-malliluettelosta. Yksi komento työkalua kohden:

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

Jokainen hyväksyy `--remote <url> --api-key <key>` paikallisen työkalun konfiguroimiseksi a:ta vastaan** kauko-** OmniRoute ja `--dry-run` esikatseluun. Jos haluat käynnistää CLI, jossa on oikea env injektoitu ja asetuksia ei ole kirjoitettu ollenkaan, käytä yleistä käynnistysohjelmaa `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); vanhat työkalukohtaiset kantoraketit `omniroute launch` (Claude Code) ja `omniroute launch-codex` (Codex) ovat edelleen saatavilla.

Katso täydellinen taulukko (mitä kukin komento kirjoittaa, jokainen lippu, paikallinen vs etä, perus-URL `/v1` käytännöt), katso** [CLI-integraatiot](./CLI-INTEGRATIONS.md)** .

Yksityiskohtaiset työkalukohtaiset konfiguraatiot (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code , Copilot ja paljon muuta ) , katso omistettu** [CLI työkalujen opas](../reference/CLI-TOOLS.md)** .

---

## Protokollan asetukset (MCP + A2A)

### MCP Setup (mallikontekstiprotokolla)

Aloita MCP-siirto stdio-tilassa:

```bash
omniroute --mcp
```

Suositeltu vahvistuskulku:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP-asiakasmääritykset

**Claude Code:**

Claude Code yhdistää HTTP kautta, jota `omniroute --mcp` (stdio) ei käynnisty. HTTP-siirto on oletuksena pois päältä: ota se käyttöön ensin käynnissä olevassa palvelimessa. Kun kojelautaan kirjautuminen on käytössä, pyyntö ilman valtuustietoja saa `401`, joten välitä API-avain, jossa on `mcp:connect` (tai `manage`); avain ilman `manage`/`admin` tarvitsee myös kunkin työkalun laajuuden (katso [MCP Server → MCP tool Scops](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Lisää MCP asetuksiin (stdio, avaimella, jotta soittajalla on päämies):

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

Tai kun `mcpTransport` on `streamable-http` (aseta se kohtaan `/dashboard/mcp` tai `omniroute mcp enable --transport streamable-http`), osoita asiakkaan MCP etäpalvelimen merkintä kohtaan `http://localhost:20128/api/mcp/stream`.

Avain kulkee `Authorization: Bearer <api-key>` (katso [MCP-palvelin → Etäkäyttö](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) etäisännille; etäavain tarvitsee `mcp:connect` ja sen read/write kiinnittimet).

**Täydellinen MCP-dokumentaatio:** [MCP palvelin README](../../open-sse/mcp-server/README.md) —-työkalut, IDE-asetukset, Python/TS/Go asiakkaat. Käyttäjäviite CCR/dedup pakkaustyökaluille (merkit, esitiedot, työkalukohtaiset laajuudet, hakusivut, diagnostiikka): [Compression Engines → Edellytykset / käyttäjän opas](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A asetukset (agenttien välinen protokolla)

Vahvista agenttikortti:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Lähetä tehtävä:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Täydellinen A2A-dokumentaatio:** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, taidot, suoratoisto, tehtävien elinkaari.

---

## Timeout Configuration

### Perusaikakatkaisut

Useimmissa käyttöönotoissa tarvitset vain nämä kaksi muuttujaa:

| Muuttuva                 | Oletus                     | Tarkoitus                                                                                                                                                                 |
| ------------------------ | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                   | Jaettu lähtötaso ylävirran vastaus-aloitusaikakatkaisuille, piilotetuille Undici-aikakatkaisuille, TLS sormenjälkipyynnöille ja API sillan request/proxy-aikakatkaisuille |
| `STREAM_IDLE_TIMEOUT_MS` | perii `REQUEST_TIMEOUT_MS` | Suurin väli suoratoistopalojen välillä ennen kuin OmniRoute keskeyttää SSE virran                                                                                         |

Taaksepäin yhteensopivuus säilyy: nykyiset `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` ja muut tasokohtaiset aikakatkaisumuuttujat toimivat edelleen ja ohittavat jaetun perusviivan.

### Palveluntarjoajakohtaiset huomautukset

Claude Code-yhteensopiville ylävirtauksille (`anthropic-compatible-cc-*`) OmniRoute johtaa lähtevän `X-Stainless-Timeout` otsikon ratkaistusta noudon aikakatkaisusta, joten palveluntarjoajan puolen lukuaikakatkaisut pysyvät linjassa env-kokoonpanosi kanssa.

Kolmannen osapuolen Claude Code-yhteensopiville käänteisille välityspalvelimille OmniRoute säilyttää oletusarvoisen `anthropic-beta` joukon konservatiivisena, ja kun `Client Cache Control` jätetään kohtaan `Auto`, se välittää vain asiakkaan toimittamat `cache_control` merkit. Ota käyttöön yhteyskohtainen "Ota redact-thinking beta" -kytkin käyttöön vain, kun ylävirta vaatii erityisesti redaktoituja Claude-ajatteluvirtoja.

### Edistyneet aikakatkaisun ohitukset

| Muuttuva                                 | Oletus                                     | Tarkoitus                                                                                |
| ---------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | perii `REQUEST_TIMEOUT_MS`                 | Ylävirran vastauksen aloitusaikakatkaisua käytetään vastausotsikoiden saapumiseen asti   |
| `FETCH_HEADERS_TIMEOUT_MS`               | perii `FETCH_TIMEOUT_MS`                   | Undici-aikaraja ylävirran vastausotsikoiden vastaanottamiselle                           |
| `FETCH_BODY_TIMEOUT_MS`                  | perii `FETCH_TIMEOUT_MS`                   | Undici-aikaraja ylävirran kehon palasten välillä (`0` poistaa sen käytöstä)              |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Undici TCP yhteyden aikakatkaisu                                                         |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Undici idle keep-alive socket timeout                                                    |
| `TLS_CLIENT_TIMEOUT_MS`                  | perii `FETCH_TIMEOUT_MS`                   | Aikakatkaisu TLS-sormenjälkipyynnöille, jotka on tehty `wreq-js` kautta                  |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | perii `REQUEST_TIMEOUT_MS` n tai `600000`  | Aikakatkaisu `/v1` välityspalvelimen edelleenlähetykselle API portista kojelautaporttiin |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | Saapuvan pyynnön aikakatkaisu API-siltapalvelimella                                      |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | Saapuvan otsikon aikakatkaisu API-siltapalvelimella                                      |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | Pysy hengissä aikakatkaisu API-siltapalvelimella                                         |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | Socketin passiivisuuden aikakatkaisu API-siltapalvelimella (`0` poistaa sen käytöstä)    |

> **Huomautus:** Suoratoistopyyntöjen osalta `FETCH_TIMEOUT_MS` kattaa vain yhteyden muodostamisen / ensimmäisen ylävirran vastauksen odottamisen. Kun stream on aktiivinen, OmniRoute keskeytyy vain varsinaisen pysähtymisen (`STREAM_IDLE_TIMEOUT_MS`) tai Undici-kappaleen passiivisuuden (`FETCH_BODY_TIMEOUT_MS`) yhteydessä.

### Käänteisen välityspalvelimen yhteensopivuus

Jos suoritat OmniRoute Nginxin, Caddyn, Cloudflare tai muun käänteisen välityspalvelimen takana, varmista, että välityspalvelimen aikakatkaisut ovat myös korkeammat kuin OmniRoute stream/fetch-aikakatkaisusi.

Välityspalvelin katkaisee myös yhteyden, joka pysyy hiljaa liian kauan. Kuinka kauan vastaus pysyy hiljaa, riippuu sen tyypistä:

- A** virta** ei ole hiljaa. OmniRoute lähettää sydämenlyönnin 15 sekunnin välein (`SSE_HEARTBEAT_INTERVAL_MS`, `0` sammuttaa sen). Se on Anthropic `ping`, OpenAI-pala, jolla ei ole valintoja (tyhjä pala Gemini reitillä) tai Responses `response.in_progress`-tapahtuma. Muissa suoratoistomuodoissa syke on `:` kommenttirivi, ja se lähetetään vain, kun `OMNIROUTE_SSE_COMMENTS=on`.
- A** ei-suoratoisto** vastaus on hiljaa, kunnes se on valmis. OmniRoute ei lähetä mitään tuona aikana, ellet aseta `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Se koskee `/v1/messages`, `/v1/responses` ja `/v1/chat/completions`.

Näitä signaaleja ei lisätä, kun Bifrost-sivuvaunu tai palveluntarjoaja, joka on asetettu kohtaan `OMNIROUTE_SELF_HOSTED_PROVIDERS`, vastaa `/v1/chat/completions` tai kun Bifrost lähettää `/v1/messages`. Aseta siellä välityspalvelimen raja ylävirran pisimmän hiljaisuuden yläpuolelle.

| Rajoittaa                                | Mitä se leikkaa                                                      | Mitä tehdä                                                                                                                                                                                                                                               |
| ---------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (oletus 60 s) | Yhteys ilman tavua OmniRoute niin pitkään                            | Virrat pysyvät auki sydämen sykkeen takia. Jos vastaat ei-suoratoistoon, aseta se hitain vastauksesi yläpuolelle tai aseta `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [VM-opas](../ops/VM_DEPLOYMENT_GUIDE.md) käyttää `600s`.                                  |
| Cloudflare (virhe 524)                   | Yhteys ilman tavua OmniRoute :sta 125 sekunnin ajan                  | Aseta `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Tämän ajan jälkeen OmniRoute lähettää ensin `200`. Myöhässä oleva virhe saapuu sitten JSON virhekappaleena kyseisen `200` alle. Vain Enterprise-vyöhykkeet voivat nostaa rajaa 6 000 sekuntiin asti.     |
| pääpalvelimen `requestTimeout`           | Pyyntö, jota asiakas ei ole lähettänyt loppuun 300 sekunnin kuluttua | Ei mitään. Se on Solmun oletusarvo, eikä OmniRoute aseta sitä pääpalvelimelle. Se ei katkaise pyyntöä, joka on valmis ja odottaa hidasta vastausta. Jaetun portin tilassa API-portti käyttää `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` :tä (taulukko yllä). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` on oletuksena pois päältä. Katso koko teksti kohdasta [ENVIRONMENT.md](../reference/ENVIRONMENT.md).

---

## Jaettujen porttien tila

Suorita API ja hallintapaneeli eri porteissa edistyneitä käyttötapauksia varten (käänteinen välityspalvelin, konttiverkot):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:            http://localhost:20128/v1
# Hallintapaneeli: http://localhost:20129
```

---

## Tyhjä Linux (xbps-src) -malli

Void Linux-käyttäjille voit rakentaa natiivipaketin käyttämällä `xbps-src`. Tallenna tämä lohko nimellä `srcpkgs/omniroute/template`:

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

## Päivitetään

Nämä vaiheet päivittävät maailmanlaajuisen npm install :n (`npm install -g omniroute`). `omniroute update` -komento suorittaa `npm install -g`.

1. **Varmuuskopioi tietosi.** Päivitys kopioi vain CLI-ohjelmatiedostot. Se ei kopioi tietokantaasi.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Tarkista uusi versio.**

   ```bash
   omniroute update --check
   ```

   Poistumiskoodi on `0`, kun olet ajan tasalla. Se on `1`, kun uudempi versio on olemassa tai kun uusinta versiota ei voida lukea.

3. **Ota päivitys käyttöön.**

   ```bash
   omniroute update --apply
   ```

   `--apply` ei pyydä vahvistusta. Lisää `--dry-run` nähdäksesi asennuskomennon suorittamatta sitä. Päivittääksesi käsin, suorita sama komento, jonka päivitysohjelma suorittaa:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Käynnistä palvelin uudelleen.** Käynnissä oleva palvelin säilyttää vanhan version, kunnes se käynnistyy uudelleen.

   ```bash
   omniroute restart
   ```

   Jos aloitit palvelimen `--port`:lla, anna sama `--port` tähän. Jos systemd tai pm2 käyttää palvelinta, käynnistä se uudelleen tällä työkalulla.

Saat automaattisen palautuksen lisäämällä itse päivitykseen lipun: `omniroute update --apply --rollback-on-failure`. Jos uusi versio ei käynnisty, päivitysohjelma palauttaa edellisen version ja sen tiedot. Lippu ei korjaa päivitystä, joka on jo epäonnistunut ilman sitä. Se toimii globaalissa npm install ssä Linux demonpalvelun kanssa. Katso [Toipuminen epäonnistuneesta päivityksestä](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Jos haluat palauttaa tietojen varmuuskopion, pysäytä palvelin ensin. `omniroute restore` kieltäytyy toimimasta palvelimen ollessa päällä.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Asennuksen poistaminen

| Komento                  | Toiminto                                                                                                     |
| ------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `npm run uninstall`      | Poistaa järjestelmäsovelluksen mutta **säilyttää tietokantasi ja määrityksesi** hakemistossa `~/.omniroute`. |
| `npm run uninstall:full` | Poistaa sovelluksen JA **hävittää pysyvästi kaikki määritykset, avaimet ja tietokannat**.                    |

> Yksityiskohtaiset asennuksen poisto-ohjeet kaikille menetelmille ovat tiedostossa [UNINSTALL.md](./UNINSTALL.md).
