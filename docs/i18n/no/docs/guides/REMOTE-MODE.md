# Remote Mode (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Kjør `omniroute` CLI på den bærbare datamaskinen mens OmniRoute selv kjører et annet sted (en VPS, en hjemmeserver, en annen maskin på Tailnet). Du logger på én gang med `omniroute connect`, og fra da av er CLI-kommandoer rettet mot den eksterne serveren — samme kommandoer, samme utgang, bare utført mot fjernkontrollen. Noen få kan bare handle på maskinen de kjører på: se [Kommandoer som blir værende på maskinen din](#commands-that-stay-on-your-machine).

Det er ikke noe annet verktøy å installere: ekstern modus er den vanlige `omniroute` CLI plus scoped** tilgangsbrikker** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Slik fungerer det

```
den bærbare datamaskinen din             ekstern OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute-CLI      │  POST /api/cli/connect  (passord → token)          │
│  kontekst: vps     │ ───────────────►  │ utsteder et omfangsbegrenset   │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ alle administrasjonsruter,     │
│ skriver oppsett    │ ◄───────────────  │ kontrollert mot tokenomfanget  │
│ LOKALT             │                   └───────────────────────────────┘
└────────────────────┘
```

- **Kontekster** lagrer én server hver (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` bytter den aktive serveren; `default` er lokal.
- **Tilgangstokener** (`oma_live_…`) autoriserer administrasjonskommandoer. De er
  forskjellige fra API-nøkler for inferens (`sk-…`, som brukes for `/v1/chat/completions`).
- Bare SHA-256-hashen av et token lagres på serversiden. Klarteksten vises
  **én gang**, ved opprettelse.

---

## Kobler til

### Med administrasjonspassordet (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Passordflyten gir en** admin** token som standard (du har passordet, slik at du allerede har full kontroll). Downscope med `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Alternativer: `--port <p>` (når verten ikke har noen), `--name <ctx>` (kontekstnavn), `--scope read|write|admin`. En full URL æres som den er: `omniroute connect https://omni.example.com`.

Når serveren har aktivert dashbord-tofaktorautentisering (Settings → Security), blir bare passordet nektet: CLI ber deretter om koden fra autentiseringsappen (eller en gjenopprettingskode). Send den foran med `--totp <code>` for ikke-interaktiv bruk.

Passordflyten følger dashbordets påloggingspolicy. Når OIDC er den eneste påloggingsstien, eller pålogging med kun passord er på, nektes `omniroute connect` med `403` på samme måte som en dashboard-passordpålogging er; i tilgangsnøkkelmodus fungerer det fortsatt fra verten selv. Bruk et forhåndsgenerert token i stedet (neste seksjon).

### Med en forhåndsgenerert token

Generer et scoped token i dashbordet (eller med `omniroute tokens create`) og lim det inn — uten passord:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI validerer den via `GET /api/cli/whoami` og lagrer den som den aktive konteksten.

---

## Omfang

Tre nivåer, hierarkisk (`admin ⊃ write ⊃ read`):

| Omfang  | Kan gjøre                                                                                |
| ------- | ---------------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`                |
| `write` | lese**+** configure/apply — `setup-codex`, `config set`, kombinasjoner                   |
| `admin` | skrive**+** administrer — `tokens` CRUD, legg til leverandører, tjenester, policy, oauth |

Serveren utleder omfanget hver rute krever fra HTTP-metoden (`GET` → read, mutations → write) pluss en admin-godkjenningsliste for sensitive overflater (`/api/cli/tokens`, `/api/providers` og `/api/provider-nodes` mutasjoner, `/api/oauth`, `/api/services`, ...). Se [Administrasjonsautentisering](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Et token med utilstrekkelig omfang får `403` med en klar beskjed.

> Ruter som skaper prosesser (`/api/services/*`, `/api/mcp/*`, …) blir værende** loopback-bare** — et eksternt token kan aldri nå dem, uavhengig av omfang.

---

## Kommandoer som forblir på maskinen din

Disse kommandoene fungerer på databasen, filene eller prosessene til maskinen de kjører på:

| Kommando                                                                                                                                                           | For den eksterne serveren, bruk                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` når det for en kompatibel node) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                     |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                        |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                       |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                            |
| `status`                                                                                                                                                           | `health`                                                               |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | samme kommando på den maskinen                                         |

Når du navngir en ekstern server med `--context` eller `--base-url`, stopper de, endrer ingenting og skriver ut kommandoen som skal brukes i stedet. Når det bare kommer fra den aktive konteksten eller fra miljøet, stopper `keys add`, `keys list`, `keys remove` og `providers rotate` også; de andre handler på maskinen din og sier det.

`keys add`, `keys list`, `keys remove`, `providers rotate` og `combo`-kommandoene går til maskinens database bare når målet er maskinens egen server og den serveren er av. De tre `keys`-kommandoene gjør det også når den serveren ikke har ruten de trenger. Maskinens egen server betyr en loopback-adresse på `PORT` (standard `20128`), `DASHBOARD_PORT` eller `API_PORT`. Enhver annen loopback-port kan være en tunnel til en ekstern server, så den teller som en. En tunnel på en av maskinens egne porter kan ikke skilles fra hverandre: lukk den før du kjører disse kommandoene.

Hvis du endrer `PORT` etter å ha lagret en kontekst, beholder `default` konteksten den gamle porten og teller også som en ekstern server. Lagre en kontekst med den nye porten og bytt til den:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Koble til Antigravity på en ekstern installasjon

Antigravity bruker Googles samtykkeskjerm for førstepartsapper/innebygde apper. Google
utsteder bare autorisasjonskoden når **loopback-viderekoblingen**
(`http://127.0.0.1:<port>/callback`) er **tilgjengelig fra nettleseren som
godkjenner påloggingen**. På en ekstern VPS-installasjon befinner denne loopback-adressen
seg på serveren, ikke på maskinen din, så samtykkeskjermen **henger for alltid og
sender aldri ut noen kode** — den vanlige reserveløsningen med å «lime inn callback-URL-en»
har ingenting å lime inn. (Dette er en begrensning hos Google: den samme hengingen
oppstår i enhver proxy som bruker den medfølgende Antigravity-skrivebordsklienten,
ikke bare OmniRoute.)

Dashbordet oppdager dette før du blir sittende fast: Hvis du åpner **Providers → Antigravity →
Connect** fra en adresse som ikke er localhost, erstattes den generelle meldingen om å
«kopiere callback-URL-en» med de to løsningene nedenfor, hver med verten og porten din
allerede fylt ut. (En LAN-adresse teller — `192.168.x.x` er ikke localhost når det
gjelder denne callback-en.)

Det finnes to støttede måter å koble Antigravity til en ekstern OmniRoute på.

### Alternativ A — lokal påloggingshjelper (anbefalt)

Kjør OAuth på **din egen datamaskin**, der `127.0.0.1` er tilgjengelig. Hjelperen
kommuniserer direkte med Google, slik at samtykket fullføres der dashbordversjonen
ikke kan gjøre det.

**Hvis du allerede er tilkoblet** (`omniroute connect <host>`), trenger du ikke
kopiere noe — hjelperen leverer legitimasjonen til denne installasjonen for deg:

```bash
# På din LOKALE maskin (krever Node.js + en nettleser):
omniroute connect 192.168.0.15        # én gang — oppretter et konteksttoken med administratortilgang
npx omniroute login antigravity
#   ↳ åpner Google-samtykket, fanger opp callback-en på en lokal loopback-port,
#     utveksler den og POST-er legitimasjonen til den aktive konteksten:
#
#   Antigravity koblet til på http://192.168.0.15:20128 (tilkobling abc123).
#   Ingenting å lime inn — du kan lukke denne terminalen.
```

Overføringen skjer automatisk når den aktive konteksten peker mot en annen
maskin. Fremtving dette i begge retninger med `--push` / `--no-push`, eller velg en
bestemt kontekst med `--context <name>`.

**Hvis maskinen din ikke kan nå VPS-en** (brannmur, ingen SSH, fysisk isolert arbeidsplass),
fungerer hjelperen likevel — den _trenger_ bare Google. Bruk `--no-push`, eller la
overføringen mislykkes: Da skriver den ut datablokken i stedet for å forkaste en
autorisasjon du allerede har fullført.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Deretter går du til det **eksterne** dashbordet: **Providers → Antigravity → Connect**, og limer
inn `omniroute-cred-v1.…`-datablokken i feltet **Step 2** (det godtar enten en
callback-URL eller en legitimasjonsblokk). OmniRoute dekoder den, kjører Cloud Code-
oppsettet på serversiden og lagrer tilkoblingen.

> Datablokken inneholder et oppdateringstoken — behandle den som et passord. Ved automatisk
> overføring sendes den én gang via kontekstens autentiserte tilkobling; ved innliming
> sendes den via dashbordtilkoblingen. Uansett lagres den kryptert, og en
> vellykket overføring skriver den aldri ut i terminalen.

Flagg: `--no-browser` (skriv ut URL-en i stedet for å åpne den automatisk), `--port <n>`
(lås loopback-porten), `--timeout <ms>`, `--push` / `--no-push` (overstyr den
automatiske leveringen), `--context <name>` (velg en bestemt kontekst).

### Alternativ B — lokal SSH-videresendingstunnel

Hvis du har SSH-tilgang til VPS-en, videresender du dashbordporten slik at
loopback-callback-en sendes tilbake til serveren gjennom tunnelen:

```bash
# På din LOKALE maskin:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# åpne deretter http://localhost:20128 i din LOKALE nettleser og koble til Antigravity
# på vanlig måte — viderekoblingen til 127.0.0.1:20128/callback når nå VPS-en via SSH.
```

Fordi du åpner dashbordet som `localhost:20128`, fullføres Google-samtykket,
og callback-en leveres til serveren gjennom den samme tunnelen — ingen datablokk
er nødvendig. Hold tunnelen åpen til tilkoblingen vises som aktiv.

I motsetning til leverandørene med fast loopback nedenfor er **én videresending nok**
her: Antigravity-callback-en bruker selve dashbordporten, så det finnes ingen
sekundær leverandørspesifikk port som må legges i tunnel.

> Et fullstendig headless-alternativ (ingen hjelper, ingen tunnel) er å konfigurere
> **din egen** Google OAuth-weblegitimasjon + en offentlig base-URL; se leverandørens
> OAuth-miljøvariabler. De to alternativene ovenfor krever ikke noe ekstra Google-oppsett.

---

## Koble til Codex / Grok på en ekstern installasjon (tilbydere med fast loopback)

Codex, xAI (`xai-oauth`) og Grok CLI (`grok-cli`) registrerer en** fikset** loopback `redirect_uri` med deres oppstrøms OAuth app. OmniRoute kan ikke endre det — leverandøren sender alltid nettleseren tilbake til den samme hardkodede adressen:

| Leverandør  | Fast tilbakeringing leverandøren omdirigerer til |
| ----------- | ------------------------------------------------ |
| `codex`     | `http://localhost:1455/auth/callback`            |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                |

`localhost` det betyr** maskinen som kjører nettleseren** , mens OmniRoute PKCE tilbakeringingsserver lytter på** serverens** loopback. Åpne dashbordet på en LAN adresse som `http://192.168.0.15:20128` og de to møtes aldri: autorisasjonskoden leveres til din egen bærbare pcs `localhost:1455`, der ingenting lytter, og leverandøren mislykkes med påloggingen uten å se en feil.

Dashbordet oppdager dette før du åpner popup-vinduet og viser tunnelkommandoen i stedet for å la påloggingen feile stille (#8046).

### Fiks — fremover** både** havner

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

To videresendinger kreves, og videresending mislykkes fortsatt:

- **`20128`** (dashbordporten) gjør originalen true-localhost, som er det som får OmniRoute til å starte PKCE tilbakeringingsserveren i det hele tatt — en LAN opprinnelse når aldri den grenen.
- **`1455`** (leverandørens faste tilbakeringingsport) er der nettleseren sendes tilbake til; den må gå gjennom til serverens loopback.

Bytt ut `1455` for `56121`/`56122` når du kobler til xAI eller Grok CLI, og `20128` for din faktiske dashbordport. Hold tunnelen åpen til forbindelsen vises som aktiv.

> **Ingen SSH-tilgang?** Codex og Grok CLI godtar også en limt token — the** Lim inn API nøkkel** /** Importer auth.json** fanen i koblingsdialogen. Den banen har ingen tilbakeringing, så den fungerer fra hvilken som helst opprinnelse. Codex godtar i tillegg et token for bare tilgang eller en `~/.codex/auth.json` session blob. Et ugjennomsiktig Codex personlig tilgangstoken (`at-...`) går i** Tilgangstoken** fanen. Kontoen sjekkes før tokenet lagres. Tokenet har en begrenset levetid og bør roteres, selv når utstederen ikke tilbyr noen utløpsdato. Sletting av den lokale tilkoblingen opphever ikke oppstrømstokenet. Tilbakekall det på <https://chatgpt.com/admin/access-tokens>. Dette er kompatibilitet med en offisiell legitimasjon for en pålitelig privat distribusjon, ikke en godkjenning. Den dedikerte siden med tilgangstoken beskriver for øyeblikket Business og Enterprise arbeidsområder; de generiske Codex autentiseringsdokumentene beskriver fortsatt Enterprise.

---

## Administrere tokens

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ skriver ut hemmeligheten ÉN gang — kopier den nå
omniroute tokens list                 # maskert: id, navn, scope, prefiks, status, utløp
omniroute tokens revoke <id|prefix>   # trekk tilbake umiddelbart
omniroute tokens scopes               # forklarer de tre scopene
```

`tokens`-kommandoer krever en **admin**-legitimasjon. Du kan også administrere tokens i dashboardet under **Innstillinger → Tilgangstokens** (opprett, trekk tilbake, kopier én gang).

Et token kan aldri utstedes med mer privilegium enn det opprettende er innehaver av. Et `admin`-token kan bare opprettes av operatøren: dashboard-økten, den lokale CLI-en på selve serveren, eller `omniroute connect` med passordet. Maskinlegitimasjoner (et `admin`-tilgangstoken, eller en API-nøkkel med scopet `manage`/`admin`) kan bare utstede `write`- og `read`-tokens. Hvis de ber om `--scope admin`, returneres `403`. Å deaktivere innlogging åpner ikke for utstedelse: et tilgangstoken med hvilket som helst scope er en legitimasjon de alltid autentiserte rutene godtar, så et anonymt kall får `401` på alle scopes.

---

## Konfigurere en kodende CLI fra den eksterne katalogen

`omniroute configure` leser** aktive servere** live modellkatalog og skriver en konfigurasjon på** din** maskin.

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

Velgeren beholder bare modellen IDs (aldri URLs eller legitimasjon) i den lokale `model-preferences.json` filen, med kontekst og CLI mål. Favoritter vises før de siste valgene; bruk `--unfavorite` for å fjerne en valgt modell fra den context/target listen.

Den skrevne profilen refererer til inferensnøkkelen ved env var (`OMNIROUTE_API_KEY`) — hemmeligheten blir aldri skrevet til disk. For engangsbase Codex oppsettet ( `[model_providers.omniroute]` blokken), se [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Starter en CLI mot fjernkontrollen (ingen konfigurasjon skrevet)

`omniroute run <target>` respekterer også den aktive konteksten: den eksterne basen URL og kontekstlegitimasjonen injiseres kun i den skapte prosessen.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Mål: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (enkeltkilde: `bin/cli/cli-manifest.mjs`). Qwen og Gemini kjører med et midlertidig isolert hjem som fjernes ved utgang, slik at lanseringen aldri berører — eller lekker inn i — din personlige verktøykonfigurasjon.

### Per-CLI oppsett kommandoer

Hver støttet CLI har en fjernkontrollert oppsettkommando (alle respekterer den aktive konteksten, eller `--remote <url> --api-key <key>`). Et verktøy trenger en API nøkkel, fordi et tilgangstoken ikke er for modeller. Kommandoene som lagrer en nøkkel i innstillingene til verktøyet tar den første av disse som finnes: `--api-key`, API-nøkkelen lagret i konteksten, `OMNIROUTE_API_KEY`.

| CLI         | Kommando                   | Hva den skriver                                                                                                                                                             |
| ----------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` profiler (per modell)                                                                                                                         |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (per modell)                                                                                                                      |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — den `omniroute` openai-kompatible leverandøren med hver katalogmodell (kjør `opencode -m omniroute/<model>`)                           |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI-modus) + skriver ut VS Code-utvidelsesinnstillingene for å lime inn (OpenAI-kompatibel, Base URL** uten** `/v1`)            |
| Kilo kode   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Kode `kilocode.*` innstillinger — OpenAI-kompatibel, Base URL** med** `/v1`                                                      |
| Fortsette   | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** med** `/v1`, nøkkel via `${{ secrets.OMNIROUTE_API_KEY }}`                       |
| Cursor      | `omniroute setup-cursor`   | skriver ut trinnene i appen (Innstillinger → Modeller → Overstyr OpenAI Base URL** med** `/v1` + key + modell). Cursor config er kun ugjennomsiktig SQLite — chattepanel    |
| Roo kode    | `omniroute setup-roo`      | skriver en Roo import JSON (`~/.omniroute/roo-settings.json`) + setter `roo-cline.autoImportSettingsPath` + skriver ut UI trinn (OpenAI-kompatibel, Base URL** med** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` leverandør, `base_url`** med** `/v1`, nøkkel via `$OMNIROUTE_API_KEY`                                                        |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** med** `/v1`, nøkkel lest av Zed fra `$OMNIROUTE_API_KEY` (aldri skrevet)         |
| Gås         | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** uten** `/v1` + `GOOSE_MODEL`) + env oppskrift                                                      |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** uten** `/v1` + `model: openai/<id>`) + env oppskrift (`aider --message --yes`)                                                     |
| Qwen kode   | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` oppføring + `OMNIROUTE_API_KEY` i `~/.qwen/.env`                                                                         |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode har også en rikere** plugin** integrasjon: `omniroute setup opencode` (nå fjernbevisst via `--remote`) installerer `@omniroute/opencode-plugin`. `setup-opencode` er det lette openai-kompatible alternativet. API nøkkelen refereres via `{env:OMNIROUTE_API_KEY}` — aldri skrevet til disk.
>
> På OpenCode v2, bruk `@omniroute/opencode-plugin-v2` i stedet: samme katalog, annen lasterkontrakt. Den leser nøkkelen fra OpenCode eget legitimasjonslager når integrasjonen er tilkoblet, så en ekstern gateway trenger ingen nøkkel i `opencode.json` i det hele tatt.

---

## Administrere kontekster (bytt mellom servere)

EN** kontekst** er en lagret server (baseUrl + credential + scope). `omniroute connect` oppretter en og gjør den aktiv; fra da av retter kommandoer seg mot det. Administrer og bytt mellom dem med `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Bytt servere** —-kommandoer følger den aktive konteksten, bortsett fra [de som forblir på maskinen din](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Velg serveren for én kommando** uten å bytte. `--context` navngir en lagret server, `--base-url` tar hvilken som helst adresse, og `--api-key` er nøkkelen til å sende. De fungerer før og etter kommandoen:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Rekkefølgen er: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, den aktive konteksten. `launch`, `launch-codex`, `fcc-claude` og `setup-*`-kommandoene leser ikke `OMNIROUTE_BASE_URL`. I en kommando som også har `--port`, vinner `--base-url` og `--context` over seg.
- Påloggingsinformasjonen til en kontekst går bare til serveren for den konteksten.
- En tom verdi og en kontekst som ikke er lagret er feil, og ingen forespørsel sendes.
- En kommando som sender en endring til en annen server, eller ber deg bekrefte en, skriver først ut adressen på stderr: `Server: https://staging.example.com:20128`. `--quiet` skjuler det.
- Noen få kommandoer bruker et av disse navnene for noe annet. Etter `nodes add` er `--base-url` adressen til noden; etter `cost` viser `--api-key` bare nøkkelen med det navnet eller id. Før kommandoen velger begge fortsatt serveren og nøkkelen.

**Legg til en kontekst manuelt** (i stedet for `connect`), inspiser eller gi nytt navn:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Fjern en kontekst** — ber om bekreftelse; pass `--yes` for å hoppe over det (påkrevd for skript / ikke-interaktive skall, som ellers avvises trygt):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) kan ikke fjernes. Fjerning av den aktive konteksten faller tilbake til `default`. Tips: Hvis du fjerner en kontekst, mister du bare** lokale** lagret legitimasjon — tilbakekalle token på serveren med `omniroute tokens revoke <id>` for å faktisk drepe tilgang.

**Eksport / import** kontekster (f.eks. for å flytte dem mellom maskiner). Eksporter utelater legitimasjon som standard, inkludert legitimasjon som er lagret av reservefilen. Bruk `--include-secrets` eksplisitt når en bærbar sikkerhetskopiering er nødvendig:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` løser nøkkelringreferanser før eksport og mislykkes hvis noen referert legitimasjon ikke kan leses. `--no-secrets` har alltid forrang. Eksportfiler skrives atomisk med modus `0600`. Behandle en eksplisitt hemmeligbærende eksport som hemmelig materiale. På hodeløse systemer uten brukbar OS nøkkelring, faller CLI tilbake til `config.json` med modus `0600` og skriver ut en engangsadvarsel; en standard eksport forblir redigert i denne modusen.

---

## Rask ende-til-ende-kontroll

En livssyklus som kan kopieres og limes inn for å verifisere et eksternt oppsett fra bunnen av — koble til, opprett et
token med begrenset omfang, rut en kommando, bytt tilbake og rydd opp. Erstatt
`192.168.0.15` med serverens vertsnavn/IP-adresse (Tailscale, LAN eller en offentlig
`https://…`-URL).

```bash
# 1. Koble til (passord → admin-token, lagret som en kontekst som blir aktiv)
omniroute connect 192.168.0.15                 # eller: --key oma_live_xxxx  (uten passord)
omniroute contexts current                     # viser den eksterne serveren + omfang

# 2. Bruk den — administrasjonskommandoer kjøres nå mot den eksterne serveren
omniroute tokens create --name laptop --scope read   # opprett et token med snevrere omfang
omniroute tokens list                                 # maskert liste fra den eksterne serveren

# 3. Bytt frem og tilbake
omniroute contexts use default                 # → lokal
omniroute contexts use 192-168-0-15            # → ekstern igjen (navn fra `contexts list`)

# 4. Rydd opp. MERK: `contexts remove` sletter bare den LOKALE påloggingsinformasjonen —
#    den tilbakekaller IKKE tokenet på serveren. Tilbakekall det først på serversiden hvis du
#    faktisk vil oppheve tilgangen.
omniroute tokens revoke <id|prefix>            # opphever tilgangen på serveren
omniroute contexts remove 192-168-0-15 --yes   # fjern den lokale konteksten (selv om den er aktiv → går tilbake til default), uten spørsmål
```

> `--yes` gjør `contexts remove` ikke-interaktiv (påkrevd i skript/CI; uten
> dette avviser et ikke-interaktivt skall handlingen på en trygg måte i stedet for å bli hengende). Hvis den
> **aktive** konteksten fjernes, brukes `default` automatisk i stedet.

---

## Sikkerhetsmerknader

- Tokenet vises i klartekst én gang; bare SHA-256-hashen lagres permanent (på samme måte som API-nøkler).
- `omniroute connect` gjenbruker sperren mot brute-force-angrep ved innlogging samt revisjonsloggingen.
- Bruk helst HTTPS eller et Tailnet til transporten. En ren vertsadresse bruker som standard `http://`
  for å gjøre bruk på LAN/Tailscale enklere — oppgi en fullstendig `https://…`-URL for TLS.
- Den foretrukne lokale kontekstfilen er `~/.omniroute/config.json` (`chmod 600`)
  og inneholder bare en `credentialRef`; selve tokenet lagres i operativsystemets
  nøkkelring (`keytar`) og skrives aldri ut i logger. Hodeløse installasjoner uten en
  fungerende innebygd nøkkelring bruker den samme `0600`-filen som en eksplisitt reserveløsning og
  viser en advarsel én gang. Bruk `omniroute contexts migrate --yes` etter at du har installert en
  nøkkelringbackend.

---

## API-endepunkter (referanse)

| Metode | Rute                  | Autentisering              | Omfang                          |
| ------ | --------------------- | -------------------------- | ------------------------------- |
| POST   | `/api/cli/connect`    | passord; 2FA hvis aktivert | — (offentlig, passordbeskyttet) |
| GET    | `/api/cli/whoami`     | tilgangstoken              | read                            |
| GET    | `/api/cli/tokens`     | tilgangstoken              | admin                           |
| POST   | `/api/cli/tokens`     | tilgangstoken              | admin                           |
| DELETE | `/api/cli/tokens/:id` | tilgangstoken              | admin                           |

Se [openapi.yaml](../openapi.yaml) for fullstendige skjemaer.
