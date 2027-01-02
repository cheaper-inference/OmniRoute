# Remote Mode (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Voer de `omniroute` CLI uit op uw laptop terwijl OmniRoute zelf ergens anders draait (een VPS, een thuisserver, een andere machine op uw Tailnet). Je logt één keer in met `omniroute connect` en vanaf dat moment richten CLI-opdrachten zich op die externe server —, dezelfde opdrachten, dezelfde uitvoer, alleen uitgevoerd tegen de externe server. Enkelen kunnen alleen actie ondernemen op de machine waarop ze draaien: zie [Commando's die op je machine blijven staan](#commands-that-stay-on-your-machine).

Er is geen tweede tool om te installeren: de externe modus is de reguliere `omniroute` CLI plus scoped** toegangstokens** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Hoe het werkt

```
je laptop                                externe OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute-CLI      │  POST /api/cli/connect  (wachtwoord → token)       │
│  context: vps      │ ───────────────►  │ maakt een toegangstoken met    │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ bereik; elke beheerroute wordt │
│ schrijft configs   │ ◄───────────────  │ getoetst aan het tokenbereik   │
│ LOKAAL             │                   └───────────────────────────────┘
└────────────────────┘
```

- **Contexten** slaan elk één server op (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` wisselt van actieve server; `default` is lokaal.
- **Toegangstokens** (`oma_live_…`) autoriseren beheeropdrachten. Ze verschillen
  van API-sleutels voor inferentie (`sk-…`, gebruikt voor `/v1/chat/completions`).
- Alleen de SHA-256-hash van een token wordt op de server opgeslagen. De platte tekst
  wordt bij het aanmaken **één keer** getoond.

---

## Verbinden

### Met het beheerwachtwoord (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

De wachtwoordstroom munt een** beheerder** token standaard (u bezit het wachtwoord, dus u heeft al volledige controle). Downscope met `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Opties: `--port <p>` (als de host er geen heeft), `--name <ctx>` (contextnaam), `--scope read|write|admin`. Een volledige URL wordt gehonoreerd zoals hij is: `omniroute connect https://omni.example.com`.

Wanneer op de server dashboard tweefactorauthenticatie is ingeschakeld (Instellingen → Beveiliging), wordt alleen het wachtwoord geweigerd: de CLI vraagt vervolgens om de code van de authenticator-app (of een herstelcode). Geef het vooraf door met `--totp <code>` voor niet-interactief gebruik.

De wachtwoordstroom volgt het aanmeldingsbeleid van het dashboard. Wanneer OIDC het enige aanmeldingspad is, of inloggen met alleen een wachtwoord is ingeschakeld, wordt `omniroute connect` geweigerd met `403` op dezelfde manier als inloggen met een dashboardwachtwoord; in de modus met alleen een sleutel werkt het nog steeds vanaf de host zelf. Gebruik in plaats daarvan een vooraf gegenereerd token (volgende sectie).

### Met een vooraf gegenereerd token

Genereer een scoped token in het dashboard (of met `omniroute tokens create`) en plak het — geen wachtwoord nodig:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

De CLI valideert het via `GET /api/cli/whoami` en slaat het op als de actieve context.

---

## Bereik

Drie niveaus, hiërarchisch (`admin ⊃ write ⊃ read`):

| Domein  | Kan doen                                                                           |
| ------- | ---------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`          |
| `write` | lezen**+** configure/apply — `setup-codex`, `config set`, combo's                  |
| `admin` | schrijven**+** beheer — `tokens` CRUD, voeg providers, services, beleid, oauth toe |

De server leidt de reikwijdte af die elke route nodig heeft uit de HTTP methode (`GET` → read, Mutations → write) plus een beheerderslijst voor gevoelige oppervlakken (`/api/cli/tokens`, `/api/providers` en `/api/provider-nodes` Mutations, `/api/oauth`, `/api/services`, ...). Zie [Beheerauthenticatie](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Een token met onvoldoende bereik krijgt `403` met een duidelijke boodschap.

> Routes die processen voortbrengen (`/api/services/*`, `/api/mcp/*`, …) blijven** alleen loopback** — een token op afstand kan ze nooit bereiken, ongeacht de reikwijdte.

---

## Commando's die op uw machine blijven staan

Deze opdrachten werken op de database, de bestanden of de processen van de machine waarop ze draaien:

| Commando                                                                                                                                                           | Gebruik voor de externe server                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` bereikt het wel voor een compatibel knooppunt) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                                    |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                                       |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                                      |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                                           |
| `status`                                                                                                                                                           | `health`                                                                              |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | dezelfde opdracht, op die machine                                                     |

Wanneer u een externe server een naam geeft met `--context` of `--base-url`, stoppen ze, veranderen niets en printen ze de opdracht die in plaats daarvan moet worden gebruikt. Als het alleen uit de actieve context of uit de omgeving komt, stoppen `keys add`, `keys list`, `keys remove` en `providers rotate` ook; de anderen handelen op uw machine en zeggen dat.

`keys add`, `keys list`, `keys remove`, `providers rotate` en de `combo`-opdrachten keren alleen naar de database van uw machine als het doel de eigen server van uw machine is en die server is uitgeschakeld. De drie `keys`-opdrachten doen dit ook als die server niet de route heeft die hij nodig heeft. De eigen server van uw machine betekent een loopback-adres op `PORT` (standaard `20128`), `DASHBOARD_PORT` of `API_PORT`. Elke andere loopback-poort kan een tunnel naar een externe server zijn, dus deze telt als één. Een tunnel op een van de eigen poorten van uw machine kan niet van elkaar worden onderscheiden: sluit deze voordat u deze opdrachten uitvoert.

Als u `PORT` wijzigt nadat u een context hebt opgeslagen, behoudt de `default` context de oude poort en telt deze ook als een externe server. Sla een context op met de nieuwe poort en schakel ernaar:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Antigravity verbinden met een externe installatie

Antigravity gebruikt het first-party/nativeapp-toestemmingsscherm van Google. Google geeft
de autorisatiecode pas vrij wanneer de **loopback-omleiding**
(`http://127.0.0.1:<port>/callback`) **bereikbaar is vanuit de browser die
de aanmelding goedkeurt**. Bij een installatie op een externe VPS bevindt die loopback zich op de
server, niet op jouw machine, waardoor het toestemmingsscherm **oneindig blijft hangen en nooit
een code afgeeft** — bij de gebruikelijke terugvaloptie ‘plak de callback-URL’ valt er niets te
plakken. (Dit is een beperking van Google: hetzelfde probleem treedt op in elke proxy
die de meegeleverde Antigravity-desktopclient gebruikt, niet alleen in OmniRoute.)

Het dashboard detecteert dit voordat je vastloopt: wanneer je **Providers → Antigravity →
Connect** opent vanaf een adres dat geen localhost is, wordt de algemene melding ‘kopieer de callback-URL’
vervangen door de twee onderstaande oplossingen, waarbij je host en poort al zijn ingevuld.
(Een LAN-adres telt ook — voor deze callback wordt `192.168.x.x` niet als localhost
beschouwd.)

Er zijn twee ondersteunde manieren om Antigravity met een externe OmniRoute te verbinden.

### Optie A — lokale aanmeldhulp (aanbevolen)

Voer OAuth uit op **je eigen computer**, waar `127.0.0.1` bereikbaar is. De hulp
communiceert rechtstreeks met Google, zodat het toestemmingsproces wordt voltooid waar dat met de versie
van het dashboard niet lukt.

**Als je al verbonden bent** (`omniroute connect <host>`), hoef je niets te
kopiëren — de hulp levert de referentie voor jou aan die installatie:

```bash
# Op je LOKALE machine (vereist Node.js + een browser):
omniroute connect 192.168.0.15        # eenmalig — maakt een contexttoken met beheerdersbereik aan
npx omniroute login antigravity
#   ↳ opent het Google-toestemmingsscherm, onderschept de callback op een lokale loopback-poort,
#     wisselt deze in en verstuurt de referentie via POST naar de actieve context:
#
#   Antigravity verbonden op http://192.168.0.15:20128 (verbinding abc123).
#   Je hoeft niets te plakken — je kunt deze terminal sluiten.
```

De verzending vindt automatisch plaats wanneer de actieve context naar een andere
machine verwijst. Dwing deze in beide richtingen af met `--push` / `--no-push`, of richt je op een specifieke
context met `--context <name>`.

**Als je machine de VPS niet kan bereiken** (door een firewall, geen SSH, een fysiek geïsoleerde werkplek), werkt de
hulp nog steeds — deze heeft alleen Google _nodig_. Gebruik `--no-push`, of laat het
verzenden simpelweg mislukken: er wordt dan teruggevallen op het afdrukken van de blob, in plaats van een
autorisatie die je al hebt voltooid weg te gooien.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Ga vervolgens in het **externe** dashboard naar **Providers → Antigravity → Connect** en plak
de `omniroute-cred-v1.…`-blob in het veld bij **Step 2** (dit accepteert zowel een
callback-URL als een referentieblob). OmniRoute decodeert deze, voert de Cloud Code-
onboarding aan de serverzijde uit en slaat de verbinding permanent op.

> De blob bevat een vernieuwingstoken — behandel dit als een wachtwoord. Bij verzending
> wordt het eenmaal via de geverifieerde verbinding van je context verstuurd; bij plakken gebeurt dat via
> je dashboardverbinding. In beide gevallen wordt het versleuteld opgeslagen en bij een
> geslaagde verzending wordt het nooit in je terminal afgedrukt.

Opties: `--no-browser` (druk de URL af in plaats van deze automatisch te openen), `--port <n>`
(zet de loopback-poort vast), `--timeout <ms>`, `--push` / `--no-push` (overschrijf de
automatische levering), `--context <name>` (richt je op een specifieke context).

### Optie B — lokale SSH-forwardingtunnel

Als je SSH-toegang tot de VPS hebt, forward je de dashboardpoort zodat de
loopback-callback via de tunnel terug naar de server wordt geleid:

```bash
# Op je LOKALE machine:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# open vervolgens http://localhost:20128 in je LOKALE browser en verbind Antigravity
# op de gebruikelijke manier — de omleiding naar 127.0.0.1:20128/callback bereikt de VPS nu via SSH.
```

Omdat je het dashboard via `localhost:20128` bereikt, wordt het Google-toestemmingsproces
voltooid en wordt de callback via dezelfde tunnel aan de server geleverd —
zonder dat een blob nodig is. Houd de tunnel open totdat de verbinding als actief wordt weergegeven.

In tegenstelling tot de onderstaande providers met een vaste loopback is **één forward voldoende**:
de callback van Antigravity gebruikt de dashboardpoort zelf, zodat er geen tweede
providerspecifieke poort via een tunnel hoeft te worden geleid.

> Een volledig headless alternatief (zonder hulp en zonder tunnel) is om je **eigen**
> Google OAuth-webreferenties plus een openbare basis-URL te configureren; raadpleeg de OAuth-
> omgevingsvariabelen van de provider. Voor de twee bovenstaande opties is geen aanvullende Google-configuratie nodig.

---

## Codex / Grok verbinden op een externe installatie (providers met vaste loopback)

Codex, xAI (`xai-oauth`) en Grok CLI (`grok-cli`) registreren een** vast** loopback `redirect_uri` met hun upstream OAuth app. OmniRoute kan het niet wijzigen — de provider stuurt de browser altijd terug naar hetzelfde hardgecodeerde adres:

| Aanbieder   | Probleem opgelost met terugbellen waar de provider naar doorverwijst |
| ----------- | -------------------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                                |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                                    |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                                    |

`localhost` betekent** de machine waarop de browser draait** , terwijl de PKCE callback-server van OmniRoute luistert op de** server** terugloop. Open het dashboard op een LAN adres zoals `http://192.168.0.15:20128` en de twee ontmoeten elkaar nooit: de autorisatiecode wordt afgeleverd op `localhost:1455` van je eigen laptop, waar niets luistert, en de provider mislukt de aanmelding zonder dat er een fout optreedt.

Het dashboard detecteert dit voordat de pop-up wordt geopend en toont het tunnelcommando in plaats van het inloggen stil te laten mislukken (#8046).

### Fix — vooruit** beide** havens

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Er zijn twee forwards nodig, en het doorsturen van slechts één mislukt nog steeds:

- **`20128`** (de dashboardpoort) maakt de oorsprong true-localhost, wat ervoor zorgt dat OmniRoute de PKCE callback-server überhaupt start — een LAN oorsprong bereikt die branch nooit.
- **`1455`** (de vaste terugbelpoort van de provider) is waar de browser naartoe wordt teruggestuurd; het moet doortunnelen naar de loopback van de server.

Verwissel `1455` voor `56121`/`56122` bij het aansluiten xAI of Grok CLI, en `20128` voor uw daadwerkelijke dashboardpoort. Houd de tunnel open totdat de verbinding actief wordt weergegeven.

> **Geen SSH-toegang?** Codex en Grok CLI accepteren ook een geplakt token — the** Plak de API sleutel** /** auth.json importeren** tabblad in het verbindingsdialoogvenster. Dat pad heeft geen loopback-callback, dus het werkt vanaf elke oorsprong. Codex accepteert bovendien een kaal toegangstoken of een `~/.codex/auth.json` sessieblob. Een ondoorzichtig Codex persoonlijk toegangstoken (`at-...`) gaat in de** Toegangstoken** tabblad. Het account wordt gecontroleerd voordat het token wordt opgeslagen. Het token heeft een beperkte levensduur en moet worden gerouleerd, zelfs als de uitgever geen vervaldatum aanbiedt. Als u de lokale verbinding verwijdert, wordt het upstream-token niet ingetrokken. Trek het in op <https://chatgpt.com/admin/access-tokens>. Dit is compatibiliteit met een officiële referentie voor een vertrouwde privé-implementatie, geen goedkeuring. De speciale toegangstokenpagina beschrijft momenteel Business- en Enterprise-werkruimten; de generieke Codex authenticatiedocumenten beschrijven nog steeds Enterprise.

---

## Tokens beheren

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ toont het geheim maar ÉÉN keer: kopieer het nu
omniroute tokens list                 # gemaskeerd: id, naam, scope, prefix, status, vervaldatum
omniroute tokens revoke <id|prefix>   # direct intrekken
omniroute tokens scopes               # legt de drie scopes uit
```

Voor de `tokens`-opdrachten is een **admin**-credential nodig. Je kunt tokens ook beheren in het dashboard, onder **Instellingen → Toegangstokens** (aanmaken, intrekken, eenmalig kopiëren).

Een token kan nooit worden aangemaakt met meer rechten dan de maker heeft. Een `admin`-token kan alleen door de operator worden aangemaakt: de dashboardsessie, de lokale CLI op de server zelf, of `omniroute connect` met het wachtwoord. Machinecredentials (een `admin`-toegangstoken, of een API-sleutel met scope `manage`/`admin`) kunnen alleen `write`- en `read`-tokens aanmaken; `--scope admin` vragen levert `403` op. Het uitschakelen van aanmelding opent het aanmaken niet: een toegangstoken met elke scope is een credential die de altijd geauthenticeerde routes accepteren, dus een anonieme aanroep krijgt bij elke scope `401`.

---

## Een CLI configureren vanuit de externe catalogus

`omniroute configure` leest de** actieve server** live modelcatalogus en schrijft een configuratie op** jouw** machine.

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

De kiezer bewaart alleen het model IDs (nooit URLs of inloggegevens) in het lokale `model-preferences.json` bestand, ingedeeld op context en CLI doel. Favorieten worden vóór recente selecties weergegeven; gebruik `--unfavorite` om een geselecteerd model uit die context/target lijst te verwijderen.

Het geschreven profiel verwijst naar de inferentiesleutel door env var (`OMNIROUTE_API_KEY`) — Het geheim wordt nooit naar schijf geschreven. Zie [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md) voor de eenmalige Codex basisconfiguratie (het `[model_providers.omniroute]` blok).

### Een CLI starten tegen de afstandsbediening (geen configuratie geschreven)

`omniroute run <target>` houdt ook rekening met de actieve context: de URL op afstand en de contextreferentie worden alleen in het voortgebrachte proces geïnjecteerd.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Doelen: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (enkele bron: `bin/cli/cli-manifest.mjs`). Qwen en Gemini draaien met een tijdelijk geïsoleerd huis dat bij het verlaten wordt verwijderd, zodat de lancering — nooit raakt of in — uw persoonlijke toolconfiguratie lekt.

### Per-CLI-installatieopdrachten

Elke ondersteunde CLI heeft een op afstand bewust installatiecommando (allemaal respecteert de actieve context, of `--remote <url> --api-key <key>`). Een tool heeft een API sleutel nodig, omdat een toegangstoken niet voor modellen is. De opdrachten die een sleutel opslaan in de instellingen van de tool nemen de eerste van deze die bestaat: `--api-key`, de API sleutel die in de context is opgeslagen, `OMNIROUTE_API_KEY`.

| CLI         | Commando                   | Wat het schrijft                                                                                                                                                                 |
| ----------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` profielen (per model)                                                                                                                              |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (per model)                                                                                                                            |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — de `omniroute` openai-compatibele provider bij elk catalogusmodel (voer `opencode -m omniroute/<model>`)                                    |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI-modus) + drukt de VS code-extensie-instellingen af om te plakken (OpenAI-compatibel, Base URL** zonder** `/v1`)                  |
| Kilo-code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Code `kilocode.*`-instellingen — OpenAI-compatibel, Base URL** met** `/v1`                                                            |
| Doorgaan    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** met** `/v1`, sleutel via `${{ secrets.OMNIROUTE_API_KEY }}`                           |
| Cursor      | `omniroute setup-cursor`   | drukt de in-app-stappen af (Instellingen → Modellen → Overschrijven OpenAI Basis URL** met** `/v1` + sleutel + model). Cursor config is alleen ondoorzichtig SQLite — chatpaneel |
| Roo-code    | `omniroute setup-roo`      | schrijft een Roo-import JSON (`~/.omniroute/roo-settings.json`) + sets `roo-cline.autoImportSettingsPath` + drukt UI stappen af (OpenAI-compatibel, Base URL** met** `/v1`)      |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` provider, `base_url`** met** `/v1`, sleutel via `$OMNIROUTE_API_KEY`                                                              |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** met** `/v1`, sleutel gelezen door Zed uit `$OMNIROUTE_API_KEY` (nooit geschreven)     |
| Gans        | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** zonder** `/v1` + `GOOSE_MODEL`) + env recept                                                            |
| Hulp        | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** zonder** `/v1` + `model: openai/<id>`) + env recept (`aider --message --yes`)                                                           |
| Qwen-code   | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai`-invoer + `OMNIROUTE_API_KEY` in `~/.qwen/.env`                                                                                |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode heeft ook een rijker** plug-in** integratie: `omniroute setup opencode` (nu op afstand bewust via `--remote`) installeert `@omniroute/opencode-plugin`. `setup-opencode` is het lichtgewicht openai-compatibele alternatief. Er wordt naar de API sleutel verwezen via `{env:OMNIROUTE_API_KEY}` — nooit naar schijf geschreven.
>
> Gebruik op OpenCode v2 in plaats daarvan `@omniroute/opencode-plugin-v2` : dezelfde catalogus, ander ladercontract. Het leest de sleutel uit OpenCode's eigen inloggegevensopslag wanneer de integratie is verbonden, dus een externe gateway heeft helemaal geen sleutel in `opencode.json` nodig.

---

## Contexten beheren (schakelen tussen servers)

A** context** is een opgeslagen server (baseUrl + referentie + scope). `omniroute connect` maakt er een aan en maakt deze actief; vanaf dat moment richten commando's zich erop. Beheer en schakel ertussen met `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Wissel van server** —-opdrachten volgen de actieve context, behalve [degene die op uw machine blijven staan](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Kies de server van één opdracht** zonder te schakelen. `--context` noemt een opgeslagen server, `--base-url` neemt elk adres en `--api-key` is de sleutel om te verzenden. Ze werken voor en na het commando:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- De volgorde is: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, de actieve context. `launch`, `launch-codex`, `fcc-claude` en de `setup-*`-opdrachten lezen `OMNIROUTE_BASE_URL` niet. In een commando dat ook `--port` heeft, winnen `--base-url` en `--context` het.
- De referentie van een context gaat alleen naar de server van die context.
- Een lege waarde en een context die niet is opgeslagen, zijn fouten en er wordt geen verzoek verzonden.
- Een commando dat een wijziging naar een andere server stuurt, of u vraagt er een te bevestigen, drukt eerst het adres op stderr af: `Server: https://staging.example.com:20128`. `--quiet` verbergt het.
- Een paar opdrachten gebruiken een van deze namen voor iets anders. Na `nodes add` is `--base-url` het adres van het knooppunt; na `cost` toont `--api-key` alleen de sleutel met die naam of id. Vóór het commando kiezen beiden nog steeds de server en de sleutel.

**Voeg handmatig een context toe** (in plaats van `connect`), inspecteer of hernoem:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Verwijder een context** — vraagt om bevestiging; geef `--yes` door om het over te slaan (vereist voor scripts / niet-interactieve shells, die anders veilig weigeren):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) kan niet worden verwijderd. Het verwijderen van de actieve context valt terug op `default`. Tip: als u een context verwijdert, wordt alleen de** lokaal** opgeslagen referentie — trekt het token op de server in met `omniroute tokens revoke <id>` om de toegang daadwerkelijk te beëindigen.

**Exporteren / importeren** contexten (bijvoorbeeld om ze tussen machines te verplaatsen). Bij exporten worden standaard de inloggegevens weggelaten, inclusief de inloggegevens die zijn opgeslagen door de bestandsreserve. Gebruik `--include-secrets` expliciet wanneer een draagbare back-up met referenties nodig is:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` lost sleutelhangerreferenties op voordat deze worden geëxporteerd en mislukt als referenties waarnaar wordt verwezen niet kunnen worden gelezen. `--no-secrets` heeft altijd voorrang. Exportbestanden worden atomair geschreven met de modus `0600`. Behandel een export die expliciet geheimen bevat als geheim materiaal. Op systemen zonder hoofd zonder een bruikbare OS sleutelhanger valt de CLI terug naar `config.json` met modus `0600` en drukt een eenmalige waarschuwing af; een standaardexport blijft in deze modus geredigeerd.

---

## Snelle end-to-end-controle

Een kopieer-en-plaklevenscyclus om een externe configuratie vanaf nul te verifiëren — verbinding maken, een
token met een beperkt bereik aanmaken, een opdracht routeren, terugschakelen en alles weer opruimen. Vervang
`192.168.0.15` door de hostnaam of het IP-adres van uw server (Tailscale, LAN of een openbare
`https://…`-URL).

```bash
# 1. Maak verbinding (wachtwoord → admin-token, opgeslagen als een context die actief wordt)
omniroute connect 192.168.0.15                 # of: --key oma_live_xxxx  (geen wachtwoord)
omniroute contexts current                     # toont de externe server + het bereik

# 2. Gebruik de context — beheeropdrachten worden nu uitgevoerd op de externe server
omniroute tokens create --name laptop --scope read   # maak een token met een beperkter bereik aan
omniroute tokens list                                 # gemaskeerde lijst van de externe server

# 3. Schakel heen en weer
omniroute contexts use default                 # → lokaal
omniroute contexts use 192-168-0-15            # → opnieuw extern (naam uit `contexts list`)

# 4. Ruim alles op. LET OP: `contexts remove` verwijdert alleen de LOKALE referentie —
#    hiermee wordt het token op de server NIET ingetrokken. Trek het eerst op de server
#    in als u de toegang daadwerkelijk wilt beëindigen.
omniroute tokens revoke <id|prefix>            # beëindigt de toegang op de server
omniroute contexts remove 192-168-0-15 --yes   # verwijder de lokale context (zelfs als deze actief is → valt terug op default), zonder bevestiging
```

> `--yes` maakt `contexts remove` niet-interactief (vereist in scripts/CI; zonder
> deze optie weigert een niet-interactieve shell veilig in plaats van te blijven hangen). Als de
> **actieve** context wordt verwijderd, wordt automatisch teruggevallen op `default`.

---

## Beveiligingsopmerkingen

- De platte tekst van het token wordt eenmaal weergegeven; alleen de SHA-256-hash wordt opgeslagen (net als bij API-sleutels).
- `omniroute connect` maakt opnieuw gebruik van de blokkering tegen brute-force-aanmeldpogingen en de auditlogboekregistratie.
- Gebruik bij voorkeur HTTPS of een Tailnet voor het transport; een kale host gebruikt standaard `http://`
  voor het gemak binnen LAN/Tailscale — geef een volledige `https://…`-URL op voor TLS.
- Het voorkeursbestand voor de lokale context is `~/.omniroute/config.json` (`chmod 600`)
  en bevat alleen een `credentialRef`; het token zelf wordt opgeslagen in de
  sleutelhanger van het besturingssysteem (`keytar`) en wordt nooit in logboeken weergegeven. Headless-installaties zonder een
  werkende systeemeigen sleutelhanger gebruiken expliciet hetzelfde `0600`-bestand als terugvaloptie en
  geven eenmaal een waarschuwing weer. Gebruik `omniroute contexts migrate --yes` nadat u een
  sleutelhangerbackend hebt geïnstalleerd.

---

## API-eindpunten (referentie)

| Methode | Route                 | Authenticatie                       | Bereik                                 |
| ------- | --------------------- | ----------------------------------- | -------------------------------------- |
| POST    | `/api/cli/connect`    | wachtwoord; 2FA indien ingeschakeld | — (openbaar, met wachtwoord beveiligd) |
| GET     | `/api/cli/whoami`     | toegangstoken                       | read                                   |
| GET     | `/api/cli/tokens`     | toegangstoken                       | admin                                  |
| POST    | `/api/cli/tokens`     | toegangstoken                       | admin                                  |
| DELETE  | `/api/cli/tokens/:id` | toegangstoken                       | admin                                  |

Zie [openapi.yaml](../openapi.yaml) voor de volledige schema's.
