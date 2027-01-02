# OmniRoute Auto-Combo Engine (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Voor gebruikers** : Op zoek naar een snelle start? Zie de [Auto-Combo-gebruikershandleiding](../getting-started/AUTO-COMBO-GUIDE.md) voor eenvoudige uitleg en voorbeelden.

<!-- -->

> Zelfsturende modelketens met adaptieve scoring + zero-config auto-routing

## Zero-Config Auto-Routing (`auto/` voorvoegsel)

Er is geen combo-creatie vereist. Gebruik `auto` of een `auto/` variant direct in uw client.

### Snelle voorbeelden

| Model ID            | Gedrag                                                                                                                                                                                       |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | In aanmerking komende aanbiedersmodellen, LKGP-strategie en evenwichtige gewichten                                                                                                           |
| `auto/coding`       | Kwaliteitsgewichten voor codeertaken                                                                                                                                                         |
| `auto/fast`         | Geeft de voorkeur aan lagere latentie en gezonde providers                                                                                                                                   |
| `auto/cheap`        | Kostenbesparingsgewichten: scoort de modellen van de laatst bekende goede aanbieder; de prijs weegt het zwaarst, maar het is niet strikt 'goedkoopst eerst'                                  |
| `auto/subscription` | Alleen quota inbegrepen in het plan, live geverifieerd; een lege pool retourneert HTTP 503, nooit een gefactureerde terugval                                                                 |
| `auto/thrifty`      | abonnement → keyless → gratis → goedkoop → premium, één sport tegelijk; kan factureren                                                                                                       |
| `auto/offline`      | Is voorstander van de beschikbaarheid van quota en de gezondheid van de provider (`offline-friendly` pakket); geen offline gevolgtrekking —-verzoeken gaan nog steeds naar externe providers |
| `auto/smart`        | Kwaliteit staat voorop met een verkenningspercentage van 10%                                                                                                                                 |
| `auto/lkgp`         | Expliciete LKGP, met dezelfde gewichten als standaard `auto`                                                                                                                                 |
| `auto/chaos`        | Parallel paneel met één model per provider, maximaal vijf standaard, en retourneert één antwoord                                                                                             |

De gewichtsvarianten behouden LKGP-kleverigheid, dus `fast` en `cheap` drukken voorkeuren uit in plaats van de laagste latentie of prijs voor elk verzoek te garanderen. Binnen de laatst bekende goede aanbieder scoren alleen de routes die het meest prijs wegen de modellen; de anderen gebruiken de eerste in het zwembad. `auto/chaos` maakt meerdere upstream-oproepen. `auto/thrifty` mag betaalde capaciteit gebruiken; Het terugkeren naar het abonnementsquotum is afhankelijk van de hernieuwde geschiktheid en de afkoelperiode van de verbinding, en niet alleen van de resettijd. Zie [Abonnement-eerste routering](./SUBSCRIPTION_LADDER.md).

Claude Code heeft zijn eigen volgorde op gewone `auto`: Claude Sonnet krijgt maximaal twee pogingen, de tweede op een ander account als die er is, en dan gaat het verzoek verder in de gebruikelijke volgorde, te beginnen met een andere provider als die aan het verzoek voldoet. Een Sonnet model dat te klein is voor het verzoek, of waarvan niet bekend is dat het de afbeeldingen ervan leest, gaat niet als eerste. Een gesprek behoudt hetzelfde Sonnet model terwijl het antwoordt. Het kiezen van een** Standaard automatische variant** anders dan "Last Known Good Provider" (Instellingen → Routing) schakelt dit uit, maar die standaard is van toepassing op gewone `auto` van elke client. Andere klanten en de `auto/…`-routes behouden hun bestelling. Wanneer de Vision Bridge een beeldverzoek naar een visiemodel verplaatst, komt dat nog steeds op de eerste plaats.

### Categorie × Niveausamenstelling (`auto/<category>:<tier>`)

Achtervoegsels in OpenRouter-stijl zijn gescheiden** wat voor traject** (categorie) van** hoe je het kunt optimaliseren** (niveau), zodat u ze vrij kunt samenstellen (#4235 Fase B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Categorieën** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` modellen met zichtfunctie behouden; `reasoning` bewaart reasoning/thinking modellen. `coding` en `chat` voegen geen capaciteitsfilter toe. Niet-chatcategorieën selecteren op kwaliteit eerst gewichten voordat ze een niveau overschrijven.
- **Niveaus** (kies de scoregewichten / poolfilter): `fast` (verzendsnel) · `cheap` (alias `floor`, kostenbesparing) · `reliable` (stroomonderbrekergezondheid + latentiestabiliteit) · `free` / `pro` (filter de pool op modelniveau via `classifyTier` — free-tier vs. premium). `subscription` en `thrifty` passen de op verbindingen gebaseerde [abonnementsladder toe](./SUBSCRIPTION_LADDER.md).

| Voorbeeld              | Besluit tot                                                                       |
| ---------------------- | --------------------------------------------------------------------------------- |
| `auto/coding:fast`     | in aanmerking komende pool, gewichten met lage latentie                           |
| `auto/coding:cheap`    | in aanmerking komende pool, kostenbesparingsgewichten (alias `auto/coding:floor`) |
| `auto/reasoning:pro`   | alleen reasoning/thinking modellen, premiumlaag                                   |
| `auto/vision`          | modellen met zichtfunctie en gewichten die op kwaliteit staan                     |
| `auto/multimodal:free` | modellen met multimodale capaciteit, alleen free-tier                             |

Elke geldige `auto/<category>[:<tier>]` wordt op verzoek afgehandeld; een samengestelde subset wordt geadverteerd in `/v1/models` en het dashboard (`AUTO_SUFFIX_VARIANTS` in `open-sse/services/autoCombo/builtinCatalog.ts`). Category/tier-filtering is** standaard fail-closed** : als er geen in aanmerking komende modellen overeenkomen, wordt de route [geweigerd met HTTP 503](#when-an-auto-route-is-refused-http-503). Het filter is `narrowPoolByCategoryTier` in `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` herstelt de oude category/tier fallback naar de volledige pool wanneer het filter niets oplevert; Hierdoor kan de aangevraagde laag of capaciteitsbeperking worden verwijderd. Modelfamiliefilters maken nooit gebruik van die terugval, routering voor alleen abonnementen vereist nog steeds geverifieerde capaciteit die in het plan is opgenomen, en een route die wordt gesloten door een operatorinstelling of door een accountuitsluiting van de API sleutel blijft gesloten.

### Modelfamilies en niveaus

`auto/<family>` bewaart uitsluitend de modellen van één familie, van welke aangesloten aanbieder dan ook. De uitzondering is `auto/zai`, die de modellen van de z.ai-provider behoudt. De gezinnen zijn `MODEL_FAMILIES` in `open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` en het dashboard vermelden elke familie die een verbonden account kan bedienen.

Sommige families vormen één lijn van een bredere familie:

| Bredere familie | Houdt            | Eén regel ervan                                                  |
| --------------- | ---------------- | ---------------------------------------------------------------- |
| `auto/gpt`      | elk GPT model    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini`   | elk Gemini model | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

De Claude families (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` en `auto/claude-fable`) delen geen modellen.

Een familie heeft dezelfde niveaus als een categorie. De route behoudt dan de modellen die bij beide delen passen:

| Voorbeeld                   | Besluit tot                                                     |
| --------------------------- | --------------------------------------------------------------- |
| `auto/gpt-sol:subscription` | GPT Sol-modellen, alleen op accounts waarvan het plan deze dekt |
| `auto/claude-opus:cheap`    | Claude Opus modellen, kostenbesparende gewichten                |
| `auto/gpt:free`             | GPT modellen, alleen gratis niveau                              |

Elke geldige `auto/<family>:<tier>` wordt op verzoek afgehandeld, maar alleen de naakte gezinnen worden vermeld. Zonder niveau gebruikt een gezin de standaardgewichten. Wanneer er geen aangesloten model past, wordt de route [geweigerd met HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Live-modelintelligentie:** auto-routing fitness wordt live geïnformeerd** Arena ELO** ranglijst +** modellen.dev** niveaugegevens wanneer de `ARENA_ELO_SYNC_ENABLED` vlag is ingeschakeld (valt anders terug op de statische fitnesskaart).

**Hoe te gebruiken:**

```bash
# Any IDE or CLI tool that supports OpenAI format
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# In your code/config, set model to:
model: "auto"                 # balanced default
model: "auto/coding"          # favor coding task fit
model: "auto/fast"            # favor lower latency
model: "auto/cheap"           # favor lower catalog cost
```

**Wat gebeurt er:**

1. OmniRoute detecteert het voorvoegsel `auto/` in `src/sse/handlers/chat.ts`
2. Vragen allemaal** actieve providerverbindingen** uit de databank
3. Past filters voor inloggegevens, modelzichtbaarheid en geschiktheid toe
4. Bouwt logische provider/model kandidaten op uit beschikbare modellen, waarbij in aanmerking komende account-toelatingslijsten worden bewaard voor verzending
5. Bouwt een** virtuele combo** in het geheugen (niet opgeslagen in DB)
6. Routes waarbij gebruik wordt gemaakt van de + LKGP strategie voor het gewichtsprofiel van de geselecteerde variant

Bekende alleen-tool-call-modellen (ScaleDown Toolcall en Toolcall Fast op OpenRouter, ScaleDown Toolcall op Kilo Code) zijn uitgesloten van automatisch ontdekte kandidaten, inclusief catalogusfallback: ze kunnen geen definitief tekstantwoord produceren. Directe modelaanvragen en expliciet geconfigureerde combodoelen blijven beschikbaar.

**Belangrijkste eigenschappen:**

- ✅** Altijd aan:** Geen schakelaar, geen combo-creatie, geen configuratie nodig
- ✅** Dynamisch:** Geeft automatisch de huidige aangesloten providers weer
- ✅** Sessiekleverigheid:** LKGP zorgt ervoor dat de laatste succesvolle provider prioriteit krijgt
- ✅** Multi-account bewust:** Logische provider/model kandidaten behouden de toelatingslijsten voor in aanmerking komende accounts
- ✅** Geen opgeslagen combo vereist:** De virtuele configuratie blijft in het geheugen; normale routeringsstatistieken en runtimestatus kunnen nog steeds bestaan

### Wanneer een `auto`-route wordt geweigerd (HTTP 503)

Sommige `auto` routes zijn dat wel** gesloten** : wanneer niemand ze kan bedienen, antwoordt OmniRoute HTTP 503 in plaats van de route uit de rest van de actieve catalogus te vullen. Het verzoek bereikt geen enkele provider, en het mondiale fallback-model geeft er ook geen antwoord op. Een lege route is gesloten wanneer:

- het filtert op modelfamilie (`auto/glm`), op capaciteit (`auto/vision`) of op de `free`/`pro` laag (`auto/coding:free`), of het is `auto/subscription`;
- een operatorinstelling bepaalt wie mag bedienen: `freeAccessPolicy: "strict"` doet dat altijd, en `hidePaidModels`, een modelzichtbaarheidslijst en `excludeTosAvoid` doen dat wanneer ze een model van een verbonden account overslaan, zelfs een model dat is gepauzeerd of dat `auto` weglaat;
- de API sleutel sluit een account op dat kanaal uit (zie de volgende sectie).

Elke andere lege route breidt zich nog steeds uit naar de actieve verbindingen.

Wanneer alleen een ontbrekende quotumwaarde een gesloten route leeg laat, vraagt het verzoek eerst om het quotum, waarbij indien nodig de verlopen aanmelding van het account wordt vernieuwd. Het wacht maximaal 2,5 seconden en controleert vervolgens de route opnieuw voordat deze wordt geweigerd.

Een route die alleen door een instelling of door de sleutel wordt afgesloten, zonder eigen filter, wacht ook tot een vergrendeld model terugkomt, standaard maximaal 90 seconden, maar alleen op de sloten waarop een [combo wacht](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). Het slot achtergelaten door een 429 van een provider zonder limieten per model in OmniRoute (bijvoorbeeld OpenAI of Mistral) is daar niet een van. Voor een dergelijke vergrendeling en voor een gepauzeerd account geldt de weigering onmiddellijk en geldt de resterende tijd.

Het bericht vermeldt de reden zonder accounts te noemen. De reden kijkt alleen naar de accounts die de sleutel kan gebruiken:

| Reden                                                                            | Wat helpt                                                                                                                           |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Het resterende quotum is nog niet bekend                                         | Probeer het binnenkort opnieuw; Als dit aanhoudt, logt u opnieuw in op het account                                                  |
| De overeenkomende accounts zijn onderbroken                                      | Probeer het opnieuw wanneer de pauze eindigt                                                                                        |
| Voor de overeenkomende accounts is geen quotum meer beschikbaar                  | Probeer het opnieuw na de reset                                                                                                     |
| De verbonden accounts zijn van providers die met ToS "vermijden" zijn gemarkeerd | Schakel 'Inclusief providers gemarkeerd met ToS: vermijd in automatisch' in op de Combo-pagina, of vraag het model rechtstreeks aan |
| De huidige routeringsinstellingen, of de sleutel, laten niemand achter           | Wijzig ze of koppel een ander account                                                                                               |
| Er zijn geen aangesloten providerovereenkomsten                                  | Sluit er één aan, of gebruik een andere route                                                                                       |

Wanneer het wachten bekend is, draagt het antwoord `Retry-After`. `x-should-retry: false` vertelt de client het verzoek niet te herhalen, omdat de wachttijd onbekend is of langer dan 60 seconden duurt. Een streamingverzoek dat heeft gewacht, heeft mogelijk al een open verbinding: het ontvangt dezelfde reden als een foutgebeurtenis, zonder deze headers.

Een modelalias van een `auto`-route krijgt dezelfde weigering, hetzelfde wachten op het quotum en dezelfde uitgesloten accounts. Het kan in één keer worden geweigerd als de route zelf zou wachten op een vergrendeld model.

Een stap van een opgeslagen combo wordt niet geweigerd: als de route leeg is, antwoordt de volgende stap, en als geen enkele stap dat kan, kan het globale fallback-model dat nog steeds doen. Een eenvoudige `auto`-stap wacht eerst op het quotum; een `auto/…` stap niet. De rekeningen waarvan de sleutel is uitgesloten van een route, blijven er ook buiten als stap, en als mondiaal fallback-model.

### Kandidaatcontrole per sleutel (#7819, niveau 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = het achtervoegsel na `auto/`, of de letterlijke `auto` voor het basiskanaal) is een** alleen-lezen** eindpunt dat de huidige kandidatenpool van een `auto/*` kanaal opsomt, versierd met live bereikbaarheid, waarbij de bestaande veerkracht-lezingen worden hergebruikt (nooit ruwe breker `state`):

- leverancier stroomonderbreker — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- verbinding cooldown — `rateLimitedUntil` / `testStatus` op de opgeloste `provider_connections` rij (de `unavailable` status kan de pauze ongeveer een minuut overleven, terwijl routes het account al gebruiken)
- model vergrendeling — `isModelLocked(provider, connectionId, model)`

Elke kandidaat draagt ook de `excluded` vlag van deze API sleutel. Uitsluitingen worden opgeslagen per API-sleutel (`auto_candidate_overrides` tabel, migratie `128`) — OmniRoute is een enkele tenant zonder `users` tabel, dus `apiKeyId` is de dichtstbijzijnde echte identiteit per beller — en wordt afgedwongen bij het chokepoint van de kandidaat-pool in `open-sse/services/autoCombo/virtualFactory.ts` via de pure, op eenheden geteste `filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`). Het filter is** fail-open** : een niet-ingestelde apiKeyId/channel of een DB lookup-fout laten beide de pool ongefilterd achter, dus een operator zonder geconfigureerde overschrijvingen ziet de routeringsbyte identiek aan vóór deze functie. Zodra een sleutel een account op een kanaal uitsluit, blijft daar een lege pool leeg: het verzoek wordt [geweigerd](#when-an-auto-route-is-refused-http-503) in plaats van het uitgesloten account te bereiken.

**Uitgesteld tot een vervolgprobleem:** per kandidaat weegt + expliciete ordening (niveau 3 — wordt meegenomen in de bestaande weighted/priority-strategiepaden) en het vastzetten van een specifieke `combo.ts` strategie per `auto/*` kanaal (niveau 4). Zie het #7819 plan voor de open vraag of overschrijvingen per API-sleutel moeten blijven of globaal moeten worden, gezien het single-tenant-model.

**Achter de schermen:**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts detects prefix
   ↓
createVirtualAutoCombo('coding') → candidatePool from active connections
   ↓
handleComboChat (same engine as persisted combos)
   ↓
Auto-scoring selects best provider/model per request
```

**Implementatiebestanden:**

| Bestand                                                   | Doel                                                 |
| --------------------------------------------------------- | ---------------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Voorvoegselparser (`parseAutoPrefix`)                |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Creëert virtuele `AutoComboConfig`-objecten          |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testhook voor het bespotten van het providerregister |
| `src/sse/handlers/chat.ts`                                | Integratie: automatische voorvoegselkortsluiting     |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto` systeeminvoer                |

## Accountvoorkeuren voor opgeslagen automatische combo's

De Intelligent Auto-editor biedt een optionele** Accountvoorkeuren** sectie. Elke verbinding kan Voorkeur, Normaal (standaard), Reserve of Uitgesloten zijn. Meerdere verbindingen kunnen een laag delen. Automatische selectie binnen het eerste in aanmerking komende niveau, waarbij het scoring/router gedrag daar behouden blijft; mislukte pogingen sijpelen door naar de resterende concrete rekeningen, die de voorkeur verdienen boven normaal boven reserve. Uitgesloten verbindingen worden door deze combo nooit gebruikt.

De instelling wordt opgeslagen als `config.accountPreferences`, ingetoetst door verbinding ID:

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

Een weggelaten of lege kaart behoudt de bestaande route. Voorkeuren schakelen geen uitgeschakelde verbindingen in, verlenen geen API-sleuteltoegang, herstellen door quota geblokkeerde kandidaten of omzeilen budgetcontroles. Elke poging is beperkt tot de concrete verbinding, dus account fallback kan niet tussen niveaus achter de combo-router springen. Bestaande sessieaffiniteit kan een in aanmerking komend account behouden; het uitsluiten van het account dat aan een native beurt is gebonden, stopt die beurt in plaats van stil van account te wisselen.

Geconfigureerde voorkeuren gebruiken het accountbewuste automatische pad: ongebonden contextcache, slimme pijplijn, chaos en schaduwsnelkoppelingen worden niet verzonden. Speculatieve hedging is uitgeschakeld voor deze verzoeken, zodat reserverekeningen niet kunnen racen met voorkeursrekeningen. Andere combostrategieën interpreteren deze instelling niet. Als u een combo buiten Auto wijzigt, blijven de opgeslagen voorkeuren behouden zodat u later terug kunt schakelen.

## Combinatienamen die overeenkomen met een echte model-ID

Een combo waarvan `name` identiek is aan een kale model-ID (bijvoorbeeld een combo met de naam `gpt-5.5`) is een** opzettelijk, ondersteund patroon** , geen bug: het is het mechanisme voor terugval per model-id-provider gedocumenteerd in [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Omdat de combo-resolutie wordt gecontroleerd vóór de bare-model-id-resolutie (`getComboForModel()` in `src/sse/services/model.ts`), wordt een verzoek om de kale id `gpt-5.5` doorgestuurd via de doelen van de combo (bijv. `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) in plaats van rechtstreeks naar een enkele provider — Dit hergebruikt de combo-before-rewrite-voorrang die is gebouwd voor [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) en wordt op regressie getest door `tests/unit/responses-combo-resolution-3227.test.ts` en `tests/unit/combo-name-codex-responses-rewrite.test.ts`.

Het maken of hernoemen van een combo naar een naam die een echte model-ID in de schaduw stelt** nooit afgewezen** — dit zou doen, zou deze gedocumenteerde workflow worden verbroken. In plaats daarvan (#8530), `POST /api/combos` en `PUT /api/combos/[id]` koppelen een niet-blokkerend `warning` veld aan het antwoord wanneer de (nieuwe) naam botst met een echte model-ID:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Bij het opstarten registreert `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) ook een `[STARTUP]` -waarschuwing van één regel waarin elke bestaande combo wordt opgesomd die een model-ID overschaduwt, zodat operators die dit per ongeluk (in plaats van opzettelijk, per #6940) tegenkomen, een signaal krijgen. De detectiehelper woont in `src/lib/combos/modelNameCollision.ts`.

## Een aangepaste combo bellen vanaf een klant

Aanhoudende combo's (Instellingen → Combos) worden alleen gebruikt wanneer de client de combo's verzendt** exacte naam** in het `model` veld — is er geen vage of gedeeltelijke overeenkomst met de combonaam, en er is geen `auto/` voorvoegsel bij betrokken. Afwikkelingsvolgorde (`getComboForModel()` in `src/sse/services/model.ts`):

1. exacte combinatienaam match (`model: "my-combo"`),
2. `combo/<name>`-voorvoegsel (`model: "combo/my-combo"`),
3. model → combo glob-toewijzingen (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Twee veelvoorkomende valkuilen:

- **`auto` gebruikt uw combo's niet.** `auto`/`auto/*` bouwt zijn eigen zero-config kandidaat-pool en raadpleegt alleen persistente combo's als een combo letterlijk `auto` heet (niet aanbevolen). Om door een combo te routeren, verzendt u de exacte naam — niet `auto`.
- **`openrouter/auto` is een echt betaald OpenRouter-product** ("Auto Best Available"), geen OmniRoute alias. Het is de enige statische modelinvoer van het OpenRouter-register (`open-sse/config/providers/registry/openrouter/index.ts`) en wordt afzonderlijk gefactureerd. Gebruik Instellingen → Routing → Verberg betaalde modellen om deze uit te sluiten van `auto` pools.

Zie [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) en [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) voor de oorspronkelijke verwarring die in dit document wordt beschreven.

### Bevestigde terugval bij overbelasting voor chatcombinaties met prioriteit

Stel `config.fallbackOnlyOnConfirmedOverload` in op `true` in een prioriteitscombinatie met precies twee expliciete `kind: "model"` stappen. De instelling is standaard uitgeschakeld en verandert niets aan andere combo's. Het is van toepassing bij het rechtstreeks aanroepen van die chatcombo op het hoogste niveau, niet bij uitgebreide geneste combo-referenties, andere eindpuntroutes of algemene combo-standaardinstellingen.

De tweede stap komt alleen in aanmerking na een gestructureerde `provider_overloaded` afwijzing van OpenAI-compatibele JSON of een SSE fout vóór uitvoer. Alleen HTTP status, ontbrekende inloggegevens, beleids- en budgetfouten en fouten na inhoud, redenering of een tool-oproep komen niet in aanmerking. Een korte-begrensde test behandelt onbekende formaten als niet-geschikt. Deze combinatie kent geen wereldwijde terugval of speculatieve verzending. Beide benen voeren nog steeds de normale controles op autorisatie, verbindingsselectie en aanvraagbeleid uit, dus een account met beperkte snelheid wordt overgedragen aan de volgende account van hetzelfde model. Een bevestigde overbelasting beëindigt onmiddellijk zijn traject, zonder de andere accounts te proberen. Het tweede model krijgt de originele berichten, zonder een universele overdrachtsnotitie of samenvatting.

### Kies een combo uit de prompt

Als `PROMPT_TAG_ROUTING_ENABLED` is ingeschakeld (standaard uitgeschakeld), geeft een `[tag]` aan het begin van een gebruikersbericht de combo aan die antwoordt. De klant houdt één model geselecteerd en de persoon wisselt van combo tijdens het typen:

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

Dit verzoek gaat naar de `audit-pro` combo en de provider ontvangt `review the patch`.

- De tag is de combonaam, met of zonder `combo/`. Hoofdletters en kleine letters tellen alleen mee als twee combo's verder dezelfde naam hebben.
- De nieuwste tag blijft behouden totdat er een nieuwe wordt getypt. De cliënt moet het hele gesprek verzenden, zoals agentcliënten dat doen.
- Een tag die geen combo noemt, is platte tekst: `[see the docs]` blijft in de prompt staan. Dat geldt ook voor de naam van een inactieve combo, van een combo zonder chatmodellen, of van een combo die de API sleutel niet mag gebruiken.
- De aanvraag moet vragen om een combo of een `auto`-route. Een concreet model wint altijd, ook wanneer een model → combo mapping het naar een combo stuurt.
- Een vastgezette API sleutel, `X-Route-Model`, een pre-request hook, taak- of webzoekrouting en een redeneerregel behouden hun keuze.
- Een bericht dat slechts een tag is, kiest nog steeds de combo, maar behoudt de tekst, omdat sommige providers een leeg bericht weigeren.

Iedereen die de prompt kan schrijven, kan elke combinatie kiezen die de API sleutel kan gebruiken. Beperk de combinaties van de toetsen wanneer andere mensen de aanwijzingen schrijven.

<a id="how-it-works-persisted-auto-combos"></a>

## Hoe het werkt (aanhoudende automatische combo's)

De Auto-Combo Engine scoort provider/model kandidaten dynamisch met behulp van** 16 aangegeven factoren** (gedefinieerd in `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). De standaardgewichten bedragen `1.0`; aangepaste gewichten worden opnieuw genormaliseerd door `normalizeScoringWeights()`. Drie factoren hebben standaard een gewicht van nul: `cacheAffinity`, `resetWindowAffinity` en `reliability`. Moduspakketten geven `reliability` een gewicht van `0.03`, of `0.04` in `reliability-first`; `quality` bevat standaard `0.03` en in `quality-first`, en `0.02` in de andere pakketten. `cacheAffinity` poort ook deduplicatie van prompt-cache buiten de gewogen score.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Bron: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (regenereren via `npm run docs:render-diagrams`). De bestandsnaam is historisch; de bron en het weergegeven diagram tonen alle 16 factoren die in `DEFAULT_WEIGHTS` zijn gedeclareerd.

| Factor                | Standaardgewicht | Beschrijving                                                                                                                                                                                                                          |
| :-------------------- | :--------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `quota`               | 0.1429           | Resterend quotum / vrije snelheidslimiet [0..1]                                                                                                                                                                                       |
| `health`              | 0.1605           | Gezondheidsscore van stroomonderbreker (CLOSED= 1.0, HALF_OPEN= 0.5, OPEN= 0.0)                                                                                                                                                       |
| `costInv`             | 0.1429           | Omgekeerd** blended** kosten (60% input + 40% output tokenprijs, genormaliseerd) — goedkoper = hogere score                                                                                                                           |
| `latencyInv`          | 0.1143           | Inverse p95-latentie genormaliseerd om — snellere = hogere score te verzamelen                                                                                                                                                        |
| `taskFit`             | 0.0762           | Geschiktheid van het taaktype (coderen, beoordelen, plannen, analyseren, debuggen, documenten)                                                                                                                                        |
| `stability`           | 0.0476           | Op variantie gebaseerde stabiliteit van latentiestandaarddeviatie — een kandidaat wiens responstijd schommelt scoort lager                                                                                                            |
| `tierPriority`        | 0.0476           | Prioriteit accountniveau — Ultra = 1.0, Pro = 0.67, Standaard = 0.33, Gratis = 0.0                                                                                                                                                    |
| `tierAffinity`        | 0.0476           | Affiniteit tussen het niveau van de kandidaat en het door het manifest aanbevolen niveau                                                                                                                                              |
| `specificityMatch`    | 0.0476           | Match tussen verzoekspecificiteit (manifest hint) en modellaag                                                                                                                                                                        |
| `contextAffinity`     | 0.0476           | Affiniteit tussen de contextvensterbehoefte van de aanvraag en het contextvenster van het model                                                                                                                                       |
| `sessionAvailability` | 0.0476           | OAuth sessiebeschikbaarheid van de kandidaatverbinding voor deze sessie (`getOAuthSessionAvailability()`; niet-OAuth-verbindingen scoren 1,0)                                                                                         |
| `connectionDensity`   | 0.0476           | Verdeelt de belasting over aansluitingen van dezelfde provider (anti-concentratie)                                                                                                                                                    |
| `cacheAffinity`       | 0.00             | Rendezvous-hash-affiniteit met de verbinding die het meest waarschijnlijk al het prompt-cache-voorvoegsel van dit verzoek bevat (`open-sse/services/combo/promptCacheAffinity.ts`); standaard uitgeschakeld (#8008)                   |
| `resetWindowAffinity` | 0.00             | Voorkeur voor verbindingen waarvan de periode voor het opnieuw instellen van de quota gunstig is (standaard uitgeschakeld)                                                                                                            |
| `quality`             | 0.03             | Feedbackgestuurd uitvoerkwaliteitssignaal van de routeringsgebeurteniskwaliteitstracker; kandidaten zonder observaties krijgen een neutrale 0,5                                                                                       |
| `reliability`         | 0.00             | Waargenomen succesaandeel, `1 - failureRate`, uit 24 uur gebruiksgeschiedenis achter een minimum van tien steekproeven (anders real-time statistieken); kandidaten zonder observaties worden gelezen als 1.0. Standaard uitgeschakeld |

De in-memory `quality` tracker (`open-sse/services/routing/quality.ts`) is na een koude herstart leeg, dus elke kandidaat scoort een neutrale `0.5` totdat de eerste waarnemingen binnenkomen.

> **Onleesbaar quotum (#15347).** Wanneer een provider een quota-ophaalfunctie heeft, maar niets leesbaars retourneert (mislukt ophalen, ontbrekende inloggegevens, gebruik van alleen berichten of een verkeerd ingedeelde momentopname zonder parseerbare `windows` en geen eindige `percentUsed`, inclusief `percentUsed: null`), scoort de kandidaat `0` op de `quota` as en wordt de uiteindelijke score vermenigvuldigd met `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0,5, `autoStrategy.ts`), hetzelfde patroon van zachte straffen als de boete voor de verbindingsstatus. Een mislukte gebruikslezing is een bewijs van de telemetrie, niet van de provider, dus deze staat strikt onder elke echte meting, inclusief een bevestigde 100%-used lezing, maar wordt nooit hard geblokkeerd of uitgezet. Een aanbieder zonder limiet rapporteert `unlimited: true` en scoort als volledig quotum; een provider zonder geregistreerde quota-ophaalfunctie heeft helemaal geen telemetriebron en behoudt de standaardwaarde `100`.

**Som:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` zoals aangegeven in `DEFAULT_WEIGHTS`; door de gebruiker geconfigureerde gewichten worden door `normalizeScoringWeights()` opnieuw genormaliseerd in een verdeling voordat ze worden gescoord.

## Moduspakketten

6 vooraf gedefinieerde gewichtsprofielen in `open-sse/services/autoCombo/modePacks.ts`. Elk pakket vervangt de standaardgewichten regelrecht om de selectie in de richting van één doel te beïnvloeden. Elk pakket telt al op tot `1.0` (`0.9999` zoals afgedrukt op vier decimalen), dus `normalizeScoringWeights()` hoeft niets zinvols te corrigeren — een pakket actief is. De onderstaande waarden zijn, afgerond, de waarden die de scorer toepast.

| Factor                | snel verzonden | kostenbesparend | kwaliteit eerst | offline-vriendelijk | betrouwbaarheid voorop | chaos-modus |
| :-------------------- | :------------- | :-------------- | :-------------- | :------------------ | :--------------------- | :---------- |
| `quota`               | 0.1133         | 0.1133          | 0.0752          | **0.3324**          | 0.1133                 | 0.0376      |
| `health`              | 0.2667         | 0.1810          | 0.1714          | 0.2667              | **0.3524**             | **0.4000**  |
| `costInv`             | 0.0276         | **0.3324**      | 0.0276          | 0.0752              | 0.0181                 | 0.0140      |
| `latencyInv`          | **0.3048**     | 0.0476          | 0.0476          | 0.0476              | 0.0476                 | 0.0186      |
| `taskFit`             | 0.0952         | 0.0952          | **0.3524**      | 0.0000              | 0.0952                 | 0.1905      |
| `stability`           | 0.0000         | 0.0476          | 0.1429          | 0.0952              | 0.1905                 | 0.1714      |
| `tierPriority`        | 0.0376         | 0.0376          | 0.0276          | 0.0376              | 0.0276                 | 0.0040      |
| `tierAffinity`        | 0.0000         | 0.0000          | 0.0000          | 0.0000              | 0.0000                 | 0.0000      |
| `specificityMatch`    | 0.0000         | 0.0000          | 0.0000          | 0.0000              | 0.0000                 | 0.0000      |
| `contextAffinity`     | 0.0095         | 0.0000          | 0.0000          | 0.0000              | 0.0000                 | 0.0186      |
| `sessionAvailability` | 0.0476         | 0.0476          | 0.0476          | 0.0476              | 0.0476                 | 0.0476      |
| `resetWindowAffinity` | 0.0000         | 0.0000          | 0.0000          | 0.0000              | 0.0000                 | 0.0000      |
| `connectionDensity`   | 0.0476         | 0.0476          | 0.0476          | 0.0476              | 0.0476                 | 0.0476      |
| `quality`             | 0.02           | 0.02            | **0.03**        | 0.02                | 0.02                   | 0.02        |
| `reliability`         | 0.03           | 0.03            | 0.03            | 0.03                | **0.04**               | 0.03        |

Opmerkingen:

- **Pakketten bevatten `quality` en `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) en vervang de gewichtskaart in het groot (`weights = pack`, geen samenvoeging). `DEFAULT_WEIGHTS` draagt `quality 0.03 / reliability 0`; het selecteren van `balanced`/`default` behoudt deze standaardwaarden, het selecteren van een pakket gebruikt de bovenstaande pakketwaarden. Op een koud zwembad (nog geen waarnemingen, dus `quality 0.5` en `reliability 1`) voegen deze twee factoren `+0.04` toe onder een generiek pakket (`0.03 + 0.01`), `+0.045` onder `quality-first` en `+0.05` onder `reliability-first`.
- `tierAffinity`, `specificityMatch` en `resetWindowAffinity` zijn expliciet `0` in elk pakket.
- De nadruk van elk pakket in één oogopslag:
  - **snel verzonden** → latencyInv 0,3048 + gezondheid 0,2667 (lage latentie, gezonde verbindingen)
  - **kostenbesparend** → costInv 0,3324 (goedkoopste tokens winnen)
  - **kwaliteit eerst** → taskFit 0,3524 + stabiliteit 0,1429 + kwaliteit 0,03, de hoogste van elk pakket (beste model voor de taak, consistent)
  - **offline-vriendelijk** → quotum 0,3324 + gezondheid 0,2667 (max. hoofdruimte ongeacht speed/cost)
  - **betrouwbaarheid voorop** → gezondheid 0,3524 + stabiliteit 0,1905 + betrouwbaarheid 0,04, de hoogste van alle pakketten (minste verrassingen)
  - **chaos-modus** → gezondheid 0,4000 + taskFit 0,1905 (het gewichtspakket `auto/chaos` aan zijn panelleden toewijst; de parallelle fan-out leest deze gewichten niet, en dit is geen foutinjectieprofiel, zie [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Controles per verzoek (headers) — #6023 / #6024 / #6025 / #3470

Een `auto` combo is stuurbaar** per aanvraag** via drie headers, zonder de opgeslagen configuratie van de combo te muteren. Deze zijn alleen van toepassing op de `auto` strategie en alleen op het verzoek dat ze bevat; de opgeslagen `modePack`/`budgetCap`/`budgetFallback` van de combo worden gebruikt als de header afwezig is.

| Koptekst                      | Accepteert                                                                                                                                                                                                     | Effect                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | een vooraf ingestelde alias (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) of een onbewerkte pakketnaam (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Overschrijft de scoregewichten voor dit verzoek. `balanced`/`default` forceren de standaardgewichten (geen pakket). Onbekende waarden worden genegeerd (configuratie behouden).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `X-OmniRoute-Budget`          | een positief getal (max USD per aanvraag)                                                                                                                                                                      | Hard kostenplafond: kandidaten waarvan de geschatte kosten dit overschrijden, worden vóór selectie gefilterd. Wat gebeurt er wanneer** elk** kandidaat overschrijdt wordt gecontroleerd door `X-OmniRoute-Budget-Fallback` hieronder.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (standaard, aliassen: `cheapest-viable`, `soft`) of `strict` (aliassen: `block`, `hard`)                                                                                                            | `cheapest`: valt terug naar de wereldwijd goedkoopste kandidaat, ook al overschrijdt deze nog steeds de limiet (legacy-gedrag). `strict`: weigert — te selecteren. Het verzoek mislukt snel met `HTTP 402` in plaats van stilzwijgend te veel uit te geven. Onbekende waarden worden genegeerd.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `X-OmniRoute-Effort`          | `auto` (andere waarden voorbehouden)                                                                                                                                                                           | Op OpenAI Chat Completions-doelen zet de gateway `auto` om in `low`, `medium` of `high` op basis van het laatste gebruikersbericht, de contextlengte en de toolresultaten van vóór de huidige beurt. Het negeert gebeurtenissen na het laatste gebruikersbericht om de inspanning stabiel te houden in een toolloop. Expliciete klantcontroles hebben voorrang. Een `reasoning` object dat alleen een booleaanse `exclude` bevat, regelt de zichtbaarheid, zodat elk combo-doel nog steeds zijn inspanningen kan leveren. De gateway behoudt `exclude` en voegt `reasoning.effort` toe aan doelen die dat object accepteren. De header heeft geen effect op Claude of Gemini doelen (zie `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). Met `reasoning: {"exclude": true}` vragen een `-medium` primair en een `-xhigh` -fallback bijvoorbeeld allebei om verborgen redenering, maar gebruiken ze verschillende inspanningsniveaus. Bij het verzenden van `reasoning: {"exclude": true, "effort": "low"}` blijft `low` bij beide pogingen behouden. De zichtbaarheidsvlag alleen al zorgt er nooit voor dat een verzoek tot adaptieve inspanning leidt. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Resolutie is een pure functie (`open-sse/services/autoCombo/requestControls.ts`); de opgeloste waarden voeden de bestaande `config.modePack` / `config.budgetCap` / `config.budgetFallback` -invoer van de engine. De opgeslagen `config.budgetFallback` van een combo ("strikte" | "goedkoopste") stelt het persistente beleid in; de header overschrijft deze voor één verzoek.

Voor een zacht budget wordt dezelfde set in aanmerking komende modellen gebruikt voor de initiële keuze en nieuwe pogingen, ongeacht de routerstrategie. Als tenminste één model past, valt een mislukte poging niet door naar modellen waarvan de geschatte kosten het plafond overschrijden. Als geen van de initiële kandidaten past, blijven alleen de modellen met de laagste schatting over in de initiële nieuwe pogingsvolgorde. Voor een anderszins in aanmerking komend herstel voor hetzelfde gezin kan nog steeds gebruik worden gemaakt van een broer of zus die niet in de combo staat, maar alleen met een bekende schatting binnen het plafond (of niet hoger dan de laagste schatting als de zachte terugval van toepassing is). Bij een strikt budget moet het herstel ook een bekende schatting binnen het plafond hebben.

## Alle routeringsstrategieën

OmniRoute's combo-engine ondersteunt** 22 routeringsstrategieën** (aangegeven in `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). De Auto Combo-engine zelf valt onder de `auto`-strategie; de anderen zijn beschikbaar voor aanhoudende combo's.

| Strategie           | Beschrijving                                                                                                                                                                                                                                                                                                                                                                                                           |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Eerste doel geordende lijst met expliciete prioriteit                                                                                                                                                                                                                                                                                                                                                                  |
| `weighted`          | Proportionele willekeurige trekking per aanvraag op basis van streefgewicht; de andere doelen worden fallbacks (zie hieronder)                                                                                                                                                                                                                                                                                         |
| `round-robin`       | Blader op volgorde door doelen, in plakkerige batches (standaard 3 successen per doel; zie hieronder)                                                                                                                                                                                                                                                                                                                  |
| `context-relay`     | Prioriteitsvolgorde plus een samenvatting van de overdracht wanneer het gesprek naar een ander account wordt verplaatst                                                                                                                                                                                                                                                                                                |
| `fill-first`        | Vul het quotum van elk doel voordat u naar het volgende gaat                                                                                                                                                                                                                                                                                                                                                           |
| `p2c`               | Probeer twee doelen uit en geef de voorkeur aan de gezondere, snellere                                                                                                                                                                                                                                                                                                                                                 |
| `random`            | Fresh Fisher-Yates shuffle per verzoek; opeenvolgende verzoeken kunnen op hetzelfde doel beginnen                                                                                                                                                                                                                                                                                                                      |
| `least-used`        | Kies het doel met de minste geregistreerde verzoeken in deze combo (per model + account)                                                                                                                                                                                                                                                                                                                               |
| `cost-optimized`    | Probeer eerst de laagste catalogusinvoertokenprijs; onbekende prijzen gaan als laatste (niet de definitieve aanvraagkosten)                                                                                                                                                                                                                                                                                            |
| `reset-aware` ⭐    | Score overgebleven sessie en wekelijkse quota plus reset-urgentie; bijna-banden roteren                                                                                                                                                                                                                                                                                                                                |
| `reset-window`      | Geef de voorkeur aan doelen waarvan de quotaperiode het snelst wordt gereset                                                                                                                                                                                                                                                                                                                                           |
| `expiry-first`      | Besteed eerst het account waarvan het quotum anders ongebruikt zou verlopen — het hoogste overgebleven bedrag met de dichtstbijzijnde resetdeadline gaat als eerste                                                                                                                                                                                                                                                    |
| `headroom`          | Kies het doel met de meeste resterende quotumruimte                                                                                                                                                                                                                                                                                                                                                                    |
| `quota-weighted`    | Verdeel verzoeken op basis van de beschikbaarheid van quota en de belasting tijdens de vlucht; sessieaffiniteit behouden                                                                                                                                                                                                                                                                                               |
| `strict-random`     | Geschud kaartspel per combo: elk doelwit wordt één keer gebruikt voordat het opnieuw wordt geschud; de laatste van de ene cyclus begint nooit met de volgende                                                                                                                                                                                                                                                          |
| `auto`              | Gebruik Auto Combo scoring (16-factor) —** aanbevolen**                                                                                                                                                                                                                                                                                                                                                                |
| `lkgp`              | Laatst bekende goede pad (pint vast aan de laatste succesvolle provider en valt vervolgens terug op regels)                                                                                                                                                                                                                                                                                                            |
| `context-optimized` | Probeer eerst het grootste bekende contextvenster (opgeloste limieten voor modelmogelijkheden)                                                                                                                                                                                                                                                                                                                         |
| `cache-optimized`   | Geef de voorkeur aan de in aanmerking komende verbinding die waarschijnlijk het promptvoorvoegsel in de cache bevat (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                          |
| `fusion` 🧬         | Waaier uit naar een panel van parallelle modellen en synthetiseer vervolgens één antwoord via een rechter (zie hieronder)                                                                                                                                                                                                                                                                                              |
| `pipeline`          | Voer doelen opeenvolgend uit, waarbij de uitvoer van elke stap wordt samengevoegd met de invoer van de volgende stap; alleen het uiteindelijke antwoord wordt geretourneerd (#6396)                                                                                                                                                                                                                                    |
| `jev`               | Door de gebruiker gerangschikte voorkeurslijst; Jev geeft toe welke vermeldingen voor dit verzoek worden uitgevoerd. Winnaar eerst, de rest bewaart uw bestelling. Betaald: alleen gebeld als `COMBO_JEV_STRATEGY_ENABLED` aanstaat (standaard uit); elke aanroep verzendt een begrensd fragment, of de zoekopdracht of pagina URL, naar api.typesafe.ai. Valt terug op uw bestelling indien niet beschikbaar (#15276) |

⭐ = Nieuw in v3.8.0 · 🧬 = Nieuw in v3.8.36

De `jev` strategie voert alleen betaalde TypeSafe oproepen uit als `COMBO_JEV_STRATEGY_ENABLED` is ingeschakeld. Een opgeslagen TypeSafe sleutel alleen maakt dit niet mogelijk. Als de vlag uit is, houdt de combo de order van de operator aan zonder die oproep te doen (`open-sse/services/combo/jevAsk.ts`). Wanneer OmniRoute geen gebruikerstekst vindt om te verzenden, houdt de combo die volgorde ook aan zonder te bellen. Het leest alleen `messages`, `input` en `prompt`, dus dit omvat een reranking, een insluitingsverzoek waarvan `input` een lijst is, een afbeelding in een gesprek zonder tekst, en een zoekopdracht of het ophalen van een pagina in een combo die `jev` alleen voor chat kiest.

Een combo kan ook `jev` kiezen voor zijn `search` of `web-fetch` route. Die route stuurt de zoekopdracht of de pagina URL naar api.typesafe.ai, nooit de resultaten of de paginatekst. De URL gebruikt zijn gebruikersinfo, zijn fragment en de queryparameters die niet op de toelatingslijst in `open-sse/services/combo/jevWebCapabilities.ts` staan; het pad wordt verzonden zoals het is. De provider die Jev kiest, wordt als eerste uitgevoerd en elk ander doelwit blijft in uw volgorde als reserve.

### Prioriteitsvolgorde en compatibiliteitsverzoek

`priority` begint met de volgorde die in de combo is opgeslagen. Dat is de basislijn, en geen belofte dat voor elk verzoek het eerste geconfigureerde doel zal worden geprobeerd.

Een kort verzoek kan bijvoorbeeld de opgeslagen bestelling behouden, terwijl een lang verzoek eerst een lager gerangschikt model kan proberen. Als wordt geschat dat het verzoek de bekende contextlimiet van een doel overschrijdt en er meerdere kandidaten overblijven, kan het compatibiliteitsfilter doelen promoten die lijken te passen. De raming kan zowel het input- als het gevraagde outputbudget omvatten. De gepromote doelen behouden hun opgeslagen volgorde, en de doelen met een te klein of onbekend contextvenster volgen ze, ook in opgeslagen volgorde. Een te klein of onbekend contextvenster is op zichzelf geen harde uitsluiting. In één geval worden de passende doelen nog steeds opnieuw geordend: wanneer de schatting hoger is dan een handmatige contextoverschrijving, maar niet meer dan vijf keer zo hoog, gaan de passende doelen met een opgeslagen overschrijving eerst, dan dat handmatige overschrijvingsdoel en vervolgens de passende doelen waarvan de limiet alleen uit de catalogus komt. Een opgeslagen overschrijving kan afkomstig zijn van automatische modeldetectie, maar ook van een bewerking door een operator.

Met de combo-optie `demoteZeroOutputHeadroom`, standaard uitgeschakeld, kan de gevraagde uitvoer ook de volgorde wijzigen. Als dit is ingeschakeld, wanneer een verzoek om redenering vraagt en het bekende outputplafond van een redeneerdoel gelijk is aan `max_tokens`, worden de latere doelen met een bekend groter plafond eerder geprobeerd, omdat redenering het hele budget kan gebruiken voordat het antwoord begint. Schakel het in in de geavanceerde instellingen van de combo ("Probeer eerst modellen met meer uitvoerruimte") of stel het in in de `config` van de combo. De globale combo wordt standaard ingesteld en de provider negeert deze.

De optie verandert alleen de volgorde. Het verhoogt nooit de `max_tokens` van de cliënt, dus stuurt het op zichzelf dezelfde waarde naar het doel met het hogere plafond (`open-sse/services/reasoningTokenBuffer.ts`). Het grotere plafond wordt in twee gevallen gebruikt:

- Een verzoek in OpenAI-formaat gaat naar een doel in Claude-formaat met een numeriek denkbudget. De vertaler telt dat budget op bij `max_tokens`, tot aan het plafond van het doel (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` wordt boven de gevraagde waarde ingesteld. OmniRoute verhoogt vervolgens `max_tokens` naar die verdieping, tot aan het plafond van het doelwit.

Vijf dingen beperken de verandering:

- Een doel dat alleen vooruitgang wil boeken bij het opraken van de quota, blijft op zijn plaats, en geen enkel later doel gaat daar verder op vooruit.
- In een `weighted` combo gaat een doelwit waarvan de stap het gewicht `0` heeft, nooit vooruit. Het blijft een terugval.
- Een doel met een onbekend contextvenster passeert nooit een doel waarvan bekend is dat het past.
- Geen enkel doel verplaatst zich van de ene contextgroep naar de andere. Wanneer wordt geschat dat het verzoek de bekende contextlimiet van een doel overschrijdt, vormen de passende doelen met een opgeslagen contextoverschrijving een groep die voorop blijft lopen op de alleen uit de catalogus bestaande doelen, zelfs als er geen uitvoerruimte meer over is. `priority` en `auto` splitsen de groepen alleen wanneer de schatting hoger is dan een handmatige contextoverschrijving, maar niet meer dan vijf keer (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` behoudt de opgeslagen volgorde.

De optie heeft geen effect in `round-robin`, `jev`, `fusion` en `pipeline` combo's. Het herschikt ook niet de ingangen van een combo die een geneste combo met `nestedComboMode: "execute"` uitvoert; de geneste combo volgt zijn eigen instelling. In strategieën zoals `cost-optimized`, `least-used` en `random` wordt de prompt-cache-affiniteit later uitgevoerd en kan de doelen opnieuw worden geordend. In `context-relay` gebeurt dat alleen wanneer de client een `prompt_cache_key` verzendt, op het hoogste niveau of in `metadata` (`open-sse/services/combo/targetResolution.ts`).

Als `evalRouting` is ingeschakeld, kunnen in aanmerking komende recente evaluatieresultaten de doelen opnieuw rangschikken voordat het compatibiliteitsfilter wordt uitgevoerd.

Wanneer u een wijziging in de volgorde onderzoekt, vergelijk dan de beoogde doelen voor het daadwerkelijke verzoek met de opgeslagen lijst. Controleer op evaluatiegestuurde routering en op de contextvensters en overschrijvingen van de doelen. Het `Trying model N/M` logboek geeft de positie in de pogingsvolgorde van het verzoek weer, niet het geconfigureerde slot. De MCP tool `omniroute_simulate_route` rapporteert een fallback-boom uit de geconfigureerde lijst. Het accepteert een tokenschatting voor de kostenberekening, geen aanvraagtekst, en voert het compatibiliteitsfilter voor live aanvragen niet uit. Een korte probe of de simulatie kan dus een andere volgorde laten zien dan een lang verzoek.

### `weighted` semantiek

`weighted` is een** proportionele willekeurige trekking per verzoek** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), geen equalizer:

- Elk verzoek trekt** een** stap met waarschijnlijkheid `weight / totalWeight`; de overige stappen worden geordend op aflopend gewicht als terugvalketen voor dat verzoek.
- Een stap waarvan het gewicht `0` is (of ontbreekt).** nooit getekend** terwijl elke andere stap een gewicht > 0 — heeft, kan deze alleen als terugval dienen nadat de getekende stap mislukt. Alleen wanneer** alle** gewichten zijn 0, wordt de selectie uniform.
- Stappen waarvan de doelen allemaal niet beschikbaar zijn — provider stroomonderbreker `OPEN`, verbinding cooldown, model lockout — worden verwijderd uit de trekking voordat het gebeurt (`open-sse/services/combo/targetResolution.ts`), zodat een enkele gezonde stap tijdelijk elk verzoek kan winnen.
- `stickyWeightedLimit` (combo config, standaard `1` = uit) zet de getekende stap vast voor zoveel opeenvolgende successen voordat er opnieuw wordt getekend.

Gebruik voor strikte rotatie `round-robin`; Gelijke gewichten op `weighted` geven een statistisch — geen strikt — saldo.

### Agentische pijplijnmodus

Een `pipeline` combo met ten minste twee modellen kan zich aanmelden voor planner/executor routering met `config.agenticOrchestration.enabled`. Het eerste doelwit is eigenaar van de planning en de eindantwoorden; het tweede doel zendt client-native tooloproepen uit. OmniRoute detecteert voortzettingen van toolresultaten uit het aanvraagprotocol, vraagt de planner of er nog een toolronde nodig is, en maakt op dynamische wijze de uitvoerder of planner de klantgerichte laatste stap.

Optioneel hanteert `config.agenticOrchestration.contextCompaction` vóór elke planner of uitvoerder een apart payloadbudget. Schakel het expliciet in:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Dit zijn geserialiseerde JSON tekenbudgetten die door de operator zijn geselecteerd, geen token-contextvensters of gegarandeerde upstream-limieten. Exact model IDs overschrijft de standaard. Boven de drempel verwijdert compactie identieke gereedschapsdefinities, trimt overmaats gereedschapsbewijsmateriaal met een overzicht en verwijdert oude complete geschiedenisgroepen richting de doelverhouding. Het behoudt system/developer-instructies, het laatste gebruikersverzoek, de laatste toolronde inclusief parallelle calls/results en de leidende routeringsinstructie van Gemini. Instructies op het hoogste niveau en gereedschapsinstellingen blijven behouden. Een weglatingsmarkering registreert de verwijderde geschiedenis; dit is deterministisch bijsnijden, geen semantische samenvatting. Als de vastgezette context het budget nog steeds overschrijdt, retourneert het verzoek 413 voordat contact wordt opgenomen met het model. Als verdichting is uitgeschakeld of onder de drempel ligt, wordt het verzoek ongewijzigd doorgegeven.

Bij voortzetting van gereedschapsresultaten stopt OmniRoute ook met de uitvoering wanneer twee opeenvolgende voltooide rondes dezelfde tooloproepen herhalen met ongewijzigde resultaten, of wanneer elk expliciet gemarkeerd resultaat in twee opeenvolgende rondes mislukt. Gewijzigde resultaten maken herhaalde oproepen mogelijk (bijvoorbeeld polling). De bewaker wordt gereset bij een nieuw gebruikersverzoek, groepeert parallelle oproepen in één ronde en ondersteunt Anthropic, chatvoltooiingen, reacties en Gemini geschiedenissen. De planner ontvangt de reden en is eigenaar van het uiteindelijke antwoord, ook als hij om een nieuwe gereedschapsronde vraagt.

Extra modellen na het tweede doel zijn bestelde executor-back-ups. Een mislukte HTTP-reactie of transportuitzondering gaat door naar de volgende uitvoerder, met dezelfde plannerbeslissing en eigen tools, maar de eigen stapprompt en opgeloste verbinding van die uitvoerder. Het eerste succesvolle antwoord wordt ongewijzigd geretourneerd, inclusief SSE streaming; Mislukkingen nadat een succesvolle stream is gestart, kunnen hier niet opnieuw worden geprobeerd. Als alle executeurs falen, wordt de laatste fout geretourneerd. Klant breekt verzending stop.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

De uitvoerder kan in één reactie meerdere onafhankelijke oproepen uitzenden. Afhankelijke oproepen worden afgehandeld in latere resultaatbeurten van de clienttool, waarbij de planner elk resultaat beoordeelt. `maxToolRounds` is standaard `8` en accepteert `1`–`32`; eenmaal bereikt, moet de planner het best beschikbare eindantwoord produceren. De beslissingen van de interne planner worden gebufferd, terwijl het geselecteerde klantgerichte antwoord de oorspronkelijke streamingvoorkeur behoudt.

### `round-robin` sticky batch- en accountuitbreiding

Round-robin is batchgewijs, niet één verzoek per stap:

- `stickyRoundRobinLimit` (combo config, dan `comboStickyRoundRobinLimit`, dan `settings.stickyRoundRobinLimit`, standaard** 3** ) behoudt hetzelfde doel voor zoveel opeenvolgende successen voordat het roteert. Stel de combo-overschrijving in op `1` voor rotatie met één verzoek. De combo-editor toont de effectieve waarde en uit welke laag deze afkomstig is.
- `connectionAwareExpansion` (comboconfiguratie, vervolgens instellingen, standaard** vals** ) breidt elke stap op providerniveau uit naar doelen per account vóór rotatie. Groep-B-strategieën (prioriteit, gewogen, round-robin, willekeurig, p2c, minst gebruikt, kostengeoptimaliseerd, lkgp, eerst vullen, strikt willekeurig, context-geoptimaliseerd, cache-geoptimaliseerd, context-relay, fusie, pijplijn, jev) behouden een weergave op providerniveau totdat dit is ingeschakeld. De combo-editor stelt overnemen / aan / uit bloot; inherit gebruikt de globale standaard (uit).
- Lokale routering met prompt-cache (`promptCacheAffinityEnabled`, standaard** WAAR** ) herschikt vastgezette verbindingen zodat overeenkomende cachesleutels op één account blijven. Het heeft voorrang op round-robin en gewogen rotatie over vastgezette stappen per account. Schakel het uit onder Instellingen → Combo-standaardinstellingen als u strikte rotatie nodig heeft. Er is geen overschrijving per combinatie.

Voor rotatie van meerdere accounts op één model heeft u de voorkeur** één dynamische accountstap** (lege `connectionId`, hele pool) met vaste limiet `1`, niet drie vastgezette `connectionId`'s. Vastgezette stappen plus affiniteit vallen samen op hetzelfde account, zelfs als de RR teller vooruitgaat.

### Redenering holdback (opt-in)

Standaard commit een combo een streamingdoel op het moment dat de eerste gebeurtenis reden heeft. Een doelwit dat een tijdje redeneert en vervolgens wordt afgesneden, heeft de stream al vastgelegd, dus de combo kan niet netjes mislukken. De holdback dicht dat gat voor combo's die erom vragen:

- Het heeft de functievlag `COMBO_REASONING_HOLDBACK_ENABLED` nodig (standaard** uit** ) en `retainReasoningBeforeAnswer: true` in de combo's** eigen** configuratie. Instellingen → Combo-standaardinstellingen staan dit nooit toe.
- Reikwijdte: een streaming, enkelkeuze Chat Completions-verzoek met een geschiedenis in platte tekst (geen tools, toolresultaten of media), geen gebonden sessie of vastgezet model, en sequentiële verzending (geen hedging, geen beschermd prioriteitsdoel). Al het andere houdt het gedrag van vandaag in stand. Het draait binnen de per-target first-output poort, dus het heeft ook een per-target time-out boven `0` nodig: als de time-out uitgeschakeld is, wordt de holdback niet toegepast (de redenering stroomt zoals gewoonlijk) en de loper logt een waarschuwing met de naam van het doel.
- Terwijl het doelwit alleen redeneringen, rolgebeurtenissen of opmerkingen verzendt, wordt de stream vastgehouden. Het eerste antwoordtoken, de tooloproep, de weigering, de eindreden of het niet-herkende frame verplichten het en elke vastgehouden byte bereikt de klant één keer, in volgorde. Hoogstens** 64 KiB** wordt vastgehouden en het resterende budget voor eerste output van het doel blijft nog steeds van toepassing.
- Als het doel wordt afgesneden, een time-out optreedt of de limiet wordt overschreden tijdens het redeneren, gaat de combo naar het volgende doel. Hetzelfde gebeurt wanneer de beurt sluit op de uitvoerlimiet (`finish_reason` `length`, of een onbewerkte `max_tokens`) na alleen redeneren: niets van dat doel bereikt de klant, en wanneer geen later doel antwoordt, retourneert de combo de geaggregeerde `502` fout. Alleen een cut of time-out laat een diepgang achter; overflow en de outputlimiet sturen nooit één door. Het concept wordt alleen doorgestuurd naar een doel waarvan de provider wordt vermeld in de `reasoningCheckpointProviders` van de combo, geciteerd als niet-vertrouwde JSON gegevens in een leidend systeembericht waarbij de inloggegevens zijn geredigeerd. Een doel dat niet in de lijst staat, of een verzoek dat tools zou kunnen aanroepen, krijgt de oorspronkelijke hoofdtekst. Ondertekende, gecodeerde of verborgen redeneringen maken nooit deel uit van een concept.
- Het ontwerp leeft alleen in het geheugen voor het verzoek. Het wordt nooit geregistreerd en de verzending die het doorstuurt, wordt afgehandeld als een verzoek zonder logboek: geen oproeplogboek, pijplijnopname of behouden verzoeklading houdt de instantie die het draagt (gebruikstellers en resultaten worden nog steeds geregistreerd).

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### Een afgebroken stream hervatten (opt-in)

De bovenstaande holdback verwerkt een snee tijdens het redeneren. Een verlaging nadat een deel van het antwoord de klant heeft bereikt, is een ander geval: de combo kan het hervatten bij het volgende doel.

- Het heeft de functievlag `COMBO_STREAM_CHECKPOINT_ENABLED` nodig (standaard** uit** ), `resumeStreamFromCheckpoint: true` in de combo's** eigen** config en een niet-lege `reasoningCheckpointProviders`; alleen een later doelwit van een beursgenoteerde aanbieder kan het overnemen. Het heeft geen `retainReasoningBeforeAnswer` nodig.
- Het bereik is hetzelfde als de holdback (streaming, chatvoltooiingen met één keuze, geschiedenis in platte tekst, geen gebonden sessie of vastgezet model, sequentiële verzending).
- Eén vervanging per snede, toegelaten door de normale poorten, met behulp van één slot `maxGlobalAttempts`. Het moet een exact anker uit de geleverde tekst weerspiegelen; de cliënt ontvangt dan alleen wat volgt. Zonder een overeenkomend anker, of bij een fout, behoudt de client zijn voorvoegsel en krijgt hij de oorspronkelijke fout.

Details, limieten en voorrang boven voortzetting met hetzelfde doel: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## Fusiestrategie

`fusion` is de enige strategie die **niet** één enkel doel kiest. De prompt wordt
parallel naar **elk model in het panel** verzonden, waarna een configureerbaar
**beoordelaarsmodel** één definitief antwoord samenstelt uit alle panelantwoorden. Overgenomen
uit upstream `decolua/9router` (het Fusion-ontwerp van OpenRouter); implementatie in
`open-sse/services/fusion.ts`.

Zo werkt het:

0. **Omzeiling voor aanvragen met tools** — een aanvraag met een niet-lege `tools`-array
   waarbij `tool_choice` niet expliciet op `"none"` is ingesteld, slaat het panel volledig
   over: de aanvraag wordt rechtstreeks naar één model gerouteerd (de geconfigureerde
   beoordelaar of `panel[0]`), waarbij `tools`/`tool_choice` ongewijzigd worden doorgegeven.
   Panelleden hebben geen toegang tot tools en de synthese-instructie van de beoordelaar
   ontmoedigt het genereren van tool-calls, zodat agentische/tool-aanroepende clients een
   echte beslissing over de tool-call krijgen in plaats van gesynthetiseerd proza (#6771).
1. **Uitwaaiering** (alleen voor aanvragen zonder tools) — de prompt wordt tegelijkertijd
   naar elk model in het panel verzonden, waarbij niet-streamen wordt afgedwongen en tools
   worden verwijderd (de beoordelaar heeft volledig proza nodig om een synthese te maken).
2. **Verzameling met quorumrespijt** — zodra `minPanel` antwoorden zijn ontvangen, start
   een korte respijttimer voor de achterblijvers, waarna de fusie doorgaat met wat er is
   verzameld. Dit beperkt de tijdstraf van het langzaamste model, begrensd door een harde
   time-out.
3. **Synthese door de beoordelaar** — panelantwoorden worden geanonimiseerd (`Source 1`,
   `Source 2`, … — zodat de beoordelaar de inhoud weegt, niet het modelmerk) en aan de
   beoordelaar doorgegeven. Deze analyseert consensus / tegenstrijdigheden / gedeeltelijke
   dekking / unieke inzichten / blinde vlekken en schrijft vervolgens **één** gezaghebbend
   antwoord. De aanroep van de beoordelaar behoudt de oorspronkelijke `stream`-vlag en tools
   van de client, zodat streamen en verderop gelegen toolgebruik blijven werken.
4. **Geleidelijke degradatie** — 0 panelantwoorden → `503`; precies 1 overblijvend antwoord
   → dat antwoord wordt rechtstreeks geretourneerd (er valt niets samen te voegen); een
   panel met één model antwoordt rechtstreeks.

Een panellid mag ook een `combo-ref`-stap zijn (`{kind: "combo-ref", comboName: "..."}`) die naar
een andere combo verwijst — deze wordt verwerkt als **één black-boxstem in het panel** (een
volledige recursieve dispatch naar de combo waarnaar wordt verwezen, niet een uitwaaiering naar
de afzonderlijke doelen van die combo), met dezelfde diepte-/cyclusbeveiliging die elke andere
strategie die combo-ref gebruikt al toepast (#6764).

### Configuratie

Geconfigureerd in de `config`-blob van de combo (geen schemamigratie — de bestaande
`combos`-tabel wordt hergebruikt):

| Veld                                     | Type     | Standaard         | Doel                                                                                       |
| :--------------------------------------- | :------- | :---------------- | :----------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | eerste panelmodel | Model dat het definitieve antwoord samenstelt                                              |
| `config.fusionTuning.minPanel`           | `number` | `2`               | Vereiste geslaagde antwoorden voordat de respijttimer start (begrensd op `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`            | Hoelang op achterblijvers wordt gewacht nadat het quorum is bereikt                        |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`           | Absolute limiet zodat één vastgelopen model de aanvraag niet kan blokkeren                 |

De standaardwaarden staan in `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

### Voorbeeld

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

Roep deze vervolgens aan zoals elke andere combo: `{"model":"fusion-panel","messages":[...]}`.

## Virtuele Auto-Combo-fabriek

De Auto Combo-engine vereist geen vooraf gedefinieerde combo's. In plaats daarvan bouwt `open-sse/services/autoCombo/virtualFactory.ts` kandidaten on-the-fly:

1. Trekt `getProviderConnections({ isActive: true })` (alle ingeschakelde verbindingen)
2. Filtert op degenen met geldige inloggegevens (API sleutel of niet-verlopen OAuth token via `hasUsableOAuthToken()`)
3. Kruisverwijzingen met `getProviderRegistry()` voor de beschikbaarheid van modellen + -prijzen
4. Voor elk tupel `(provider, model, connection)` wordt een `VirtualAutoComboCandidate` gebouwd
5. Kiest `connection.defaultModel` (of het eerste model van het register) als verzendingsdoel
6. Scoort elke kandidaat met behulp van de `scorePool()` met 16 factoren en het gewichtspakket van de variant
7. Retourneert de resulterende `AutoComboConfig` in het geheugen voor `handleComboChat()` — is nooit doorgezet naar DB

Dit betekent** door een nieuwe provider toe te voegen waarbij `auto/*` is ingeschakeld, wordt de kandidatenpool automatisch uitgebreid** — geen handmatige combo-bewerking nodig. De virtuele combo wordt per verzoek opnieuw opgebouwd, zodat nieuw toegevoegde of nieuw gezonde verbindingen onmiddellijk worden opgepikt.

De kandidaat-bouwer gebruikt gedecodeerde, gesynchroniseerde en aangepaste catalogusrijen alleen opnieuw als de huidige SQLite waarde ongewijzigd is. De kandidatenpool wordt niet in de cache opgeslagen, dus catalogusbewerkingen en -verwijderingen worden weerspiegeld in de volgende build.

## Zelfherstel

- **Tijdelijke uitsluiting**: Score < 0.2 → 5 min uitgesloten (progressieve back-off, maximaal 30 min)
- **Bewustzijn van circuit breaker**: OPEN → automatisch uitgesloten; HALF_OPEN → probe-aanvragen
- **Incidentmodus**: >50% OPEN → exploratie uitschakelen, stabiliteit maximaliseren
- **Herstel na afkoelperiode**: Na uitsluiting is de eerste aanvraag een "probe" met een kortere time-out

## Bandietenverkenning

5% van de verzoeken (configureerbaar) wordt ter verkenning naar willekeurige providers doorgestuurd. Uitgeschakeld in incidentmodus.

Een gesprek dat al een bruikbaar account heeft, neemt niet deel aan willekeurige trekkingen: noch verkenning, noch de rotatie tussen close scores verplaatst het, omdat een zet de stroomopwaartse promptcache kost. Het blijft op het model waarop het is geopend, zelfs als er een goedkoper model beschikbaar is: het prijsvoordeel van een ander model telt niet mee bij het verplaatsen ervan, en een hogere prijs telt nog steeds in het nadeel van dat model. Het verandert van model wanneer de score van een andere kandidaat minstens 0,1 hoger is zonder dat voordeel (beide zijn bijvoorbeeld gemeten en de andere is veel sneller), wanneer zijn model boven het aanvraagbudget ligt, of wanneer zijn account is gepauzeerd, buiten het quotum of buiten de lijst van de API sleutel. Een model zonder gemeten latentie wordt gescoord met een veronderstelde latentie; wanneer een van beide kanten van die vergelijking wordt aangenomen, telt het andere model niet sneller dan het model dat in gebruik is. Nieuwe gesprekken nemen nog steeds deel, en dat geldt ook voor elk verzoek wanneer `disableSessionStickiness` is ingeschakeld. Dit geldt voor de `rules` en `score` routers.

## API

Er is** geen speciaal `POST /api/combos/auto` eindpunt** — Auto-Combo wordt op twee manieren gebruikt:

1. **Zero-config (aanbevolen):** Stuur elk chatvoltooiingsverzoek met `model: "auto"` of `model: "auto/<variant>"`. De virtuele fabriek bouwt de combo per verzoek — geen persistentie, geen API-oproepen nodig.

2. **Aanhoudende combo met `strategy: "auto"`:** Maak een normale combo via `POST /api/combos` en stel `strategy: "auto"` plus `config.auto.weights` / `config.auto.candidatePool`. Er wordt gebruik gemaakt van dezelfde score-engine; de combo wordt opgeslagen in `combos` en kan opnieuw worden gebruikt door ID.

Ter ontdekking vermeldt `GET /api/combos/auto` elke variant met de opgeloste kandidatenpool plus `context_length` / `max_output_tokens` — de MAX in de vensters van de kandidatenpool. Clients (bijvoorbeeld de opencode plug-in) moeten deze waarden adverteren in plaats van `0`: een nulcontext schakelt de automatische compressie van opencode volledig uit, waardoor sessies kunnen groeien totdat de geschiedenisopschoning van de gateway de context vernietigt. MAX is veilig om te adverteren omdat het automatische combo-contextvoorfilter grote verzoeken naar kandidaten met een groot venster routeert.

```bash
# Zero-config usage (no combo creation)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Persisted auto combo via the regular combos endpoint
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

<a id="auto-router-strategies"></a>

### Strategieën voor automatische routers

Aanhoudende `strategy: "auto"` combo's kunnen `config.routerStrategy` (of oudere `config.auto.routerStrategy`) instellen op een van:

- `rules` — standaard gewogen score
- `score` — selecteert de hoogst geconfigureerde gewogen score. Exacte banden behouden de geconfigureerde kandidaatvolgorde; de bestaande `explorationRate` monsters uit de volledig gerangschikte pool. Een lopend gesprek blijft op zijn model tenzij een ander gesprek minimaal 0,1 hoger scoort zonder een lagere prijs te rekenen.
- `cost` / `eco` — goedkoopste gezonde aanbieder
- `latency` / `fast` — laagste p95-latentie met betrouwbaarheidsboete
- `sla-aware` / `sla` — geven de voorkeur aan kandidaten die voldoen aan p95-latentie, foutenpercentage en optionele kosten SLOs
- `lkgp` — laatst bekende goede aanbieder eerst
- `nadir` — vraag [Nadir](https://getnadir.com) 's beslissing API welk model in de pool de prompt nodig heeft; opt-in, fail-open naar `rules`
- `decision` — vraag een geconfigureerde beslisser (TypeSafe System One, uw eigen beslissing URL of een van de eigen modellen van de combo) welk model in de pool bij het verzoek past; achter de standaard-off `COMBO_DECISION_ROUTER_ENABLED` vlag, fail-open naar `rules`

### Routerstrategieën in detail

De auto-combo-motor stelt 7 plug-in beschikbaar**RouterStrategy** implementaties die u kunt uitwisselen via `config.routerStrategy` (of de oudere `config.auto.routerStrategy`). Elke strategie kiest één provider uit de kandidatenpool, op basis van een `RoutingContext` (taaktype, tool/vision-hints, tokenschatting, optioneel SLA beleid, optionele laatst bekende goede provider).

#### 1. `rules` (standaard) — gewogen score met 16 factoren

Omhult de bestaande score-engine. Filtert `OPEN`-stroomonderbrekerkandidaten uit, voert vervolgens `scorePool()` uit met het huidige taaktype en `getTaskFitness()` en kiest de best scorende provider.

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**Wanneer te gebruiken** : Standaard. Gebruik dit wanneer u een evenwichtige afweging tussen alle signalen wilt.

**Alias** : `rules` (geen alias)

---

#### 2. `cost` / `eco` — goedkoopste gezonde aanbieder

Sorteert de kandidatenpool op `costPer1MTokens` (oplopend) en kiest de goedkoopste. Filtert eerst `OPEN` kandidaten eruit.

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Wanneer te gebruiken** : kostengevoelige werklasten, batchverwerking of achtergrondtaken.

**Aliassen** : `cost`, `eco`

---

#### 3. `latency` / `fast` — laagste p95-latentie met betrouwbaarheidsboete

Sorteert op `p95LatencyMs + (errorRate * 1000)`. De foutmarge zorgt ervoor dat onbetrouwbare providers lager in de ranking komen te staan, zelfs als hun nominale latentie laag is.

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Wanneer te gebruiken** : Latentiegevoelige workloads zoals realtime chat, automatisch aanvullen of interactieve codeerassistenten.

**Aliassen** : `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO naleving

Geeft elke kandidaat een score op basis van hoe goed deze voldoet aan het geconfigureerde SLO beleid:

| Factor            | Gewicht | Formule                                                 |
| ----------------- | ------- | ------------------------------------------------------- |
| Latentiescore     | 35%     | `threshold / max(value, ε)`                             |
| Foutscore         | 35%     | `threshold / max(value, ε)`                             |
| Gezondheidsscore  | 15%     | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)       |
| Kostenscore       | 10%     | `threshold / max(value, ε)` of omgekeerd genormaliseerd |
| Stabiliteitsscore | 5%      | inverse genormaliseerde latentie stddev                 |

Bij `hardConstraints: true` worden de kandidaten primair gesorteerd op** overtredingsscore** (hoe ver ze elke SLO overschrijden), en vervolgens op basis van een samengestelde score. Anders is het slechts de samengestelde score.

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... scores each candidate against policy: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**SLA velden** (ingesteld op de combo-configuratie):

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**Wanneer te gebruiken** : Productieworkloads met strikte latentie-, foutpercentage- of kostenbudgetten.

**Aliassen** : `sla-aware`, `sla`

---

#### 5. `lkgp` — laatst bekende goede aanbieder eerst

Probeert de** laatst bekende goede aanbieder** (indien ingesteld) eerst, en valt dan terug op de `rules` strategie. Handig voor sessiekleverigheid. — dezelfde provider handelt vervolgverzoeken af in een gesprek.

Wanneer de prijs het grootste gewicht heeft (het `cost-saver` pakket, of aangepaste gewichten die hetzelfde doen), scoort het de modellen van die aanbieder en kiest het de beste. Snelheid telt pas als elk van deze modellen een gemeten latentie heeft. Een gesprek blijft op het huidige model, tenzij een ander gesprek duidelijk wint. Bij andere gewichten wordt het eerste model in de pool gekozen.

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        if (weighsPriceMost(context.weights)) {
          const guessed = candidates.some((c) => c.latencyAssumed);
          const scored = getStrategy("score").select(candidates, {
            ...context,
            weights: guessed
              ? { ...context.weights, latencyInv: 0, stability: 0 }
              : context.weights,
            explorationRate: 0,
          });
          return { ...scored, strategy: this.name /* ... */ };
        }
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Fallback to rules strategy
    return getStrategy("rules").select(pool, context);
  }
}
```

**Wanneer te gebruiken** : gesprekken met meerdere beurten waarbij u wilt dat dezelfde provider vervolgverzoeken afhandelt (bijvoorbeeld voor caching, contextcontinuïteit of prijsconsistentie).

**Alias** : `lkgp` (geen alias)

---

#### 6. `nadir` — promptbewuste modelkeuze via Nadir

Elke bovenstaande strategie rangschikt de kandidaten op basis van hun eigen telemetrie; geen van hen leest het verzoek. `nadir` stuurt de laatste gebruikersbeurt plus de model-ID's van de pool naar [Nadir](https://getnadir.com) 's beslissing API (`POST /v1/bucket`) en routeert naar het model dat Nadir uit dat menu selecteert (`simple` → het goedkoopste geschikte model, `complex` → het grensmodel). De verbinding die dat model bedient, wordt nog steeds gekozen door `rules`, dus quota, status en kosten blijven bepalen welk account.

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY` en `OMNIROUTE_NADIR_BASE_URL` zijn env-fallbacks voor de twee strings. `baseUrl` is alleen nodig voor een zelfgehoste Nadir (een volgende `/v1` wordt getolereerd). Keyless-gesprekken komen terecht op het anonieme niveau van Nadir, dat per IP beperkt is. Met een sleutel ( [maak er één aan](https://app.getnadir.com/dashboard/api-keys) ) wordt elke beslissing vastgelegd in uw Nadir-dashboard en telt als een Nadir-verzoek: de eerste 50 per maand zijn gratis, daarna trekt iedereen een vergoeding per verzoek van een prepaid saldo ( [huidige prijs](https://getnadir.com/pricing) ). Op een leeg saldo antwoordt Nadir HTTP 402, de logregel draagt de `balance_empty` reden, en de combo-routes met `rules` totdat je opwaardeert. Volledige installatie en verificatie: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Wat de doos verlaat: de tekst van het laatste gebruikersbericht (eerste 16k tekens), de ID's van het kandidaatmodel en een `source: "omniroute"`-kanaaltag. Geen systeemprompt, geschiedenis, tools of headers.

Het faalgedrag is fail-open: een time-out (standaard 2000 ms), een non-2xx, een onbereikbare host, een misvormd antwoord of een selectie buiten de pool leidt tot de `rules`-beslissing en de reden wordt voorafgegaan door `NadirStrategy: fallback (…)`. Na een mislukte oproep slaat de strategie het netwerk gedurende 30 seconden over, dus een storing kost één time-out per dertig seconden in plaats van één per verzoek; na een 401, 402 of 403 (slechte sleutel of leeg saldo) wacht hij 5 minuten. Routeringsgebeurtenissen rapporteren alleen `strategy: "nadir"` wanneer Nadir daadwerkelijk de keuze heeft gemaakt.

**Wanneer te gebruiken** : verkeer met gemengde moeilijkheidsgraad op een pool die modelniveaus omvat (een klein, een midden- en een grensmodel), waarbij altijd-grens de kosten zijn die u wilt besparen.

**Alias** : `nadir` (geen alias)

---

#### 7. `decision` — plug-in beslisser kiest het model

`decision` vraagt a** beslisser** welk model in de pool bij het verzoek past, beperkt vervolgens de pool tot dat model en laat `rules` de verbinding kiezen (quota, gezondheid en kosten kiezen nog steeds het account). De beslisser wordt ingesteld in het beslissingsblok — `config.decision` van de combo wanneer de routerknoppen bovenaan `config` zitten (wat het dashboard schrijft), of `config.auto.decision` naast `config.auto.routerStrategy`:

| `decider`     | Wie antwoordt                                                                                                           | Behoeften                                   |
| ------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), standaardmodel `jev-latest`                          | een `typesafe` verbinding of de env-sleutel |
| `http`        | uw eigen beslisser bij `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) of `"openai-chat"` (chat-aanvullingen) | `baseUrl` + `model`; sleutel optioneel      |
| `combo-model` | een van uw providermodellen, ingeschakeld als de fusierechter                                                           | `model` als `provider/model` (geen combo)   |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

Velden (gevalideerd door een strikt schema bij opslaan en opnieuw op verzoek):

- `decider` — `systemone`, `http` of `combo-model`.
- `model` — TypeSafe model, het beslissingsmodel op uw URL, of de `provider/model` van een combo-modelaanroep (maximaal 200 tekens).
- `baseUrl` — alleen `http` : een `http(s)` URL van maximaal 500 tekens, zonder inloggegevens, query of fragment. Een URL die naar deze OmniRoute (loopback + `PORT`) wijst, wordt geweigerd.
- `wire` — alleen `http` : `systemone` (standaard) of `openai-chat`.
- `connectionId` — de opgeslagen verbinding waarvan de sleutel wordt gebruikt (alleen binnen de toegestane verbindingen van de aanroepende API sleutel). Zonder dit leest `systemone` een `typesafe`-verbinding en valt elke netwerkbeslisser terug naar `OMNIROUTE_DECISION_API_KEY`. Er is geen `apiKey` veld: een sleutel wordt nooit in een combo opgeslagen.
- `timeoutMs` — geheel getal, 100–5000, standaard 2000.
- `minConfidence` — 0–1; een antwoord met minder vertrouwen valt terug op `rules` (een beslisser die geen vertrouwen rapporteert, telt als 0).
- `descriptions` — maximaal 50 vermeldingen (sleutel tot 300, tekst tot 1000 tekens), ingetoetst op model-ID of `provider/model`; niet-ingestelde vermeldingen krijgen een gegenereerde kostenrangschikkingsbeschrijving.

**Vlag.** `COMBO_DECISION_ROUTER_ENABLED` (standaard `false`) poort elke beslisser. Terwijl het uit staat, leest een `decision` combo geen referentie, voert geen oproep uit en routeert met `rules`; het logboek zegt `fallback (disabled)`. Een opgeslagen sleutel alleen zet hem nooit aan. Combo's zonder beslissingsblok worden helemaal niet beïnvloed.

**Wat verlaat de doos.** Alleen de tekst van het laatste gebruikersbericht (maximaal 8000 tekens; chat/Claude `messages` of Responses `input`) en het menu met model-ID's met hun beschrijvingen. Nooit de systeemprompt, Reacties `instructions`, tools, geschiedenis, headers of accountgegevens. Netwerkoproepen gaan via de uitgaande bewaker van de provider zonder nieuwe pogingen, geen omleidingen en een responslimiet van 64 KB. De `combo-model` aanroep is niet-streaming, zonder gereedschap, `temperature: 0`, met een budget van 256 token; een beslissing die binnen een beslissingsoproep is gestart, wordt geweigerd.

**Mislukkingsgedrag** is fail-open: elke fout wordt opgelost volgens de `rules`-beslissing, en de reden luidt `decision(<decider>): fallback (<reason>)`, met `<reason>` een van `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` of `no_user_text`. Na een time-out, HTTP fout of netwerkfout wordt het eindpunt gedurende 30 seconden overgeslagen. Een succesvolle keuze luidt `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. Geen enkele URL, sleutel-, prompt- of stroomopwaartse instantie bereikt het logboek.

De combobouwer toont deze velden wanneer de routerstrategie `decision` is, met de gegenereerde beschrijvingen als tijdelijke aanduidingen en a** Testbeslissing** knop die `POST /api/combos/decision-preview` één keer aanroept met de niet-opgeslagen instellingen (dezelfde vlag).

**Wanneer te gebruiken** : verkeer met gemengde moeilijkheidsgraad waarbij u wilt dat het niveau per verzoek wordt gekozen door een classificatie die u kiest, niet specifiek door Nadir.

**Alias** : `decision` (geen alias)

---

### Aangepaste routerstrategieën

U kunt uw eigen `RouterStrategy` implementatie registreren via de openbare API:

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Your routing logic here
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

Gebruik het dan:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Selectiegids voor routerstrategieën

| Gebruiksgeval               | Strategie   | Reden                                        |
| --------------------------- | ----------- | -------------------------------------------- |
| Evenwichtige werklast       | `rules`     | Standaard — houdt rekening met alle factoren |
| Minimaliseer de kosten      | `cost`      | Kiest altijd de goedkoopste                  |
| Minimaliseer de latentie    | `latency`   | Kiest de snelste betrouwbare aanbieder       |
| Strikte SLOs                | `sla-aware` | Filtert op p95/error/cost-drempels           |
| Chat met meerdere beurten   | `lkgp`      | Sessie plakkerigheid                         |
| Gemengde moeilijkheidsgraad | `nadir`     | Kiest de modellaag per prompt                |
| Eigen classificatie         | `decision`  | Uw beslisser kiest het model                 |

SLA-bewuste velden:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## Taakgeschiktheid

30+ modellen beoordeeld voor 6 taaktypen (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Ondersteunt wildcardpatronen (bijv. `*-coder` → hoge score voor programmeren).

## Samenvatting van automatische varianten

`AutoVariant` in `autoPrefix.ts` verklaart** 7 waarden** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together met kale `auto` (behandeld door `parseAutoPrefix()` als `variant: undefined`) en de twee platte laagoverlays `auto/subscription` en `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` in `builtinCatalog.ts`), er zijn** 10 plat model IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Daarnaast worden de composities `auto/<category>[:<tier>]` en [`auto/<family>[:<tier>]`](#model-families-and-tiers) en de `auto/best-*` / `auto/pro-*` aliassen in `builtinCatalog.ts` ook opgelost.

## Hoe niveaus in Auto-Combo passen

De scorefunctie met 16 factoren (`open-sse/services/autoCombo/scoring.ts`) behandelt
lidmaatschap van een niveau als twee signalen: `tierPriority` (0.0476) en `tierAffinity` (0.0476). Zie de
canonieke [tabel met scorefactoren](#how-it-works-persisted-auto-combos) hierboven voor de volledige
`DEFAULT_WEIGHTS`-set — de overschrijvingen per pakket (ship-fast/cost-saver/quality-first/
offline-friendly) staan in de tabel "Gewichtsprofielen per pakket".

Alleen het niveau zorgt er **niet** voor dat Niveau 1 als eerste komt — als de latentie van Niveau 1 slecht is of
de verhouding tussen kosten en kwaliteit niet optimaal is, wint Niveau 2. Gebruik de combostrategie
`priority` en rangschik providers per niveau om de niveauvolgorde af te dwingen.

Verhoog het gewicht van `tierPriority` om Niveau 1 (abonnement) sterk te bevoordelen:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Zie [`docs/guides/TIERS.md`](../guides/TIERS.md) voor definities van niveaus en de classificatie van providers.

## Testen en dekking

### Deterministische routeringsbeslissingsmatrix (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` bewijst de routing** beslissing** van de publieke strategieën omvat het end-to-end via de echte combo-pijplijn met een nagebootste upstream. De dekking omvat:

- 18 van de 22 publieke `ROUTING_STRATEGY_VALUES` strategieën (geordend, gewogen, kosten, context, fusie, …); `quota-weighted`, `cache-optimized`, `pipeline` en `jev` worden niet uitgeoefend door de matrix en vertrouwen op hun eigen eenheidstests.
- `quota-share` (intern) end-to-end: DRR eerlijkheid + verzadiging deprioritering via de echte `selectQuotaShareTarget` naad (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`).
- `context-relay` universele overdrachtsdekking voor elk doelaantal.

Deze suite draait in CI (`test:integration` job) met `--test-concurrency=1` en `--test-force-exit`, dus het is deterministisch en vereist geen live inloggegevens.

### Gated live rook (NOT in CI — echte providers)

| Commando                               | Wat het doet                                                                                             |
| :------------------------------------- | :------------------------------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | Echte routering tijdens het proces met `RUN_COMBO_LIVE=1`; maakt momentopnamen van een live OmniRoute DB |
| `npm run test:combo:live:vps`          | HTTP roept tegen een live OmniRoute server (set `COMBO_LIVE_BASE_URL`)                                   |
| `npm run test:combo:live:vps:failover` | Hetzelfde geldt voor opzettelijke failoverscenario's                                                     |

Deze rooktesten oefenen het echte draadpad uit (combo → aanbieder → voltooiing). Ze zijn opzettelijk uitgesloten van CI omdat ze live inloggegevens en VPS -toegang vereisen.

---

## Bestanden

| Bestand                                                   | Doel                                                                                                                          |
| :-------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | Scorefunctie met 16 factoren, `DEFAULT_WEIGHTS`, poolnorm                                                                     |
| `open-sse/services/autoCombo/taskFitness.ts`              | Model × taakfitness opzoeken                                                                                                  |
| `open-sse/services/autoCombo/engine.ts`                   | Selectielogica, bandiet, budgetlimiet                                                                                         |
| `open-sse/services/autoCombo/selfHealing.ts`              | Uitsluiting, sondes, incidentmodus                                                                                            |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 gewichtsprofielen (snel verzenden, kostenbesparend, kwaliteit eerst, offlinevriendelijk, betrouwbaarheid eerst, chaosmodus) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/` voorvoegselparser + 6 varianten                                                                                       |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Bouwt `AutoComboConfig` in het geheugen op basis van liveverbindingen                                                         |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testhook voor het bespotten van het providerregister                                                                          |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 strategieën)                                                                                    |
| `src/sse/handlers/chat.ts`                                | Integratie: kortsluiting met automatisch voorvoegsel                                                                          |
