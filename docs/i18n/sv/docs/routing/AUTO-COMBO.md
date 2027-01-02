# OmniRoute Auto-Combo Engine (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **För användare** : Letar du efter en snabbstart? Se [Auto-Combo User Guide](../getting-started/AUTO-COMBO-GUIDE.md) för enkla förklaringar och exempel.

<!-- -->

> Självhanterande modellkedjor med adaptiv poängsättning + zero-config auto-routing

## Zero-Config Auto-routing (`auto/` prefix)

Ingen kombination krävs. Använd `auto` eller en `auto/`-variant direkt i din klient.

### Snabba exempel

| Modell ID           | Beteende                                                                                                                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`              | Kvalificerade leverantörsmodeller, LKGP-strategi och balanserade vikter                                                                                      |
| `auto/coding`       | Vikter i första hand för kodningsuppgifter                                                                                                                   |
| `auto/fast`         | Förespråkar lägre latens och friska leverantörer                                                                                                             |
| `auto/cheap`        | Kostnadsbesparande vikter: betygsätter modellerna från den senast kända bra leverantören; priset väger mest, men det är inte en strikt billigaste-först sort |
| `auto/subscription` | Endast kvot som ingår i planen, verifierad live; en tom pool returnerar HTTP 503, aldrig en fakturerad reserv                                                |
| `auto/thrifty`      | prenumeration → keyless → gratis → billig → premium, ett steg i taget; kan fakturera                                                                         |
| `auto/offline`      | gynnar kvottillgänglighet och leverantörshälsa (`offline-friendly` pack); inte offline slutledning —-förfrågningar går fortfarande till fjärrleverantörer    |
| `auto/smart`        | Vikter i första hand med en prospekteringsgrad på 10 %                                                                                                       |
| `auto/lkgp`         | Explicit LKGP, med samma vikter som standard `auto`                                                                                                          |
| `auto/chaos`        | Parallell panel med en modell per leverantör, upp till fem som standard, vilket ger ett svar                                                                 |

Viktvarianterna behåller LKGP klibbighet, så `fast` och `cheap` uttrycker preferenser snarare än att garantera lägsta latens eller pris på varje begäran. Inom den senast kända bra leverantören är det bara de rutter som väger mest pris som poängsätter modellerna; de andra använder den första i poolen. `auto/chaos` gör flera uppströmssamtal. `auto/thrifty` kan använda betald kapacitet; att återgå till planens kvot beror på förnyad behörighet och nedkylning av anslutningen, inte bara återställningstiden. Se [Prenumeration-först routing](./SUBSCRIPTION_LADDER.md).

Claude Code har sin egen ordning på vanlig `auto`: Claude Sonnet får upp till två försök, det andra på ett annat konto om det finns ett, och sedan fortsätter begäran i vanlig ordning, med början med en annan leverantör om en passar begäran. En Sonnet modell som är för liten för begäran, eller som inte är känd för att läsa dess bilder, går inte först. En konversation behåller samma Sonnet modell medan den svarar. Att välja en** Standard autovariant** annat än "Last Known Good Provider" (Settings → Routing) stänger av detta, men den standarden gäller för vanlig `auto` från varje klient. Andra klienter och `auto/…` rutterna håller sin ordning. När Vision Bridge flyttar en bildförfrågan till en visionmodell kommer det fortfarande först.

### Kategori × Tier Composition (`auto/<category>:<tier>`)

Suffix i OpenRouter-stil separeras** vilken typ av väg** (kategori) från** hur man optimerar det** (tier), så att du kan komponera dem fritt (#4235 Phase B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Kategorier** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` behåll vision-kapabla modeller; `reasoning` behåller reasoning/thinking modeller. `coding` och `chat` lägger inte till ett kapacitetsfilter. Icke-chattkategorier väljer kvalitet-först vikter innan någon nivåöverstyrning.
- **Nivåer** (välj poängvikter / poolfilter): `fast` (snabbt skickas) · `cheap` (alias `floor`, kostnadsbesparande) · `reliable` (strömbrytarens hälsa + latensstabilitet) · `free` / `pro` (filtrera poolen efter modellnivå via `classifyTier` — free-tier vs premium). `subscription` och `thrifty` tillämpar den anslutningsbaserade [prenumerationsstegen](./SUBSCRIPTION_LADDER.md).

| Exempel                | Beslutar till                                                            |
| ---------------------- | ------------------------------------------------------------------------ |
| `auto/coding:fast`     | kvalificerad pool, vikter med låg latens                                 |
| `auto/coding:cheap`    | kvalificerad pool, kostnadsbesparande vikter (alias `auto/coding:floor`) |
| `auto/reasoning:pro`   | Endast reasoning/thinking modeller, premiumnivå                          |
| `auto/vision`          | vision-kapabla modeller med kvalitet-först vikter                        |
| `auto/multimodal:free` | multimodal-kapabla modeller, endast gratis nivå                          |

Alla giltiga `auto/<category>[:<tier>]` löser sig på begäran; en kurerad delmängd annonseras i `/v1/models` och instrumentpanelen (`AUTO_SUFFIX_VARIANTS` in `open-sse/services/autoCombo/builtinCatalog.ts`). Category/tier-filtrering är** fail-closed som standard** : om inga berättigade modeller matchar, [vägras rutten med HTTP 503](#when-an-auto-route-is-refused-http-503). Filtret är `narrowPoolByCategoryTier` i `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` återställer den gamla category/tier-backupen till den fulla poolen när filtret inte matchar något; detta kan förkasta den begärda nivån eller kapacitetsbegränsningen. Modellfamiljefilter använder aldrig denna reserv, routing endast för prenumeration kräver fortfarande verifierad kapacitet som ingår i planen, och en rutt som stängs av en operatörsinställning eller av en kontouteslutning av API nyckeln förblir stängd.

### Modellfamiljer och nivåer

`auto/<family>` behåller bara modellerna i en familj, från alla anslutna leverantörer. Undantaget är `auto/zai`, som behåller modellerna från z.ai-leverantören. Familjerna är `MODEL_FAMILIES` i `open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` och instrumentpanelen listar varje familj som ett anslutet konto kan tjäna.

Vissa familjer är en linje i en bredare familj:

| Bredare familj | Håller              | En rad av det                                                    |
| -------------- | ------------------- | ---------------------------------------------------------------- |
| `auto/gpt`     | varje GPT modell    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini`  | varje Gemini modell | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

Claude familjerna (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` och `auto/claude-fable`) delar inte modeller.

En familj tar samma nivåer som en kategori. Rutten behåller sedan modellerna som matchar båda delarna:

| Exempel                     | Beslutar till                                           |
| --------------------------- | ------------------------------------------------------- |
| `auto/gpt-sol:subscription` | GPT Sol-modeller, endast på konton vars plan täcker dem |
| `auto/claude-opus:cheap`    | Claude Opus modeller, kostnadsbesparande vikter         |
| `auto/gpt:free`             | GPT modeller, endast gratis nivå                        |

Alla giltiga `auto/<family>:<tier>` löser sig på begäran, men bara de kala familjerna listas. Utan en nivå använder en familj standardvikterna. När ingen ansluten modell passar, [vägras rutten med HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Live modellintelligens:** auto-routing fitness informeras av live** Arena ELO** ranking +** models.dev** nivådata när `ARENA_ELO_SYNC_ENABLED` flaggan är på (faller tillbaka till den statiska fitnesskartan annars).

**Hur man använder:**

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

**Vad händer:**

1. OmniRoute upptäcker `auto/` prefix i `src/sse/handlers/chat.ts`
2. Alla frågor** aktiva leverantörsanslutningar** från databasen
3. Tillämpar filter för autentiseringsuppgifter, modellsynlighet och kvalificering
4. Bygger logiska provider/model kandidater från tillgängliga modeller och behåller kvalificerade kontotillståndslistor för utskick
5. Bygger en** virtuell kombo** i minnet (ej lagrad i DB)
6. Rutter som använder den valda variantens viktprofil + LKGP-strategi

Kända verktygssamtal-modeller (ScaleDown Toolcall och Toolcall Fast på OpenRouter, ScaleDown Toolcall på Kilo Code) exkluderas från automatiskt upptäckta kandidater, inklusive reservkatalog: de kan inte ge ett slutgiltigt textsvar. Direkta modellbegäranden och explicit konfigurerade kombinationsmål förblir tillgängliga.

**Nyckelegenskaper:**

- ✅** Alltid på:** Ingen växling, ingen komboskapande, ingen konfiguration behövs
- ✅** Dynamisk:** Speglar aktuella anslutna leverantörer automatiskt
- ✅** Session klibbighet:** LKGP säkerställer att den senaste framgångsrika leverantören prioriteras
- ✅** Medveten om flera konton:** Logiska provider/model-kandidater behåller kvalificerade kontotillståndslistor
- ✅** Ingen sparad kombination krävs:** Den virtuella konfigurationen stannar i minnet; normala routingmått och körtidstillstånd kan fortfarande kvarstå

### När en `auto`-rutt nekas (HTTP 503)

Vissa `auto`-rutter är** stängd** : när ingen kan betjäna dem, svarar OmniRoute HTTP 503 istället för att fylla rutten från resten av den aktiva katalogen. Begäran når ingen leverantör, och den globala reservmodellen svarar inte heller för den. En tom rutt är stängd när:

- den filtrerar efter modellfamilj (`auto/glm`), efter förmåga (`auto/vision`) eller efter `free`/`pro` nivån (`auto/coding:free`), eller så är den `auto/subscription`;
- en operatörsinställning avgör vem som får tjäna: `freeAccessPolicy: "strict"` gör det alltid, och `hidePaidModels`, en modellsynlighetslista och `excludeTosAvoid` gör det när de hoppar över en modell av ett anslutet konto, även en som är pausad eller som `auto` utelämnar;
- API nyckeln utesluter ett konto på den kanalen (se nästa avsnitt).

Varje annan tom rutt expanderar fortfarande till de aktiva anslutningarna.

När endast en saknad kvotavläsning lämnar en stängd rutt tom, frågar begäran först om kvoten och förnyar kontots utgångna inloggning om det måste. Den väntar upp till 2,5 sekunder och kontrollerar sedan rutten igen innan den avvisas.

En rutt som endast stängs av en inställning eller av nyckeln, utan något eget filter, väntar också på att en låst modell ska komma tillbaka, upp till 90 sekunder som standard, men bara för de lås som en [kombination väntar på](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). Låset som lämnas av en 429 från en leverantör utan begränsningar per modell i OmniRoute ( till exempel OpenAI eller Mistral) är inte en av dem. För ett sådant lås, och för ett pausat konto, är avslaget omedelbart och medför den återstående tiden.

Meddelandet anger orsaken utan att namnge konton. Anledningen ser bara på de konton som nyckeln kan använda:

| Resonera                                                     | Vad hjälper                                                                                                       |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Den återstående kvoten är inte känd ännu                     | Försök snart igen; om det fortsätter, logga in på kontot igen                                                     |
| De matchande kontona är pausade                              | Försök igen när pausen är slut                                                                                    |
| De matchande kontona har ingen kvot kvar                     | Försök igen efter återställningen                                                                                 |
| De anslutna kontona tillhör leverantörer märkta ToS "undvik" | Aktivera "Inkludera leverantörer markerade ToS: undvika i auto" på kombinationssidan, eller begär modellen direkt |
| De aktuella ruttinställningarna, eller nyckeln, lämnar ingen | Ändra dem eller anslut ett annat konto                                                                            |
| Ingen ansluten leverantör matchar                            | Anslut en eller använd en annan väg                                                                               |

När väntan är känd bär svaret `Retry-After`. `x-should-retry: false` säger åt klienten att inte upprepa begäran, eftersom väntan är okänd eller längre än 60 sekunder. En strömningsbegäran som väntade kanske redan har sin anslutning öppen: den får samma orsak som en felhändelse, utan dessa rubriker.

Ett modellalias för en `auto`-rutt får samma avslag, samma väntan på kvoten och samma uteslutna konton. Den kan nekas omedelbart där själva rutten skulle vänta på en låst modell.

Ett steg i en lagrad kombination avvisas inte: när dess rutt är tom svarar nästa steg, och om inget steg kan, kan den globala reservmodellen fortfarande göra det. Ett vanligt `auto` steg väntar på kvoten först; ett `auto/…` steg gör det inte. De konton som nyckeln uteslutits från en rutt stannar utanför den också som ett steg och som den globala reservmodellen.

### Per nyckel kandidatkontroll (#7819, nivå 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = suffixet efter `auto/`, eller den bokstavliga `auto` för baskanalen) är en** skrivskyddad** slutpunkt som listar en `auto/*` kanals aktuella kandidatpool dekorerad med live-tillgänglighet, genom att återanvända befintliga resilience-läsningar (aldrig råbrytare `state`):

- leverantör strömbrytare — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- nedkylning av anslutningen — `rateLimitedUntil` / `testStatus` på den lösta `provider_connections` raden ( `unavailable` statusen kan vara längre än pausen med ungefär en minut, medan rutter redan använder kontot)
- modell lockout — `isModelLocked(provider, connectionId, model)`

Varje kandidat bär också denna API-nyckels `excluded` flagga. Uteslutningar lagras per API-nyckel (`auto_candidate_overrides` tabell, migration `128`) — OmniRoute är single-tenant utan `users` tabell, så `apiKeyId` är den närmaste verkliga per-uppringarens identitet — och upprätthålls vid kandidatpoolens chokepoint i `open-sse/services/autoCombo/virtualFactory.ts` via den rena, enhetstestade `filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`). Filtret är** misslyckas öppna** : ett oinställt apiKeyId/channel eller ett DB uppslagsfel lämnar båda poolen ofiltrerad, så en operatör utan konfigurerade åsidosättningar ser routingbyte identisk med före denna funktion. När en nyckel väl utesluter ett konto på en kanal, förblir en tom pool tom där: begäran [avvisas](#when-an-auto-route-is-refused-http-503) istället för att nå det uteslutna kontot.

**Uppskjuten till ett uppföljningsproblem:** per kandidat väger + explicit ordning (nivå 3 — matas in i de befintliga weighted/priority-strategivägarna) och fäster en specifik `combo.ts` strategi per `auto/*` kanal (nivå 4). Se #7819 planen för den öppna frågan om huruvida åsidosättningar ska förbli per API-nyckel eller bli globala med tanke på modellen med en hyresgäst.

**Bakom kulisserna:**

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

| Fil                                                       | Ändamål                                    |
| --------------------------------------------------------- | ------------------------------------------ |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Prefix parser (`parseAutoPrefix`)          |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Skapar virtuella `AutoComboConfig` objekt  |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testkrok för att håna leverantörsregistret |
| `src/sse/handlers/chat.ts`                                | Integration: auto prefix kortslutning      |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto` systeminträde      |

## Kontoinställningar för sparade automatiska kombinationer

Den intelligenta automatiska editorn erbjuder ett tillval** Kontoinställningar** avsnitt. Varje anslutning kan vara Preferred, Normal (standard), Reservera eller Excluded. Flera anslutningar kan dela en nivå. Auto väljer inom den första kvalificerade nivån och behåller sitt scoring/router beteende där; misslyckade försök faller igenom till de återstående konkreta kontona, föredragna före normala före reserv. Undantagna anslutningar används aldrig av denna kombination.

Inställningen lagras som `config.accountPreferences`, knappad av anslutningen ID:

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

En utelämnad eller tom karta behåller befintlig rutt. Inställningar aktiverar inte inaktiverade anslutningar, beviljar inte API-nyckelåtkomst, återställer inte kvotblockerade kandidater eller kringgår budgetkontroller. Varje försök är begränsat till dess konkreta anslutning, så reservkonto kan inte hoppa nivåer bakom den kombinerade routern. Befintlig sessionsaffinitet kan behålla ett kvalificerat konto; exkludera kontot bundet till en inbyggd sväng stoppar den svängen istället för att tyst byta konto.

Konfigurerade inställningar använder den kontomedvetna automatiska sökvägen: obunden kontextcache, smart-pipeline, kaos och skugggenvägar skickas inte. Spekulativ säkring är inaktiverad för dessa förfrågningar så reservkonton kan inte tävla mot föredragna. Andra kombinationsstrategier tolkar inte denna inställning. Om du ändrar en kombination från Auto behåller de sparade inställningarna för en senare byte tillbaka.

## Kombinationsnamn som matchar ett riktigt modell-ID

En combo vars `name` är identisk med ett blott modell-id (t.ex. en combo som heter `gpt-5.5`) är en** avsiktligt, underbyggt mönster** , inte en bugg: det är mekanismen för reservmodell per modell-id-leverantör dokumenterad i [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Eftersom kombinationsupplösningen kontrolleras före upplösningen av bare-model-id (`getComboForModel()` in `src/sse/services/model.ts`), dirigeras en begäran om det blotta ID: `gpt-5.5` genom kombinationens mål (t.ex. `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) istället för direkt till en enda leverantör — detta återanvänder combo-before-rewrite-precedensen byggd för [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) och `tests/unit/responses-combo-resolution-3227.test.ts` / `tests/unit/combo-name-codex-responses-rewrite.test.ts`.

Skapa eller byta namn på en kombination till ett namn som skuggar ett riktigt modell-id** aldrig avvisats** — att göra det skulle bryta detta dokumenterade arbetsflöde. Istället (#8530), bifogar `POST /api/combos` och `PUT /api/combos/[id]` ett icke-blockerande `warning` fält till svaret när det (nya) namnet kolliderar med ett verkligt modell-id:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Vid uppstart loggar `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) också en enrads `[STARTUP]` -varning som räknar upp alla befintliga kombinationer som skuggar ett modell-id, så att operatörer som träffar detta av misstag (istället för avsiktligt, per #6940) har en signal. Detektionshjälparen bor i `src/lib/combos/modelNameCollision.ts`.

## Ringa en anpassad kombination från en klient

Beständiga kombinationer (Settings → Combos) används endast när klienten skickar kombinationens** exakt namn** i `model`-fältet — finns det ingen otydlig eller partiell matchning av kombinationsnamnet och inget `auto/`-prefix inblandat. Upplösningsordning (`getComboForModel()` i `src/sse/services/model.ts`):

1. exakt matchning av kombinationsnamn (`model: "my-combo"`),
2. `combo/<name>` prefix (`model: "combo/my-combo"`),
3. modell → combo glob mappningar (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Två vanliga fallgropar:

- **`auto` använder inte dina kombinationer.** `auto`/`auto/*` bygger sin egen noll-config-kandidatpool och konsulterar endast bestående kombinationer om en kombination bokstavligen heter `auto` (rekommenderas inte). För att gå igenom en kombination, skicka dess exakta namn — inte `auto`.
- **`openrouter/auto` är en riktig betald OpenRouter produkt** ("Auto Best Available"), inte ett OmniRoute alias. Det är den enda statiska modellposten i OpenRouter-registret (`open-sse/config/providers/registry/openrouter/index.ts`) och faktureras separat. Använd Inställningar → Routing → Dölj betalda modeller för att utesluta den från `auto`-pooler.

Se [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) och [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) för den ursprungliga förvirringen som detta dokument.

### Bekräftad överbelastning reserv för prioriterade chattkombinationer

Ställ in `config.fallbackOnlyOnConfirmedOverload` till `true` på en prioritetskombination med exakt två explicita `kind: "model"` steg. Inställningen är avstängd som standard och ändrar ingenting på andra kombinationer. Det gäller när du anropar den chattkombinationen på toppnivå direkt, inte för utökade kapslade kombinationsreferenser, andra slutpunktsrutter eller globala kombinationsstandarder.

Det andra steget är endast berättigat efter ett strukturerat `provider_overloaded` avslag från OpenAI-kompatibelt JSON eller ett SSE fel före utmatning. Enbart HTTP status, saknade referenser, policy- och budgetfel och fel efter innehåll, resonemang eller ett verktygsanrop kvalificerar inte. En kort avgränsad sond behandlar okända format som olämpliga. Den här kombinationen har ingen global reserv eller spekulativ utsändning. Båda benen kör fortfarande den normala auktoriseringen, anslutningsvalet och begäran om policykontroller, så ett räntebegränsat konto lämnas över till nästa konto av samma modell. En bekräftad överbelastning avslutar sitt ben på en gång, utan att prova de andra kontona. Den andra modellen får de ursprungliga meddelandena, utan en universell handoff-nota eller sammanfattning.

### Välj en kombination från prompten

Med `PROMPT_TAG_ROUTING_ENABLED` på (det är avstängt som standard) namnger en `[tag]` i början av ett användarmeddelande den kombination som svarar. Klienten behåller en modell vald och personen växlar kombinationer medan han skriver:

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

Denna begäran går till `audit-pro` kombinationen och leverantören tar emot `review the patch`.

- Taggen är kombinationsnamnet, med eller utan `combo/`. Versaler och gemener räknas endast när två kombinationer har samma namn annars.
- Den senaste taggen håller tills en annan skrivs. Klienten måste skicka hela konversationen, som agentklienter gör.
- En tagg som inte namnger någon kombination är vanlig text: `[see the docs]` stannar i prompten. Det gör även namnet på en inaktiv kombination, på en kombination utan chattmodeller, eller på en som API nyckeln kanske inte använder.
- Förfrågan måste be om en kombination eller en `auto`-rutt. En konkret modell vinner alltid, även när en modell → combo mapping skickar den till en combo.
- En pinned API nyckel, `X-Route-Model`, en pre-request hook, uppgift eller webbsökningsrutt och en resonemangsregel behåller sitt val.
- Ett meddelande som bara är en tagg väljer fortfarande kombinationen, men behåller sin text, eftersom vissa leverantörer vägrar ett tomt meddelande.

Alla som kan skriva prompten kan välja vilken kombination som API nyckeln kan använda. Begränsa kombinationerna av nyckeln när andra personer skriver uppmaningarna.

<a id="how-it-works-persisted-auto-combos"></a>

## Hur det fungerar (beständiga automatiska kombinationer)

Auto-Combo Engine ger dynamiskt poäng provider/model kandidater med hjälp av** 16 deklarerade faktorer** (definierad i `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). Standardvikterna summerar till `1.0`; anpassade vikter åternormaliseras av `normalizeScoringWeights()`. Tre faktorer har noll vikt som standard: `cacheAffinity`, `resetWindowAffinity` och `reliability`. Lägespaket ger `reliability` vikten `0.03`, eller `0.04` i `reliability-first`; `quality` bär `0.03` som standard och i `quality-first`, och `0.02` i de andra paketen. `cacheAffinity` portar också prompt-cache-deduplicering utanför den viktade poängen.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Källa: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (återskapa via `npm run docs:render-diagrams`). Filnamnet är historiskt; källan och det renderade diagrammet visar alla 16 faktorer som deklareras i `DEFAULT_WEIGHTS`.

| Faktor                | Standardvikt | Beskrivning                                                                                                                                                                                                          |
| :-------------------- | :----------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429       | Återstående utrymme för kvot/prisgräns [0..1]                                                                                                                                                                        |
| `health`              | 0.1605       | Hälsoresultat från strömbrytare (CLOSED= 1.0, HALF_OPEN= 0.5, OPEN= 0.0)                                                                                                                                             |
| `costInv`             | 0.1429       | Omvänd** blandad** kostnad (60 % input + 40 % output token pris, normaliserat) — billigare = högre poäng                                                                                                             |
| `latencyInv`          | 0.1143       | Omvänd p95-latens normaliserad för att slå samman — snabbare = högre poäng                                                                                                                                           |
| `taskFit`             | 0.0762       | Aktivitetstyp (kodning, granskning, planering, analys, felsökning, dokument)                                                                                                                                         |
| `stability`           | 0.0476       | Variansbaserad stabilitet från latensstandardavvikelse — en kandidat vars svarstid svänger får lägre poäng                                                                                                           |
| `tierPriority`        | 0.0476       | Kontonivåprioritet — Ultra = 1.0, Pro = 0.67, Standard = 0.33, Free = 0.0                                                                                                                                            |
| `tierAffinity`        | 0.0476       | Samhörighet mellan kandidatens nivå och den manifest-rekommenderade nivån                                                                                                                                            |
| `specificityMatch`    | 0.0476       | Matchning mellan begäransspecificitet (uppenbart tips) och modellnivå                                                                                                                                                |
| `contextAffinity`     | 0.0476       | Affinitet mellan begärans kontextfönsterbehov och modellens kontextfönster                                                                                                                                           |
| `sessionAvailability` | 0.0476       | OAuth session tillgänglighet för kandidatanslutningen för denna session (`getOAuthSessionAvailability()`; icke-OAuth-anslutningar poäng 1,0)                                                                         |
| `connectionDensity`   | 0.0476       | Sprider belastningen över anslutningar från samma leverantör (anti-koncentration)                                                                                                                                    |
| `cacheAffinity`       | 0.00         | Rendezvous-hash-affinitet mot anslutningen som sannolikt redan har denna begärans prompt-cache-prefix (`open-sse/services/combo/promptCacheAffinity.ts`); inaktiverad som standard (#8008)                           |
| `resetWindowAffinity` | 0.00         | Bias mot anslutningar vars kvotåterställningsfönster är gynnsamt (inaktiverat som standard)                                                                                                                          |
| `quality`             | 0.03         | Återkopplingsdriven utgångskvalitetssignal från routinghändelsekvalitetsspåraren; kandidater utan observationer får en neutral 0,5                                                                                   |
| `reliability`         | 0.00         | Observerad framgångsandel, `1 - failureRate`, från 24 timmars användningshistorik bakom ett golv med tio exempel (i övrigt realtidsstatistik); kandidater utan observationer läses som 1.0. Inaktiverad som standard |

`quality` -spåraren i minnet (`open-sse/services/routing/quality.ts`) är tom efter en kall omstart, så varje kandidat får en neutral `0.5` tills de första observationerna landar.

> **Oläsbar kvot (#15347).** När en leverantör har en kvothämtare men den inte returnerar något läsbart (misslyckad hämtning, saknade autentiseringsuppgifter, användning av enbart meddelande eller en felaktig ögonblicksbild utan tolkbar `windows` och ingen finit `percentUsed`, inklusive `percentUsed: null`), får kandidaten poängen `0` på `quota` axeln och dess slutresultat multipliceras med `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` -g soft (0, q, soft, `autoStrategy.ts`, soft). som anslutningsstatusstraff. En misslyckad användningsavläsning är bevis på telemetrin, inte leverantören, så den rankas strikt under alla verkliga avläsningar, inklusive en bekräftad 100 %-used, men den blockeras aldrig eller vräkts. En leverantör utan tak rapporterar `unlimited: true` och får poäng som full kvot; en leverantör utan registrerad kvothämtare har ingen telemetrikälla alls och behåller standardvärdet `100`.

**Belopp:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` som deklareras i `DEFAULT_WEIGHTS`; användarkonfigurerade vikter omnormaliseras till en fördelning av `normalizeScoringWeights()` innan poängsättning.

## Lägepaket

6 fördefinierade viktprofiler i `open-sse/services/autoCombo/modePacks.ts`. Varje förpackning ersätter standardvikterna direkt för att rikta valet mot ett mål. Varje paket summerar redan till `1.0` (`0.9999` som skrivs ut med fyra decimaler), så `normalizeScoringWeights()` har inget meningsfullt att korrigera när ett paket är aktivt — värdena nedan är, till avrundning, de som poängsättaren tillämpar.

| Faktor                | fraktsnabbt | kostnadsbesparande | kvalitet först | offline-vänlig | tillförlitlighet först | kaos-läge  |
| :-------------------- | :---------- | :----------------- | :------------- | :------------- | :--------------------- | :--------- |
| `quota`               | 0.1133      | 0.1133             | 0.0752         | **0.3324**     | 0.1133                 | 0.0376     |
| `health`              | 0.2667      | 0.1810             | 0.1714         | 0.2667         | **0.3524**             | **0.4000** |
| `costInv`             | 0.0276      | **0.3324**         | 0.0276         | 0.0752         | 0.0181                 | 0.0140     |
| `latencyInv`          | **0.3048**  | 0.0476             | 0.0476         | 0.0476         | 0.0476                 | 0.0186     |
| `taskFit`             | 0.0952      | 0.0952             | **0.3524**     | 0.0000         | 0.0952                 | 0.1905     |
| `stability`           | 0.0000      | 0.0476             | 0.1429         | 0.0952         | 0.1905                 | 0.1714     |
| `tierPriority`        | 0.0376      | 0.0376             | 0.0276         | 0.0376         | 0.0276                 | 0.0040     |
| `tierAffinity`        | 0.0000      | 0.0000             | 0.0000         | 0.0000         | 0.0000                 | 0.0000     |
| `specificityMatch`    | 0.0000      | 0.0000             | 0.0000         | 0.0000         | 0.0000                 | 0.0000     |
| `contextAffinity`     | 0.0095      | 0.0000             | 0.0000         | 0.0000         | 0.0000                 | 0.0186     |
| `sessionAvailability` | 0.0476      | 0.0476             | 0.0476         | 0.0476         | 0.0476                 | 0.0476     |
| `resetWindowAffinity` | 0.0000      | 0.0000             | 0.0000         | 0.0000         | 0.0000                 | 0.0000     |
| `connectionDensity`   | 0.0476      | 0.0476             | 0.0476         | 0.0476         | 0.0476                 | 0.0476     |
| `quality`             | 0.02        | 0.02               | **0.03**       | 0.02           | 0.02                   | 0.02       |
| `reliability`         | 0.03        | 0.03               | 0.03           | 0.03           | **0.04**               | 0.03       |

Anmärkningar:

- **Paketen innehåller `quality` och `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) och ersätt viktkartan i grossistledet (`weights = pack`, inte en sammanslagning). `DEFAULT_WEIGHTS` bär `quality 0.03 / reliability 0`; att välja `balanced`/`default` behåller dessa standardvärden, val av ett paket använder paketets värden ovan. På en kall pool (inga observationer ännu, så `quality 0.5` och `reliability 1`) lägger dessa två faktorer till `+0.04` under ett generiskt paket (`0.03 + 0.01`), `+0.045` under `quality-first` och `+0.05` under `reliability-first`.
- `tierAffinity`, `specificityMatch` och `resetWindowAffinity` är explicit `0` i varje pack.
- Varje förpacknings betoning i ett ögonkast:
  - **fraktsnabbt** → latencyInv 0,3048 + hälsa 0,2667 (låg latens, sunda anslutningar)
  - **kostnadsbesparande** → costInv 0,3324 (billigaste tokens vinst)
  - **kvalitet först** → taskFit 0,3524 + stabilitet 0,1429 + kvalitet 0,03, den högsta av alla paket (bästa modellen för uppgiften, konsekvent)
  - **offline-vänlig** → kvot 0,3324 + hälsa 0,2667 (max takhöjd oavsett speed/cost)
  - **tillförlitlighet först** → hälsa 0,3524 + stabilitet 0,1905 + tillförlitlighet 0,04, den högsta av alla förpackningar (minst överraskningar)
  - **kaos-läge** → health 0.4000 + taskFit 0.1905 (viktpaketet `auto/chaos` tilldelar sina panelmedlemmar; den parallella fläkten läser inte dessa vikter, och detta är inte en felinsprutningsprofil, se [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Kontroller per begäran (huvuden) — #6023 / #6024 / #6025 / #3470

En `auto` kombo kan styras** per begäran** via tre rubriker, utan att mutera kombinationens lagrade konfiguration. Dessa gäller endast för `auto` strategin och endast för begäran som bär dem; kombinationens sparade `modePack`/`budgetCap`/`budgetFallback` används när rubriken saknas.

| Rubrik                        | Accepterar                                                                                                                                                                                        | Effekt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | ett förinställt alias (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) eller ett råpaketnamn (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Åsidosätter poängvikterna för denna begäran. `balanced`/`default` tvinga fram standardvikterna (ingen pack). Okända värden ignoreras (konfigurationen bevaras).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `X-OmniRoute-Budget`          | ett positivt tal (max USD per begäran)                                                                                                                                                            | Hårt kostnadstak: kandidater vars beräknade kostnad överstiger den filtreras före urval. Vad händer när** varje** kandidat överskrider det kontrolleras av `X-OmniRoute-Budget-Fallback` nedan.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (standard, alias: `cheapest-viable`, `soft`) eller `strict` (alias: `block`, `hard`)                                                                                                   | `cheapest`: faller tillbaka till den globalt billigaste kandidaten även om den fortfarande överskrider taket (legacy beteende). `strict`: vägrar att välja — begäran misslyckas snabbt med `HTTP 402` istället för att tyst överspendera. Okända värden ignoreras.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `X-OmniRoute-Effort`          | `auto` (andra värden reserverade)                                                                                                                                                                 | På OpenAI Chat Completions-mål löser gatewayen `auto` till `low`, `medium` eller `high` från det senaste användarmeddelandet, kontextlängden och verktygsresultaten från före den aktuella svängen. Den ignorerar händelser efter det senaste användarmeddelandet för att hålla ansträngningen stabil i en verktygsloop. Explicita klientkontroller har företräde. Ett `reasoning` objekt som bara innehåller ett booleskt `exclude` styr synligheten, så varje kombinationsmål kan fortfarande anstränga sig. Gatewayen bevarar `exclude` och lägger till `reasoning.effort` på mål som accepterar det objektet. Rubriken har ingen effekt på Claude eller Gemini -mål (se `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). Till exempel, med `reasoning: {"exclude": true}`, en `-medium` primär och en `-xhigh` fallback begär båda dolda resonemang men använder olika ansträngningsnivåer. Att skicka `reasoning: {"exclude": true, "effort": "low"}` behåller `low` vid båda försöken. Synlighetsflaggan ensam väljer aldrig en begäran till adaptiv ansträngning. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Upplösning är en ren funktion (`open-sse/services/autoCombo/requestControls.ts`); de upplösta värdena matar motorns befintliga `config.modePack` / `config.budgetCap` / `config.budgetFallback` -ingångar. En kombinations lagrade `config.budgetFallback` ("strikt" | "billigast") ställer in den beständiga policyn; rubriken åsidosätter den för en enda begäran.

För en mjuk budget används samma uppsättning berättigade modeller för det initiala valet och nya försök, oavsett routerstrategi. Om minst en modell passar, faller inte ett misslyckat försök igenom till modeller vars beräknade kostnad överstiger taket. Om ingen av de första kandidaterna passar, återstår endast den/de modeller med lägsta uppskattning i den första ordningen för nya försök. En i övrigt berättigad återhämtning av samma familj kan fortfarande använda ett syskon som inte är listat i kombinationen, men bara med en känd uppskattning inom taket (eller inte högre än den lägsta uppskattningen när den mjuka återgången gäller). Med en strikt budget måste återvinningen också ha en känd uppskattning inom taket.

## Alla routingstrategier

OmniRoute kombomotor stöder** 22 routingstrategier** (deklareras i `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). Själva Auto Combo-motorn är exponerad under `auto` strategin; de andra är tillgängliga för beständiga kombinationer.

| Strategi            | Beskrivning                                                                                                                                                                                                                                                                                                                                                                         |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Förstamålsordnad lista med explicit prioritet                                                                                                                                                                                                                                                                                                                                       |
| `weighted`          | Proportionell slumpmässig dragning per begäran efter målvikt; de andra målen blir fallbacks (se nedan)                                                                                                                                                                                                                                                                              |
| `round-robin`       | Gå igenom målen i ordning, i klibbiga omgångar (3 framgångar per mål som standard; se nedan)                                                                                                                                                                                                                                                                                        |
| `context-relay`     | Prioriterad ordning plus en överlämningssammanfattning när konversationen flyttas till ett annat konto                                                                                                                                                                                                                                                                              |
| `fill-first`        | Fyll varje måls kvot innan du går vidare till nästa                                                                                                                                                                                                                                                                                                                                 |
| `p2c`               | Prova två mål och föredrar det hälsosammare, snabbare                                                                                                                                                                                                                                                                                                                               |
| `random`            | Färsk Fisher-Yates shuffle per begäran; på varandra följande förfrågningar kan börja på samma mål                                                                                                                                                                                                                                                                                   |
| `least-used`        | Välj målet med minst registrerade förfrågningar i den här kombinationen (per modell +-konto)                                                                                                                                                                                                                                                                                        |
| `cost-optimized`    | Prova det lägsta katalogpriset för input-token först; okända priser går sist (inte den slutliga kostnaden för begäran)                                                                                                                                                                                                                                                              |
| `reset-aware` ⭐    | Betyg överbliven session och veckokvot plus brådskande återställning; nästan band roterar                                                                                                                                                                                                                                                                                           |
| `reset-window`      | Föredrar mål vars kvotfönster återställs snarast                                                                                                                                                                                                                                                                                                                                    |
| `expiry-first`      | Spendera kontot vars kvot annars skulle upphöra outnyttjat först — den högsta resterande delen med närmaste återställningsdeadline går först                                                                                                                                                                                                                                        |
| `headroom`          | Välj målet med mest återstående kvotutrymme                                                                                                                                                                                                                                                                                                                                         |
| `quota-weighted`    | Fördela förfrågningar efter kvottillgänglighet och last under flygning; bevara sessionsaffiniteten                                                                                                                                                                                                                                                                                  |
| `strict-random`     | Blandat kortlek per kombination: varje mål används en gång före omblandning; den sista av en cykel startar aldrig nästa                                                                                                                                                                                                                                                             |
| `auto`              | Använd Auto Combo scoring (16-faktor) —** rekommenderad**                                                                                                                                                                                                                                                                                                                           |
| `lkgp`              | Last-Known-Good Path (nålar till den senaste framgångsrika leverantören och faller sedan tillbaka till reglerna)                                                                                                                                                                                                                                                                    |
| `context-optimized` | Prova det största kända sammanhangsfönstret först (lösta gränser för modellkapacitet)                                                                                                                                                                                                                                                                                               |
| `cache-optimized`   | Föredrar den kvalificerade anslutningen som sannolikt kommer att ha promptprefixet i cachen (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                               |
| `fusion` 🧬         | Fläkta ut till en panel av modeller parallellt och syntetisera sedan ett svar via en domare (se nedan)                                                                                                                                                                                                                                                                              |
| `pipeline`          | Kör mål sekventiellt, trä in varje stegs utdata till nästa stegs input; endast det slutliga svaret returneras (#6396)                                                                                                                                                                                                                                                               |
| `jev`               | Användarrankad preferenslista; Jev medger vilka poster som körs för denna begäran. Vinnaren först, resten behåller din beställning. Betald: anropas endast när `COMBO_JEV_STRATEGY_ENABLED` är på (standard av); varje anrop skickar ett avgränsat utdrag, eller sökfrågan eller sidan URL, till api.typesafe.ai. Återgår till din beställning när den inte är tillgänglig (#15276) |

⭐ = Nytt i v3.8.0 · 🧬 = Nytt i v3.8.36

`jev` strategin gör betalda TypeSafe-samtal endast när `COMBO_JEV_STRATEGY_ENABLED` är aktiverat. En lagrad TypeSafe nyckel ensam aktiverar det inte. Med flaggan avstängd håller kombinationen operatörens ordning utan att ringa det samtalet (`open-sse/services/combo/jevAsk.ts`). När OmniRoute inte hittar någon användartext att skicka, behåller kombinationen också den ordningen utan ett samtal. Den läser endast `messages`, `input` och `prompt`, så detta täcker en omrankning, en inbäddningsförfrågan vars `input` är en lista, en bild i en konversation utan text och en sökning eller en sidahämtning i en kombination som valde `jev` endast för chatt.

En combo kan också välja `jev` för sin `search` eller `web-fetch` rutt. Den vägen skickar sökfrågan eller sidan URL till api.typesafe.ai, aldrig resultaten eller sidtexten. URL saknar sin användarinformation, dess fragment och frågeparametrarna som inte finns på godkännandelistan i `open-sse/services/combo/jevWebCapabilities.ts`; dess väg skickas som den är. Leverantören som Jev väljer kör först, och vartannat mål stannar i din beställning som reserv.

### Prioritetsordning och kompatibilitet för begäran

`priority` börjar med den ordning som sparats i kombinationen. Det är baslinjen, inte ett löfte om att det första konfigurerade målet kommer att försökas för varje begäran.

Till exempel kan en kort begäran behålla den sparade ordningen, medan en lång begäran kan prova en lägre rankad modell först. Om begäran uppskattas överskrida ett måls kända kontextgräns och flera kandidater finns kvar, kan kompatibilitetsfiltret främja mål som verkar passa. Uppskattningen kan inkludera både input och begärd outputbudget. De uppflyttade målen behåller sin sparade ordning, och målen med ett underdimensionerat eller okänt sammanhangsfönster följer dem, också i sparad ordning. Ett underdimensionerat eller okänt sammanhangsfönster är inte i sig en svår uteslutning. Ett fall ändrar fortfarande anpassningsmålen: när uppskattningen är över en manuell kontextöverstyrning men inte mer än fem gånger den, går anpassningsmålen med en lagrad åsidosättning först, sedan det manuella åsidosättningsmålet, sedan anpassningsmålen vars gräns bara kommer från katalogen. En lagrad åsidosättning kan komma från automatisk modellupptäckt såväl som en operatörsredigering.

Kombinationsalternativet `demoteZeroOutputHeadroom`, av som standard, låter den begärda utgången också ändra ordningen. Med den påslagen, när en begäran ber om resonemang och ett resonemangsmåls kända utmatningstak är lika med `max_tokens`, prövas de senare målen med ett känt större tak innan det, eftersom resonemang kan använda hela budgeten innan svaret börjar. Slå på den i kombons avancerade inställningar ("Testa modeller med mer utrymme först") eller ställ in den i kombinationens `config`. Den globala kombinationen förinställs och leverantörens åsidosättningar vägrar det.

Alternativet ändrar bara ordningen. Den höjer aldrig klientens `max_tokens`, så i sig själv skickar den samma värde till målet med det större taket (`open-sse/services/reasoningTokenBuffer.ts`). Det större taket används i två fall:

- En begäran i OpenAI-format går till ett mål i Claude-format med en numerisk tänkande budget. Översättaren lägger till den budgeten till `max_tokens`, upp till målets tak (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` ställs över det begärda värdet. OmniRoute höjer sedan `max_tokens` till det golvet, upp till målets tak.

Fem saker begränsar förändringen:

- Ett mål som är inställt på att avancera endast vid uttömning av kvoten behåller sin plats och inget senare mål går före det.
- I en `weighted`-kombination kommer ett mål vars steg väger `0` aldrig framåt. Det förblir en reserv.
- Ett mål med ett okänt kontextfönster passerar aldrig ett som är känt för att passa.
- Inget mål flyttas från en kontextgrupp till en annan. När förfrågan uppskattas överskrida ett måls kända kontextgräns, bildar de passande målen med en lagrad kontextöverstyrning en grupp som ligger före de endast katalogen, även utan något utmatningsrum kvar. `priority` och `auto` delar upp grupperna endast när uppskattningen är över en manuell kontextöverstyrning men inte mer än fem gånger den (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` håller den sparade ordningen.

Alternativet har ingen effekt i `round-robin`, `jev`, `fusion` och `pipeline` combos. Den omordnar inte heller posterna i en kombination som kör en kapslad kombination med `nestedComboMode: "execute"`; den kapslade kombinationen följer sin egen inställning. I strategier som `cost-optimized`, `least-used` och `random` körs prompt-cache-affinitet senare och kan ordna om målen igen. I `context-relay` händer det bara när klienten skickar en `prompt_cache_key`, på toppnivån eller i `metadata` (`open-sse/services/combo/targetResolution.ts`).

Separat, om `evalRouting` är aktiverat, kan kvalificerade senaste utvärderingsresultat ordna om mål innan kompatibilitetsfiltret körs.

När du undersöker en ändring i ordning, jämför målförsöken för den faktiska begäran med den sparade listan. Kontrollera efter eval-driven routing samt målens sammanhangsfönster och åsidosättningar. `Trying model N/M` loggen anger positionen i begärans försöksordning, inte den konfigurerade luckan. MCP-verktyget `omniroute_simulate_route` rapporterar ett reservträd från den konfigurerade listan. Den accepterar en token uppskattning för kostnadsberäkning, inte en begärandekropp, och kör inte kompatibilitetsfiltret för direkt begäran. En kort sond eller simuleringen kan därför visa en annan ordning än en lång begäran.

### `weighted` semantik

`weighted` är en** proportionell slumpmässig dragning per begäran** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), inte en equalizer:

- Varje begäran drar** en** steg med sannolikhet `weight / totalWeight`; de återstående stegen sorteras efter fallande vikt som reservkedja för den begäran.
- Ett steg vars vikt är `0` (eller saknas) är** aldrig ritad** medan vilket annat steg som helst har en vikt > 0 — kan det bara fungera som en reserv efter att det ritade steget misslyckas. Bara när** alla** vikterna är 0 blir urvalet enhetligt.
- Steg vars mål alla är otillgängliga — provider strömbrytare `OPEN`, anslutningsnedkylning, modell lockout — tas bort från dragningen innan det händer (`open-sse/services/combo/targetResolution.ts`), så ett enda sunt steg kan tillfälligt vinna varje begäran.
- `stickyWeightedLimit` (combo config, standard `1` = off) fäster det ritade steget för så många på varandra följande framgångar innan du ritar om.

För strikt rotation använd `round-robin`; lika vikter på `weighted` ger statistisk — inte strikt — balans.

### Agentiskt pipelineläge

En `pipeline` kombo med minst två modeller kan välja planner/executor-routing med `config.agenticOrchestration.enabled`. Det första målet äger planering och slutliga svar; det andra målet sänder ut klientinbyggda verktygsanrop. OmniRoute upptäcker fortsättningar av verktygsresultat från förfrågningsprotokollet, frågar planeraren om ytterligare en verktygsrunda behövs och gör dynamiskt antingen utföraren eller planeraren till det slutliga steget mot klienten.

Valfri `config.agenticOrchestration.contextCompaction` tillämpar en separat nyttolastbudget före varje utskick av planerare eller utförare. Aktivera det uttryckligen:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Dessa är serialiserade JSON teckenbudgetar som valts av operatören, inte tokenkontextfönster eller garanterade uppströmsgränser. Exakt modell IDs åsidosätter standard. Över tröskeln tar komprimering bort identiska verktygsdefinitioner, trimmar överdimensionerade verktygsbevis med en sammanfattning och tar bort gamla kompletta historikgrupper mot målförhållandet. Den behåller system/developer-instruktioner, den senaste användarförfrågan, den senaste verktygsomgången inklusive parallell calls/results och Gemini ledande routinginstruktion. Instruktioner på toppnivå och verktygsinställningar bevaras. En utelämnande markör registrerar borttagen historik; detta är deterministisk trimning, inte en semantisk sammanfattning. Om det fästa sammanhanget fortfarande överskrider budgeten, returnerar begäran 413 innan modellen kontaktas. Med komprimering inaktiverad eller under tröskeln passerar begäran oförändrad.

På fortsättning på verktygsresultat stoppar OmniRoute också exekveringen när två på varandra följande avslutade omgångar upprepar samma verktygsanrop med oförändrade resultat, eller när varje explicit markerat resultat i två på varandra följande omgångar misslyckades. Ändrade resultat tillåter upprepade samtal (till exempel polling). Vakten återställs på en ny användarförfrågan, grupperar parallella samtal i en omgång och stöder Anthropic, Chat Completion, Responses och Gemini historik. Planeraren får anledningen och äger det slutliga svaret även om den begär ytterligare en verktygsrunda.

Ytterligare modeller efter det andra målet är beställda executor-säkerhetskopior. Ett misslyckat HTTP svar eller transportundantag går vidare till nästa exekutor, med samma planerarbeslut och inbyggda verktyg men den executorns egen stegprompt och lösta anslutning. Det första lyckade svaret returneras oförändrat, inklusive SSE-strömning; misslyckanden efter att en framgångsrik stream startar kan inte testas igen här. Om alla exekutorer misslyckas, returneras det sista felet. Klienten avbryter sändningen.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

Exekutorn kan sända flera oberoende anrop i ett svar. Beroende samtal hanteras i senare klientverktyg-resultatsvarv, där planeraren granskar varje resultat. `maxToolRounds` har som standard `8` och accepterar `1`–`32`; När den väl har nåtts måste planeraren ta fram det bästa tillgängliga slutliga svaret. Interna planerarebeslut buffras, medan det valda klientinriktade svaret bevarar den ursprungliga strömningspreferensen.

### `round-robin` sticky batch och kontoexpansion

Round-robin är batchad, inte en begäran per steg:

- `stickyRoundRobinLimit` (combo config, sedan `comboStickyRoundRobinLimit`, sedan `settings.stickyRoundRobinLimit`, default** 3** ) håller samma mål för så många framgångar i följd innan de roterar. Ställ in kombinationsöverstyrningen till `1` för rotation med en begäran. Kombinationsredigeraren visar det effektiva värdet och vilket lager det kom från.
- `connectionAwareExpansion` (combo config, sedan settings, default** falsk** ) utökar varje steg på leverantörsnivå till mål per konto före rotation. Grupp-B-strategier (prioritet, viktad, round-robin, slumpmässig, p2c, minst använda, kostnadsoptimerad, lkgp, fill-first, strikt-slumpmässig, kontextoptimerad, cacheoptimerad, kontextrelä, fusion, pipeline, jev) behåller en vy på leverantörsnivå tills detta är på. Kombinationsredigeraren visar ärv/på/av; inherit använder den globala standarden (av).
- Lokal routing för prompt-cache (`promptCacheAffinityEnabled`, standard** sann** ) ordnar om fästa anslutningar så att matchande cache-nycklar stannar på ett konto. Det har företräde framför round-robin och viktad rotation över fästa per konto steg. Stäng av den under Inställningar → Combo standards om du behöver strikt rotation. Det finns ingen per-combo åsidosättning.

För rotation av flera konton på en modell, föredrar** ett dynamiskt kontosteg** (tom `connectionId`, hel pool) med sticky limit `1`, inte tre nålade `connectionId` s. Fästa steg plus affinitet kollapsar på samma konto även när RR räknaren går framåt.

### Resonera tillbakahållning (opt-in)

Som standard begår en combo ett strömmande mål i det ögonblick dess första händelse bär resonemang. Ett mål som resonerar ett tag och sedan skärs har redan begått strömmen, så kombinationen kan inte misslyckas rent. Hållbacken täpper till luckan för kombinationer som ber om det:

- Den behöver funktionsflaggan `COMBO_REASONING_HOLDBACK_ENABLED` (standard** av** ) och `retainReasoningBeforeAnswer: true` i kombinationerna** egen** config. Inställningar → Combo standarder ger det aldrig.
- Omfattning: en strömmande, envals-chatkompletteringsförfrågan med en vanlig texthistorik (inga verktyg, verktygsresultat eller media), ingen bunden session eller fäst modell och sekventiell utsändning (ingen säkring, inget skyddat prioriterat mål). Allt annat behåller dagens beteende. Den körs inuti per-målets första utgång, så den behöver också en per-mål-timeout över `0`: med timeout inaktiverad tillämpas inte kvarhållningen (resonemanget strömmar som vanligt) och löparen loggar en varning som namnger målet.
- Medan målet bara skickar resonemang, rollhändelser eller kommentarer, hålls streamen. Den första svarsbrickan, verktygsanropet, vägran, slutorsak eller okänd ram begår det och varje hållen byte når klienten en gång, i ordning. Högst** 64 KiB** hålls, och målets återstående first-output-budget gäller fortfarande.
- Om målet skärs ut, timeout eller överskrider taket medan du resonerar, flyttas kombinationen till nästa mål. Samma sak händer när vändningen stänger på utgångsgränsen (`finish_reason` `length`, eller en rå `max_tokens`) endast efter resonemang: ingenting av det målet når klienten, och när inget senare mål svarar returnerar combo sitt aggregerade `502` fel. Endast ett klipp eller timeout lämnar ett utkast; overflow och utgångsgränsen aldrig framåt en. Utkastet vidarebefordras endast till ett mål vars leverantör är listad i kombinationens `reasoningCheckpointProviders`, citerad som otillförlitlig JSON data i ett ledande systemmeddelande med autentiseringsformade strängar borttagna. Ett mål som inte är listat, eller en begäran som kan anropa verktyg, får den ursprungliga texten. Signerade, krypterade eller dolda resonemang är aldrig en del av ett utkast.
- Utkastet lever i minnet endast för begäran. Den loggas aldrig, och försändelsen som vidarebefordrar den hanteras som en no-log-förfrågan: ingen samtalslogg, pipelinefångst eller bibehållen nyttolast för begäran behåller den kropp som bär den (användningsräknare och resultat registreras fortfarande).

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

### Återuppta en klippt ström (opt-in)

Hållaren ovan hanterar ett skär under resonemang. Ett snitt efter att en del av svaret nådde klienten är ett annat fall: kombinationen kan återuppta det vid nästa mål.

- Den behöver funktionsflaggan `COMBO_STREAM_CHECKPOINT_ENABLED` (standard** av** ), `resumeStreamFromCheckpoint: true` i kombinationen** egen** config och en icke-tom `reasoningCheckpointProviders`; endast ett senare mål för en listad leverantör kan ta över. Den behöver inte `retainReasoningBeforeAnswer`.
- Omfattningen är densamma som fördröjningen (strömning, chattavslutningar med ett val, historik i vanlig text, ingen bunden session eller fast modell, sekventiell utsändning).
- En ersättning per snitt, tillåten av de normala grindarna, med en plats med `maxGlobalAttempts`. Det måste eka ett exakt ankare från den levererade texten; klienten får då bara det som följer. Utan ett matchande ankare, eller vid något fel, behåller klienten sitt prefix och får det ursprungliga felet.

Detaljer, gränser och företräde framför samma mål fortsättning: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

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

`fusion` är den enda strategin som **inte** väljer ett enskilt mål. Den skickar prompten
till **varje panelmodell parallellt**, varefter en konfigurerbar **domarmodell** sammanställer
ett enda slutgiltigt svar från alla panelsvar. Porterad från uppströmsprojektet `decolua/9router`
(OpenRouters Fusion-design); implementeringen finns i `open-sse/services/fusion.ts`.

Så fungerar det:

0. **Förbikoppling vid verktyg** — en begäran som innehåller en icke-tom `tools`-array där
   `tool_choice` inte uttryckligen är `"none"` hoppar över panelen helt: den dirigeras direkt till
   en enda modell (den konfigurerade domaren eller `panel[0]`) med `tools`/`tool_choice`
   vidarebefordrade oförändrade. Panelmedlemmarna har ingen åtkomst till verktyg och domarens
   sammanställningsdirektiv avråder från att generera verktygsanrop, så agentbaserade klienter
   och klienter som anropar verktyg får ett verkligt beslut om verktygsanrop i stället för
   sammanställd prosa (#6771).
1. **Utspridning** (endast begäranden utan verktyg) — prompten skickas till alla panelmodeller
   samtidigt, med icke-strömmande läge påtvingat och verktygen borttagna (domaren behöver
   fullständig prosa för att kunna sammanställa).
2. **Insamling med kvorumfrist** — så snart `minPanel` svar har inkommit startar en kort
   respittimer för eftersläntrarna, varefter fusionen fortsätter med det som har samlats in.
   Detta begränsar den långsammaste modellens inverkan på den totala tiden, inom ramen för
   en fast tidsgräns.
3. **Domarsammanställning** — panelsvaren anonymiseras (`Source 1`, `Source 2`, … — så att
   domaren väger innehållet, inte modellvarumärket) och överlämnas till domaren, som analyserar
   samstämmighet / motsägelser / ofullständig täckning / unika insikter / blinda fläckar och
   därefter skriver **ett** auktoritativt svar. Domaranropet behåller klientens ursprungliga
   `stream`-flagga och verktyg, så strömning och efterföljande verktygsanvändning fungerar fortfarande.
4. **Gradvis degradering** — 0 panelsvar → `503`; exakt 1 kvarvarande svar → det svaret
   returneras direkt (det finns inget att fusionera); en panel med en enda modell svarar direkt.

En panelmedlem kan också vara ett `combo-ref`-steg (`{kind: "combo-ref", comboName: "..."}`) som refererar
till en annan combo — den löses upp som **en enda panelröst i form av en svart låda** (en fullständig
rekursiv dirigering till den refererade combon, inte en utspridning till den combons egna mål), med samma
skydd för djup och cykler som alla andra strategier som använder combo-ref redan tillämpar (#6764).

### Konfiguration

Konfigureras i combons `config`-blob (ingen schemamigrering — den återanvänder den befintliga
tabellen `combos`):

| Fält                                     | Typ      | Standardvärde        | Syfte                                                                                     |
| :--------------------------------------- | :------- | :------------------- | :---------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | första panelmodellen | Modell som sammanställer det slutgiltiga svaret                                           |
| `config.fusionTuning.minPanel`           | `number` | `2`                  | Antal lyckade svar som krävs innan respittimern startar (begränsas till `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`               | Hur länge eftersläntrare inväntas efter att kvorum har uppnåtts                           |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`              | Absolut gräns så att en modell som har hängt sig inte kan blockera begäran                |

Standardvärdena finns i `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

### Exempel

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

Anropa den sedan som vilken combo som helst: `{"model":"fusion-panel","messages":[...]}`.

## Virtuell Auto-Combo Factory

Auto Combo-motorn kräver inga fördefinierade kombinationer. Istället bygger `open-sse/services/autoCombo/virtualFactory.ts` kandidater i farten:

1. Drar `getProviderConnections({ isActive: true })` (alla aktiverade anslutningar)
2. Filtrerar till de med giltiga referenser (API nyckel eller OAuth -token som inte har löpt ut via `hasUsableOAuthToken()`)
3. Korsreferenser med `getProviderRegistry()` för modelltillgänglighet + -prissättning
4. För varje tuppel `(provider, model, connection)` bygger en `VirtualAutoComboCandidate`
5. Väljer `connection.defaultModel` (eller registrets första modell) som utskicksmål
6. Poäng varje kandidat med hjälp av 16-faktors `scorePool()` och variantens viktpaket
7. Returnerar den resulterande `AutoComboConfig` i minnet för `handleComboChat()` — bestod aldrig till DB

Detta betyder** Lägga till en ny leverantör med `auto/*` aktiverat utökar automatiskt kandidatpoolen** — behövs ingen manuell komboredigering. Den virtuella kombinationen byggs om per förfrågan, så nytillagda eller nyligen friska anslutningar hämtas omedelbart.

Kandidatbyggaren återanvänder avkodade synkroniserade och anpassade katalograder endast när det aktuella SQLite värdet är oförändrat. Den cachelagrar inte kandidatpoolen, så katalogredigeringar och borttagningar återspeglas i nästa build.

## Självläkning

- **Tillfällig exkludering**: Poäng < 0,2 → exkluderas i 5 min (progressiv backoff, högst 30 min)
- **Medvetenhet om kretsbrytare**: OPEN → exkluderas automatiskt; HALF_OPEN → sonderingsbegäranden
- **Incidentläge**: >50 % OPEN → inaktivera utforskning, maximera stabiliteten
- **Återhämtning efter väntetid**: Efter exkludering är den första begäran en ”sondering” med kortare tidsgräns

## Bandit Exploration

5 % av förfrågningarna (konfigurerbara) dirigeras till slumpmässiga leverantörer för utforskning. Inaktiverad i incidentläge.

En konversation som redan har ett användbart konto deltar inte i slumpmässiga dragningar: varken utforskning eller rotation mellan nära poäng flyttar det, eftersom ett drag kostar uppströms promptcachen. Den stannar kvar på den modell den öppnade på även när en billigare är tillgänglig: prisfördelen med en annan modell räknas inte till att flytta den, och ett högre pris räknas fortfarande mot den modellen. Den byter modell när en annan kandidats poäng är minst 0,1 högre utan den fördelen (till exempel, båda mättes och den andra är mycket snabbare), när dess modell ligger över begärandebudgeten, eller när dess konto är pausat, utanför kvoten eller utanför API-nyckelns lista. En modell utan uppmätt latens poängsätts med en antagen; när endera sidan av den jämförelsen antas, räknas den andra modellen inte som snabbare än den som används. Nya konversationer deltar fortfarande, och det gör varje begäran när `disableSessionStickiness` är på. Detta gäller för routrarna `rules` och `score`.

## API

Det finns** ingen dedikerad `POST /api/combos/auto` slutpunkt** — Auto-Combo konsumeras på två sätt:

1. **Zero-config (rekommenderas):** Skicka en begäran om komplettering av chatt med `model: "auto"` eller `model: "auto/<variant>"`. Den virtuella fabriken bygger kombinationen per begäran — ingen persistens, inga API-anrop behövs.

2. **Behållen kombination med `strategy: "auto"`:** Skapa en vanlig combo via `POST /api/combos` och ställ in `strategy: "auto"` plus `config.auto.weights` / `config.auto.candidatePool`. Samma poängmotor används; kombinationen lagras i `combos` och kan återanvändas av ID.

För upptäckt listar `GET /api/combos/auto` varje variant med dess lösta kandidatpool plus `context_length` / `max_output_tokens` — MAX över kandidatpoolens fönster. Klienter (t.ex. opencode-insticksprogrammet) måste annonsera dessa värden istället för `0`: ett nollkontext inaktiverar opencodes automatiska komprimering helt och hållet, vilket låter sessioner växa tills gatewayens historikrensning förstör sammanhanget. MAX är säkert att annonsera eftersom förfiltret för autokombokontext dirigerar överdimensionerade förfrågningar till kandidater med stora fönster.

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

### Strategier för automatisk router

Beständiga `strategy: "auto"`-kombinationer kan ställa in `config.routerStrategy` (eller äldre `config.auto.routerStrategy`) till en av:

- `rules` — standardvägd poängsättning
- `score` — väljer den högsta konfigurerade viktade poängen. Exakta kopplingar bevarar konfigurerad kandidatordning; de befintliga `explorationRate` proverna från den fullständigt rankade poolen. En pågående konversation stannar på sin modell om inte en annan får minst 0,1 högre poäng utan att räkna med ett lägre pris.
- `cost` / `eco` — billigaste hälsosam leverantör
- `latency` / `fast` — lägsta p95 latens med tillförlitlighetsstraff
- `sla-aware` / `sla` — föredrar kandidater som uppfyller P95 latens, felfrekvens och valfri kostnad SLOs
- `lkgp` — senast kända bra leverantör först
- `nadir` — fråga [Nadirs](https://getnadir.com) beslut API vilken modell i poolen som prompten behöver; opt-in, fail-open till `rules`
- `decision` — fråga en konfigurerad avgörare (TypeSafe System One, ditt eget beslut URL, eller en av kombons egna modeller) vilken modell i poolen som passar förfrågan; bakom standard-off `COMBO_DECISION_ROUTER_ENABLED` flaggan, fail-open till `rules`

### Routerstrategier i detalj

Den automatiska kombomotorn visar 7 pluggbara**RouterStrategy** implementeringar som du kan byta via `config.routerStrategy` (eller äldre `config.auto.routerStrategy`). Varje strategi väljer en leverantör från kandidatpoolen, givet en `RoutingContext` (uppgiftstyp, tool/vision-tips, token-uppskattning, valfri SLA policy, valfri senast kända-bra leverantör).

#### 1. `rules` (standard) — 16-faktors viktad poängsättning

Omsluter den befintliga poängmotorn. Filtrerar bort kandidater `OPEN`-brytare och kör sedan `scorePool()` med den aktuella uppgiftstypen och `getTaskFitness()`, och väljer den bästa leverantören.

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

**När ska användas** : Standard. Använd när du vill ha en balanserad avvägning mellan alla signaler.

**Alias** : `rules` (inget alias)

---

#### 2. `cost` / `eco` — billigaste hälsosam leverantör

Sorterar kandidatpoolen efter `costPer1MTokens` (stigande) och väljer den billigaste. Filtrerar bort `OPEN` kandidater först.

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

**När ska användas** : Kostnadskänsliga arbetsbelastningar, batchbearbetning eller bakgrundsjobb.

**Alias** : `cost`, `eco`

---

#### 3. `latency` / `fast` — lägsta p95 latens med tillförlitlighetsstraff

Sorterar efter `p95LatencyMs + (errorRate * 1000)`. Felfrekvensstraffet säkerställer att opålitliga leverantörer rankas lägre även om deras nominella latens är låg.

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

**När ska användas** : Latenskänsliga arbetsbelastningar som chatt i realtid, autoslutförande eller interaktiva kodningsassistenter.

**Alias** : `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO överensstämmelse

Betygsätter varje kandidat efter hur väl den uppfyller den konfigurerade SLO policyn:

| Faktor           | Vikt | Formel                                                |
| ---------------- | ---- | ----------------------------------------------------- |
| Latenspoäng      | 35%  | `threshold / max(value, ε)`                           |
| Felpoäng         | 35%  | `threshold / max(value, ε)`                           |
| Hälsopoäng       | 15%  | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)     |
| Kostnadspoäng    | 10%  | `threshold / max(value, ε)` eller invers normaliserad |
| Stabilitetspoäng | 5%   | invers normaliserad latens stddev                     |

När `hardConstraints: true` sorteras kandidater i första hand efter** överträdelsepoäng** (hur långt de överskrider alla SLO), sedan med sammansatt poäng. Annars är det bara den sammansatta poängen.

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

**SLA fält** (inställt på combo-konfigurationen):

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

**När ska användas** : Produktionsarbetsbelastningar med strikt latens, felfrekvens eller kostnadsbudgetar.

**Alias** : `sla-aware`, `sla`

---

#### 5. `lkgp` — senast kända bra leverantör först

Försöker** senast kända bra leverantör** (om inställt) först, faller sedan tillbaka till `rules` strategin. Användbart för sessionsklibbighet — samma leverantör hanterar uppföljningsförfrågningar i en konversation.

När priset har den största vikten ( `cost-saver` paketet, eller anpassade vikter som gör detsamma), poängsätter det modellerna från den leverantören och väljer den bästa. Hastigheten räknas bara när var och en av dessa modeller har en uppmätt latens. En konversation stannar på sin nuvarande modell om inte en annan tydligt vinner. Med andra vikter väljer den den första modellen i poolen.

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

**När ska användas** : Konversationer med flera svängar där du vill att samma leverantör ska hantera uppföljningsförfrågningar (t.ex. för cachelagring, kontextkontinuitet eller priskonsistens).

**Alias** : `lkgp` (inget alias)

---

#### 6. `nadir` — prompt-medvetet modellval via Nadir

Varje strategi ovan rangordnar kandidaterna genom sin egen telemetri; ingen av dem läser förfrågan. `nadir` skickar den sista användarvändningen plus poolens modell-ID till [Nadirs](https://getnadir.com) beslut API (`POST /v1/bucket`) och leder till den modell som Nadir väljer från den menyn (`simple` → den billigaste modellen, `complex` → den gränsöverskridande). Anslutningen som betjänar den modellen väljs fortfarande av `rules`, så kvot, hälsa och kostnad fortsätter att avgöra vilket konto.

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

`OMNIROUTE_NADIR_API_KEY` och `OMNIROUTE_NADIR_BASE_URL` är env fallbacks för de två strängarna. `baseUrl` behövs bara för en självvärd Nadir (en efterföljande `/v1` tolereras). Nyckellösa samtal landar på Nadirs anonyma nivå, som är taxebegränsad per IP. Med en nyckel ( [skapa en](https://app.getnadir.com/dashboard/api-keys) ), loggas varje beslut till din Nadir-instrumentpanel och räknas som en Nadir-förfrågan: de första 50 i månaden är gratis, sedan drar var och en en avgift per begäran från ett förbetalt saldo ( [aktuellt pris](https://getnadir.com/pricing) ). På ett tomt saldo svarar Nadir HTTP 402, loggraden bär sin `balance_empty` orsak, och kombinationsrutterna med `rules` tills du fyller på. Fullständig installation och verifiering: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Det som lämnar rutan: det sista användarmeddelandets text (första 16 000 tecknen), kandidatmodellens ID och en `source: "omniroute"` kanaltagg. Ingen systemuppmaning, historik, verktyg eller rubriker.

Felbeteendet är fail-open: en timeout (standard 2000 ms), en non-2xx, en oåtkomlig värd, ett felaktigt svar eller ett urval utanför poolen löser sig till `rules`-beslutet och orsaken är prefixet `NadirStrategy: fallback (…)`. Efter ett misslyckat samtal hoppar strategin över nätverket i 30 s, så ett avbrott kostar en timeout per 30 s istället för en per begäran; efter en 401, 402 eller 403 (dålig nyckel eller tomt saldo) väntar den 5 minuter. Routinghändelser rapporterar `strategy: "nadir"` endast när Nadir faktiskt gjorde valet.

**När ska användas** : trafik med blandad svårighetsgrad på en pool som sträcker sig över modellnivåer (en small, en mid och en frontier modell), där alltid-frontier är kostnaden du vill minska.

**Alias** : `nadir` (inget alias)

---

#### 7. `decision` — pluggbar avgörande väljer modellen

`decision` frågar a** avgörande** vilken modell i poolen som passar förfrågan, begränsar sedan poolen till den modellen och låter `rules` välja anslutningen (kvot, hälsa och kostnad fortfarande välja konto). Beslutaren ställs in i kombons beslutsblock — `config.decision` när routerknapparna sitter högst upp på `config` (vad instrumentpanelen skriver), eller `config.auto.decision` bredvid `config.auto.routerStrategy`:

| `decider`     | Vem svarar                                                                                                                  | Behov                                            |
| ------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), standardmodell `jev-latest`                              | en `typesafe` anslutning eller env-nyckeln       |
| `http`        | din egen bestämmer på `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) eller `"openai-chat"` (chatkompletteringar) | `baseUrl` + `model`; nyckel valfri               |
| `combo-model` | en av dina leverantörsmodeller, kallad i processen som fusionsdomaren                                                       | `model` som `provider/model` (ingen kombination) |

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

Fält (validerade av ett strikt schema vid spara och igen vid begäran):

- `decider` — `systemone`, `http` eller `combo-model`.
- `model` — TypeSafe modellen, beslutsmodellen på din URL eller `provider/model` för ett kombinationsmodellanrop (upp till 200 tecken).
- `baseUrl` — endast `http` : en `http(s)` URL upp till 500 tecken, utan referenser, fråga eller fragment. En URL som pekar på denna OmniRoute (loopback + `PORT`) nekas.
- `wire` — endast `http` : `systemone` (standard) eller `openai-chat`.
- `connectionId` — den lagrade anslutningen vars nyckel används (endast inom den anropande API nyckelns tillåtna anslutningar). Utan den läser `systemone` en `typesafe`-anslutning och varje nätverksbestämmare faller tillbaka till `OMNIROUTE_DECISION_API_KEY`. Det finns inget `apiKey`-fält: en nyckel lagras aldrig i en kombination.
- `timeoutMs` — heltal, 100–5000, standard 2000.
- `minConfidence` — 0–1; ett svar med lägre konfidens faller tillbaka till `rules` (en avgörande som rapporterar osäkerhet räknas som 0).
- `descriptions` — upp till 50 poster (nyckel upp till 300, text upp till 1000 tecken), knappade av modell-id eller `provider/model`; oaktiverade poster får en genererad kostnadsrankningsbeskrivning.

**Flagga.** `COMBO_DECISION_ROUTER_ENABLED` (standard `false`) grindar varje avgörande. När den är avstängd läser en `decision` kombination inga referenser, ringer inga samtal och dirigerar med `rules`; loggen säger `fallback (disabled)`. En lagrad nyckel slår aldrig på den. Kombinationer utan beslutsblock påverkas inte alls.

**Det som lämnar lådan.** Endast texten i det senaste användarmeddelandet (upp till 8000 tecken; chat/Claude `messages` eller Responses `input`) och menyn med modell-ID med deras beskrivningar. Aldrig systemuppmaningen, svar `instructions`, verktyg, historik, rubriker eller kontodata. Nätverkssamtal går genom leverantörens utgående bevakning utan omförsök, inga omdirigeringar och ett svarstak på 64 KB. `combo-model`-anropet är icke-strömmande, verktygsfritt, `temperature: 0`, med en budget på 256 token; ett beslut som påbörjats i ett beslutssamtal avslås.

**Misslyckande beteende** är fail-open: alla fel löser sig till `rules`-beslutet, och orsaken är `decision(<decider>): fallback (<reason>)`, med `<reason>` en av `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` eller `no_user_text`. Efter en timeout, HTTP fel eller nätverksfel hoppas slutpunkten över i 30 s. Ett framgångsrikt val läser `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. Ingen URL, nyckel, prompt eller uppströms kropp når loggen.

Kombinationsbyggaren visar dessa fält när routerstrategin är `decision`, med de genererade beskrivningarna som platshållare och en** Testbeslut** knapp som anropar `POST /api/combos/decision-preview` en gång med de osparade inställningarna (samma flagga).

**När ska användas** : trafik med blandad svårighetsgrad där du vill att nivån ska väljas per begäran av en klassificerare du väljer, inte av Nadir specifikt.

**Alias** : `decision` (inget alias)

---

### Anpassade routerstrategier

Du kan registrera din egen `RouterStrategy` implementering via den offentliga API:en:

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

Använd det sedan:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Guide för val av routerstrategi

| Användningsfall             | Strategi    | Resonera                                    |
| --------------------------- | ----------- | ------------------------------------------- |
| Balanserad arbetsbelastning | `rules`     | Standard — tar hänsyn till alla faktorer    |
| Minimera kostnaden          | `cost`      | Plockar alltid billigast                    |
| Minimera latens             | `latency`   | Väljer den snabbaste pålitliga leverantören |
| Strikt SLOs                 | `sla-aware` | Filtrerar efter p95/error/cost-trösklar     |
| Chatt med flera varv        | `lkgp`      | Session klibbighet                          |
| Blandad svårighetsgrad      | `nadir`     | Väljer modellnivå per uppmaning             |
| Egen klassificerare         | `decision`  | Din beslutare väljer modellen               |

SLA-medvetna fält:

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

## Uppgiftslämplighet

Över 30 modeller har poängsatts inom 6 uppgiftstyper (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Stöder jokerteckenmönster (t.ex. `*-coder` → högt kodningsresultat).

## Bilvarianter Sammanfattning

`AutoVariant` i `autoPrefix.ts` deklarerar** 7 värden** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together med blottad `auto` (hanteras av `parseAutoPrefix()` som `variant: undefined`) och de två plana överläggen `auto/subscription` och `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` i `builtinCatalog.ts`), det finns** 10 platt modell IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Utöver dessa löser även kompositionerna `auto/<category>[:<tier>]` och [`auto/<family>[:<tier>]`](#modell-familjer-och-nivåer) och `auto/best-*` / `auto/pro-*`-aliasen i `builtinCatalog.ts`.

## Hur nivåer passar in i Auto-Combo

Poängfunktionen med 16 faktorer (`open-sse/services/autoCombo/scoring.ts`) behandlar nivåtillhörighet som två signaler: `tierPriority` (0.0476) och `tierAffinity` (0.0476). Se den kanoniska [tabellen över poängfaktorer](#how-it-works-persisted-auto-combos) ovan för den fullständiga uppsättningen `DEFAULT_WEIGHTS` — åsidosättningarna per paket (ship-fast/cost-saver/quality-first/
offline-friendly) anges i tabellen ”Weight profiles per pack”.

Enbart nivån gör **inte** att nivå 1 alltid kommer först — om latensen för nivå 1 är dålig eller förhållandet mellan kostnad och kvalitet är suboptimalt vinner nivå 2. Om du vill tvinga fram nivåordningen använder du kombinationsstrategin `priority` och ordnar leverantörerna efter nivå.

Om du tydligt vill prioritera nivå 1 (prenumeration) ökar du vikten för `tierPriority`:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Se [`docs/guides/TIERS.md`](../guides/TIERS.md) för nivådefinitioner och klassificering av leverantörer.

## Testning & täckning

### Deterministisk routing-beslutsmatris (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` bevisar routingen** beslut** av de offentliga strategierna täcker den från början till slut genom den verkliga combo-pipeline med en hånad uppströms. Täckningen inkluderar:

- 18 av de 22 offentliga `ROUTING_STRATEGY_VALUES` strategierna (ordnad, viktad, kostnad, kontext, fusion, …); `quota-weighted`, `cache-optimized`, `pipeline` och `jev` utövas inte av matrisen och förlitar sig på sina egna enhetstester.
- `quota-share` (intern) ände-till-ände: DRR rättvisa + mättnadsnedprioritering via den verkliga `selectQuotaShareTarget` sömmen (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`).
- `context-relay` universell överlämnande täckning över varje målräkning.

Denna svit körs i CI (`test:integration` -jobb) med `--test-concurrency=1` och `--test-force-exit` så den är deterministisk och kräver inte live-referenser.

### Gated live smoke (NOT in CI — real providers)

| Kommando                               | Vad den gör                                                                            |
| :------------------------------------- | :------------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | Pågående verklig routing med `RUN_COMBO_LIVE=1`; ögonblicksbilder en live OmniRoute DB |
| `npm run test:combo:live:vps`          | HTTP anropar mot en live OmniRoute server (set `COMBO_LIVE_BASE_URL`)                  |
| `npm run test:combo:live:vps:failover` | Samma sak med avsiktliga failover-scenarier                                            |

Dessa röktester utövar den verkliga trådbanan (combo → provider → completion). De är avsiktligt uteslutna från CI eftersom de kräver live-referenser och VPS åtkomst.

---

## Filer

| Fil                                                       | Ändamål                                                                                                             |
| :-------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------ |
| `open-sse/services/autoCombo/scoring.ts`                  | 16-faktors poängfunktion, `DEFAULT_WEIGHTS`, poolnorm                                                               |
| `open-sse/services/autoCombo/taskFitness.ts`              | Modell × task fitness lookup                                                                                        |
| `open-sse/services/autoCombo/engine.ts`                   | Urvalslogik, bandit, budgettak                                                                                      |
| `open-sse/services/autoCombo/selfHealing.ts`              | Uteslutning, sonder, incidentläge                                                                                   |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 viktprofiler (leveranssnabb, kostnadsbesparande, kvalitet först, offlinevänlig, tillförlitlighet först, kaosläge) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/` prefix parser + 6 varianter                                                                                 |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Bygger in-memory `AutoComboConfig` från live-anslutningar                                                           |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testkrok för att håna leverantörsregistret                                                                          |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 strategier)                                                                           |
| `src/sse/handlers/chat.ts`                                | Integration: kortslutning med automatisk prefix                                                                     |
