# OmniRoute Auto-Combo Engine (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **For brugere** : Leder du efter en hurtig start? Se [Auto-Combo-brugervejledningen](../getting-started/AUTO-COMBO-GUIDE.md) for enkle forklaringer og eksempler.

<!-- -->

> Selvadministrerende modelkæder med adaptiv scoring + zero-config auto-routing

## Zero-Config Auto-routing (`auto/` præfiks)

Det er ikke nødvendigt at oprette en kombination. Brug `auto` eller en `auto/`-variant direkte i din klient.

### Hurtige eksempler

| Model ID            | Opførsel                                                                                                                                                  |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Kvalificerede udbydermodeller, LKGP strategi og balancerede vægte                                                                                         |
| `auto/coding`       | Kvalitets-første vægte til kodningsopgaver                                                                                                                |
| `auto/fast`         | Går ind for lavere latenstid og sunde udbydere                                                                                                            |
| `auto/cheap`        | Omkostningsbesparende vægte: scorer modellerne fra den sidst kendte gode udbyder; prisen vejer mest, men det er ikke en strengt billigste-først-sortering |
| `auto/subscription` | Kun planinkluderet kvote, verificeret live; en tom pulje returnerer HTTP 503, aldrig et faktureret fallback                                               |
| `auto/thrifty`      | abonnement → nøglefri → gratis → billig → premium, et trin ad gangen; kan fakturere                                                                       |
| `auto/offline`      | Begunstiger kvotetilgængelighed og udbydersundhed (`offline-friendly` pack); ikke offline inferens —-anmodninger går stadig til eksterne udbydere         |
| `auto/smart`        | Kvalitets-første vægte med en 10% efterforskningshastighed                                                                                                |
| `auto/lkgp`         | Eksplicit LKGP, med samme vægt som standard `auto`                                                                                                        |
| `auto/chaos`        | Parallelt panel med én model pr. udbyder, op til fem som standard, hvilket returnerer ét svar                                                             |

Vægtvarianterne bevarer LKGP klæbrighed, så `fast` og `cheap` udtrykker præferencer i stedet for at garantere den laveste latenstid eller pris på hver anmodning. Inden for den sidst kendte gode udbyder er det kun de ruter, der vægter prisen mest, der scorer modellerne; de andre bruger den første i poolen. `auto/chaos` foretager flere upstream-opkald. `auto/thrifty` kan bruge betalt kapacitet; at vende tilbage til plankvoten afhænger af fornyet berettigelse og nedkøling af forbindelsen, ikke kun nulstillingstiden. Se [Subscription-first-routing](./SUBSCRIPTION_LADDER.md).

Claude Code har sin egen rækkefølge på almindelig `auto`: Claude Sonnet får op til to forsøg, den anden på en anden konto, hvis der er en, og derefter fortsætter anmodningen i den sædvanlige rækkefølge, begyndende med en anden udbyder, hvis en passer til anmodningen. En Sonnet model, der er for lille til anmodningen, eller som ikke er kendt for at læse dens billeder, går ikke først. En samtale beholder den samme Sonnet model, mens den svarer. At vælge en** Standard autovariant** andet end "Last Known Good Provider" (Settings → Routing) slår dette fra, men denne standard gælder for almindelig `auto` fra hver klient. Andre klienter og `auto/…`-ruterne holder deres rækkefølge. Når Vision Bridge flytter en billedanmodning til en visionsmodel, kommer det stadig først.

### Kategori × niveausammensætning (`auto/<category>:<tier>`)

OpenRouter-stilsuffikser adskilles** hvilken slags rute** (kategori) fra** hvordan man optimerer det** (tier), så du kan komponere dem frit (#4235 Phase B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Kategorier** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` beholde vision-kompatible modeller; `reasoning` beholder reasoning/thinking modeller. `coding` og `chat` tilføjer ikke et kapacitetsfilter. Ikke-chatkategorier vælger kvalitets-først-vægte før enhver tilsidesættelse af niveau.
- **Etager** (vælg scoringsvægtene / puljefilteret): `fast` (send-hurtigt) · `cheap` (alias `floor`, omkostningsbesparende) · `reliable` (kredsløbsafbryderens sundhed + latency stabilitet) · `free` / `pro` (filtrer puljen efter modelniveau via `classifyTier` — free-tier vs. premium). `subscription` og `thrifty` anvender den forbindelsesbaserede [abonnementsstige](./SUBSCRIPTION_LADDER.md).

| Eksempel               | Løser til                                                                 |
| ---------------------- | ------------------------------------------------------------------------- |
| `auto/coding:fast`     | kvalificeret pulje, vægte med lav latens                                  |
| `auto/coding:cheap`    | berettiget pulje, omkostningsbesparende vægte (alias `auto/coding:floor`) |
| `auto/reasoning:pro`   | Kun reasoning/thinking modeller, premium tier                             |
| `auto/vision`          | synsdygtige modeller med kvalitetsvægte                                   |
| `auto/multimodal:free` | multimodal-kompatible modeller, kun gratis niveau                         |

Enhver gyldig `auto/<category>[:<tier>]` løses efter anmodning; en kureret undergruppe annonceres i `/v1/models` og dashboardet (`AUTO_SUFFIX_VARIANTS` i `open-sse/services/autoCombo/builtinCatalog.ts`). Category/tier-filtrering er** fejl-lukket som standard** : Hvis ingen kvalificerede modeller matcher, [afvises ruten med HTTP 503](#when-an-auto-route-is-refused-http-503). Filteret er `narrowPoolByCategoryTier` i `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` gendanner det gamle category/tier faldback til den fulde pulje, når filteret ikke matcher noget; dette kan kassere det anmodede niveau eller kapacitetsbegrænsning. Modelfamiliefiltre bruger aldrig den reserve, kun abonnementsruting kræver stadig verificeret kapacitet, der er inkluderet i abonnementet, og en rute, der er lukket af en operatørindstilling eller af en kontoudelukkelse af API nøglen, forbliver lukket.

### Modelfamilier og niveauer

`auto/<family>` beholder kun modellerne fra én familie, fra enhver tilsluttet udbyder. Undtagelsen er `auto/zai`, som beholder z.ai-udbyderens modeller. Familierne er `MODEL_FAMILIES` i `open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` og dashboardet viser hver familie, som en tilsluttet konto kan betjene.

Nogle familier er en linje af en bredere familie:

| Større familie | Holder            | En linje af det                                                  |
| -------------- | ----------------- | ---------------------------------------------------------------- |
| `auto/gpt`     | hver GPT model    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini`  | hver Gemini model | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

Claude familierne (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` og `auto/claude-fable`) deler ikke modeller.

En familie tager de samme niveauer som en kategori. Ruten beholder så de modeller, der matcher begge dele:

| Eksempel                    | Løser til                                            |
| --------------------------- | ---------------------------------------------------- |
| `auto/gpt-sol:subscription` | GPT Sol-modeller, kun på konti, hvis plan dækker dem |
| `auto/claude-opus:cheap`    | Claude Opus modeller, omkostningsbesparende vægte    |
| `auto/gpt:free`             | GPT modeller, kun gratis niveau                      |

Enhver gyldig `auto/<family>:<tier>` løses efter anmodning, men kun de nøgne familier er opført. Uden et niveau bruger en familie standardvægtene. Når ingen tilsluttet model passer, [afvises ruten med HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Live model intelligens:** auto-routing fitness er informeret af live** Arena ELO** placeringer +** models.dev** niveaudata, når `ARENA_ELO_SYNC_ENABLED` flaget er tændt (falder tilbage til det statiske fitnesskort ellers).

**Sådan bruger du:**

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

**Hvad sker der:**

1. OmniRoute registrerer `auto/` præfiks i `src/sse/handlers/chat.ts`
2. Forespørgsler alle** aktive udbyderforbindelser** fra databasen
3. Anvender filtre for legitimationsoplysninger, modelsynlighed og berettigelse
4. Opbygger logiske provider/model kandidater ud fra tilgængelige modeller og holder kvalificerede kontotilladelseslister til afsendelse
5. bygger en** virtuel combo** i hukommelsen (ikke gemt i DB)
6. Ruter ved hjælp af den valgte variants vægtprofil + LKGP strategi

Kendte værktøjsopkaldsmodeller (ScaleDown Toolcall og Toolcall Fast på OpenRouter, ScaleDown Toolcall på Kilo Code) er udelukket fra automatisk opdagede kandidater, inklusive katalog-tilbagegang: de kan ikke producere et endeligt tekstsvar. Direkte modelanmodninger og eksplicit konfigurerede kombinationsmål forbliver tilgængelige.

**Nøgleegenskaber:**

- ✅** Altid tændt:** Ingen skifte, ingen kombinationsoprettelse, ingen konfiguration nødvendig
- ✅** Dynamisk:** Afspejler de aktuelle tilsluttede udbydere automatisk
- ✅** Session klæbrighed:** LKGP sikrer, at den sidste succesfulde udbyder prioriteres
- ✅** Kender til flere konti:** Logiske provider/model kandidater beholder kvalificerede kontotilladelseslister
- ✅** Ingen gemt kombination påkrævet:** Den virtuelle konfiguration forbliver i hukommelsen; normale routing-metrics og runtime-tilstand kan stadig fortsætte

### Når en `auto` rute afvises (HTTP 503)

Nogle `auto` ruter er** lukket** : når ingen kan betjene dem, svarer OmniRoute HTTP 503 i stedet for at udfylde ruten fra resten af det aktive katalog. Anmodningen når ingen udbyder, og den globale fallback-model svarer heller ikke for den. En tom rute er lukket, når:

- den filtrerer efter modelfamilie (`auto/glm`), efter kapacitet (`auto/vision`) eller efter `free`/`pro` niveauet (`auto/coding:free`), eller det er `auto/subscription`;
- en operatørindstilling bestemmer, hvem der må betjene: `freeAccessPolicy: "strict"` gør det altid, og `hidePaidModels`, en modelsynlighedsliste og `excludeTosAvoid` gør, når de springer en model af en tilsluttet konto over, selv en der er sat på pause, eller som `auto` udelader;
- API nøglen udelukker en konto på den kanal (se næste afsnit).

Enhver anden tom rute udvides stadig til de aktive forbindelser.

Når kun en manglende kvoteaflæsning efterlader en lukket rute tom, beder anmodningen først om kvoten og fornyer kontoens udløbne login, hvis det er nødvendigt. Den venter op til 2,5 sekunder, og kontrollerer derefter ruten igen, før den afvises.

En rute, der kun er lukket af en indstilling eller af nøglen, uden eget filter, venter også på, at en låst model kommer tilbage, op til 90 sekunder som standard, men kun for de låse, som en [kombination venter på](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). Låsen efterladt af en 429 fra en udbyder uden per-model grænser i OmniRoute (OpenAI eller Mistral, for eksempel) er ikke en af dem. For en sådan lås og for en konto, der er sat på pause, er afslaget øjeblikkeligt og medfører den resterende tid.

Meddelelsen angiver årsagen uden at navngive konti. Årsagen ser kun på de konti, nøglen kan bruge:

| Årsag                                                          | Hvad hjælper                                                                                        |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Den resterende kvote kendes endnu ikke                         | Prøv igen om lidt; hvis det fortsætter, skal du logge ind på kontoen igen                           |
| De matchende konti er sat på pause                             | Prøv igen, når pausen slutter                                                                       |
| De matchende konti har ingen kvote tilbage                     | Prøv igen efter nulstillingen                                                                       |
| De tilsluttede konti tilhører udbydere markeret ToS "undgå"    | Slå "Inkluder udbydere markeret ToS: undgå i auto" på Combos-siden, eller anmod om modellen direkte |
| De aktuelle routingindstillinger eller nøglen efterlader ingen | Skift dem, eller tilslut en anden konto                                                             |
| Ingen tilsluttet udbyder matcher                               | Tilslut en, eller brug en anden rute                                                                |

Når ventetiden er kendt, bærer svaret `Retry-After`. `x-should-retry: false` fortæller klienten ikke at gentage anmodningen, fordi ventetiden er ukendt eller længere end 60 sekunder. En streaminganmodning, der ventede, har muligvis allerede sin forbindelse åben: den modtager samme årsag som en fejlhændelse uden disse overskrifter.

Et modelalias for en `auto` rute får det samme afslag, den samme ventetid på kvoten og de samme ekskluderede konti. Det kan afvises med det samme, hvor selve ruten ville vente på en låst model.

Et trin i en gemt kombination afvises ikke: Når ruten er tom, svarer næste trin, og hvis intet trin kan, kan den globale fallback-model stadig gøre det. Et almindeligt `auto` trin venter først på kvoten; et `auto/…` trin gør det ikke. De konti, som nøglen er udelukket fra en rute, forbliver også uden for den som et trin og som den globale fallback-model.

### Per-nøgle kandidatkontrol (#7819, niveau 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = suffikset efter `auto/`, eller den bogstavelige `auto` for basiskanalen) er en** skrivebeskyttet** endepunkt, der viser en `auto/*` kanals aktuelle kandidatpulje dekoreret med live-tilgængelighed, ved at genbruge de eksisterende modstandsdygtighed-læsninger (aldrig rå breaker `state`):

- udbyder afbryder — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- forbindelsesafkøling — `rateLimitedUntil` / `testStatus` på den løste `provider_connections` række ( `unavailable` statussen kan vare pausen med ca. et minut, mens ruter allerede bruger kontoen)
- model lockout — `isModelLocked(provider, connectionId, model)`

Hver kandidat bærer også denne API-nøgles `excluded` flag. Ekskluderinger gemmes pr-API-nøgle (`auto_candidate_overrides` tabel, migration `128`) — OmniRoute er enkelt lejer uden `users` tabel, så `apiKeyId` er den nærmeste reelle per-opkaldsidentitet — og håndhæves ved kandidatpuljens chokepoint i `open-sse/services/autoCombo/virtualFactory.ts` via den rene, enhedstestede `filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`). Filteret er** fejl-åbn** : en unset apiKeyId/channel eller en DB opslagsfejl forlader begge puljen ufiltreret, så en operatør uden tilsidesættelser konfigureret ser routingbyte-identisk med før denne funktion. Når først en nøgle ekskluderer en konto på en kanal, forbliver en tom pulje tom der: anmodningen [afvises](#when-an-auto-route-is-refused-http-503) i stedet for at nå den ekskluderede konto.

**Udsat til et opfølgende problem:** pr. kandidat vægter + eksplicit rækkefølge (niveau 3 — feeds i de eksisterende weighted/priority strategistier) og fastgør en specifik `combo.ts` strategi pr. `auto/*` kanal (niveau 4). Se #7819 planen for det åbne spørgsmål om, hvorvidt tilsidesættelser skal forblive pr. API-nøgle eller blive globale givet single-tenant-modellen.

**Bag kulisserne:**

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

**Implementeringsfiler:**

| Fil                                                       | Formål                                        |
| --------------------------------------------------------- | --------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Præfiks parser (`parseAutoPrefix`)            |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Opretter virtuelle `AutoComboConfig` objekter |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testkrog til hånende udbyderregistrering      |
| `src/sse/handlers/chat.ts`                                | Integration: automatisk præfiks kortslutning  |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto` systemindgang         |

## Kontopræferencer for gemte automatiske kombinationer

Den intelligente automatiske editor tilbyder en valgfri** Kontopræferencer** afsnit. Hver forbindelse kan være Foretrukken, Normal (standard), Reserve eller Ekskluderet. Flere forbindelser kan dele et niveau. Auto vælger inden for det første kvalificerede niveau og bevarer sin scoring/router adfærd der; mislykkede forsøg falder igennem til de resterende konkrete konti, foretrækkes før normal før reserve. Udelukkede forbindelser bruges aldrig af denne kombination.

Indstillingen er gemt som `config.accountPreferences`, indtastet af forbindelsen ID:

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

Et udeladt eller tomt kort bevarer eksisterende routing. Præferencer aktiverer ikke deaktiverede forbindelser, giver ikke API-nøgleadgang, gendanner ikke kvoteblokerede kandidater eller omgår budgettjek. Hvert forsøg er begrænset til dens konkrete forbindelse, så konto fallback kan ikke springe niveauer bag combo-routeren. Eksisterende sessionsaffinitet kan beholde en kvalificeret konto; ekskludering af kontoen, der er bundet til en indfødt tur, stopper den vending i stedet for lydløst at skifte konto.

Konfigurerede præferencer bruger den kontobevidste Auto-sti: ubundet kontekst-cache, smart-pipeline, kaos og skyggegenveje sendes ikke. Spekulativ afdækning er deaktiveret for disse anmodninger, så reservekonti kan ikke konkurrere med foretrukne. Andre kombinationsstrategier fortolker ikke denne indstilling. Ændring af en kombination væk fra Auto bevarer de gemte præferencer for et senere skifte tilbage.

## Kombinationsnavne, der matcher et rigtigt model-id

En kombination, hvis `name` er identisk med et blottet model-id (f.eks. en kombination ved navn `gpt-5.5`) er en** tilsigtet, understøttet mønster** , ikke en fejl: det er mekanismen for per-model-id udbyder fallback dokumenteret i [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Fordi kombinationsopløsning kontrolleres før bare-model-id-opløsning (`getComboForModel()` i `src/sse/services/model.ts`), bliver en anmodning om det blotte id `gpt-5.5` dirigeret gennem kombinationens mål (f.eks. `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) i stedet for direkte til en enkelt udbyder — dette genbruger combo-before-rewrite-præcedensen bygget til [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) og `tests/unit/responses-combo-resolution-3227.test.ts` / `tests/unit/combo-name-codex-responses-rewrite.test.ts`.

Oprettelse eller omdøbning af en kombination til et navn, der skygger for et rigtigt model-id** aldrig afvist** — at gøre det ville bryde denne dokumenterede arbejdsgang. I stedet for (#8530), vedhæfter `POST /api/combos` og `PUT /api/combos/[id]` et ikke-blokerende `warning` felt til svaret, når det (nye) navn kolliderer med et rigtigt model-id:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Ved opstart logger `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) også en en-linje `[STARTUP]` -advarsel, der opregner hver eksisterende kombination, der skygger for et model-id, så operatører, der rammer dette ved et uheld (i stedet for med vilje, pr #6940) har et signal. Detektionshjælperen bor i `src/lib/combos/modelNameCollision.ts`.

## Opkald til en brugerdefineret kombination fra en klient

Vedvarende kombinationer (Settings → Combos) bruges kun, når klienten sender kombinationernes** nøjagtige navn** i `model` feltet — er der ingen uklar eller delvis matchning af kombinationsnavnet, og intet `auto/` præfiks involveret. Opløsningsrækkefølge (`getComboForModel()` i `src/sse/services/model.ts`):

1. nøjagtige kombinationsnavne (`model: "my-combo"`),
2. `combo/<name>` præfiks (`model: "combo/my-combo"`),
3. model → combo glob mappings (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

To almindelige faldgruber:

- **`auto` bruger ikke dine kombinationer.** `auto`/`auto/*` bygger sin egen nul-config-kandidatpulje og konsulterer kun vedvarende kombinationer, hvis en kombination bogstaveligt hedder `auto` (anbefales ikke). For at rute gennem en kombination skal du sende dens nøjagtige navn — ikke `auto`.
- **`openrouter/auto` er et rigtigt betalt OpenRouter produkt** ("Auto Best Available"), ikke et OmniRoute alias. Det er den enkelte statiske modelpost i OpenRouter-registret (`open-sse/config/providers/registry/openrouter/index.ts`) og faktureres separat. Brug Indstillinger → Routing → Skjul betalte modeller for at ekskludere det fra `auto` puljer.

Se [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) og [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) for den originale forvirring, som dette dokumenterer.

### Bekræftet-overbelastning fallback for prioriterede chatkombinationer

Indstil `config.fallbackOnlyOnConfirmedOverload` til `true` på en prioriteret kombination med præcis to eksplicitte `kind: "model"` trin. Indstillingen er slået fra som standard og ændrer intet på andre kombinationer. Det gælder, når den pågældende chatkombination på øverste niveau kaldes direkte, ikke for udvidede indlejrede kombinationsreferencer, andre slutpunktsruter eller globale kombinationsstandarder.

Det andet trin er kun kvalificeret efter en struktureret `provider_overloaded` afvisning fra OpenAI-kompatibel JSON eller en SSE fejl før output. HTTP status alene, manglende legitimationsoplysninger, politik- og budgetfejl og fejl efter indhold, begrundelse eller et værktøjsopkald kvalificerer ikke. En kort afgrænset sonde behandler ukendte formater som uegnede. Denne kombination har ingen global reserve eller spekulativ forsendelse. Begge ben kører stadig den normale autorisation, forbindelsesvalg og anmodningspolitiktjek, så en satsbegrænset konto overdrages til den næste konto af samme model. En bekræftet overbelastning afslutter sit ben med det samme, uden at prøve de andre konti. Den anden model får de originale beskeder uden en universel overdragelsesnote eller et resumé.

### Vælg en kombination fra prompten

Med `PROMPT_TAG_ROUTING_ENABLED` slået til (det er slået fra som standard), giver en `[tag]` i starten af en brugermeddelelse navnet på den kombination, der svarer. Klienten beholder én model valgt, og personen skifter kombinationer, mens han skriver:

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

Denne anmodning går til `audit-pro`-kombinationen, og udbyderen modtager `review the patch`.

- Tagget er kombinationsnavnet, med eller uden `combo/`. Store og små bogstaver tæller kun, når to kombinationer ellers har samme navn.
- Det nyeste tag holder indtil et andet er skrevet. Klienten skal sende hele samtalen, som agentklienter gør.
- Et tag, der ikke navngiver en kombination, er almindelig tekst: `[see the docs]` forbliver i prompten. Det samme gør navnet på en inaktiv kombination, på en kombination uden chatmodeller eller på en, som API nøglen måske ikke bruger.
- Anmodningen skal bede om en combo- eller en `auto`-rute. En konkret model vinder altid, også når en model → combo mapping sender den til en combo.
- En fastgjort API nøgle, `X-Route-Model`, en pre-request hook, opgave eller web-søgning routing og en begrundelsesregel beholder deres valg.
- En besked, der kun er et tag, vælger stadig kombinationen, men beholder sin tekst, fordi nogle udbydere afviser en tom besked.

Enhver, der kan skrive prompten, kan vælge en hvilken som helst kombination, som API nøglen kan bruge. Begræns nøglekombinationerne, når andre mennesker skriver meddelelserne.

<a id="how-it-works-persisted-auto-combos"></a>

## Sådan fungerer det (vedvarende autokombinationer)

Auto-Combo Engine scorer dynamisk provider/model kandidater ved hjælp af** 16 erklærede faktorer** (defineret i `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). Standardvægtene summer til `1.0`; brugerdefinerede vægte renormaliseres af `normalizeScoringWeights()`. Tre faktorer har som standard nul vægt: `cacheAffinity`, `resetWindowAffinity` og `reliability`. Mode-pakker giver `reliability` en vægt på `0.03` eller `0.04` i `reliability-first`; `quality` bærer `0.03` som standard og i `quality-first`, og `0.02` i de andre pakker. `cacheAffinity` porter også prompt-cache deduplikering uden for den vægtede score.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Kilde: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (gendan via `npm run docs:render-diagrams`). Filnavnet er historisk; kilden og det gengivne diagram viser alle 16 faktorer, der er angivet i `DEFAULT_WEIGHTS`.

| Faktor                | Standardvægt | Beskrivelse                                                                                                                                                                                           |
| :-------------------- | :----------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429       | Resterende kvote / satsgrænse frihøjde [0..1]                                                                                                                                                         |
| `health`              | 0.1605       | Sundhedsresultat fra strømafbryder (CLOSED= 1.0, HALF_OPEN= 0.5, OPEN= 0.0)                                                                                                                           |
| `costInv`             | 0.1429       | Omvendt** blandet** pris (60% input + 40% output token pris, normaliseret) — billigere = højere score                                                                                                 |
| `latencyInv`          | 0.1143       | Invers p95-latens normaliseres til at samle — hurtigere = højere score                                                                                                                                |
| `taskFit`             | 0.0762       | Opgavetype fitness (kodning, gennemgang, planlægning, analyse, fejlretning, dokumenter)                                                                                                               |
| `stability`           | 0.0476       | Variansbaseret stabilitet fra latency standardafvigelse — en kandidat, hvis responstid svinger scorer lavere                                                                                          |
| `tierPriority`        | 0.0476       | Kontoniveauprioritet — Ultra = 1.0, Pro = 0.67, Standard = 0.33, Free = 0.0                                                                                                                           |
| `tierAffinity`        | 0.0476       | Affinitet mellem kandidatens niveau og det manifest-anbefalede niveau                                                                                                                                 |
| `specificityMatch`    | 0.0476       | Match mellem anmodningsspecificitet (manifest tip) og modelniveau                                                                                                                                     |
| `contextAffinity`     | 0.0476       | Affinitet mellem anmodningens kontekstvinduebehov og modellens kontekstvindue                                                                                                                         |
| `sessionAvailability` | 0.0476       | OAuth session tilgængelighed af kandidatforbindelsen til denne session (`getOAuthSessionAvailability()`; ikke-OAuth-forbindelser score 1,0)                                                           |
| `connectionDensity`   | 0.0476       | Fordeler belastningen på tværs af forbindelser fra samme udbyder (anti-koncentration)                                                                                                                 |
| `cacheAffinity`       | 0.00         | Rendezvous-hash-affinitet til forbindelsen, der sandsynligvis allerede har denne anmodnings prompt-cache-præfiks (`open-sse/services/combo/promptCacheAffinity.ts`); deaktiveret som standard (#8008) |
| `resetWindowAffinity` | 0.00         | Bias mod forbindelser, hvis kvote nulstillingsvindue er gunstigt (deaktiveret som standard)                                                                                                           |
| `quality`             | 0.03         | Feedback-drevet output-kvalitetssignal fra routing-hændelseskvalitetsmåleren; kandidater uden observationer får en neutral 0,5                                                                        |
| `reliability`         | 0.00         | Observeret succesandel, `1 - failureRate`, fra 24 timers brugshistorik bag et gulv med ti prøver (ellers realtidsmålinger); kandidater uden observationer læses som 1,0. Deaktiveret som standard     |

`quality` trackeren (`open-sse/services/routing/quality.ts`) i hukommelsen er tom efter en kold genstart, så hver kandidat scorer en neutral `0.5` indtil de første observationer lander.

> **Ulæselig kvote (#15347).** Når en udbyder har en kvotehenter, men den returnerer intet læsbart (mislykket hentning, manglende legitimationsoplysninger, brug af kun besked eller et forkert udformet øjebliksbillede uden parsebar `windows` og ingen finite `percentUsed`, inklusive `percentUsed: null`), scorer kandidaten `0` på `quota` aksen, og dens samme endelige score multipliceres med `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0, `autoStrategy.ts`, soft). som forbindelsesstatusstraffen. En mislykket brugslæsning er bevis på telemetrien, ikke udbyderen, så den rangerer strengt under enhver reel aflæsning, inklusive en bekræftet 100 %-used, men er aldrig hårdt blokeret eller smidt ud. En udbyder uden loft rapporterer `unlimited: true` og scorer som fuld kvote; en udbyder uden registreret kvotehenter har ingen telemetrikilde overhovedet og beholder standarden `100`.

**Sum:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` som erklæret i `DEFAULT_WEIGHTS`; brugerkonfigurerede vægte renormaliseres til en fordeling med `normalizeScoringWeights()` før scoring.

## Mode-pakker

6 foruddefinerede vægtprofiler i `open-sse/services/autoCombo/modePacks.ts`. Hver pakke erstatter standardvægtene direkte for at fordreje valget mod ét mål. Hver pakke summerer allerede til `1.0` (`0.9999` som udskrevet med fire decimaler), så `normalizeScoringWeights()` har intet meningsfuldt at rette, når en pakke er aktiv — værdierne nedenfor er, til afrunding, dem, som scoreren anvender.

| Faktor                | skibshurtigt | omkostningsbesparende | kvalitet først | offline-venlig | pålidelighed først | kaos-tilstand |
| :-------------------- | :----------- | :-------------------- | :------------- | :------------- | :----------------- | :------------ |
| `quota`               | 0.1133       | 0.1133                | 0.0752         | **0.3324**     | 0.1133             | 0.0376        |
| `health`              | 0.2667       | 0.1810                | 0.1714         | 0.2667         | **0.3524**         | **0.4000**    |
| `costInv`             | 0.0276       | **0.3324**            | 0.0276         | 0.0752         | 0.0181             | 0.0140        |
| `latencyInv`          | **0.3048**   | 0.0476                | 0.0476         | 0.0476         | 0.0476             | 0.0186        |
| `taskFit`             | 0.0952       | 0.0952                | **0.3524**     | 0.0000         | 0.0952             | 0.1905        |
| `stability`           | 0.0000       | 0.0476                | 0.1429         | 0.0952         | 0.1905             | 0.1714        |
| `tierPriority`        | 0.0376       | 0.0376                | 0.0276         | 0.0376         | 0.0276             | 0.0040        |
| `tierAffinity`        | 0.0000       | 0.0000                | 0.0000         | 0.0000         | 0.0000             | 0.0000        |
| `specificityMatch`    | 0.0000       | 0.0000                | 0.0000         | 0.0000         | 0.0000             | 0.0000        |
| `contextAffinity`     | 0.0095       | 0.0000                | 0.0000         | 0.0000         | 0.0000             | 0.0186        |
| `sessionAvailability` | 0.0476       | 0.0476                | 0.0476         | 0.0476         | 0.0476             | 0.0476        |
| `resetWindowAffinity` | 0.0000       | 0.0000                | 0.0000         | 0.0000         | 0.0000             | 0.0000        |
| `connectionDensity`   | 0.0476       | 0.0476                | 0.0476         | 0.0476         | 0.0476             | 0.0476        |
| `quality`             | 0.02         | 0.02                  | **0.03**       | 0.02           | 0.02               | 0.02          |
| `reliability`         | 0.03         | 0.03                  | 0.03           | 0.03           | **0.04**           | 0.03          |

Bemærkninger:

- **Pakker indeholder `quality` og `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) og erstatte vægtkortet engros (`weights = pack`, ikke en fletning). `DEFAULT_WEIGHTS` bærer `quality 0.03 / reliability 0`; at vælge `balanced`/`default` beholder disse standardindstillinger, valg af en pakke bruger pakkens værdier ovenfor. På en kold pool (ingen observationer endnu, så `quality 0.5` og `reliability 1`) tilføjer disse to faktorer `+0.04` under en generisk pakke (`0.03 + 0.01`), `+0.045` under `quality-first` og `+0.05` under `reliability-first`.
- `tierAffinity`, `specificityMatch` og `resetWindowAffinity` er eksplicit `0` i hver pakke.
- Hver pakkes vægt på et øjeblik:
  - **skibshurtigt** → latencyInv 0,3048 + health 0,2667 (lav latens, sunde forbindelser)
  - **omkostningsbesparende** → costInv 0.3324 (billigste tokens gevinst)
  - **kvalitet først** → taskFit 0,3524 + stabilitet 0,1429 + kvalitet 0,03, den højeste af enhver pakke (bedste model til opgaven, konsekvent)
  - **offline-venlig** → kvote 0,3324 + sundhed 0,2667 (max frihøjde uanset speed/cost)
  - **pålidelighed først** → sundhed 0,3524 + stabilitet 0,1905 + pålidelighed 0,04, den højeste af enhver pakke (de færreste overraskelser)
  - **kaos-tilstand** → health 0.4000 + taskFit 0.1905 (vægtpakken `auto/chaos` tildeler sine panelmedlemmer; den parallelle fan-out læser ikke disse vægte, og dette er ikke en fejlinjektionsprofil, se [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Kontrolelementer pr. anmodning (overskrifter) — #6023 / #6024 / #6025 / #3470

En `auto` combo kan styres** pr anmodning** via tre overskrifter uden at mutere kombinationens gemte konfiguration. Disse gælder kun for `auto` strategien og kun for den anmodning, der bærer dem; kombinationens gemte `modePack`/`budgetCap`/`budgetFallback` bruges, når headeren er fraværende.

| Overskrift                    | Accepterer                                                                                                                                                                                          | Effekt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| :---------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | et forudindstillet alias (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) eller et råpakkenavn (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Tilsidesætter pointvægtene for denne anmodning. `balanced`/`default` fremtvinger standardvægtene (ingen pakke). Ukendte værdier ignoreres (konfig bevares).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `X-OmniRoute-Budget`          | et positivt tal (maks. USD pr. anmodning)                                                                                                                                                           | Hårdt omkostningsloft: kandidater, hvis anslåede omkostninger overstiger det, filtreres før udvælgelse. Hvad sker der hvornår** hver** kandidat overskrider det kontrolleres af `X-OmniRoute-Budget-Fallback` nedenfor.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (standard, aliaser: `cheapest-viable`, `soft`) eller `strict` (aliaser: `block`, `hard`)                                                                                                 | `cheapest`: falder tilbage til den globalt billigste kandidat, selvom den stadig overstiger loftet (legacy adfærd). `strict`: nægter at vælge — anmodningen mislykkes hurtigt med `HTTP 402` i stedet for stille overforbrug. Ukendte værdier ignoreres.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `X-OmniRoute-Effort`          | `auto` (andre værdier reserveret)                                                                                                                                                                   | På OpenAI Chat Completions-mål løser gatewayen `auto` til `low`, `medium` eller `high` fra den sidste brugermeddelelse, kontekstlængde og værktøjsresultater fra før det aktuelle sving. Den ignorerer hændelser efter den sidste brugermeddelelse for at holde indsatsen stabil i en værktøjsløkke. Eksplicitte klientkontroller har forrang. Et `reasoning` objekt, der kun indeholder en boolesk `exclude` kontrollerer synlighed, så hvert kombinationsmål kan stadig bruge sin indsats. Gatewayen bevarer `exclude` og tilføjer `reasoning.effort` på mål, der accepterer det pågældende objekt. Headeren har ingen effekt på Claude eller Gemini -mål (se `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). For eksempel, med `reasoning: {"exclude": true}`, en `-medium` primær og en `-xhigh` fallback anmoder begge om skjult begrundelse, men bruger forskellige indsatsniveauer. Sending af `reasoning: {"exclude": true, "effort": "low"}` beholder `low` ved begge forsøg. Synlighedsflaget alene vælger aldrig en anmodning til en adaptiv indsats. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Opløsning er en ren funktion (`open-sse/services/autoCombo/requestControls.ts`); de løste værdier føder motorens eksisterende `config.modePack` / `config.budgetCap` / `config.budgetFallback` input. En kombinations gemte `config.budgetFallback` ("streng" | "billigst") sætter den vedvarende politik; overskriften tilsidesætter den for en enkelt anmodning.

For et blødt budget bruges det samme sæt kvalificerede modeller til det første valg og genforsøg, uanset routerstrategi. Hvis mindst én model passer, falder et mislykket forsøg ikke igennem til modeller, hvis estimerede omkostninger overstiger loftet. Hvis ingen af de indledende kandidater passer, forbliver kun den eller de modeller, der har det laveste skøn, i den indledende genforsøgsrækkefølge. En ellers kvalificeret familiegendannelse kan stadig bruge en søskende, der ikke er opført i kombinationen, men kun med et kendt estimat inden for loftet (eller ikke højere end det laveste estimat, når den bløde fallback gælder). Med et stramt budget skal inddrivelsen også have et kendt skøn inden for loftet.

## Alle routingstrategier

OmniRoute's combo motor understøtter** 22 routingstrategier** (erklæret i `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). Selve Auto Combo-motoren er afsløret under `auto` strategien; de andre er tilgængelige for vedvarende kombinationer.

| Strategi            | Beskrivelse                                                                                                                                                                                                                                                                                                                                                                                     |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Førstemålsordnede liste med eksplicit prioritet                                                                                                                                                                                                                                                                                                                                                 |
| `weighted`          | Proportional tilfældig trækning pr. anmodning efter målvægt; de andre mål bliver fallbacks (se nedenfor)                                                                                                                                                                                                                                                                                        |
| `round-robin`       | Skift gennem målene i rækkefølge, i klæbrige partier (3 succeser pr. mål som standard; se nedenfor)                                                                                                                                                                                                                                                                                             |
| `context-relay`     | Prioritetsrækkefølge plus en overdragelsesoversigt, når samtalen flyttes til en anden konto                                                                                                                                                                                                                                                                                                     |
| `fill-first`        | Udfyld hvert måls kvote, før du går videre til næste                                                                                                                                                                                                                                                                                                                                            |
| `p2c`               | Prøv to mål og foretræk den sundere, hurtigere                                                                                                                                                                                                                                                                                                                                                  |
| `random`            | Frisk Fisher-Yates shuffle efter anmodning; på hinanden følgende anmodninger kan starte på det samme mål                                                                                                                                                                                                                                                                                        |
| `least-used`        | Vælg målet med færrest registrerede anmodninger i denne kombination (pr. model +-konto)                                                                                                                                                                                                                                                                                                         |
| `cost-optimized`    | Prøv den laveste kataloginput-token-pris først; ukendte priser går sidst (ikke den endelige anmodningspris)                                                                                                                                                                                                                                                                                     |
| `reset-aware` ⭐    | Score resterende session og ugentlig kvote plus nulstilling haster; nær-bånd roterer                                                                                                                                                                                                                                                                                                            |
| `reset-window`      | Foretrækker mål, hvis kvotevindue nulstilles hurtigst                                                                                                                                                                                                                                                                                                                                           |
| `expiry-first`      | Brug den konto, hvis kvote ellers ville udløbe, ubrugt først — den højeste rest med den nærmeste nulstillingsfrist går først                                                                                                                                                                                                                                                                    |
| `headroom`          | Vælg målet med den mest resterende kvotefrihed                                                                                                                                                                                                                                                                                                                                                  |
| `quota-weighted`    | Fordel anmodninger efter kvotetilgængelighed og belastning under flyvningen; bevare sessionsaffinitet                                                                                                                                                                                                                                                                                           |
| `strict-random`     | Blandet dæk pr. kombination: hvert mål bruges én gang før omrokering; den sidste af en cyklus starter aldrig den næste                                                                                                                                                                                                                                                                          |
| `auto`              | Brug Auto Combo scoring (16-faktor) —** anbefales**                                                                                                                                                                                                                                                                                                                                             |
| `lkgp`              | Sidst kendte-gode sti (stifter til den sidste succesrige udbyder og falder derefter tilbage til reglerne)                                                                                                                                                                                                                                                                                       |
| `context-optimized` | Prøv det største kendte kontekstvindue først (løste modelkapacitetsgrænser)                                                                                                                                                                                                                                                                                                                     |
| `cache-optimized`   | Foretrækker den kvalificerede forbindelse, der sandsynligvis vil have promptpræfikset i cachen (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                        |
| `fusion` 🧬         | Ventilér parallelt til et panel af modeller, og syntetiser derefter ét svar via en dommer (se nedenfor)                                                                                                                                                                                                                                                                                         |
| `pipeline`          | Kør mål sekventielt, og tråd hvert trins output ind i det næste trins input; kun det endelige svar returneres (#6396)                                                                                                                                                                                                                                                                           |
| `jev`               | Brugerrangeret præferenceliste; Jev indrømmer, hvilke poster der kører for denne anmodning. Vinderen først, resten beholder din ordre. Betalt: kaldes kun, når `COMBO_JEV_STRATEGY_ENABLED` er slået til (standard fra); hvert opkald sender et afgrænset uddrag, eller søgeforespørgslen eller siden URL, til api.typesafe.ai. Går tilbage til din ordre, når den ikke er tilgængelig (#15276) |

⭐ = Ny i v3.8.0 · 🧬 = Ny i v3.8.36

`jev` strategien foretager kun betalte TypeSafe-opkald, når `COMBO_JEV_STRATEGY_ENABLED` er aktiveret. En gemt TypeSafe nøgle alene aktiverer det ikke. Når flaget er slået fra, holder kombinationen operatørens ordre uden at foretage det opkald (`open-sse/services/combo/jevAsk.ts`). Når OmniRoute ikke finder nogen brugertekst at sende, beholder kombinationen også denne rækkefølge uden et opkald. Den læser kun `messages`, `input` og `prompt`, så dette dækker over en omplacering, en indlejringsanmodning, hvis `input` er en liste, et billede i en samtale uden tekst og en søgning eller en sidehentning i en kombination, der kun valgte `jev` til chat.

En combo kan også vælge `jev` for sin `search` eller `web-fetch` rute. Denne rute sender søgeforespørgslen eller siden URL til api.typesafe.ai, aldrig resultaterne eller sideteksten. URL går uden dens brugerinfo, dens fragment og forespørgselsparametrene, der ikke er på tilladelseslisten i `open-sse/services/combo/jevWebCapabilities.ts`; dens vej sendes som den er. Den udbyder, som Jev vælger, kører først, og hvert andet mål forbliver i din ordre som reserve.

### Prioritetsrækkefølge og anmodningskompatibilitet

`priority` starter med den rækkefølge, der er gemt i kombinationen. Det er basislinjen, ikke et løfte om, at det første konfigurerede mål vil blive forsøgt for hver anmodning.

For eksempel kan en kort anmodning beholde den gemte rækkefølge, mens en lang anmodning kan prøve en lavere rangeret model først. Hvis anmodningen estimeres til at overskride et måls kendte kontekstgrænse, og der er flere kandidater tilbage, kan kompatibilitetsfilteret fremme mål, der ser ud til at passe. Estimatet kan omfatte både input og det ønskede outputbudget. De fremmede mål beholder deres gemte rækkefølge, og målene med et underdimensioneret eller ukendt kontekstvindue følger dem, også i gemt rækkefølge. Et underdimensioneret eller ukendt kontekstvindue er ikke i sig selv en hård udelukkelse. Et tilfælde omorganiserer stadig tilpasningsmålene: når estimatet er over en manuel konteksttilsidesættelse, men ikke mere end fem gange det, går tilpasningsmålene med en gemt tilsidesættelse først, derefter det manuelle tilsidesættelsesmål, derefter de tilpasningsmål, hvis grænse kun kommer fra kataloget. En gemt tilsidesættelse kan komme fra automatisk modelopdagelse såvel som en operatørredigering.

Kombinationsindstillingen `demoteZeroOutputHeadroom`, deaktiveret som standard, lader det anmodede output også ændre rækkefølgen. Med den tændt, når en anmodning beder om begrundelse, og et ræsonnementsmåls kendte outputloft er lig med `max_tokens`, prøves de senere mål med et kendt større loft før det, fordi ræsonnement kan bruge hele budgettet, før svaret starter. Slå den til i kombinationens avancerede indstillinger ("Prøv modeller med mere outputrum først") eller indstil den i kombinationens `config`. De globale kombinationsstandarder og udbyderens tilsidesættelse afviser det.

Indstillingen ændrer kun rækkefølgen. Det hæver aldrig klientens `max_tokens`, så i sig selv sender det den samme værdi til målet med det større loft (`open-sse/services/reasoningTokenBuffer.ts`). Det større loft bruges i to tilfælde:

- En anmodning i OpenAI-format går til et mål i Claude-format med et numerisk tænkende budget. Oversætteren tilføjer dette budget til `max_tokens`, op til målets loft (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` er sat over den ønskede værdi. OmniRoute hæver derefter `max_tokens` til den etage, op til målets loft.

Fem ting begrænser forandringen:

- Et mål, der er sat til kun at rykke frem ved kvoteopbrug, bevarer sin plads, og ikke senere går målet foran det.
- I en `weighted`-kombination kommer et mål, hvis skridt har vægt `0` aldrig frem. Det forbliver et tilbagefald.
- Et mål med et ukendt kontekstvindue passerer aldrig et, der vides at passe.
- Intet mål flytter sig fra en kontekstgruppe til en anden. Når anmodningen estimeres til at overskride et måls kendte kontekstgrænse, danner tilpasningsmålene med en lagret konteksttilsidesættelse en gruppe, der forbliver foran de kun kataloget, selv uden noget outputrum tilbage. `priority` og `auto` opdeler kun grupperne, når estimatet er over en manuel konteksttilsidesættelse, men ikke mere end fem gange det (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` holder den gemte rækkefølge.

Indstillingen har ingen effekt i `round-robin`, `jev`, `fusion` og `pipeline` kombinationer. Den omorganiserer heller ikke indtastningerne i en kombination, der kører en indlejret kombination med `nestedComboMode: "execute"`; den indlejrede kombination følger sin egen indstilling. I strategier som `cost-optimized`, `least-used` og `random` kører prompt-cache-affinitet senere og kan omorganisere målene igen. I `context-relay` sker det kun, når klienten sender en `prompt_cache_key`, på øverste niveau eller i `metadata` (`open-sse/services/combo/targetResolution.ts`).

Separat, hvis `evalRouting` er aktiveret, kan kvalificerede seneste evalueringsresultater omarrangere mål, før kompatibilitetsfilteret kører.

Når du undersøger en ændring i rækkefølge, skal du sammenligne de forsøgte mål for den faktiske anmodning med den gemte liste. Tjek for eval-drevet routing samt målenes kontekstvinduer og tilsidesættelser. `Trying model N/M` loggen angiver positionen i anmodningens forsøgsrækkefølge, ikke det konfigurerede slot. MCP-værktøjet `omniroute_simulate_route` rapporterer et fallback-træ fra den konfigurerede liste. Den accepterer et token-estimat til omkostningsberegning, ikke en anmodningstekst, og den kører ikke live-anmodningskompatibilitetsfilteret. En kort probe eller simuleringen kan derfor vise en anden rækkefølge end en lang anmodning.

### `weighted` semantik

`weighted` er en** proportional tilfældig trækning pr. anmodning** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), ikke en equalizer:

- Hver anmodning trækker** en** trin med sandsynlighed `weight / totalWeight`; de resterende trin er sorteret efter faldende vægt som reservekæden for den pågældende anmodning.
- Et trin, hvis vægt er `0` (eller mangler) er** aldrig tegnet** mens ethvert andet trin har en vægt > 0 — kan det kun tjene som et tilbagefald, efter at det tegnede trin mislykkes. Kun hvornår** alle** vægte er 0 bliver valget ensartet.
- Trin, hvis mål alle er utilgængelige —-udbyderkredsløbsafbryder `OPEN`, forbindelsesafkøling, model lockout — fjernes fra lodtrækningen, før det sker (`open-sse/services/combo/targetResolution.ts`), så et enkelt sundt trin kan midlertidigt vinde hver anmodning.
- `stickyWeightedLimit` (combo config, standard `1` = off) fastgør det tegnede trin for så mange på hinanden følgende succeser, før du tegner igen.

For streng rotation brug `round-robin`; lige vægt på `weighted` giver statistisk — ikke streng — balance.

### Agentisk pipeline-tilstand

En `pipeline`-kombination med mindst to modeller kan vælge planner/executor-routing med `config.agenticOrchestration.enabled`. Det første mål ejer planlægning og endelige svar; det andet mål udsender klient-native værktøjskald. OmniRoute registrerer værktøjsresultatfortsættelser fra anmodningsprotokollen, spørger planlæggeren, om der er behov for endnu en værktøjsrunde, og gør dynamisk enten udføreren eller planlæggeren til det klientvendte sidste trin.

Valgfri `config.agenticOrchestration.contextCompaction` anvender et separat nyttelastbudget før hver planlægger- eller udførerafsendelse. Aktiver det eksplicit:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Disse er serialiserede JSON tegnbudgetter valgt af operatøren, ikke token-kontekstvinduer eller garanterede opstrømsgrænser. Den nøjagtige model IDs tilsidesætter standarden. Over tærsklen fjerner komprimering identiske værktøjsdefinitioner, trimmer overdimensionerede værktøjsbeviser med en sammenfatning og fjerner gamle komplette historiegrupper mod målforholdet. Den beholder system/developer-instruktioner, den seneste brugeranmodning, den sidste værktøjsrunde inklusive parallel calls/results og Gemini førende routing-instruktion. Instruktioner og værktøjsindstillinger på øverste niveau er bevaret. En udeladelsesmarkør registrerer fjernet historie; dette er deterministisk trimning, ikke en semantisk opsummering. Hvis den fastgjorte kontekst stadig overstiger budgettet, returnerer anmodningen 413, før modellen kontaktes. Med komprimering deaktiveret eller under tærsklen passerer anmodningen uændret.

På værktøjsresultatfortsættelser stopper OmniRoute også udførelsen, når to på hinanden følgende afsluttede runder gentager de samme værktøjskald med uændrede resultater, eller når hvert eksplicit markeret resultat i to på hinanden følgende runder mislykkedes. Ændrede resultater tillader gentagne opkald (f.eks. polling). Vagten nulstiller på en ny brugeranmodning, grupperer parallelle opkald i én runde og understøtter Anthropic, Chat-afslutninger, Svar og Gemini-historier. Planlæggeren modtager årsagen og ejer det endelige svar, selvom den anmoder om endnu en værktøjsrunde.

Yderligere modeller efter det andet mål er bestilte executor backups. Et mislykket HTTP svar eller transportundtagelse går videre til den næste eksekvere, der bærer den samme planlæggerbeslutning og native værktøjer, men den pågældende eksekutørs egen trinprompt og løste forbindelse. Det første vellykkede svar returneres uændret, inklusive SSE-streaming; fejl efter en vellykket stream starter kan ikke prøves igen her. Hvis alle udførere fejler, returneres den sidste fejl. Klient afbryder stop afsendelse.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

Eksekveren kan udsende flere uafhængige opkald i ét svar. Afhængige opkald håndteres i senere klientværktøj-resultatvendinger, hvor planlæggeren gennemgår hvert resultat. `maxToolRounds` er standard til `8` og accepterer `1`–`32`; når den er nået, skal planlæggeren producere det bedst tilgængelige endelige svar. Interne planlæggerbeslutninger bufres, mens det valgte klientvendte svar bevarer den oprindelige streamingpræference.

### `round-robin` sticky batch og kontoudvidelse

Round-robin er batchet, ikke én anmodning pr. trin:

- `stickyRoundRobinLimit` (combo config, derefter `comboStickyRoundRobinLimit`, derefter `settings.stickyRoundRobinLimit`, standard** 3** ) holder det samme mål for så mange på hinanden følgende succeser, før de roterer. Indstil combo-tilsidesættelsen til `1` for én-anmodningsrotation. Kombinationseditoren viser den effektive værdi og hvilket lag den kom fra.
- `connectionAwareExpansion` (combo config, derefter indstillinger, standard** falsk** ) udvider hvert trin på udbyderniveau til mål pr. konto før rotation. Gruppe-B-strategier (prioritet, vægtet, round-robin, tilfældig, p2c, mindst brugt, omkostningsoptimeret, lkgp, fill-first, strict-random, kontekstoptimeret, cache-optimeret, kontekst-relæ, fusion, pipeline, jev) bevarer en visning på udbyderniveau, indtil dette er aktiveret. Kombinationseditoren afslører arv / til / fra; inherit bruger den globale standard (fra).
- Prompt-cache lokalitetsrouting (`promptCacheAffinityEnabled`, standard** ægte** ) omarrangerer fastgjorte forbindelser, så matchende cache-nøgler forbliver på én konto. Det har forrang over round-robin og vægtet rotation på tværs af fastgjorte trin pr. konto. Slå det fra under Indstillinger → Combo standarder, hvis du har brug for streng rotation. Der er ingen per-kombination tilsidesættelse.

For multi-konto rotation på én model, foretrækkes** ét dynamisk kontotrin** (tom `connectionId`, hel pool) med sticky limit `1`, ikke tre fastgjorte `connectionId` s. Fastgjorte trin plus affinitet kollapser på den samme konto, selv mens RR tælleren går videre.

### Begrundelse for tilbageholdelse (opt-in)

Som standard begår en combo et streamingmål i det øjeblik, dens første begivenhed bærer ræsonnement. Et mål, der begrunder et stykke tid og derefter skæres, har allerede begået streamen, så kombinationen kan ikke fejle rent. Tilbageholdelsen lukker dette hul for kombinationer, der beder om det:

- Den har brug for funktionsflaget `COMBO_REASONING_HOLDBACK_ENABLED` (standard** slukket** ) og `retainReasoningBeforeAnswer: true` i kombinationerne** egen** config. Indstillinger → Combo standarder giver det aldrig.
- Omfang: en streaming, enkeltvalgs-chatfuldførelsesanmodning med en almindelig teksthistorik (ingen værktøjer, værktøjsresultater eller medier), ingen bundet session eller fastgjort model og sekventiel afsendelse (ingen sikring, intet beskyttet prioritetsmål). Alt andet bevarer dagens adfærd. Den kører inden for per-target first-output-porten, så den har også brug for en per-target timeout over `0`: med timeout deaktiveret anvendes holdback ikke (ræsonnementet strømmer som sædvanligt), og løberen logger en advarsel, der navngiver målet.
- Mens målet kun sender begrundelser, rollebegivenheder eller kommentarer, afholdes streamen. Det første svar-token, værktøjsopkald, afvisning, afslutningsårsag eller ikke-genkendte ramme begår det, og hver tilbageholdt byte når klienten én gang i rækkefølge. Højst** 64 KiB** afholdes, og målets resterende first-output-budget gælder stadig.
- Hvis målet skæres, time-out eller overskrider grænsen, mens du ræsonnerer, flytter kombinationen til det næste mål. Det samme sker, når turen lukker på outputgrænsen (`finish_reason` `length` eller en rå `max_tokens`) efter kun at have ræsonneret: intet af det mål når klienten, og når intet senere mål svarer, returnerer kombinationen sin aggregerede `502` fejl. Kun et klip eller timeout efterlader et udkast; overløb og output grænsen aldrig frem en. Udkastet videresendes kun til et mål, hvis udbyder er opført i kombinationens `reasoningCheckpointProviders`, citeret som upålidelige JSON data i en førende systemmeddelelse med legitimationsformede strenge redigeret. Et mål, der ikke er på listen, eller en anmodning, der kunne kalde værktøjer, får den oprindelige krop. Signeret, krypteret eller skjult begrundelse er aldrig en del af et udkast.
- Udkastet lever kun i hukommelsen for anmodningen. Den bliver aldrig logget, og forsendelsen, der videresender den, håndteres som en no-log-anmodning: ingen opkaldslog, pipeline-fangst eller bevaret anmodningsnyttelast beholder den krop, der bærer den (brugstællere og -resultater registreres stadig).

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

### Genoptagelse af en afbrudt stream (tilvalg)

Holdbacken ovenfor håndterer et snit under ræsonnement. Et snit, efter at en del af svaret er nået frem til klienten, er et andet tilfælde: kombinationen kan genoptage den ved det næste mål.

- Den har brug for funktionsflaget `COMBO_STREAM_CHECKPOINT_ENABLED` (standard** slukket** ), `resumeStreamFromCheckpoint: true` i kombinationerne** egen** config og en ikke-tom `reasoningCheckpointProviders`; kun et senere mål for en børsnoteret udbyder kan tage over. Den behøver ikke `retainReasoningBeforeAnswer`.
- Omfanget er det samme som tilbageholdelsen (streaming, enkeltvalgs-chatafslutninger, almindelig teksthistorik, ingen bundet session eller fastgjort model, sekventiel afsendelse).
- Én udskiftning pr. snit, indrømmet af de normale porte, ved brug af en slot af `maxGlobalAttempts`. Det skal ekko et nøjagtigt anker fra den leverede tekst; klienten modtager så kun det, der følger. Uden et matchende anker, eller ved nogen fejl, beholder klienten sit præfiks og får den oprindelige fejl.

Detaljer, begrænsninger og forrang over samme mål fortsættelse: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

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

## Fusionsstrategi

`fusion` er den ene strategi, der gør** ikke** vælge et enkelt mål. Det fans prompten ud til** hver panelmodel parallelt** , derefter en konfigurerbar** dommermodel** syntetiserer et enkelt endeligt svar fra alle panelsvar. Overført fra opstrøms `decolua/9router` (OpenRouter's Fusion-design); implementering i `open-sse/services/fusion.ts`.

Sådan fungerer det:

0. **Værktøjsbærende bypass** — en anmodning, der bærer et ikke-tomt `tools` array med `tool_choice`, som ikke udtrykkeligt `"none"` springer panelet helt over: det dirigerer direkte til en enkelt model (den konfigurerede dommer eller `panel[0]`) med `tools`/`tool_choice` passeret uændret. Panelmedlemmer har ingen værktøjsadgang, og dommerens syntesedirektiv fraråder emission af værktøjsopkald, så agentic/tool-calling klienter får en rigtig værktøjsopkaldsbeslutning i stedet for syntetiseret prosa (#6771).
1. **Fan-out** (kun ikke-værktøjsbærende anmodninger) — prompten sendes til hver panelmodel på én gang, tvunget ikke-streaming med værktøjer strippet (dommeren skal have komplet prosa for at syntetisere).
2. **Quorum-nåde samling** — så snart `minPanel` svarene ankommer, starter en kort afdragstimer for de efterladte, hvorefter fusionen fortsætter med det, der blev indsamlet. Dette begrænser den langsomste models straf på wall time, afgrænset af en hård timeout.
3. **Dommersyntese** — panelets svar anonymiseres (`Source 1`, `Source 2`, … — så dommeren vejer substans, ikke modelmærke) og afleveres til dommeren, som analyserer konsensus / modsigelser / delvis dækning / unikke indsigter / blinde vinkler, skriver derefter** en** autoritativt svar. Dommerkaldet beholder klientens originale `stream` flag + værktøjer, så streaming og downstream-brug af værktøj fungerer stadig.
4. **Yndefuld nedbrydning** — 0 panel svarer → `503`; præcis 1 overlevende → det svar returneres direkte (intet at fusionere); et panel med en enkelt model svarer direkte.

Et panelmedlem kan også være et `combo-ref` trin (`{kind: "combo-ref", comboName: "..."}`), der refererer til en anden kombination — det løser som** én sort-boks-panelstemme** (en fuld rekursiv afsendelse til den refererede combo, ikke en fan-out af den combos egne mål), med den samme depth/cycle beskyttelse, som alle andre combo-ref-forbrugende strategier allerede bruger (#6764).

### Konfiguration

Konfigureret på kombinationens `config` blob (ingen skemamigrering — den genbruger den eksisterende `combos` tabel):

| Felt                                     | Type     | Misligholdelse    | Formål                                                                            |
| :--------------------------------------- | :------- | :---------------- | :-------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | første panelmodel | Model, der syntetiserer det endelige svar                                         |
| `config.fusionTuning.minPanel`           | `number` | `2`               | Vellykkede svar kræves, før nådetimeren starter (fastspændt til `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`            | Hvor længe skal man vente på efternøler, når kvorum er nået                       |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`           | Absolut kasket, så én hængt model ikke kan stoppe anmodningen                     |

Standarder lever i `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

### Eksempel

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

Så kald det som enhver kombination: `{"model":"fusion-panel","messages":[...]}`.

## Virtuel Auto-Combo Factory

Auto Combo-motoren kræver ikke foruddefinerede kombinationer. I stedet bygger `open-sse/services/autoCombo/virtualFactory.ts` kandidater på farten:

1. Trækker `getProviderConnections({ isActive: true })` (alle aktiverede forbindelser)
2. Filtre til dem med gyldige legitimationsoplysninger (API nøgle eller ikke-udløbet OAuth token via `hasUsableOAuthToken()`)
3. Krydsreferencer med `getProviderRegistry()` for modeltilgængelighed + priser
4. For hver tuple `(provider, model, connection)` bygger en `VirtualAutoComboCandidate`
5. Vælger `connection.defaultModel` (eller registreringsdatabasens første model) som afsendelsesmål
6. Scorer hver kandidat ved hjælp af 16-faktor `scorePool()` og variantens vægtpakke
7. Returnerer den resulterende `AutoComboConfig` i hukommelsen for `handleComboChat()` — persisted aldrig til DB

Dette betyder** tilføjelse af en ny udbyder med `auto/*` aktiveret udvider automatisk kandidatpuljen** — ingen manuel combo redigering nødvendig. Den virtuelle kombination genopbygges efter anmodning, så nytilføjede eller nyligt sunde forbindelser hentes med det samme.

Kandidatbuilderen genbruger kun afkodede synkroniserede og tilpassede katalogrækker, når den aktuelle SQLite værdi er uændret. Det cacherer ikke kandidatpuljen, så katalogredigeringer og fjernelser afspejles i den næste build.

## Selvhelbredelse

- **Midlertidig udelukkelse**: Score < 0.2 → udelukkes i 5 min. (progressiv backoff, maks. 30 min.)
- **Bevidsthed om circuit breaker**: OPEN → udelukkes automatisk; HALF_OPEN → probeanmodninger
- **Hændelsestilstand**: >50% OPEN → deaktiver udforskning, maksimer stabiliteten
- **Genopretning efter nedkøling**: Efter udelukkelse er den første anmodning en "probe" med reduceret timeout

## Bandit Exploration

5 % af anmodningerne (konfigurerbare) bliver dirigeret til tilfældige udbydere til udforskning. Deaktiveret i hændelsestilstand.

En samtale, der allerede har en brugbar konto, deltager ikke i tilfældige lodtrækninger: hverken udforskning eller rotation mellem tætte scoringer flytter den, fordi et træk koster opstrøms prompt-cachen. Den forbliver på den model, den åbnede på, selv når en billigere en er tilgængelig: Prisfordelen ved en anden model tæller ikke med i at flytte den, og en højere pris tæller stadig imod den model. Den skifter model, når en anden kandidats score er mindst 0,1 højere uden den fordel (for eksempel blev begge målt, og den anden er meget hurtigere), når dens model er over anmodningsbudgettet, eller når dens konto er sat på pause, uden for kvoten eller uden for API-nøglens liste. En model uden målt latenstid bedømmes med en antaget; når begge sider af denne sammenligning antages, tæller den anden model ikke som hurtigere end den, der er i brug. Nye samtaler deltager stadig, og det samme gør enhver anmodning, når `disableSessionStickiness` er tændt. Dette gælder for `rules` og `score` routerne.

## API

Der er** intet dedikeret `POST /api/combos/auto` endepunkt** — Auto-Combo forbruges på to måder:

1. **Zero-config (anbefalet):** Send enhver anmodning om fuldførelse af chat med `model: "auto"` eller `model: "auto/<variant>"`. Den virtuelle fabrik bygger kombinationen pr. anmodning — ingen persistens, ingen API-opkald er nødvendige.

2. **Vedvarende kombination med `strategy: "auto"`:** Opret en almindelig combo via `POST /api/combos` og indstil `strategy: "auto"` plus `config.auto.weights` / `config.auto.candidatePool`. Den samme scoringsmotor bruges; kombinationen er gemt i `combos` og kan genbruges af ID.

Til opdagelse oplister `GET /api/combos/auto` hver variant med dens løste kandidatpulje plus `context_length` / `max_output_tokens` — MAX på tværs af kandidatpuljens vinduer. Klienter (f.eks. opencode-pluginnet) skal reklamere for disse værdier i stedet for `0`: en nul-kontekst deaktiverer opencodes automatiske komprimering fuldstændigt og lader sessioner vokse, indtil gatewayens historierensning ødelægger konteksten. MAX er sikkert at annoncere, fordi forfilteret for autokombinationskontekst dirigerer overdimensionerede anmodninger til kandidater med store vinduer.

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

### Auto router strategier

Vedvarende `strategy: "auto"`-kombinationer kan indstille `config.routerStrategy` (eller legacy `config.auto.routerStrategy`) til en af:

- `rules` — standard vægtet scoring
- `score` — vælger den højest konfigurerede vægtede score. Præcise bånd bevarer konfigureret kandidatrækkefølge; de eksisterende `explorationRate`-prøver fra den fulde rangerede pulje. En igangværende samtale forbliver på sin model, medmindre en anden scorer mindst 0,1 højere uden at tælle en lavere pris.
- `cost` / `eco` — billigste sunde udbyder
- `latency` / `fast` — laveste p95 latency med pålidelighedsstraf
- `sla-aware` / `sla` — foretrækker kandidater, der opfylder p95 latency, fejlrate og valgfri pris SLOs
- `lkgp` — sidst kendte gode udbyder først
- `nadir` — spørg [Nadirs](https://getnadir.com) beslutning API hvilken model i puljen prompten har brug for; opt-in, fail-open til `rules`
- `decision` — spørg en konfigureret beslutter (TypeSafe System One, din egen beslutning URL, eller en af comboens egne modeller), hvilken model i puljen der passer til anmodningen; bag standard-off `COMBO_DECISION_ROUTER_ENABLED` flag, fail-open til `rules`

### Routerstrategier i detaljer

Den automatiske kombinationsmotor viser 7 pluggbare**RouterStrategy** implementeringer, som du kan bytte via `config.routerStrategy` (eller den gamle `config.auto.routerStrategy`). Hver strategi vælger én udbyder fra kandidatpuljen, givet en `RoutingContext` (opgavetype, tool/vision-tip, token-estimat, valgfri SLA politik, valgfri sidst kendte-god udbyder).

#### 1. `rules` (standard) — 16-faktor vægtet scoring

Omslutter den eksisterende scoringsmotor. Filtrerer `OPEN`-afbryderkandidater fra, og kører derefter `scorePool()` med den aktuelle opgavetype og `getTaskFitness()` og vælger den bedste udbyder.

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

**Hvornår skal bruges** : Standard. Brug, når du ønsker en afbalanceret afvejning på tværs af alle signaler.

**Alias** : `rules` (ingen alias)

---

#### 2. `cost` / `eco` — billigste sunde udbyder

Sorterer kandidatpuljen efter `costPer1MTokens` (stigende) og vælger den billigste. Filtrerer `OPEN` kandidater først.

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

**Hvornår skal bruges** : Omkostningsfølsomme arbejdsbelastninger, batchbehandling eller baggrundsjob.

**Aliaser** : `cost`, `eco`

---

#### 3. `latency` / `fast` — laveste p95 latency med pålidelighedsstraf

Sorterer efter `p95LatencyMs + (errorRate * 1000)`. Fejlratestraffen sikrer, at upålidelige udbydere rangeres lavere, selvom deres nominelle latenstid er lav.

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

**Hvornår skal bruges** : Latency-følsomme arbejdsbelastninger som chat i realtid, autofuldførelse eller interaktive kodningsassistenter.

**Aliaser** : `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO overholdelse

Scorer hver kandidat efter, hvor godt den opfylder den konfigurerede SLO politik:

| Faktor           | Vægt | Formel                                                 |
| ---------------- | ---- | ------------------------------------------------------ |
| Latency score    | 35%  | `threshold / max(value, ε)`                            |
| Fejlscore        | 35%  | `threshold / max(value, ε)`                            |
| Sundhedsscore    | 15%  | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)      |
| Omkostningsscore | 10%  | `threshold / max(value, ε)` eller omvendt normaliseret |
| Stabilitetsscore | 5%   | invers normaliseret latens stddev                      |

Når `hardConstraints: true` sorteres kandidater primært efter** overtrædelsesscore** (hvor langt de overstiger enhver SLO), derefter ved sammensat score. Ellers er det bare det sammensatte partitur.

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

**SLA felter** (indstillet på combo-konfigurationen):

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

**Hvornår skal bruges** : Produktionsarbejdsbelastninger med streng latenstid, fejlfrekvens eller omkostningsbudgetter.

**Aliaser** : `sla-aware`, `sla`

---

#### 5. `lkgp` — sidst kendte gode udbyder først

Prøver** sidst kendte gode udbyder** (hvis indstillet) først, falder derefter tilbage til `rules` strategien. Nyttigt for session klæbrig — den samme udbyder håndterer opfølgningsanmodninger i en samtale.

Når prisen har den største vægt ( `cost-saver` pakken eller brugerdefinerede vægte, der gør det samme), bedømmer den den pågældende udbyders modeller og vælger den bedste. Hastighed tæller kun, når hver enkelt af disse modeller har en målt latenstid. En samtale forbliver på sin nuværende model, medmindre en anden klart vinder. Med andre vægte vælger den den første model i poolen.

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

**Hvornår skal bruges** : Multi-turn-samtaler, hvor du ønsker, at den samme udbyder skal håndtere opfølgningsanmodninger (f.eks. for caching, kontekstkontinuitet eller priskonsistens).

**Alias** : `lkgp` (ingen alias)

---

#### 6. `nadir` — prompt-bevidst modelvalg via Nadir

Hver strategi ovenfor rangerer kandidaterne efter deres egen telemetri; ingen af dem læser anmodningen. `nadir` sender den sidste brugertur plus puljens model-id'er til [Nadirs](https://getnadir.com) beslutning API (`POST /v1/bucket`) og ruter til den model, Nadir vælger fra den menu (`simple` → den billigste model, `complex` → den grænsende). Forbindelsen, der tjener den model, vælges stadig af `rules`, så kvote, sundhed og omkostninger bliver ved med at bestemme hvilken konto.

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

`OMNIROUTE_NADIR_API_KEY` og `OMNIROUTE_NADIR_BASE_URL` er env-faldbacks for de to strenge. `baseUrl` er kun nødvendig for en selv-hostet Nadir (en efterfølgende `/v1` tolereres). Nøgleløse opkald lander på Nadirs anonyme niveau, som er takstbegrænset pr IP. Med en nøgle ( [opret en](https://app.getnadir.com/dashboard/api-keys) ) logges hver beslutning til dit Nadir-dashboard og tæller som en Nadir-anmodning: de første 50 om måneden er gratis, derefter trækker hver enkelt et gebyr pr. anmodning fra en forudbetalt saldo ( [aktuel pris](https://getnadir.com/pricing) ). På en tom saldo svarer Nadir HTTP 402, loglinjen bærer sin `balance_empty` årsag, og combo-ruterne med `rules` indtil du fylder op. Fuld opsætning og verifikation: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Hvad forlader boksen: den sidste brugermeddelelses tekst (første 16.000 tegn), kandidatmodel-id'erne og et `source: "omniroute"`-kanaltag. Ingen systemprompt, historik, værktøjer eller overskrifter.

Fejladfærd er fail-open: en timeout (standard 2000 ms), en non-2xx, en vært, der ikke kan nås, et forkert udformet svar eller et valg uden for puljen løser `rules` beslutningen, og årsagen er foranstillet `NadirStrategy: fallback (…)`. Efter et mislykket opkald springer strategien netværket over i 30 s, så et udfald koster en timeout pr. 30 s i stedet for en pr. anmodning; efter en 401, 402 eller 403 (dårlig nøgle eller tom saldo) venter den 5 minutter. Routing-hændelser rapporterer kun `strategy: "nadir"`, når Nadir faktisk har truffet valget.

**Hvornår skal bruges** : trafik med blandet sværhedsgrad på en pulje, der spænder over modelniveauer (en lille, en mellem- og en grænsemodel), hvor altid-grænse er den omkostning, du vil skære ned.

**Alias** : `nadir` (ingen alias)

---

#### 7. `decision` — pluggable beslutter vælger modellen

`decision` spørger a** bestemmer** hvilken model i puljen, der passer til anmodningen, indsnævrer derefter puljen til den model og lader `rules` vælge forbindelsen (kvote, sundhed og omkostninger stadig vælge kontoen). Beslutningen indstilles i kombinationens beslutningsblok — `config.decision` når routerknapperne sidder øverst på `config` (hvad dashboardet skriver), eller `config.auto.decision` ved siden af `config.auto.routerStrategy`:

| `decider`     | Hvem svarer                                                                                                                | Behov                                            |
| ------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), standardmodel `jev-latest`                              | en `typesafe` forbindelse eller env-nøglen       |
| `http`        | din egen beslutning ved `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) eller `"openai-chat"` (chatafslutninger) | `baseUrl` + `model`; nøgle valgfri               |
| `combo-model` | en af dine udbydermodeller, kaldet i proces ligesom fusionsdommeren                                                        | `model` som `provider/model` (ingen kombination) |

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

Felter (valideret af et strengt skema ved gem og igen på anmodningstidspunkt):

- `decider` — `systemone`, `http` eller `combo-model`.
- `model` — TypeSafe-model, beslutningsmodellen på din URL eller `provider/model` for et combo-model-kald (op til 200 tegn).
- `baseUrl` — kun `http` : en `http(s)` URL op til 500 tegn, uden legitimationsoplysninger, forespørgsel eller fragment. En URL der peger på denne OmniRoute (loopback + `PORT`), afvises.
- `wire` — kun `http` : `systemone` (standard) eller `openai-chat`.
- `connectionId` — den lagrede forbindelse, hvis nøgle bruges (kun inden for den kaldende API nøgles tilladte forbindelser). Uden den læser `systemone` en `typesafe` forbindelse, og hver netværksbeslutning falder tilbage til `OMNIROUTE_DECISION_API_KEY`. Der er intet `apiKey` felt: en nøgle gemmes aldrig i en kombination.
- `timeoutMs` — heltal, 100–5000, standard 2000.
- `minConfidence` — 0-1; et svar med lavere konfidens falder tilbage til `rules` (en beslutter, der rapporterer manglende tillid, tæller som 0).
- `descriptions` — op til 50 indgange (tast op til 300, tekst op til 1000 tegn), tastet af model-id eller `provider/model`; uaktiverede poster får en genereret omkostningsrangeringsbeskrivelse.

**Flag.** `COMBO_DECISION_ROUTER_ENABLED` (standard `false`) porter hver beslutningstager. Mens den er slået fra, læser en `decision` kombination ingen legitimationsoplysninger, foretager ingen opkald og ruter med `rules`; loggen siger `fallback (disabled)`. En gemt nøgle alene tænder den aldrig. Kombinationer uden beslutningsblok påvirkes overhovedet ikke.

**Hvad forlader kassen.** Kun teksten i den sidste brugermeddelelse (op til 8000 tegn; chat/Claude `messages` eller Responses `input`) og menuen med model-id'er med deres beskrivelser. Aldrig systemprompten, svar `instructions`, værktøjer, historik, overskrifter eller kontodata. Netværksopkald går gennem udbyderens udgående vagt uden genforsøg, ingen omdirigeringer og et svarloft på 64 KB. `combo-model` opkaldet er ikke-streaming, værktøjsfrit, `temperature: 0`, med et budget på 256 tokens; en beslutning påbegyndt i et beslutningsopkald afvises.

**Fejladfærd** er fejlåben: enhver fejl løser sig efter `rules` beslutningen, og årsagen lyder `decision(<decider>): fallback (<reason>)`, med `<reason>` en af `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` `no_user_text`. Efter en timeout, HTTP fejl eller netværksfejl springes slutpunktet over i 30 s. Et vellykket valg læser `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. Ingen URL, nøgle, prompt eller upstream body når loggen.

Kombinationsbyggeren viser disse felter, når routerstrategien er `decision`, med de genererede beskrivelser som pladsholdere og en** Test beslutning** knap, der kalder `POST /api/combos/decision-preview` én gang med de ikke-gemte indstillinger (samme flag).

**Hvornår skal bruges** : Trafik med blandet sværhedsgrad, hvor du vil have niveauet valgt pr. anmodning af en klassificering, du vælger, ikke specifikt af Nadir.

**Alias** : `decision` (ingen alias)

---

### Brugerdefinerede routerstrategier

Du kan registrere din egen `RouterStrategy` implementering via den offentlige API:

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

Så brug det:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Vejledning til valg af routerstrategi

| Use case                  | Strategi    | Årsag                                        |
| ------------------------- | ----------- | -------------------------------------------- |
| Afbalanceret arbejdsbyrde | `rules`     | Standard — tager alle faktorer i betragtning |
| Minimer omkostningerne    | `cost`      | Vælger altid det billigste                   |
| Minimer latenstid         | `latency`   | Vælger den hurtigste pålidelige udbyder      |
| Streng SLOs               | `sla-aware` | Filtrerer efter p95/error/cost-tærskler      |
| Multi-turn chat           | `lkgp`      | Session klæbrighed                           |
| Blandet sværhedsgrad      | `nadir`     | Vælger modelniveauet pr. prompt              |
| Egen klassificerer        | `decision`  | Din beslutningstager vælger modellen         |

SLA-bevidste felter:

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

## Opgaveegnethed

30+ modeller er bedømt på tværs af 6 opgavetyper (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Understøtter jokertegnsmønstre (f.eks. `*-coder` → høj score for kodning).

## Bilvarianter Recap

`AutoVariant` i `autoPrefix.ts` erklærer** 7 værdier** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together med blottet `auto` (håndteret af `parseAutoPrefix()` som `variant: undefined`) og de to flade overlejringer `auto/subscription` og `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` i `builtinCatalog.ts`), er der** 10 flad model IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Ud over disse løses `auto/<category>[:<tier>]` og [`auto/<family>[:<tier>]`](#model-families-and-tiers) sammensætningerne og `auto/best-*` / `auto/pro-*` aliasserne i `builtinCatalog.ts` også.

## Sådan passer niveauer ind i Auto-Combo

Scoringsfunktionen med 16 faktorer (`open-sse/services/autoCombo/scoring.ts`) behandler tilhørsforhold til niveauer som to signaler: `tierPriority` (0.0476) og `tierAffinity` (0.0476). Se den kanoniske [tabel over scoringsfaktorer](#how-it-works-persisted-auto-combos) ovenfor for det komplette sæt af `DEFAULT_WEIGHTS` — tilsidesættelserne for hver pakke (ship-fast/cost-saver/quality-first/
offline-friendly) er angivet i tabellen "Vægtprofiler pr. pakke".

Niveauet alene betyder **ikke**, at niveau 1 altid vælges først — hvis latenstiden for niveau 1 er dårlig, eller forholdet mellem pris og kvalitet ikke er optimalt, vinder niveau 2. Brug kombinationsstrategien `priority`, og arranger udbyderne efter niveau for at gennemtvinge rækkefølgen af niveauer.

For i høj grad at favorisere niveau 1 (abonnement) skal vægten for `tierPriority` øges:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Se [`docs/guides/TIERS.md`](../guides/TIERS.md) for definitioner af niveauer og klassificering af udbydere.

## Test & dækning

### Deterministisk routing-beslutningsmatrix (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` beviser routingen** afgørelse** af de offentlige strategier, det dækker ende-til-ende gennem den rigtige combo pipeline med en hånet opstrøms. Dækningen omfatter:

- 18 af de 22 offentlige `ROUTING_STRATEGY_VALUES` strategier (ordnet, vægtet, pris, kontekst, fusion, …); `quota-weighted`, `cache-optimized`, `pipeline` og `jev` udøves ikke af matrixen og er afhængige af deres egne enhedstests.
- `quota-share` (intern) ende-til-ende: DRR fairness + saturation deprioritering via den rigtige `selectQuotaShareTarget` søm (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`).
- `context-relay` universel overdragelsesdækning på tværs af hvert måltæller.

Denne suite kører i CI (`test:integration` job) med `--test-concurrency=1` og `--test-force-exit`, så den er deterministisk og kræver ikke live-legitimationsoplysninger.

### Gated levende røg (NOT i CI — rigtige udbydere)

| Kommando                               | Hvad den gør                                                                            |
| :------------------------------------- | :-------------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | Igangværende reel routing med `RUN_COMBO_LIVE=1`; øjebliksbilleder af live OmniRoute DB |
| `npm run test:combo:live:vps`          | HTTP kalder mod en live OmniRoute server (sæt `COMBO_LIVE_BASE_URL`)                    |
| `npm run test:combo:live:vps:failover` | Det samme med bevidste failover-scenarier                                               |

Disse røgtests udøver den rigtige ledningsvej (combo → provider → completion). De er bevidst udelukket fra CI, fordi de kræver live-legitimationsoplysninger og VPS adgang.

---

## Filer

| Fil                                                       | Formål                                                                                                                         |
| :-------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | 16-faktor scoring funktion, `DEFAULT_WEIGHTS`, pool norm                                                                       |
| `open-sse/services/autoCombo/taskFitness.ts`              | Model × task fitness lookup                                                                                                    |
| `open-sse/services/autoCombo/engine.ts`                   | Udvælgelseslogik, bandit, budgetloft                                                                                           |
| `open-sse/services/autoCombo/selfHealing.ts`              | Eksklusion, sonder, hændelsestilstand                                                                                          |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 vægtprofiler (forsendelseshurtigt, omkostningsbesparende, kvalitet først, offline-venlig, pålidelighed først, kaos-tilstand) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/` præfiks parser + 6 varianter                                                                                           |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Opbygger in-memory `AutoComboConfig` fra live-forbindelser                                                                     |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testkrog til hånende udbyderregistrering                                                                                       |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 strategier)                                                                                      |
| `src/sse/handlers/chat.ts`                                | Integration: auto-præfiks kortslutning                                                                                         |
