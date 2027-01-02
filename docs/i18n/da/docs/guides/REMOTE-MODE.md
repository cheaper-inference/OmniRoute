# Remote Mode (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Kør `omniroute` CLI på din bærbare computer, mens OmniRoute selv kører et andet sted (en VPS, en hjemmeserver, en anden maskine på dit Tailnet). Du logger ind én gang med `omniroute connect`, og fra da af er CLI-kommandoer målrettet mod den eksterne server — samme kommandoer, samme output, bare udført mod fjernbetjeningen. Nogle få kan kun handle på den maskine, de kører på: se [Kommandoer, der bliver på din maskine](#commands-that-stay-on-your-machine).

Der er intet andet værktøj at installere: Fjerntilstand er den almindelige `omniroute` CLI plus scoped** adgangstokens** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Sådan fungerer det

```
din bærbare computer                     ekstern OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute-CLI      │  POST /api/cli/connect  (adgangskode → token)      │
│  kontekst: vps     │ ───────────────►  │ udsteder et afgrænset adgangstoken │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ hver administrationsrute,      │
│ skriver konfigurationer │ ◄───────────────  │ kontrolleret mod tokenets omfang │
│ LOKALT             │                   └───────────────────────────────┘
└────────────────────┘
```

- **Kontekster** gemmer én server hver (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` skifter den aktive server; `default` er lokal.
- **Adgangstokens** (`oma_live_…`) godkender administrationskommandoer. De er
  forskellige fra API-nøgler til inferens (`sk-…`, der bruges til `/v1/chat/completions`).
- Kun SHA-256-hashen af et token gemmes på serversiden. Klarteksten vises
  **én gang**, når tokenet oprettes.

---

## Forbinder

### Med administrationsadgangskoden (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Adgangskoden flow præger en** admin** token som standard (du har adgangskoden, så du allerede har fuld kontrol). Downscope med `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Valgmuligheder: `--port <p>` (når værten ikke har nogen), `--name <ctx>` (kontekstnavn), `--scope read|write|admin`. En fuld URL honoreres som den er: `omniroute connect https://omni.example.com`.

Når serveren har dashboard to-faktor autentificering aktiveret (Settings → Security), bliver adgangskoden alene afvist: CLI beder derefter om koden fra autentificeringsappen (eller en gendannelseskode). Send det foran med `--totp <code>` til ikke-interaktiv brug.

Adgangskodeflowet følger dashboardets login-politik. Når OIDC er den eneste login-sti, eller login med adgangsnøgle er aktiveret, afvises `omniroute connect` med `403` på samme måde som et dashboard-adgangskode-login er; i adgangsnøgletilstand fungerer det stadig fra værten selv. Brug i stedet et forudgenereret token (næste afsnit).

### Med et forudgenereret token

Generer et scoped token i dashboardet (eller med `omniroute tokens create`), og indsæt det — uden adgangskode:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI validerer det via `GET /api/cli/whoami` og gemmer det som den aktive kontekst.

---

## Omfang

Tre niveauer, hierarkisk (`admin ⊃ write ⊃ read`):

| Omfang  | Kan gøre                                                                              |
| ------- | ------------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`             |
| `write` | læse**+** configure/apply — `setup-codex`, `config set`, combos                       |
| `admin` | skrive**+** administrere — `tokens` CRUD, tilføje udbydere, tjenester, politik, oauth |

Serveren udleder det omfang, hver rute kræver ud fra HTTP metoden (`GET` → read, mutations → write) plus en admin-tilladelsesliste for følsomme overflader (`/api/cli/tokens`, `/api/providers` og `/api/provider-nodes` mutationer, `/api/oauth`, `/api/services`, …). Se [Administrationsgodkendelse](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Et token med utilstrækkeligt omfang får `403` med en klar besked.

> Ruter, der afføder processer (`/api/services/*`, `/api/mcp/*`, …) bliver** kun loopback** — et eksternt token kan aldrig nå dem, uanset omfang.

---

## Kommandoer, der bliver på din maskine

Disse kommandoer virker på databasen, filerne eller processerne på den maskine, de kører på:

| Kommando                                                                                                                                                           | Til fjernserveren, brug                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` når det for en kompatibel node) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                     |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                        |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                       |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                            |
| `status`                                                                                                                                                           | `health`                                                               |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | den samme kommando på den maskine                                      |

Når du navngiver en fjernserver med `--context` eller `--base-url`, stopper de, ændrer intet og udskriver kommandoen, der skal bruges i stedet. Når det kun kommer fra den aktive kontekst eller fra miljøet, stopper `keys add`, `keys list`, `keys remove` og `providers rotate` også; de andre handler på din maskine og siger det.

`keys add`, `keys list`, `keys remove`, `providers rotate` og `combo` kommandoerne vender kun til din maskines database, når målet er din maskines egen server, og den server er slukket. De tre `keys`-kommandoer gør det også, når den server ikke har den rute, de har brug for. Din maskines egen server betyder en loopback-adresse på `PORT` (standard `20128`), `DASHBOARD_PORT` eller `API_PORT`. Enhver anden loopback-port kan være en tunnel til en ekstern server, så den tæller som én. En tunnel på en af din maskines egne porte kan ikke skelnes fra hinanden: luk den, før du kører disse kommandoer.

Hvis du ændrer `PORT` efter at have gemt en kontekst, beholder `default` konteksten den gamle port og tæller også som en fjernserver. Gem en kontekst med den nye port, og skift til den:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Forbindelse til Antigravity på en fjerninstallation

Antigravity bruger Googles samtykkeskærm til firstparty/nativeapp. Google frigiver
kun godkendelseskoden, når **loopback-omdirigeringen**
(`http://127.0.0.1:<port>/callback`) er **tilgængelig fra den browser, der
godkender login**. På en fjerninstallation på en VPS findes denne loopback på
serveren, ikke på din maskine, så samtykkeskærmen **hænger for evigt og udsender
aldrig en kode** — den normale reserveløsning med at "indsætte callback-URL'en" har
intet at indsætte. (Dette er en begrænsning hos Google: Det samme problem opstår i
enhver proxy, der bruger den medfølgende Antigravity-desktopklient, ikke kun
OmniRoute.)

Dashboardet registrerer dette, før du sidder fast: Hvis du åbner **Providers → Antigravity →
Connect** fra en adresse, der ikke er localhost, erstattes den generelle meddelelse
om at "kopiere callback-URL'en" med de to løsninger nedenfor, hvor din vært og port
allerede er udfyldt. (En LAN-adresse tæller med — `192.168.x.x` er ikke localhost,
hvad denne callback angår.)

Der er to understøttede måder at forbinde Antigravity med en ekstern OmniRoute på.

### Mulighed A — lokal loginhjælper (anbefales)

Kør OAuth på **din egen computer**, hvor `127.0.0.1` er tilgængelig. Hjælperen
kommunikerer direkte med Google, så samtykkeprocessen gennemføres dér, hvor
dashboardets version ikke kan.

**Hvis du allerede har oprettet forbindelse** (`omniroute connect <host>`), er der
intet at kopiere — hjælperen leverer legitimationsoplysningerne til installationen
for dig:

```bash
# På din LOKALE maskine (kræver Node.js + en browser):
omniroute connect 192.168.0.15        # én gang — opretter et konteksttoken med administratorrettigheder
npx omniroute login antigravity
#   ↳ åbner Googles samtykkeskærm, opfanger callbacket på en lokal loopback-port,
#     udveksler det og sender legitimationsoplysningerne via POST til den aktive kontekst:
#
#   Antigravity forbundet på http://192.168.0.15:20128 (forbindelse abc123).
#   Intet at indsætte — du kan lukke denne terminal.
```

Overførslen sker automatisk, når den aktive kontekst peger på en anden
maskine. Gennemtving den ene eller anden adfærd med `--push` / `--no-push`, eller
målret en bestemt kontekst med `--context <name>`.

**Hvis din maskine ikke kan nå VPS'en** (firewall, ingen SSH, fysisk isoleret
arbejdsstation), virker hjælperen stadig — den _behøver_ kun adgang til Google.
Brug `--no-push`, eller lad blot overførslen mislykkes: Den falder tilbage til at
udskrive blobben i stedet for at kassere en godkendelse, du allerede har
gennemført.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Gå derefter til det **eksterne** dashboard: **Providers → Antigravity → Connect**,
og indsæt `omniroute-cred-v1.…`-blobben i feltet **Step 2** (det accepterer enten
en callback-URL eller en legitimationsblob). OmniRoute afkoder den, kører Cloud
Code-klargøringen på serversiden og gemmer forbindelsen.

> Blobben indeholder et refresh-token — behandl det som en adgangskode. Ved
> overførsel sendes det én gang via din konteksts godkendte forbindelse; ved
> indsættelse sendes det via din dashboardforbindelse. I begge tilfælde gemmes det
> krypteret, og ved en vellykket overførsel udskrives det aldrig i din terminal.

Flag: `--no-browser` (udskriv URL'en i stedet for at åbne den automatisk),
`--port <n>` (fastlås loopback-porten), `--timeout <ms>`, `--push` / `--no-push`
(tilsidesæt den automatiske levering), `--context <name>` (målret en bestemt
kontekst).

### Mulighed B — lokal SSH-videresendelsestunnel

Hvis du har SSH-adgang til VPS'en, skal du videresende dashboardporten, så
loopback-callbacket dirigeres tilbage til serveren gennem tunnelen:

```bash
# På din LOKALE maskine:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# åbn derefter http://localhost:20128 i din LOKALE browser, og forbind Antigravity
# som normalt — omdirigeringen til 127.0.0.1:20128/callback når nu VPS'en via SSH.
```

Fordi du tilgår dashboardet som `localhost:20128`, gennemføres Googles
samtykkeproces, og callbacket leveres til serveren gennem den samme tunnel —
ingen blob er nødvendig. Hold tunnelen åben, indtil forbindelsen vises som aktiv.

I modsætning til udbyderne med fast loopback nedenfor er **én videresendelse nok**
her: Antigravity-callbacket bruger selve dashboardporten, så der er ingen ekstra
udbyderspecifik port, der skal tunneleres.

> Et fuldstændigt headless-alternativ (ingen hjælper, ingen tunnel) er at
> konfigurere dine **egne** Google OAuth-weblegitimationsoplysninger + en offentlig
> basis-URL; se udbyderens OAuth-miljøvariabler. De to muligheder ovenfor kræver
> ingen yderligere Google-konfiguration.

---

## Tilslutning af Codex / Grok på en fjerninstallation (udbydere med fast loopback)

Codex, xAI (`xai-oauth`) og Grok CLI (`grok-cli`) registrerer en** fast** loopback `redirect_uri` med deres upstream OAuth app. OmniRoute kan ikke ændre det — udbyderen sender altid browseren tilbage til den samme hardkodede adresse:

| Udbyder     | Fast tilbagekald udbyderen omdirigerer til |
| ----------- | ------------------------------------------ |
| `codex`     | `http://localhost:1455/auth/callback`      |
| `xai-oauth` | `http://127.0.0.1:56121/callback`          |
| `grok-cli`  | `http://127.0.0.1:56122/callback`          |

`localhost` der betyder** maskinen, der kører browseren** , mens OmniRoute's PKCE tilbagekaldsserver lytter på** serverens** loopback. Åbn dashboardet på en LAN adresse som `http://192.168.0.15:20128`, og de to mødes aldrig: autorisationskoden leveres til din egen bærbare pc's `localhost:1455`, hvor intet lytter, og udbyderen mislykkes med at logge ind uden at se en fejl.

Dashboardet registrerer dette, før du åbner pop op-vinduet og viser tunnelkommandoen i stedet for at lade login fejle lydløst (#8046).

### Fix — fremad** begge** havne

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Der kræves to fremsendelser, og kun én videresendelse mislykkes stadig:

- **`20128`** (dashboard-porten) gør oprindelsen til true-localhost, hvilket er det, der får OmniRoute til overhovedet at starte PKCE tilbagekaldsserveren — en LAN origin når aldrig den gren.
- **`1455`** (udbyderens faste tilbagekaldsport) er det sted, hvor browseren sendes tilbage til; den skal tunnelere igennem til serverens loopback.

Byt `1455` til `56121`/`56122` når du tilslutter xAI eller Grok CLI, og `20128` med din faktiske dashboard-port. Hold tunnelen åben, indtil forbindelsen vises som aktiv.

> **Ingen SSH adgang?** Codex og Grok CLI accepterer også en indsat token — the** Indsæt API nøgle** /** Importer auth.json** fanen i forbindelsesdialogen. Denne sti har ingen loopback-tilbagekald, så den virker fra enhver oprindelse. Codex accepterer desuden en bar adgangstoken eller en `~/.codex/auth.json` session blob. En uigennemsigtig Codex personlig adgangstoken (`at-...`) går i** Adgangstoken** fanen. Kontoen kontrolleres, før tokenet gemmes. Tokenet har en begrænset levetid og bør roteres, selv når udstederen ikke tilbyder nogen udløb. Sletning af den lokale forbindelse tilbagekalder ikke upstream-tokenet. Tilbagekald det på <https://chatgpt.com/admin/access-tokens>. Dette er kompatibilitet med en officiel legitimation for en betroet privat implementering, ikke en godkendelse. Den dedikerede side med adgangstoken beskriver i øjeblikket Business- og Enterprise-arbejdsområder; de generiske Codex godkendelsesdokumenter beskriver stadig Enterprise.

---

## Administrer tokens

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ udskriver hemmeligheden ÉN gang — kopiér den nu
omniroute tokens list                 # maskeret: id, navn, scope, præfiks, status, udløb
omniroute tokens revoke <id|prefix>   # tilbagekald med det samme
omniroute tokens scopes               # forklarer de tre scopes
```

`tokens`-kommandoer kræver en **admin**-legitimation. Du kan også administrere tokens i dashboardet under **Indstillinger → Adgangstokens** (opret, tilbagekald, kopiér én gang).

Et token kan aldrig udstedes med mere privilegium, end dets oprettelse har. Et `admin`-token kan kun oprettes af operatøren: dashboardsessionen, den lokale CLI på selve serveren, eller `omniroute connect` med adgangskoden. Maskinlegitimationer (et `admin`-adgangstoken eller en API-nøgle med scopet `manage`/`admin`) kan kun udstede `write`- og `read`-tokens. Hvis de beder om `--scope admin`, returneres `403`. At deaktivere login åbner ikke for udstedelse: et adgangstoken med vilket som helst scope er en legitimation, som de altid godkendte ruter accepterer, så et anonymt kald får `401` ved ethvert scope.

---

## Konfiguration af en kodende CLI fra fjernkataloget

`omniroute configure` læser** aktive servere** live model katalog og skriver en konfiguration på** dine** maskine.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Vælgeren beholder kun model IDs (aldrig URLs eller legitimationsoplysninger) i den lokale `model-preferences.json` fil, omfanget af kontekst og CLI mål. Favoritter vises før de seneste valg; brug `--unfavorite` til at fjerne en valgt model fra den context/target liste.

Den skrevne profil refererer til inferensnøglen ved env var (`OMNIROUTE_API_KEY`) — hemmeligheden skrives aldrig til disk. For engangsbasis Codex opsætningen ( `[model_providers.omniroute]` blokken), se [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Lancering af en CLI mod fjernbetjeningen (ingen konfiguration skrevet)

`omniroute run <target>` respekterer også den aktive kontekst: Fjernbasen URL og kontekstoplysningerne injiceres kun i den affødte proces.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Mål: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (enkelt kilde: `bin/cli/cli-manifest.mjs`). Qwen og Gemini kører med et midlertidigt isoleret hjem, der fjernes ved udgang, så lanceringen aldrig rører — eller lækker ind i — din personlige værktøjskonfiguration.

### Per-CLI opsætningskommandoer

Hver understøttet CLI har en fjernbevidst opsætningskommando (alle respekterer den aktive kontekst eller `--remote <url> --api-key <key>`). Et værktøj har brug for en API nøgle, fordi et adgangstoken ikke er til modeller. De kommandoer, der gemmer en nøgle i værktøjets indstillinger, tager den første af disse, der findes: `--api-key`, API-nøglen gemt i konteksten, `OMNIROUTE_API_KEY`.

| CLI         | Kommando                   | Hvad den skriver                                                                                                                                                           |
| ----------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` profiler (pr. model)                                                                                                                         |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (pr. model)                                                                                                                      |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — den `omniroute` openai-kompatible udbyder med hver katalogmodel (kør `opencode -m omniroute/<model>`)                                 |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI tilstand) + udskriver VS kodeudvidelsesindstillingerne for at indsætte (OpenAI-kompatibel, Base URL** uden** `/v1`)        |
| Kilo kode   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Kode `kilocode.*` indstillinger — OpenAI-kompatibel, Base URL** med** `/v1`                                                     |
| Fortsætte   | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** med** `/v1`, tast via `${{ secrets.OMNIROUTE_API_KEY }}`                        |
| Cursor      | `omniroute setup-cursor`   | udskriver trinene i appen (Indstillinger → Modeller → Tilsidesæt OpenAI Base URL** med** `/v1` + nøgle + model). Cursor config er kun uigennemsigtigt SQLite — chatpanel   |
| Roo kode    | `omniroute setup-roo`      | skriver en Roo import JSON (`~/.omniroute/roo-settings.json`) + sætter `roo-cline.autoImportSettingsPath` + udskriver UI steps (OpenAI-kompatibel, Base URL** med** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` udbyder, `base_url`** med** `/v1`, nøgle via `$OMNIROUTE_API_KEY`                                                           |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** med** `/v1`, nøgle læst af Zed fra `$OMNIROUTE_API_KEY` (aldrig skrevet)        |
| Gås         | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** uden** `/v1` + `GOOSE_MODEL`) + env opskrift                                                      |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** uden** `/v1` + `model: openai/<id>`) + env opskrift (`aider --message --yes`)                                                     |
| Qwen kode   | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` indgang + `OMNIROUTE_API_KEY` i `~/.qwen/.env`                                                                          |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode har også en rigere** plugin** integration: `omniroute setup opencode` (nu fjernbevidst via `--remote`) installerer `@omniroute/opencode-plugin`. `setup-opencode` er det lette openai-kompatible alternativ. API nøglen refereres via `{env:OMNIROUTE_API_KEY}` — aldrig skrevet til disk.
>
> På OpenCode v2, brug `@omniroute/opencode-plugin-v2` i stedet: samme katalog, anden loader-kontrakt. Den læser nøglen fra OpenCode's eget legitimationslager, når integrationen er tilsluttet, så en ekstern gateway behøver slet ingen nøgle i `opencode.json`.

---

## Håndtering af kontekster (skift mellem servere)

EN** sammenhæng** er en gemt server (baseUrl + credential + scope). `omniroute connect` opretter en og gør den aktiv; fra da af målrettes kommandoer mod det. Administrer og skift mellem dem med `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Skift servere** —-kommandoer følger den aktive kontekst, undtagen [dem, der bliver på din maskine](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Vælg serveren for én kommando** uden at skifte. `--context` navngiver en gemt server, `--base-url` tager enhver adresse, og `--api-key` er nøglen til at sende. De virker før og efter kommandoen:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Rækkefølgen er: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, den aktive kontekst. `launch`, `launch-codex`, `fcc-claude` og `setup-*` kommandoerne læser ikke `OMNIROUTE_BASE_URL`. I en kommando, der også har `--port`, vinder `--base-url` og `--context` over sig.
- En konteksts legitimationsoplysninger går kun til serveren for den kontekst.
- En tom værdi og en kontekst, der ikke er gemt, er fejl, og der sendes ingen anmodning.
- En kommando, der sender en ændring til en anden server, eller beder dig om at bekræfte en, udskriver først adressen på stderr: `Server: https://staging.example.com:20128`. `--quiet` skjuler det.
- Nogle få kommandoer bruger et af disse navne til noget andet. Efter `nodes add` er `--base-url` adressen på noden; efter `cost` viser `--api-key` kun nøglen med det navn eller id. Før kommandoen vælger begge stadig serveren og nøglen.

**Tilføj en kontekst manuelt** (i stedet for `connect`), undersøg eller omdøb:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Fjern en kontekst** — beder om bekræftelse; send `--yes` for at springe det over (påkrævet for scripts / ikke-interaktive skaller, som ellers afvises sikkert):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) kan ikke fjernes. Fjernelse af den aktive kontekst falder tilbage til `default`. Tip: Fjernelse af en kontekst taber kun** lokal** gemt legitimationsoplysninger — tilbagekalder tokenet på serveren med `omniroute tokens revoke <id>` for faktisk at dræbe adgangen.

**Eksport/import** sammenhænge (f.eks. for at flytte dem mellem maskiner). Eksporter udelader som standard legitimationsoplysninger, herunder legitimationsoplysninger, der er gemt af filens reserve. Brug `--include-secrets` eksplicit, når der er behov for en bærbar sikkerhedskopiering af legitimationsoplysninger:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` løser nøgleringreferencer før eksport og mislykkes, hvis nogen refereret legitimationsoplysninger ikke kan læses. `--no-secrets` har altid forrang. Eksportfiler skrives atomisk med mode `0600`. Behandl en eksplicit hemmelighedsbærende eksport som hemmeligt materiale. På hovedløse systemer uden en brugbar OS nøglering, falder CLI tilbage til `config.json` med mode `0600` og udskriver en engangsadvarsel; en standardeksport forbliver redigeret i denne tilstand.

---

## Hurtig komplet kontrol

En livscyklus, der kan kopieres og indsættes, til at verificere en ekstern opsætning fra bunden — opret forbindelse, udsted et
token med et afgrænset rettighedsområde, kør en kommando, skift tilbage, og ryd op. Erstat
`192.168.0.15` med din servers værtsnavn/IP-adresse (Tailscale, LAN eller en offentlig
`https://…`-URL).

```bash
# 1. Opret forbindelse (adgangskode → admin-token, gemt som en kontekst, der bliver aktiv)
omniroute connect 192.168.0.15                 # eller: --key oma_live_xxxx  (ingen adgangskode)
omniroute contexts current                     # viser den eksterne server + rettighedsområde

# 2. Brug den — administrationskommandoer kører nu mod den eksterne server
omniroute tokens create --name laptop --scope read   # udsted et token med snævrere rettigheder
omniroute tokens list                                 # maskeret liste fra den eksterne server

# 3. Skift frem og tilbage
omniroute contexts use default                 # → lokal
omniroute contexts use 192-168-0-15            # → ekstern igen (navn fra `contexts list`)

# 4. Ryd op. BEMÆRK: `contexts remove` sletter kun de LOKALE legitimationsoplysninger —
#    den tilbagekalder IKKE tokenet på serveren. Tilbagekald det først på serversiden, hvis du
#    rent faktisk vil fjerne adgangen.
omniroute tokens revoke <id|prefix>            # fjerner adgangen på serveren
omniroute contexts remove 192-168-0-15 --yes   # slet den lokale kontekst (selv hvis den er aktiv → skifter tilbage til default), ingen bekræftelse
```

> `--yes` gør `contexts remove` ikke-interaktiv (påkrævet i scripts/CI; uden
> dette afviser en ikke-interaktiv shell handlingen på sikker vis i stedet for at hænge). Fjernelse af den
> **aktive** kontekst skifter automatisk tilbage til `default`.

---

## Sikkerhedsnoter

- Tokenets klartekst vises én gang; kun SHA-256-hashen gemmes permanent (ligesom API-nøgler).
- `omniroute connect` genbruger spærringen mod brute force-angreb ved login samt revisionslogningen.
- Foretræk HTTPS eller et Tailnet til transporten; en ren vært anvender som standard `http://`
  for nemheds skyld på LAN/Tailscale — angiv en fuld `https://…`-URL for TLS.
- Den foretrukne lokale kontekstfil er `~/.omniroute/config.json` (`chmod 600`)
  og indeholder kun en `credentialRef`; selve tokenet gemmes i operativsystemets
  nøglering (`keytar`) og udskrives aldrig i logfiler. Headless-installationer uden en
  fungerende indbygget nøglering bruger den samme `0600`-fil som en eksplicit reserveløsning og
  viser en advarsel én gang. Brug `omniroute contexts migrate --yes` efter installation af en
  nøgleringsbackend.

---

## API-slutpunkter (reference)

| Metode | Rute                  | Godkendelse                     | Omfang                              |
| ------ | --------------------- | ------------------------------- | ----------------------------------- |
| POST   | `/api/cli/connect`    | adgangskode; 2FA hvis aktiveret | — (offentlig, adgangskodebeskyttet) |
| GET    | `/api/cli/whoami`     | adgangstoken                    | read                                |
| GET    | `/api/cli/tokens`     | adgangstoken                    | admin                               |
| POST   | `/api/cli/tokens`     | adgangstoken                    | admin                               |
| DELETE | `/api/cli/tokens/:id` | adgangstoken                    | admin                               |

Se [openapi.yaml](../openapi.yaml) for de fulde skemaer.
