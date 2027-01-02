# Remote Mode (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Kör `omniroute` CLI på din bärbara dator medan OmniRoute själv körs någon annanstans (en VPS, en hemmaserver, en annan maskin på ditt Tailnet). Du loggar in en gång med `omniroute connect`, och från och med då — CLI kommandon riktade mot den fjärrservern. Ett fåtal kan bara agera på den maskin de kör på: se [Kommandon som finns kvar på din maskin](#commands-that-stay-on-your-machine).

Det finns inget andra verktyg att installera: fjärrläge är det vanliga `omniroute` CLI plus scoped** åtkomsttokens** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Så fungerar det

```
din bärbara dator                       OmniRoute på fjärrservern (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (lösenord → token)          │
│  kontext: vps      │ ───────────────►  │ utfärdar en omfångsbegränsad   │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ åtkomsttoken; varje hanterings- │
│ skriver konfigura- │ ◄───────────────  │ route kontrolleras mot dess    │
│ tioner LOKALT      │                   │ omfång                         │
└────────────────────┘                   └───────────────────────────────┘
```

- **Kontexter** lagrar en server vardera (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` byter aktiv server; `default` är lokal.
- **Åtkomsttoken** (`oma_live_…`) auktoriserar hanteringskommandon. De skiljer sig
  från API-nycklar för inferens (`sk-…`, som används för `/v1/chat/completions`).
- Endast SHA-256-hashen för en token lagras på serversidan. Klartexten visas
  **en gång**, när den skapas.

---

## Ansluter

### Med hanteringslösenordet (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Lösenordsflödet ger en** administration** token som standard (du håller lösenordet, så du har redan full kontroll). Downscope med `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Alternativ: `--port <p>` (när värden inte har någon), `--name <ctx>` (kontextnamn), `--scope read|write|admin`. En full URL är hedrad som den är: `omniroute connect https://omni.example.com`.

När servern har tvåfaktorsautentisering på instrumentpanelen aktiverad (Settings → Security), nekas bara lösenordet: CLI ber sedan om koden från autentiseringsappen (eller en återställningskod). Skicka den i förväg med `--totp <code>` för icke-interaktiv användning.

Lösenordsflödet följer instrumentpanelens inloggningspolicy. När OIDC är den enda inloggningssökvägen, eller inloggning med endast lösenordsnyckel är aktiverad, nekas `omniroute connect` med `403` på samma sätt som en inloggning för instrumentpanelens lösenord är; i endast lösenordsläge fungerar det fortfarande från själva värden. Använd en förgenererad token istället (nästa avsnitt).

### Med en förgenererad token

Generera en scoped token i instrumentpanelen (eller med `omniroute tokens create`) och klistra in den — inget lösenord behövs:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI validerar det via `GET /api/cli/whoami` och sparar det som det aktiva sammanhanget.

---

## Omfattningar

Tre nivåer, hierarkiska (`admin ⊃ write ⊃ read`):

| Omfattning | Kan göra                                                                             |
| ---------- | ------------------------------------------------------------------------------------ |
| `read`     | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`            |
| `write`    | läsa**+** configure/apply — `setup-codex`, `config set`, combos                      |
| `admin`    | skriva**+** hantera — `tokens` CRUD, lägg till leverantörer, tjänster, policy, oauth |

Servern härleder omfattningen varje rutt kräver från HTTP-metoden (`GET` → read, mutations → write) plus en administratörstillståndslista för känsliga ytor (`/api/cli/tokens`, `/api/providers` och `/api/provider-nodes` mutationer, `/api/oauth`, `/api/services`, …). Se [Hanteringsautentisering](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). En token med otillräckligt omfattning får `403` med ett tydligt budskap.

> Rutter som skapar processer (`/api/services/*`, `/api/mcp/*`, …) stannar** endast loopback** — en fjärrtoken kan aldrig nå dem, oavsett omfattning.

---

## Kommandon som stannar på din maskin

Dessa kommandon fungerar på databasen, filerna eller processerna på maskinen de körs på:

| Kommando                                                                                                                                                           | För fjärrservern, använd                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` når det för en kompatibel nod) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                    |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                       |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                      |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                           |
| `status`                                                                                                                                                           | `health`                                                              |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | samma kommando, på den maskinen                                       |

När du namnger en fjärrserver med `--context` eller `--base-url` stoppas de, ändrar ingenting och skriver ut kommandot att använda istället. När det bara kommer från det aktiva sammanhanget eller från miljön, stoppar även `keys add`, `keys list`, `keys remove` och `providers rotate` ; de andra agerar på din maskin och säger det.

kommandona `keys add`, `keys list`, `keys remove`, `providers rotate` och `combo` vänder sig till din maskins databas endast när målet är din maskins egen server och den servern är avstängd. De tre `keys`-kommandona gör det också när den servern inte har den rutt de behöver. Din maskins egen server betyder en loopback-adress på `PORT` (standard `20128`), `DASHBOARD_PORT` eller `API_PORT`. Alla andra loopback-portar kan vara en tunnel till en fjärrserver, så den räknas som en. En tunnel på en av din maskins egna portar kan inte skiljas åt: stäng den innan du kör dessa kommandon.

Om du ändrar `PORT` efter att ha sparat en kontext, behåller `default` kontexten den gamla porten och räknas också som en fjärrserver. Spara ett sammanhang med den nya porten och växla till den:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Ansluta Antigravity vid en fjärrinstallation

Antigravity använder Googles samtyckesskärm för firstparty/nativeapp. Google
släpper endast auktoriseringskoden när **loopback-omdirigeringen**
(`http://127.0.0.1:<port>/callback`) är **nåbar från webbläsaren som
godkänner inloggningen**. Vid en fjärrinstallation på en VPS finns denna loopback
på servern, inte på din dator, så samtyckesskärmen **hänger sig för alltid och
skickar aldrig någon kod** — den vanliga reservlösningen ”klistra in callback-URL:en”
har inget att klistra in. (Detta är en begränsning hos Google: samma låsning inträffar
i alla proxyservrar som använder den medföljande Antigravity-skrivbordsklienten,
inte bara OmniRoute.)

Kontrollpanelen upptäcker detta innan du fastnar: om du öppnar **Leverantörer → Antigravity →
Anslut** från en adress som inte är localhost ersätts det allmänna meddelandet
”kopiera callback-URL:en” med de två lösningarna nedan, båda med din värd och port
redan ifyllda. (En LAN-adress räknas — `192.168.x.x` är inte localhost vad gäller
denna callback.)

Det finns två sätt som stöds för att ansluta Antigravity till en fjärransluten OmniRoute.

### Alternativ A — lokal inloggningshjälpare (rekommenderas)

Kör OAuth på **din egen dator**, där `127.0.0.1` är nåbar. Hjälpprogrammet
kommunicerar direkt med Google, så samtycket kan slutföras där kontrollpanelens
version inte kan göra det.

**Om du redan är ansluten** (`omniroute connect <host>`) behöver du inte kopiera
något — hjälpprogrammet levererar autentiseringsuppgiften till installationen åt dig:

```bash
# På din LOKALA dator (kräver Node.js + en webbläsare):
omniroute connect 192.168.0.15        # en gång — skapar en kontexttoken med administratörsbehörighet
npx omniroute login antigravity
#   ↳ öppnar Googles samtycke, fångar callback-anropet på en lokal loopback-port,
#     växlar in det och skickar autentiseringsuppgiften med POST till den aktiva kontexten:
#
#   Antigravity anslöts på http://192.168.0.15:20128 (anslutning abc123).
#   Inget att klistra in — du kan stänga den här terminalen.
```

Överföringen sker automatiskt när den aktiva kontexten pekar på en annan
dator. Framtvinga beteendet åt endera hållet med `--push` / `--no-push`, eller rikta
överföringen mot en viss kontext med `--context <name>`.

**Om din dator inte kan nå VPS:en** (brandvägg, ingen SSH, fysiskt isolerad
arbetsstation) fungerar hjälpprogrammet ändå — det _behöver_ bara Google. Använd
`--no-push`, eller låt helt enkelt överföringen misslyckas: då skrivs blobben ut
i stället för att en auktorisering som du redan har slutfört kasseras.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Gå sedan till den **fjärranslutna** kontrollpanelen: **Leverantörer → Antigravity → Anslut**,
och klistra in `omniroute-cred-v1.…`-blobben i fältet **Steg 2** (det accepterar
antingen en callback-URL eller en autentiseringsblobb). OmniRoute avkodar den,
kör Cloud Code-introduktionen på serversidan och sparar anslutningen.

> Blobben innehåller en uppdateringstoken — behandla den som ett lösenord. Vid
> överföring skickas den en gång via kontextens autentiserade anslutning; vid
> inklistring skickas den via kontrollpanelens anslutning. I båda fallen lagras
> den krypterad, och efter en lyckad överföring skrivs den aldrig ut i terminalen.

Flaggor: `--no-browser` (skriv ut URL:en i stället för att öppna den automatiskt),
`--port <n>` (lås loopback-porten), `--timeout <ms>`, `--push` / `--no-push`
(åsidosätt den automatiska leveransen), `--context <name>` (rikta mot en viss
kontext).

### Alternativ B — lokal vidarebefordring via SSH-tunnel

Om du har SSH-åtkomst till VPS:en kan du vidarebefordra kontrollpanelens port så
att loopback-anropet dirigeras tillbaka till servern genom tunneln:

```bash
# På din LOKALA dator:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# öppna sedan http://localhost:20128 i din LOKALA webbläsare och anslut Antigravity
# som vanligt — omdirigeringen till 127.0.0.1:20128/callback når nu VPS:en via SSH.
```

Eftersom du når kontrollpanelen som `localhost:20128` slutförs Googles samtycke
och callback-anropet levereras till servern genom samma tunnel — ingen blobb
behövs. Håll tunneln öppen tills anslutningen visas som aktiv.

Till skillnad från leverantörerna med fast loopback nedan **räcker en enda
vidarebefordring** här: Antigravity-callbacken använder själva kontrollpanelsporten,
så det finns ingen andra leverantörsspecifik port som behöver tunnlas.

> Ett helt headless-alternativ (utan hjälpprogram och utan tunnel) är att konfigurera
> dina **egna** OAuth-webbautentiseringsuppgifter för Google + en offentlig bas-URL;
> se leverantörens OAuth-miljövariabler. De två alternativen ovan kräver ingen
> ytterligare Google-konfiguration.

---

## Ansluta Codex / Grok på en fjärrinstallation (leverantörer med fast loopback)

Codex, xAI (`xai-oauth`) och Grok CLI (`grok-cli`) registrerar en** fast** loopback `redirect_uri` med deras uppströms OAuth app. OmniRoute kan inte ändra det — leverantören skickar alltid webbläsaren tillbaka till samma hårdkodade adress:

| Leverantör  | Fast återuppringning som leverantören omdirigerar till |
| ----------- | ------------------------------------------------------ |
| `codex`     | `http://localhost:1455/auth/callback`                  |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                      |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                      |

`localhost` där betyder** maskinen som kör webbläsaren** , medan OmniRoute PKCE callback-server lyssnar på** serverns** loopback. Öppna instrumentpanelen på en LAN adress som `http://192.168.0.15:20128` och de två möts aldrig: auktoriseringskoden levereras till din egen bärbara dators `localhost:1455`, där ingenting lyssnar, och leverantören misslyckas med inloggningen utan att upptäcka ett fel.

Instrumentpanelen upptäcker detta innan popup-fönstret öppnas och visar tunnelkommandot istället för att låta inloggningen misslyckas tyst (#8046).

### Fixa — framåt** både** hamnar

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Två vidarebefordran krävs, och vidarebefordran misslyckas fortfarande:

- **`20128`** (dashboard-porten) gör ursprunget till true-localhost, vilket är det som gör att OmniRoute överhuvudtaget startar PKCE återuppringningsservern — ett LAN origin når aldrig den grenen.
- **`1455`** (leverantörens fasta återuppringningsport) är dit webbläsaren skickas tillbaka till; den måste gå igenom till serverns loopback.

Byt ut `1455` mot `56121`/`56122` när du ansluter xAI eller Grok CLI, och `20128` mot din faktiska instrumentpanelport. Håll tunneln öppen tills anslutningen visas som aktiv.

> **Ingen SSH åtkomst?** Codex och Grok CLI accepterar också en inklistrad token — the** Klistra in API Key** /** Importera auth.json** fliken i anslutningsdialogrutan. Den sökvägen har ingen återuppringning, så den fungerar från vilket ursprung som helst. Codex accepterar dessutom en blottad access-token eller en `~/.codex/auth.json` session blob. En ogenomskinlig Codex personlig åtkomsttoken (`at-...`) går i** Tillgångstoken** flik. Kontot kontrolleras innan token sparas. Token har en begränsad livslängd och bör roteras, även när emittenten inte erbjuder något utgångsdatum. Att ta bort den lokala anslutningen återkallar inte uppströmstoken. Återkalla det på <https://chatgpt.com/admin/access-tokens>. Detta är kompatibilitet med en officiell referens för en pålitlig privat distribution, inte en rekommendation. Den dedikerade sidan med åtkomsttoken beskriver för närvarande Business- och Enterprise-arbetsytor; de generiska Codex autentiseringsdokumenten beskriver fortfarande Enterprise.

---

## Hantera tokens

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ visar hemligheten EN gång — kopiera den nu
omniroute tokens list                 # maskerad: id, namn, scope, prefix, status, utgång
omniroute tokens revoke <id|prefix>   # återkalla omedelbart
omniroute tokens scopes               # förklarar de tre scopen
```

`tokens`-kommandon kräver en **admin**-inloggningsuppgift. Du kan också hantera tokens i dashboarden under **Inställningar → Åtkomsttokens** (skapa, återkalla, kopiera en gång).

En token kan aldrig utfärdas med mer behörighet än dess skapare har. En `admin`-token kan endast skapas av operatören: dashboardsessionen, den lokala CLI:n på servern själv, eller `omniroute connect` med lösenordet. Maskinella inloggningsuppgifter (en `admin`-åtkomsttoken eller en API-nyckel med scopet `manage`/`admin`) kan bara utfärda `write`- och `read`-tokens. Om de begär `--scope admin` returneras `403`. Att stänga av inloggningen öppnar inte för utfärdande: en åtkomsttoken med vilket scope som helst är en inloggningsuppgift som de alltid autentiserade rutterna accepterar, så ett anonymt anrop får `401` för varje scope.

---

## Konfigurera en kodande CLI från fjärrkatalogen

`omniroute configure` läser** aktiva servern** levande modellkatalog och skriver en konfiguration på** din** maskin.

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

Väljaren behåller endast modellen IDs (aldrig URLs eller referenser) i den lokala `model-preferences.json` filen, omfångad av kontext och CLI mål. Favoriter visas före de senaste valen; använd `--unfavorite` för att ta bort en vald modell från den context/target listan.

Den skrivna profilen refererar till slutledningsnyckeln av env var (`OMNIROUTE_API_KEY`) — hemligheten skrivs aldrig till disk. För engångsbas Codex inställningen ( `[model_providers.omniroute]` blocket), se [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Starta en CLI mot fjärrkontrollen (ingen konfiguration skriven)

`omniroute run <target>` hedrar också det aktiva sammanhanget: fjärrbasen URL och kontextreferenserna injiceras endast i den skapade processen.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Mål: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (enda källa: `bin/cli/cli-manifest.mjs`). Qwen och Gemini körs med ett tillfälligt isolerat hem som tas bort vid utgång, så lanseringen rör aldrig — eller läcker in i — din personliga verktygskonfiguration.

### Per-CLI-inställningskommandon

Varje CLI som stöds har ett fjärrmedvetet installationskommando (alla respekterar det aktiva sammanhanget, eller `--remote <url> --api-key <key>`). Ett verktyg behöver en API nyckel, eftersom en åtkomsttoken inte är för modeller. Kommandona som sparar en nyckel i verktygets inställningar tar det första av dessa som finns: `--api-key`, API-nyckeln sparad i sammanhanget, `OMNIROUTE_API_KEY`.

| CLI         | Kommando                   | Vad den skriver                                                                                                                                                          |
| ----------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` profiler (per modell)                                                                                                                      |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (per modell)                                                                                                                   |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — den `omniroute` openai-kompatibla leverantören med varje katalogmodell (kör `opencode -m omniroute/<model>`)                        |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI läge) + skriver ut VS kodens tilläggsinställningar för att klistra in (OpenAI-kompatibel, Base URL** utan** `/v1`)       |
| Kilokod     | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Kod `kilocode.*` inställningar — OpenAI-kompatibel, Base URL** med** `/v1`                                                    |
| Fortsätta   | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** med** `/v1`, nyckel via `${{ secrets.OMNIROUTE_API_KEY }}`                    |
| Cursor      | `omniroute setup-cursor`   | skriver ut stegen i appen (Inställningar → Modeller → Åsidosätt OpenAI Base URL** med** `/v1` + key + modell). Cursor config är endast ogenomskinlig SQLite — chattpanel |
| Roo kod     | `omniroute setup-roo`      | skriver en Roo import JSON (`~/.omniroute/roo-settings.json`) + set `roo-cline.autoImportSettingsPath` + skriver ut UI steg (OpenAI-kompatibel, Base URL** med** `/v1`)  |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` leverantör, `base_url`** med** `/v1`, nyckel via `$OMNIROUTE_API_KEY`                                                     |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** med** `/v1`, nyckel läst av Zed från `$OMNIROUTE_API_KEY` (aldrig skriven)    |
| Gås         | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** utan** `/v1` + `GOOSE_MODEL`) + env recept                                                      |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** utan** `/v1` + `model: openai/<id>`) + env recept (`aider --message --yes`)                                                     |
| Qwen kod    | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` post + `OMNIROUTE_API_KEY` i `~/.qwen/.env`                                                                           |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode har också en rikare** plugin** integration: `omniroute setup opencode` (nu fjärrmedveten via `--remote`) installerar `@omniroute/opencode-plugin`. `setup-opencode` är det lätta openai-kompatibla alternativet. API-nyckeln refereras via `{env:OMNIROUTE_API_KEY}` — som aldrig skrivits till disk.
>
> På OpenCode v2, använd `@omniroute/opencode-plugin-v2` istället: samma katalog, annat lastarkontrakt. Den läser nyckeln från OpenCode eget inloggningslager när integrationen är ansluten, så en fjärrgateway behöver ingen nyckel i `opencode.json` alls.

---

## Hantera sammanhang (växla mellan servrar)

A** sammanhang** är en sparad server (baseUrl + credential + scope). `omniroute connect` skapar en och gör den aktiv; från och med då kommandon riktar sig mot det. Hantera och växla mellan dem med `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Byt server** —-kommandon följer det aktiva sammanhanget, förutom de [som stannar på din maskin](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Välj servern för ett kommando** utan att byta. `--context` namnger en sparad server, `--base-url` tar vilken adress som helst och `--api-key` är nyckeln att skicka. De fungerar före och efter kommandot:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Ordningen är: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, det aktiva sammanhanget. `launch`, `launch-codex`, `fcc-claude` och `setup-*`-kommandona läser inte `OMNIROUTE_BASE_URL`. I ett kommando som också har `--port` vinner `--base-url` och `--context` över sig.
- Autentiseringsuppgifterna för ett sammanhang går bara till servern för det sammanhanget.
- Ett tomt värde och ett sammanhang som inte sparas är fel, och ingen begäran skickas.
- Ett kommando som skickar en ändring till en annan server, eller ber dig bekräfta en, skriver först ut adressen på stderr: `Server: https://staging.example.com:20128`. `--quiet` döljer det.
- Några kommandon använder ett av dessa namn för något annat. Efter `nodes add` är `--base-url` adressen till noden; efter `cost` visar `--api-key` endast nyckeln med det namnet eller id. Innan kommandot väljer båda fortfarande servern och nyckeln.

**Lägg till ett sammanhang manuellt** (istället för `connect`), inspektera eller byt namn på:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Ta bort ett sammanhang** — frågar efter bekräftelse; skicka `--yes` för att hoppa över det (krävs för skript / icke-interaktiva skal, som annars avvisar säkert):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) kan inte tas bort. Att ta bort det aktiva sammanhanget faller tillbaka till `default`. Tips: om du tar bort ett sammanhang försvinner bara** lokal** sparade referenser — återkallar token på servern med `omniroute tokens revoke <id>` för att faktiskt döda åtkomst.

**Exportera / importera** sammanhang (t.ex. för att flytta dem mellan maskiner). Exporter utelämnar autentiseringsuppgifter som standard, inklusive autentiseringsuppgifter som lagras av reservfilen. Använd `--include-secrets` uttryckligen när en bärbar säkerhetskopia med autentiseringsuppgifter behövs:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` löser nyckelringsreferenser före export och misslyckas om någon refererad referens inte kan läsas. `--no-secrets` har alltid företräde. Exportfiler skrivs atomiskt med mode `0600`. Behandla en explicit hemlighetsbärande export som hemligt material. På huvudlösa system utan en användbar OS nyckelring, faller CLI tillbaka till `config.json` med läge `0600` och skriver ut en engångsvarning; en standardexport förblir redigerad i detta läge.

---

## Snabb kontroll från början till slut

En livscykel som kan kopieras och klistras in för att verifiera en fjärrkonfiguration från grunden — anslut, utfärda en
token med begränsad omfattning, dirigera ett kommando, växla tillbaka och städa upp. Ersätt
`192.168.0.15` med serverns värdnamn/IP-adress (Tailscale, LAN eller en offentlig
`https://…`-URL).

```bash
# 1. Anslut (lösenord → admin-token, sparad som en kontext som blir aktiv)
omniroute connect 192.168.0.15                 # eller: --key oma_live_xxxx  (inget lösenord)
omniroute contexts current                     # visar fjärrservern + omfattning

# 2. Använd den — administrationskommandon körs nu mot fjärrservern
omniroute tokens create --name laptop --scope read   # utfärda en token med snävare omfattning
omniroute tokens list                                 # maskerad lista från fjärrservern

# 3. Växla fram och tillbaka
omniroute contexts use default                 # → lokal
omniroute contexts use 192-168-0-15            # → fjärrservern igen (namn från `contexts list`)

# 4. Städa upp. OBS! `contexts remove` raderar endast den LOKALA autentiseringsuppgiften —
#    det återkallar INTE token på servern. Återkalla den först på serversidan om du
#    faktiskt vill stänga av åtkomsten.
omniroute tokens revoke <id|prefix>            # stänger av åtkomsten på servern
omniroute contexts remove 192-168-0-15 --yes   # ta bort den lokala kontexten (även om den är aktiv → återgår till default), ingen bekräftelse
```

> `--yes` gör `contexts remove` icke-interaktivt (krävs i skript/CI; utan
> det avböjer ett icke-interaktivt skal på ett säkert sätt i stället för att hänga sig). Om den
> **aktiva** kontexten tas bort sker automatiskt en återgång till `default`.

---

## Säkerhetsanteckningar

- Tokenens klartext visas en gång; endast SHA-256-hashen sparas (på samma sätt som för API-nycklar).
- `omniroute connect` återanvänder spärren mot råstyrkeattacker vid inloggning samt granskningsloggningen.
- Använd helst HTTPS eller ett Tailnet för transporten; enbart ett värdnamn använder som standard `http://`
  för smidig användning via LAN/Tailscale — ange en fullständig `https://…`-URL för TLS.
- Den föredragna lokala kontextfilen är `~/.omniroute/config.json` (`chmod 600`)
  och innehåller endast en `credentialRef`; själva token lagras i operativsystemets
  nyckelring (`keytar`) och skrivs aldrig ut i loggar. Headless-installationer utan en
  fungerande inbyggd nyckelring använder samma `0600`-fil som en uttrycklig reservlösning och
  avger en varning en gång. Använd `omniroute contexts migrate --yes` efter att ha installerat en
  backend för nyckelringen.

---

## API-slutpunkter (referens)

| Metod  | Sökväg                | Autentisering              | Omfattning                      |
| ------ | --------------------- | -------------------------- | ------------------------------- |
| POST   | `/api/cli/connect`    | lösenord; 2FA om aktiverat | — (offentlig, lösenordsskyddad) |
| GET    | `/api/cli/whoami`     | åtkomsttoken               | read                            |
| GET    | `/api/cli/tokens`     | åtkomsttoken               | admin                           |
| POST   | `/api/cli/tokens`     | åtkomsttoken               | admin                           |
| DELETE | `/api/cli/tokens/:id` | åtkomsttoken               | admin                           |

Se [openapi.yaml](../openapi.yaml) för fullständiga scheman.
