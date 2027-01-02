# 📖 Setup Guide — OmniRoute (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Išsami „OmniRoute“ sąrankos dokumentacija. Trumpąją versiją rasite [README greitosios pradžios skiltyje](../README.md#-quick-start).

## Turinys

- [Diegimo metodai](#install-methods)
- [CLI įrankio konfigūracija](#cli-tool-configuration)
- [Protokolo sąranka (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Laiko pabaigos konfigūracija](#timeout-configuration)
- [Split-Port režimas](#split-port-mode)
- [Tuščia Linux (xbps-src)](#void-linux-xbps-src-template)
- [Atnaujinama](#updating)
- [Pašalinama](#uninstalling)

---

<a id="install-methods"></a>

## Diegimo metodai

### npm (rekomenduojama)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Prietaisų skydelis atsidaro ties `http://localhost:20128`, o API bazė URL yra `http://localhost:20128/v1`.

> **npm vartotojai:** Komanda tyčia praleidžia paketo diegimo scenarijus. Paketuose jau yra iš anksto sukurti vietiniai failai. Norėdami sužinoti, kaip juos patikrinti, žr. [npm diegimo scenarijai užblokuoti](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm vartotojai:** `--allow-build` vėliavėlė reikalinga norint įgalinti vietinius `better-sqlite3` ir `@swc/core` kūrimo scenarijus. Komanda `pnpm approve-builds -g` nepalaikoma visuotiniam diegimui pnpm v11.

### Arch Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[AUR paketas](https://aur.archlinux.org/packages/omniroute-bin) įdiegia OmniRoute ir teikia sisteminę vartotojo paslaugą.

### Iš Šaltinio

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows pastaba:** Pagal numatytuosius nustatymus OmniRoute naudoja `%APPDATA%\omniroute`, kai nėra senojo `%USERPROFILE%\.omniroute` katalogo. Nustatykite `DATA_DIR`, kad pasirinktumėte kitą duomenų katalogo vietą.

<!-- -->

> **Pastaba:** `npm install` automatiškai generuoja `.env` iš `.env.example` pirmą kartą paleidus. Vėlesni diegimai neperrašys esamo `.env`, todėl tinkinimai išsaugomi. Norėdami iš naujo sėti, prieš paleisdami iš naujo ištrinkite `.env`.

### Docker

Visą Docker sąranką, įskaitant Compose profilius ir Caddy HTTPS, rasite [Docker vadove](./DOCKER_GUIDE.md).

### Darbalaukio programa (Electron)

OmniRoute pristato darbalaukio apvalkalą, sukurtą ant Electron 41 + elektronų kūrimo priemonės 26.10. Galimi scenarijai (darbo srities šaknis):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Stalinių kompiuterių diegimo programų leidimai pridedami prie GitHub leidimų. Visą Electron giluminį nardymą (pasirašymas, IPC tiltas, paskirstymas) žr. [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Serveris be galvos (CI/automation)

Neprižiūrintoms sąrankoms (Docker, Kubernetes, CI) naudokite:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

Kartu su env vars (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET` ir t. t.), tai leidžia sukurti OmniRoute egzempliorių, kuris yra visiškai scenarijus.

### CLI parinktys

| komandą                 | Aprašymas                                                                         |
| ----------------------- | --------------------------------------------------------------------------------- |
| `omniroute`             | Paleisti serverį (`PORT=20128`, API ir prietaisų skydelis tame pačiame prievade)  |
| `omniroute setup`       | Vadovaujamas CLI prisijungimas prie slaptažodžio ir pirmojo teikėjo               |
| `omniroute doctor`      | Vykdykite vietinius sveikatos patikrinimus nepaleidę serverio                     |
| `omniroute providers`   | Atraskite, įtraukite į sąrašą, patvirtinkite ir patikrinkite tiekėjus iš CLI      |
| `omniroute config`      | CLI įrankių konfigūracija — sąrašas, gauti, nustatyti, patvirtinti konfigūracijas |
| `omniroute status`      | Būsenos neprisijungus prietaisų skydelis — versija, DB, įrankiai, konfigūracija   |
| `omniroute logs`        | Srautinio naudojimo žurnalai iš API (palaiko `--follow`)                          |
| `omniroute update`      | Patikrinkite, ar yra OmniRoute naujinimų arba pritaikykite juos                   |
| `omniroute provider`    | Tvarkykite tiekėjų ryšius — pridėti, įtraukti, pašalinti, išbandyti, numatytieji  |
| `omniroute --port 3000` | Nustatykite canonical/API prievadą į 3000                                         |
| `omniroute --mcp`       | Paleisti MCP serverį (stdio transportą)                                           |
| `omniroute --no-open`   | Neatidarykite naršyklės automatiškai                                              |
| `omniroute --help`      | Rodyti pagalbą                                                                    |

Sąranką be galvos galima parašyti naudojant vėliavėles arba aplinkos kintamuosius:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Vykdykite vietinę diagnostiką neatidarę prietaisų skydelio:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Tvarkykite tiekėjus iš SSH arba scenarijų neatidarę prietaisų skydelio:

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

## CLI įrankio konfigūracija

### 1) Prijunkite teikėjus ir sukurkite API raktą

1. Atidarykite prietaisų skydelį → `Providers` ir prijunkite bent vieną teikėją (OAuth arba API klavišą).
2. Atidarykite prietaisų skydelį → `Endpoints` ir sukurkite API raktą.
3. (Pasirenkama) Atidarykite prietaisų skydelį → `Combos` ir nustatykite atsarginę grandinę.

### 2) Nurodykite savo kodavimo įrankį

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Jei redaktorius negali išsiųsti `Authorization: Bearer ...`, naudokite tokenizuotą suderinamumo bazę:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Užklausų žurnale ir naudojimo istorijoje šie keliai saugomi su `[redacted]` vietoje rakto. Atvirkštinis tarpinis serveris arba prieigos žurnalas priešais OmniRoute vis tiek mato visą URL, todėl rinkitės `Authorization` antraštę, kai tik redaktorius gali ją išsiųsti.

Veikia su Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode ir su OpenAI suderinamu SDKs.

#### Automatinis konfigūravimas naudojant `setup-*`

Užuot įklijuodami pagrindinį URL ir raktą ranka, leiskite OmniRoute parašyti kiekvieno įrankio konfigūraciją iš tiesioginio modelio katalogo. Viena komanda vienam įrankiui:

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

Kiekvienas priima `--remote <url> --api-key <key>`, kad sukonfigūruotų vietinį įrankį prieš a** nuotolinio valdymo pultas** OmniRoute ir `--dry-run`, kad peržiūrėtumėte. Norėdami paleisti CLI su įvestu teisingu env ir visai neparašyta konfigūracija, naudokite bendrą paleidimo priemonę `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); pasenusios kiekvienam įrankiui skirtos paleidimo priemonės `omniroute launch` (Claude Code) ir `omniroute launch-codex` (Codex) išlieka prieinamos.

Visą lentelę (ką rašo kiekviena komanda, kiekvieną vėliavėlę, vietinį ir nuotolinį, bazinio URL `/v1` susitarimus) žr.** [CLI integracijos](./CLI-INTEGRATIONS.md)** .

Išsamią konfigūraciją kiekvienam įrankiui (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo kodas, Copilot ir kt.), žr.** [CLI įrankių vadovas](../reference/CLI-TOOLS.md)** .

---

## Protokolo sąranka (MCP + A2A)

### MCP sąranka (modelio konteksto protokolas)

Pradėti MCP transportavimą stdio režimu:

```bash
omniroute --mcp
```

Rekomenduojamas patvirtinimo eiga:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP kliento konfigūracija

**Claude Code:**

Claude Code jungiasi per HTTP, kuris `omniroute --mcp` (stdio) neprasideda. Pagal numatytuosius nustatymus HTTP transportavimas išjungtas: pirmiausia įjunkite jį veikiančiame serveryje. Kai įjungtas prisijungimas prie prietaisų skydelio, užklausa be kredencialų gauna `401`, todėl perduokite API raktą, kuriame yra `mcp:connect` (arba `manage`); raktui be `manage`/`admin` taip pat reikia kiekvieno įrankio taikymo srities (žr [MCP Server → MCP įrankių apimtis](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Pridėkite prie savo MCP nustatymų (stdio, su raktu, kad skambinantysis turėtų pagrindinį):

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

Arba, kai `mcpTransport` yra `streamable-http` (nustatykite jį `/dashboard/mcp` arba su `omniroute mcp enable --transport streamable-http`), nukreipkite kliento nuotolinio MCP serverio įrašą į `http://localhost:20128/api/mcp/stream`.

Raktas keliauja kaip `Authorization: Bearer <api-key>` (žr. [MCP Serveris → Nuotolinė prieiga](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) nuotoliniams pagrindiniams kompiuteriams; nuotoliniam raktui reikia `mcp:connect` ir jo read/write taikymo srities).

**Visa MCP dokumentacija:** [MCP serveris README](../../open-sse/mcp-server/README.md) — įrankiai, IDE konfigūracijos, Python/TS/Go klientai. Operatoriaus nuoroda į suspaudimo CCR/dedup įrankius (žymekliai, būtinos sąlygos, kiekvieno įrankio apimtys, paieškos puslapių numeravimas, diagnostika): [Suspaudimo varikliai → Būtinos sąlygos / operatoriaus vadovas](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A sąranka (agento-agento protokolas)

Patvirtinkite agento kortelę:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Siųsti užduotį:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Visa A2A dokumentacija:** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, įgūdžiai, srautinis perdavimas, užduočių gyvavimo ciklas.

---

## Laiko pabaigos konfigūracija

### Pagrindinis skirtasis laikas

Daugeliui diegimų jums reikia tik šių dviejų kintamųjų:

| Kintamasis               | Numatytoji                   | Tikslas                                                                                                                                                               |
| ------------------------ | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                     | Bendrinamas pradinis atsako paleidimo skirtasis laikas, paslėptas Undici skirtasis laikas, TLS kontrolinio kodo užklausos ir API tilto request/proxy skirtasis laikas |
| `STREAM_IDLE_TIMEOUT_MS` | paveldi `REQUEST_TIMEOUT_MS` | Didžiausias tarpas tarp srautinio perdavimo dalių, kol OmniRoute nutraukia SSE srautą                                                                                 |

Atgalinis suderinamumas išsaugomas: esami `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` ir kiti sluoksnio skirtojo laiko parametrai vis tiek veikia ir nepaiso bendrinamo pagrindo.

### Konkrečios teikėjo pastabos

Su Claude Code suderinamiems aukštesniems srautams (`anthropic-compatible-cc-*`) OmniRoute išveda išeinančio `X-Stainless-Timeout` antraštę iš išspręsto gavimo skirtojo laiko, todėl tiekėjo pusės skaitymo skirtasis laikas išliks suderintas su jūsų env konfigūracija.

Trečiųjų šalių su Claude Code suderinamiems atvirkštiniams tarpiniams serveriams OmniRoute išlaiko numatytąjį `anthropic-beta` rinkinį konservatyvų ir, kai `Client Cache Control` paliekamas `Auto`, persiunčia tik kliento pateiktus `cache_control` žymeklius. Įgalinkite jungiklį „Įgalinti redact-thinking beta“ tik tada, kai prieš srovę konkrečiai reikia redaguotų Claude mąstymo srautų.

### Išplėstiniai skirtojo laiko nepaisymai

| Kintamasis                               | Numatytoji                                 | Tikslas                                                                                                    |
| ---------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | paveldi `REQUEST_TIMEOUT_MS`               | Prieš srovę atsakymo pradžios skirtasis laikas naudojamas iki atsakymo antraštės                           |
| `FETCH_HEADERS_TIMEOUT_MS`               | paveldi `FETCH_TIMEOUT_MS`                 | Undici laiko limitas, per kurį reikia gauti atsakymų antraštes                                             |
| `FETCH_BODY_TIMEOUT_MS`                  | paveldi `FETCH_TIMEOUT_MS`                 | Undici laiko limitas tarp prieš srovę esančių kūno dalių (`0` jį išjungia)                                 |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Undici TCP prisijungimo laikas                                                                             |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Undici tuščiosios eigos nuolatinio gyvavimo lizdo skirtasis laikas                                         |
| `TLS_CLIENT_TIMEOUT_MS`                  | paveldi `FETCH_TIMEOUT_MS`                 | Baigėsi TLS kontrolinio kodo užklausų, pateiktų per `wreq-js` laikas                                       |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | paveldi `REQUEST_TIMEOUT_MS` arba `600000` | Baigėsi `/v1` tarpinio serverio persiuntimo iš API prievado į prietaisų skydelio prievadą skirtasis laikas |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | Gaunamos užklausos skirtasis laikas API tilto serveryje                                                    |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | Įeinančios antraštės skirtasis laikas API tilto serveryje                                                  |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | Išlikimo gyvas skirtasis laikas API tilto serveryje                                                        |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | Lizdų neveiklumo laikas API tilto serveryje (`0` jį išjungia)                                              |

> **Pastaba:** Srautinio perdavimo užklausoms `FETCH_TIMEOUT_MS` apima tik ryšio sąranką / laukimą pirmojo atsakymo prieš srautą. Kai srautas bus aktyvus, OmniRoute nutrūks tik esant faktiniam užstrigimui (`STREAM_IDLE_TIMEOUT_MS`) arba Undici kūno neveiklumui (`FETCH_BODY_TIMEOUT_MS`).

### Atvirkštinio tarpinio serverio suderinamumas

Jei paleidžiate OmniRoute už Nginx, Caddy, Cloudflare ar kito atvirkštinio tarpinio serverio, įsitikinkite, kad tarpinio serverio skirtasis laikas taip pat yra didesnis nei jūsų OmniRoute stream/fetch skirtasis laikas.

Tarpinis serveris taip pat nutraukia ryšį, kuris per ilgai tyli. Kiek laiko nutyli atsakymas, priklauso nuo jo rūšies:

- A** srautas** nėra tylus. OmniRoute siunčia širdies plakimą kas 15 s (`SSE_HEARTBEAT_INTERVAL_MS`, `0` jį išjungia). Tai yra Anthropic `ping`, OpenAI gabalas be pasirinkimų (tuščia dalis Gemini maršrute) arba atsakymų `response.in_progress` įvykis. Kitų srauto formatų širdies plakimas yra `:` komentaro eilutė ir jis siunčiamas tik tada, kai `OMNIROUTE_SSE_COMMENTS=on`.
- A** ne srautinis** atsakymas tyli, kol bus paruoštas. OmniRoute per tą laiką nieko nesiunčia, nebent jūs nustatote `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Tai taikoma `/v1/messages`, `/v1/responses` ir `/v1/chat/completions`.

Šie signalai nepridedami, kai Bifrost šoninė priekaba arba teikėjas, nustatytas `OMNIROUTE_SELF_HOSTED_PROVIDERS`, atsako `/v1/chat/completions` arba kai Bifrost perduoda `/v1/messages`. Ten nustatykite įgaliotojo serverio ribą, viršijančią ilgiausią tylą prieš srovę.

| Riba                                          | Ką pjauna                                      | Ką daryti                                                                                                                                                                                                                                                         |
| --------------------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (numatytasis 60 s) | Ryšys be baito iš OmniRoute tiek laiko         | Srautai lieka atviri dėl širdies plakimo. Jei atsakymai nėra perduodami srautu, nustatykite jį virš lėčiausio atsakymo arba nustatykite `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [VM vadove](../ops/VM_DEPLOYMENT_GUIDE.md) naudojamas `600s`.                         |
| Cloudflare (524 klaida)                       | Ryšys be baito iš OmniRoute 125 sekundes       | Nustatyti `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Po to OmniRoute pirmiausia išsiunčia `200`. Tada pavėluota klaida pateikiama kaip JSON klaidos tekstas po tuo `200`. Tik įmonės zonos gali padidinti limitą iki 6000 sekundžių.                               |
| pagrindinio serverio `requestTimeout`         | Užklausa, kad klientas nebaigė siųsti po 300 s | Nieko. Tai yra numatytasis mazgas, o OmniRoute jo nenustato pagrindiniame serveryje. Užklausa, kuri yra baigta, nenutraukiama ir laukia lėto atsakymo. Padalinto prievado režimu API prievadas naudoja `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (lentelė aukščiau). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` pagal numatytuosius nustatymus yra išjungtas. Visą tekstą rasite [ENVIRONMENT.md](../reference/ENVIRONMENT.md).

---

## Atskirų prievadų režimas

Paleiskite API ir valdymo skydelį naudodami atskirus prievadus išplėstiniams scenarijams (atvirkštiniam tarpiniam serveriui, konteinerių tinklui):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:               http://localhost:20128/v1
# Valdymo skydelis:  http://localhost:20129
```

---

## Tuščias Linux (xbps-src) šablonas

„Void Linux naudotojai gali sukurti savąjį paketą naudodami `xbps-src`. Išsaugokite šį bloką kaip `srcpkgs/omniroute/template`:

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

## Atnaujinama

Šie veiksmai atnaujina visuotinį npm install (`npm install -g omniroute`). `omniroute update` komanda paleidžia `npm install -g`.

1. **Sukurkite atsarginę duomenų kopiją.** Atnaujinimas sukuria tik CLI programos failų kopijas. Tai nekopijuoja jūsų duomenų bazės.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Patikrinkite, ar nėra naujos versijos.**

   ```bash
   omniroute update --check
   ```

   Išėjimo kodas yra `0` kai esate atnaujinę. Tai yra `1`, kai yra naujesnė versija arba kai negalima nuskaityti naujausios versijos.

3. **Taikykite naujinimą.**

   ```bash
   omniroute update --apply
   ```

   `--apply` neprašo patvirtinimo. Vietoj to pridėkite `--dry-run`, kad pamatytumėte diegimo komandą jos nepaleidę. Norėdami atnaujinti rankiniu būdu, paleiskite tą pačią komandą, kurią vykdo naujinimo programa:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Iš naujo paleiskite serverį.** Veikiantis serveris išsaugo senąją versiją, kol paleidžiamas iš naujo.

   ```bash
   omniroute restart
   ```

   Jei paleidote serverį su `--port`, nurodykite tą patį `--port` čia. Jei systemd arba pm2 paleidžia serverį, paleiskite jį iš naujo naudodami tą įrankį.

Norėdami gauti automatinį atkūrimą, pridėkite vėliavėlę prie paties naujinio: `omniroute update --apply --rollback-on-failure`. Jei naujoji versija nepaleidžiama, atnaujintojas grąžina ankstesnę versiją ir jos duomenis. Vėliava nepataiso atnaujinimo, kuris jau nepavyko be jo. Tai veikia pasauliniam npm install Linux su demono paslauga. Žr. [Atkūrimas po nepavykusio naujinimo](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Norėdami atkurti atsarginę duomenų kopiją, pirmiausia sustabdykite serverį. `omniroute restore` atsisako paleisti, kol serveris veikia.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Pašalinimas

| Komanda                  | Veiksmas                                                                                       |
| ------------------------ | ---------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Pašalina sistemos programą, bet **išsaugo jūsų DB ir konfigūracijas** kataloge `~/.omniroute`. |
| `npm run uninstall:full` | Pašalina programą IR visam laikui **ištrina visas konfigūracijas, raktus ir duomenų bazes**.   |

> Išsamias pašalinimo instrukcijas visiems metodams rasite [UNINSTALL.md](./UNINSTALL.md).
